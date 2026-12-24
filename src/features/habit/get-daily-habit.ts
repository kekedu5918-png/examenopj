import { CHAINES_SUJETS } from '@/data/chaine/chaine-sujets';
import { getContentAccess } from '@/features/access/get-content-access';
import {
  assembleDailyHabit,
  type CardRow,
  type DailyHabit,
  type JournalRow,
  type LessonRow,
  type MasteryRow,
  type QuizRow,
} from '@/lib/daily-habit';
import { getDaysUntilExam } from '@/lib/exam-countdown';
import {
  type ExamSessionId,
  isExamSessionId,
  resolveExamSession,
} from '@/lib/exam-session';
import { parisDayId, xpForMissionComplete, xpForMissionQuest } from '@/lib/habit';
import {
  awardXpIdempotent,
  createSupabaseHabitStore,
  recordActivity,
  saveDailyMission,
  saveReadinessSnapshot,
} from '@/lib/habit-server';
import { getSupabaseAdminClient, hasSupabaseAdminKey } from '@/libs/supabase/supabase-admin';
import { createSupabaseServerClient } from '@/libs/supabase/supabase-server-client';
import type { SupabaseClient } from '@supabase/supabase-js';

import 'server-only';

/**
 * Mission du jour + indice de préparation + série, branchés sur les données
 * réelles du compte (migration habit/readiness appliquée en production).
 *
 * Source unique de la série : `public.activity_journal` (jour Europe/Paris,
 * repos protégé). Les anciennes sources (`user_streaks`, localStorage) ne
 * sont plus lues pour l'affichage : un journal vide donne une série à 0,
 * affichée comme un départ, jamais comme un chiffre hérité d'ailleurs.
 *
 * La mission et le snapshot d'indice sont persistés (service-role,
 * idempotent) et l'XP des quêtes terminées est crédité une fois par quête
 * et par jour. Tout échec d'écriture est journalisé sans bloquer la page :
 * l'affichage reste calculé depuis les lectures réelles.
 */

async function persistDailyHabit(userId: string, habit: DailyHabit): Promise<void> {
  if (!hasSupabaseAdminKey()) return;
  const store = createSupabaseHabitStore(getSupabaseAdminClient() as never);
  await saveDailyMission(store, userId, habit.mission);
  await saveReadinessSnapshot(store, userId, {
    parisDay: habit.parisDay,
    index: habit.readiness.index,
    isCalibrating: habit.readiness.calibration.isCalibrating,
    quizSessions: habit.readiness.calibration.quizSessions,
    cardsReviewed: habit.readiness.calibration.cardsReviewed,
    components: habit.readiness.components,
  });
  for (const quest of habit.mission.quests) {
    if (quest.status !== 'done') continue;
    await recordActivity(store, {
      userId,
      kind: 'mission_quest_completed',
      sourceRef: quest.id,
    });
    await awardXpIdempotent(
      store,
      userId,
      xpForMissionQuest({ questId: quest.id, parisDay: habit.parisDay }),
    );
  }
  if (habit.mission.isComplete) {
    await awardXpIdempotent(store, userId, xpForMissionComplete({ parisDay: habit.parisDay }));
  }
}

/**
 * Réservations quota du jour (table dédiée, service-role), pour plafonner
 * les cibles de quête au quota restant sans confondre réservé et réalisé.
 * Tolérant : table pas encore migrée ou clé absente → 0, l'assemblage
 * retombe sur les anciennes lignes quota: du journal.
 */
async function getReservedToday(
  userId: string,
  parisDay: string,
): Promise<{ quizQuestions: number; flashcards: number }> {
  if (!hasSupabaseAdminKey()) return { quizQuestions: 0, flashcards: 0 };
  try {
    const admin = getSupabaseAdminClient() as unknown as SupabaseClient<any>;
    const { data, error } = await admin
      .from('quota_reservations')
      .select('kind')
      .eq('user_id', userId)
      .eq('paris_day', parisDay)
      .in('kind', ['quiz', 'flashcards']);
    if (error) throw new Error(error.message);
    const rows = (data ?? []) as Array<{ kind: string }>;
    return {
      quizQuestions: rows.filter((r) => r.kind === 'quiz').length,
      flashcards: rows.filter((r) => r.kind === 'flashcards').length,
    };
  } catch (e) {
    console.error('[getDailyHabit] réservations quota illisibles (migration ?)', e);
    return { quizQuestions: 0, flashcards: 0 };
  }
}

/**
 * Session visée du compte (colonne `exam_session`, pièce « date
 * choisie »). Lecture tolérante : colonne pas encore migrée, ligne
 * absente ou valeur inconnue → choix `null` (résolution par défaut),
 * jamais d'échec de page.
 */
async function getAccountExamSessionChoice(
  supabase: SupabaseClient<any>,
  userId: string,
): Promise<ExamSessionId | null> {
  try {
    const { data, error } = await supabase
      .from('user_engagement_preferences')
      .select('exam_session')
      .eq('user_id', userId)
      .maybeSingle();
    if (error) return null;
    const value = (data as { exam_session?: unknown } | null)?.exam_session;
    return isExamSessionId(value) ? value : null;
  } catch {
    return null;
  }
}

export async function getDailyHabit(
  userId: string,
  nextLesson: { title: string; href: string } | null,
): Promise<DailyHabit> {
  const supabase = (await createSupabaseServerClient()) as unknown as SupabaseClient<any>;
  const parisDay = parisDayId();
  const examSessionChoice = await getAccountExamSessionChoice(supabase, userId);
  // Date effective de la session visée, pour le compte à rebours plafonné
  // (la phase, elle, est déduite de l'écart signé dans l'assemblage).
  const resolvedSession = resolveExamSession(examSessionChoice, new Date());

  const [journalRes, quizRes, cardsRes, masteryRes, lessonsRes, xpRes, access, reservedToday] =
    await Promise.all([
      supabase
        .from('activity_journal')
        .select('kind, paris_day, source_ref, idempotency_key')
        .eq('user_id', userId)
        .order('paris_day', { ascending: false })
        .limit(2000),
      supabase
        .from('quiz_attempts')
        .select('fascicule_num, percent, total, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(1000),
      supabase
        .from('flashcard_reviews')
        .select('card_id, interval_days, next_review_at, scope, updated_at')
        .eq('user_id', userId)
        .limit(2000),
      supabase
        .from('user_infraction_mastery')
        .select('infraction_id, mastered, updated_at')
        .eq('user_id', userId)
        .limit(1000),
      supabase
        .schema('learning_path')
        .from('user_progress')
        .select('lesson_id, score, completed_at')
        .eq('user_id', userId)
        .limit(500),
      supabase.schema('learning_path').from('xp_events').select('amount').eq('user_id', userId),
      getContentAccess().catch(() => ({ tier: 'freemium' as const })),
      getReservedToday(userId, parisDay),
    ]);

  const habit = assembleDailyHabit({
    // Phase/J-x (lot 1) : compte à rebours de la date effective de la
    // session visée, calculé en mémoire. La phase elle-même est déduite
    // de l'écart signé dans l'assemblage (la valeur plafonnée de
    // getDaysUntilExam vaudrait encore 0 après l'épreuve).
    daysUntilExam: getDaysUntilExam(resolvedSession.effectiveDate),
    examSessionChoice,
    rows: {
      journal: (journalRes.data ?? []) as JournalRow[],
      quizAttempts: (quizRes.data ?? []) as QuizRow[],
      flashcardReviews: (cardsRes.data ?? []) as CardRow[],
      mastery: (masteryRes.data ?? []) as MasteryRow[],
      lessonProgress: (lessonsRes.data ?? []) as LessonRow[],
      reservedToday,
      xpTotal: xpRes.error
        ? null
        : ((xpRes.data ?? []) as Array<{ amount: number }>).reduce(
            (sum, r) => sum + (r.amount ?? 0),
            0,
          ),
    },
    parisDay,
    hasFullAccess: access.tier === 'full',
    nextLesson,
    // Quête « chaine » (lot 2, fusion chaine-essentiel) : disponible dès
    // que le catalogue public contient au moins un sujet. Le nombre de
    // chaînes terminées aujourd'hui n'est PAS connu ici : il n'existe
    // que dans le registre local des erreurs, sur l'appareil du candidat
    // (aucune persistance serveur des chaînes). Comme la file d'erreurs
    // quiz ci-dessus (`mistakeCount`), on ne l'invente pas côté serveur :
    // `DailyMissionCard` relit le registre et applique la progression
    // réelle à la quête via `applyChaineProgressToMission`.
    chaineDisponible: CHAINES_SUJETS.length > 0,
  });

  try {
    await persistDailyHabit(userId, habit);
  } catch (e) {
    console.error('[getDailyHabit] persistance mission/indice non bloquante', e);
  }
  return habit;
}
