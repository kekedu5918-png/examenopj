import { handleEntrainement, readJsonBody } from '@/features/entrainement/route-handler';
import { createFlashcardsSession, previewFlashcardsSession } from '@/features/entrainement/server';
import type { ContentStudyMode } from '@/features/entrainement/types';
import { getFlashcardSchedule } from '@/features/examenopj/actions/get-flashcard-schedule';

/**
 * Émission d'un deck de flashcards : rectos seuls, file SM-2 (dues
 * d'abord) puis sélection équilibrée par thème. En gratuit, chaque
 * carte émise réserve une unité du quota du jour. Le planning du compte
 * (serveur) est fusionné avec le planning local envoyé par le client ;
 * il n'influence que l'ordre, jamais le quota.
 */
export const dynamic = 'force-dynamic';

const CATEGORIES = ['all', 'atteintes-aux-biens', 'atteintes-aux-personnes', 'procedure-penale'] as const;
const CONTENT_MODES: ContentStudyMode[] = ['materiel', 'moral', 'mixed'];

export async function POST(request: Request) {
  const body = await readJsonBody(request);
  return handleEntrainement(async (actor, deps) => {
    const category = CATEGORIES.includes(body.category as (typeof CATEGORIES)[number])
      ? (body.category as (typeof CATEGORIES)[number])
      : 'all';
    const theme: number | 'all' =
      body.theme === 'all'
        ? 'all'
        : typeof body.theme === 'number' && Number.isInteger(body.theme)
          ? body.theme
          : 'all';
    const contentMode = CONTENT_MODES.includes(body.contentMode as ContentStudyMode)
      ? (body.contentMode as ContentStudyMode)
      : 'mixed';
    const cardIds = Array.isArray(body.cardIds)
      ? body.cardIds.filter((id): id is string => typeof id === 'string')
      : undefined;

    const clientSchedule: Record<string, { nextReviewAt: string }> = {};
    if (body.schedule && typeof body.schedule === 'object' && !Array.isArray(body.schedule)) {
      for (const [id, entry] of Object.entries(body.schedule as Record<string, unknown>)) {
        const nextReviewAt = (entry as { nextReviewAt?: unknown } | null)?.nextReviewAt;
        if (typeof nextReviewAt === 'string') clientSchedule[id] = { nextReviewAt };
      }
    }
    const schedule = { ...clientSchedule };
    if (actor.userId) {
      const remote = await getFlashcardSchedule();
      for (const [id, entry] of Object.entries(remote)) {
        const existing = schedule[id];
        if (!existing || entry.nextReviewAt > existing.nextReviewAt) {
          schedule[id] = { nextReviewAt: entry.nextReviewAt };
        }
      }
    }

    const input = {
      category,
      theme,
      contentMode,
      dueOnly: body.dueOnly === true,
      cardIds,
      schedule,
    };
    // Aperçu de l'écran de sélection : compteurs exacts, aucune émission
    // de deck et aucune réservation de quota.
    if (body.preview === true) return previewFlashcardsSession(actor, input, deps);
    return createFlashcardsSession(actor, input, deps);
  });
}
