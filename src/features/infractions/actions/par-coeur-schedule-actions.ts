'use server';

import {
  gradeParCoeur,
  infractionIdFromParCoeurCardId,
  mergeParCoeurSchedules,
  PAR_COEUR_SCOPE,
  parCoeurCardId,
  type ParCoeurGrade,
  type ParCoeurSchedule,
  type ParCoeurScheduleEntry,
  sanitizeParCoeurSchedule,
} from '@/components/infractions/par-coeur-queue';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { getSession } from '@/features/account/controllers/get-session';
import { createSupabaseServerClient } from '@/libs/supabase/supabase-server-client';
import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * Planning « Par cœur » du compte connecté, dans la table de progression
 * existante `flashcard_reviews` (portée `par-coeur`, aucune migration).
 * Actions dédiées plutôt que celles des flashcards : celles-ci ne
 * connaissent que les cartes de la banque quiz/flashcards.
 * Visiteur ou table indisponible : le client garde son planning local,
 * affiché comme tel. Aucun identifiant interne de support n'est exposé :
 * seuls les ids publics du catalogue transitent, validés côté serveur.
 */

type ScheduleRow = {
  card_id: string;
  bucket: string;
  ease_factor: number | null;
  interval_days: number | null;
  next_review_at: string | null;
  updated_at: string | null;
};

function catalogIds(): Set<string> {
  return new Set(getInfractionsCatalog().map((i) => i.id));
}

async function readAccountSchedule(
  supabase: SupabaseClient<any>,
  userId: string,
  ids: ReadonlySet<string>,
): Promise<ParCoeurSchedule | null> {
  const { data, error } = await supabase
    .from('flashcard_reviews')
    .select('card_id, bucket, ease_factor, interval_days, next_review_at, updated_at')
    .eq('user_id', userId)
    .eq('scope', PAR_COEUR_SCOPE)
    .not('next_review_at', 'is', null);
  if (error || !data) {
    console.error('[par-coeur] lecture indisponible', error?.message);
    return null;
  }
  const raw: Record<string, unknown> = {};
  for (const row of data as ScheduleRow[]) {
    const id = infractionIdFromParCoeurCardId(row.card_id);
    if (!id || !ids.has(id)) continue;
    raw[id] = {
      easeFactor: Number(row.ease_factor ?? 2.5),
      intervalDays: Number(row.interval_days ?? 0),
      nextReviewAt: row.next_review_at,
      updatedAt: row.updated_at ?? undefined,
      bucket: row.bucket,
    };
  }
  return sanitizeParCoeurSchedule(raw, ids);
}

function toRows(userId: string, schedule: ParCoeurSchedule) {
  return Object.entries(schedule).map(([id, entry]) => ({
    user_id: userId,
    card_id: parCoeurCardId(id),
    scope: PAR_COEUR_SCOPE,
    bucket: entry.bucket ?? 'review',
    ease_factor: entry.easeFactor,
    interval_days: entry.intervalDays,
    next_review_at: entry.nextReviewAt,
    updated_at: entry.updatedAt ?? new Date().toISOString(),
  }));
}

export type SyncParCoeurResult =
  | { mode: 'visitor' }
  | { mode: 'unavailable' }
  | { mode: 'account'; userId: string; schedule: ParCoeurSchedule };

/**
 * Fusionne le planning local dans le compte (notation la plus récente
 * gagne) et renvoie l'effectif. Garde-fou appareil partagé, comme la
 * maîtrise : un miroir local appartenant à un autre compte n'est pas
 * fusionné, l'état du compte courant fait foi.
 */
export async function syncParCoeurScheduleAction(
  localSchedule: unknown,
  localOwnerId: string | null,
): Promise<SyncParCoeurResult> {
  const session = await getSession();
  if (!session?.user?.id) return { mode: 'visitor' };
  const userId = session.user.id;
  const ids = catalogIds();
  const supabase = (await createSupabaseServerClient()) as unknown as SupabaseClient<any>;

  const remote = await readAccountSchedule(supabase, userId, ids);
  if (!remote) return { mode: 'unavailable' };

  const canMerge = localOwnerId === null || localOwnerId === userId;
  const local = canMerge ? sanitizeParCoeurSchedule(localSchedule, ids) : {};
  const merged = mergeParCoeurSchedules(remote, local);

  const toWrite: ParCoeurSchedule = {};
  for (const [id, entry] of Object.entries(merged)) {
    if (remote[id] !== entry) toWrite[id] = entry;
  }
  if (Object.keys(toWrite).length > 0) {
    const { error } = await supabase
      .from('flashcard_reviews')
      .upsert(toRows(userId, toWrite), { onConflict: 'user_id,card_id,scope' });
    if (error) {
      console.error('[par-coeur] fusion indisponible', error.message);
      return { mode: 'unavailable' };
    }
  }

  return { mode: 'account', userId, schedule: merged };
}

export type RecordParCoeurResult =
  | { mode: 'visitor'; ok: true }
  | { mode: 'unavailable'; ok: false }
  | { mode: 'account'; ok: boolean; entry?: ParCoeurScheduleEntry };

/**
 * Note une fiche côté compte avec le même SM-2 que les flashcards.
 * L'état courant est relu en base : le client ne dicte pas l'intervalle.
 */
export async function recordParCoeurReviewAction(
  infractionId: string,
  grade: ParCoeurGrade,
): Promise<RecordParCoeurResult> {
  if (grade !== 'know' && grade !== 'review' && grade !== 'dontKnow') {
    return { mode: 'unavailable', ok: false };
  }
  if (!catalogIds().has(infractionId)) return { mode: 'unavailable', ok: false };

  const session = await getSession();
  if (!session?.user?.id) return { mode: 'visitor', ok: true };
  const userId = session.user.id;
  const supabase = (await createSupabaseServerClient()) as unknown as SupabaseClient<any>;

  const { data: existing, error: readError } = await supabase
    .from('flashcard_reviews')
    .select('ease_factor, interval_days, next_review_at, updated_at, bucket')
    .eq('user_id', userId)
    .eq('card_id', parCoeurCardId(infractionId))
    .eq('scope', PAR_COEUR_SCOPE)
    .maybeSingle();
  if (readError) {
    console.error('[par-coeur] écriture indisponible', readError.message);
    return { mode: 'unavailable', ok: false };
  }

  const current: ParCoeurScheduleEntry | undefined = existing
    ? {
        easeFactor: Number(existing.ease_factor ?? 2.5),
        intervalDays: Number(existing.interval_days ?? 0),
        nextReviewAt: existing.next_review_at ?? new Date().toISOString(),
      }
    : undefined;
  const entry = gradeParCoeur(grade, current);

  const { error } = await supabase
    .from('flashcard_reviews')
    .upsert(toRows(userId, { [infractionId]: entry }), {
      onConflict: 'user_id,card_id,scope',
    });
  if (error) {
    console.error('[par-coeur] écriture indisponible', error.message);
    return { mode: 'unavailable', ok: false };
  }
  return { mode: 'account', ok: true, entry };
}
