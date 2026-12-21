/**
 * Écriture serveur du socle habitude : journal d'activité, XP idempotent,
 * projection de série, quêtes du jour, snapshots d'indice.
 *
 * À n'appeler qu'avec un client service-role (`getSupabaseAdminClient()`) :
 * les tables concernées sont en lecture seule pour `authenticated` (voir
 * migration `20261219220000_habit_readiness.sql`). Le `userId` doit venir de
 * la session vérifiée côté serveur, jamais du corps de la requête client, et
 * le montant XP est toujours recalculé par les règles de `habit.ts`.
 */
import type { SupabaseClient } from '@supabase/supabase-js';

import {
  ACTIVITY_KINDS,
  type ActivityJournalEntry,
  type ActivityKind,
  buildActivityIdempotencyKey,
  computeStreak,
  isQuotaReservationJournalRow,
  type ParisDayId,
  parisDayId,
  type StreakState,
  type XpAward,
  xpEarnedForSource,
  xpForLesson,
  type XpSource,
} from './habit';
import type { DailyMission } from './mission';
import type { ReadinessSnapshot } from './readiness';

import 'server-only';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type XpEventRow = { source: string | null; amount: number; parisDay: ParisDayId | null };

/**
 * Port de persistance. L'adaptateur Supabase ci-dessous l'implémente avec le
 * client service-role ; les tests utilisent un faux magasin en mémoire.
 * Toutes les insertions sont idempotentes : `false` = déjà présent, aucun
 * double crédit.
 */
export interface HabitStore {
  insertActivityIfAbsent(userId: string, entry: ActivityJournalEntry): Promise<boolean>;
  listActivityDays(userId: string): Promise<ParisDayId[]>;
  upsertStreakProjection(userId: string, streak: StreakState): Promise<void>;
  listXpEventsForDay(userId: string, parisDay: ParisDayId): Promise<XpEventRow[]>;
  insertXpEventIfAbsent(userId: string, award: XpAward): Promise<boolean>;
  upsertDailyMission(userId: string, mission: DailyMission): Promise<void>;
  upsertReadinessSnapshot(userId: string, snapshot: ReadinessSnapshot): Promise<void>;
}

function assertUserId(userId: string): void {
  if (!UUID_RE.test(userId)) throw new Error('habit-server: userId invalide');
}

/** Contexte du jour pour appliquer les plafonds XP avant de construire un award. */
export type XpDayContext = {
  parisDay: ParisDayId;
  /** Sessions de quiz déjà créditées aujourd'hui (plafond anti-farm). */
  earningQuizSessionsToday: number;
  xpEarnedToday: (source: XpSource) => number;
};

export async function getXpDayContext(
  store: HabitStore,
  userId: string,
  parisDay: ParisDayId,
): Promise<XpDayContext> {
  assertUserId(userId);
  const events = await store.listXpEventsForDay(userId, parisDay);
  return {
    parisDay,
    earningQuizSessionsToday: events.filter(
      (e) => e.source === 'quiz_session' && e.amount > 0,
    ).length,
    xpEarnedToday: (source) => xpEarnedForSource(events, source, parisDay),
  };
}

export type AwardXpResult = {
  /** XP effectivement crédité par cet appel (0 si doublon ou refus). */
  awardedAmount: number;
  duplicate: boolean;
  rejection?: XpAward['rejection'];
};

/** Crédite un award déjà calculé par les règles pures, de façon idempotente. */
export async function awardXpIdempotent(
  store: HabitStore,
  userId: string,
  award: XpAward,
): Promise<AwardXpResult> {
  assertUserId(userId);
  if (award.amount <= 0) {
    return { awardedAmount: 0, duplicate: false, rejection: award.rejection };
  }
  const inserted = await store.insertXpEventIfAbsent(userId, award);
  return inserted
    ? { awardedAmount: award.amount, duplicate: false }
    : { awardedAmount: 0, duplicate: true };
}

export type RecordActivityResult = {
  parisDay: ParisDayId;
  /** Faux si cette activité était déjà journalisée (rejouée). */
  inserted: boolean;
  streak: StreakState;
};

/**
 * Journalise une activité au jour Paris courant (calculé serveur, jamais
 * fourni par le client), puis recalcule et projette la série unifiée.
 */
export async function recordActivity(
  store: HabitStore,
  input: { userId: string; kind: ActivityKind; sourceRef: string; now?: Date },
): Promise<RecordActivityResult> {
  assertUserId(input.userId);
  if (!ACTIVITY_KINDS.includes(input.kind)) throw new Error('habit-server: kind invalide');
  const sourceRef = input.sourceRef.trim().slice(0, 200);
  if (!sourceRef) throw new Error('habit-server: sourceRef vide');
  // Une réservation de quota n'est pas une activité : elle vit dans
  // quota_reservations, jamais dans le journal (série/quêtes/XP).
  if (sourceRef.startsWith('quota:')) {
    throw new Error('habit-server: réservation quota interdite dans le journal');
  }

  const now = input.now ?? new Date();
  const parisDay = parisDayId(now);
  const entry: ActivityJournalEntry = {
    kind: input.kind,
    parisDay,
    sourceRef,
    idempotencyKey: buildActivityIdempotencyKey({ kind: input.kind, sourceRef, parisDay }),
    occurredAt: now.toISOString(),
  };
  const inserted = await store.insertActivityIfAbsent(input.userId, entry);
  const streak = computeStreak(await store.listActivityDays(input.userId), parisDay);
  await store.upsertStreakProjection(input.userId, streak);
  return { parisDay, inserted, streak };
}

export type RecordLessonCompletionResult = {
  parisDay: ParisDayId;
  /** XP effectivement crédité (0 si doublon du jour, régression ou refus). */
  xpGained: number;
  duplicate: boolean;
};

/**
 * Journalise une leçon du parcours (`lesson_completed`, une fois par leçon et
 * par jour Paris) puis crédite l'XP leçon idempotent (`xpForLesson`, mêmes
 * bandes 5/10/20 que l'historique `completeLesson`). `awardXp: false`
 * journalise sans créditer (régression de score : l'activité compte pour la
 * série, pas pour l'XP).
 */
export async function recordLessonCompletion(
  store: HabitStore,
  input: {
    userId: string;
    lessonId: string;
    scorePercent: number;
    awardXp?: boolean;
    now?: Date;
  },
): Promise<RecordLessonCompletionResult> {
  const activity = await recordActivity(store, {
    userId: input.userId,
    kind: 'lesson_completed',
    sourceRef: input.lessonId,
    now: input.now,
  });
  if (input.awardXp === false) {
    return { parisDay: activity.parisDay, xpGained: 0, duplicate: false };
  }
  const award = await awardXpIdempotent(
    store,
    input.userId,
    xpForLesson({
      lessonId: input.lessonId,
      scorePercent: input.scorePercent,
      parisDay: activity.parisDay,
    }),
  );
  return { parisDay: activity.parisDay, xpGained: award.awardedAmount, duplicate: award.duplicate };
}

export async function saveDailyMission(
  store: HabitStore,
  userId: string,
  mission: DailyMission,
): Promise<void> {
  assertUserId(userId);
  await store.upsertDailyMission(userId, mission);
}

export async function saveReadinessSnapshot(
  store: HabitStore,
  userId: string,
  snapshot: ReadinessSnapshot,
): Promise<void> {
  assertUserId(userId);
  await store.upsertReadinessSnapshot(userId, snapshot);
}

// ---------------------------------------------------------------------------
// Adaptateur Supabase (service-role uniquement)
// ---------------------------------------------------------------------------

function throwIfError(context: string, error: { message: string } | null): void {
  if (error) throw new Error(`${context}: ${error.message}`);
}

/**
 * Construit le magasin sur le client admin. Exemple d'intégration (Server
 * Action) : `createSupabaseHabitStore(getSupabaseAdminClient() as unknown as
 * SupabaseClient<any>)` après vérification de la session.
 */
export function createSupabaseHabitStore(admin: SupabaseClient<any>): HabitStore {
  return {
    async insertActivityIfAbsent(userId, entry) {
      const { data, error } = await admin
        .from('activity_journal')
        .upsert(
          {
            user_id: userId,
            kind: entry.kind,
            paris_day: entry.parisDay,
            source_ref: entry.sourceRef,
            idempotency_key: entry.idempotencyKey,
            occurred_at: entry.occurredAt,
          },
          { onConflict: 'user_id,idempotency_key', ignoreDuplicates: true },
        )
        .select('id');
      throwIfError('activity_journal insert', error);
      return (data?.length ?? 0) > 0;
    },

    async listActivityDays(userId) {
      const { data, error } = await admin
        .from('activity_journal')
        .select('paris_day, source_ref, idempotency_key')
        .eq('user_id', userId)
        .order('paris_day', { ascending: false })
        .limit(2000);
      throwIfError('activity_journal list', error);
      // Anciennes réservations quota: exclues : ouvrir une session
      // n'a jamais validé un jour de série.
      return (data ?? [])
        .filter(
          (row: { source_ref: string; idempotency_key: string }) =>
            !isQuotaReservationJournalRow(row),
        )
        .map((row: { paris_day: string }) => row.paris_day);
    },

    async upsertStreakProjection(userId, streak) {
      const { error } = await admin.from('user_habit_streaks').upsert(
        {
          user_id: userId,
          current_streak: streak.currentStreak,
          longest_streak: streak.longestStreak,
          total_activity_days: streak.totalActivityDays,
          last_activity_day: streak.lastActivityDay,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' },
      );
      throwIfError('user_habit_streaks upsert', error);
    },

    async listXpEventsForDay(userId, parisDay) {
      const { data, error } = await admin
        .schema('learning_path')
        .from('xp_events')
        .select('source, amount, paris_day')
        .eq('user_id', userId)
        .eq('paris_day', parisDay);
      throwIfError('learning_path.xp_events list', error);
      return (data ?? []).map(
        (row: { source: string | null; amount: number; paris_day: string | null }) => ({
          source: row.source,
          amount: row.amount,
          parisDay: row.paris_day,
        }),
      );
    },

    async insertXpEventIfAbsent(userId, award) {
      const { data, error } = await admin
        .schema('learning_path')
        .from('xp_events')
        .upsert(
          {
            user_id: userId,
            amount: award.amount,
            reason: award.reason,
            source: award.source,
            paris_day: award.parisDay,
            idempotency_key: award.idempotencyKey,
          },
          { onConflict: 'user_id,idempotency_key', ignoreDuplicates: true },
        )
        .select('id');
      throwIfError('learning_path.xp_events insert', error);
      return (data?.length ?? 0) > 0;
    },

    async upsertDailyMission(userId, mission) {
      if (mission.quests.length === 0) return;
      const nowIso = new Date().toISOString();
      const { error } = await admin.from('user_daily_quests').upsert(
        mission.quests.map((q) => ({
          user_id: userId,
          paris_day: mission.parisDay,
          quest_id: q.id,
          kind: q.kind,
          target: q.target,
          progress: q.progress,
          xp_reward: q.xpReward,
          status: q.status,
          completed_at: q.status === 'done' ? nowIso : null,
          updated_at: nowIso,
        })),
        { onConflict: 'user_id,paris_day,quest_id' },
      );
      throwIfError('user_daily_quests upsert', error);
    },

    async upsertReadinessSnapshot(userId, snapshot) {
      const { error } = await admin.from('readiness_snapshots').upsert(
        {
          user_id: userId,
          paris_day: snapshot.parisDay,
          index_value: snapshot.index,
          is_calibrating: snapshot.isCalibrating,
          quiz_sessions: snapshot.quizSessions,
          cards_reviewed: snapshot.cardsReviewed,
          components: snapshot.components,
        },
        { onConflict: 'user_id,paris_day' },
      );
      throwIfError('readiness_snapshots upsert', error);
    },
  };
}
