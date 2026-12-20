import { parisDayId, xpForFlashcardReview, xpForQuizSession } from '@/lib/habit';
import {
  awardXpIdempotent,
  createSupabaseHabitStore,
  getXpDayContext,
  recordActivity,
  recordLessonCompletion,
} from '@/lib/habit-server';
import { getSupabaseAdminClient, hasSupabaseAdminKey } from '@/libs/supabase/supabase-admin';

import 'server-only';

/**
 * Branchement socle honnête (DA H) : journal d'activité + XP idempotent,
 * écriture service-role uniquement. Tolérant tant que la migration
 * 20261219220000 n'est pas appliquée : échec silencieux journalisé,
 * jamais bloquant pour la session de l'utilisateur, aucun XP affiché
 * sans écriture réelle.
 */
function store() {
  if (!hasSupabaseAdminKey()) return null;
  return createSupabaseHabitStore(getSupabaseAdminClient() as never);
}

export async function recordQuizHabit(input: {
  userId: string;
  sessionId: string;
  score: number;
  total: number;
  percent: number;
}): Promise<void> {
  const s = store();
  if (!s) return;
  try {
    await recordActivity(s, { userId: input.userId, kind: 'quiz_session', sourceRef: input.sessionId });
    const day = parisDayId();
    const ctx = await getXpDayContext(s, input.userId, day);
    await awardXpIdempotent(
      s,
      input.userId,
      xpForQuizSession({
        sessionId: input.sessionId,
        score: input.score,
        total: input.total,
        parisDay: day,
        claimedPercent: input.percent,
        earningSessionsToday: ctx.earningQuizSessionsToday,
      }),
    );
  } catch (e) {
    console.error('[recordQuizHabit] migration habit peut-être non appliquée', e);
  }
}

export async function recordFlashcardHabit(input: { userId: string; cardId: string }): Promise<void> {
  const s = store();
  if (!s) return;
  try {
    await recordActivity(s, { userId: input.userId, kind: 'flashcard_review', sourceRef: input.cardId });
    const day = parisDayId();
    const ctx = await getXpDayContext(s, input.userId, day);
    await awardXpIdempotent(
      s,
      input.userId,
      xpForFlashcardReview({
        cardId: input.cardId,
        parisDay: day,
        xpEarnedToday: ctx.xpEarnedToday('flashcard_review'),
      }),
    );
  } catch (e) {
    console.error('[recordFlashcardHabit] migration habit peut-être non appliquée', e);
  }
}

/**
 * Leçon du parcours : journal `lesson_completed` + XP idempotent serveur
 * (remplace l'insertion `learning_path.xp_events` par le client utilisateur,
 * bloquée par le durcissement RLS de la migration 20261219220000).
 * Tolérant avant migration : renvoie 0 XP sans faire échouer la leçon.
 */
export async function recordLessonHabit(input: {
  userId: string;
  lessonId: string;
  scorePercent: number;
  awardXp?: boolean;
}): Promise<{ xpGained: number }> {
  const s = store();
  if (!s) return { xpGained: 0 };
  try {
    const result = await recordLessonCompletion(s, input);
    return { xpGained: result.xpGained };
  } catch (e) {
    console.error('[recordLessonHabit] migration habit peut-être non appliquée', e);
    return { xpGained: 0 };
  }
}
