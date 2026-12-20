'use client';

/**
 * Miroir local du quota serveur, pour les affichages hors page
 * d'entraînement (plan du jour). Ce n'est plus une source de vérité :
 * le comptage et l'application du plafond gratuit 5 + 5 sont
 * exclusivement serveur (`features/entrainement/server.ts`). Modifier
 * ces clés ne change rien au quota réel.
 */

const PREFIX_QUIZ = 'examenopj-quiz-q-';
const PREFIX_FC = 'examenopj-fc-reviews-';

/** Jour Europe/Paris (`YYYY-MM-DD`), aligné sur le quota serveur. */
export function parisTodayKey(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Paris',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}

export function mirrorServerQuota(
  kind: 'quiz' | 'flashcards',
  used: number,
  parisDay: string,
): void {
  if (typeof window === 'undefined') return;
  try {
    const prefix = kind === 'quiz' ? PREFIX_QUIZ : PREFIX_FC;
    window.localStorage.setItem(prefix + parisDay, String(Math.max(0, Math.trunc(used))));
  } catch {
    /* stockage bloqué : le miroir est optionnel */
  }
}
