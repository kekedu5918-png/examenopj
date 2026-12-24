/**
 * Phase de préparation à l'examen, pure et déterministe (plan « parcours
 * candidat », décision D2 — variante V1 calendaire).
 *
 * Source de date unique : la constante globale `EXAM_OFFICIAL_DATE`
 * (8 janvier 2027, voir `src/constants/site.ts`). La session de juin 2027
 * n'a pas de jour précis : tant qu'aucune date datée n'est disponible, il
 * n'y a AUCUNE phase (`null`) — jamais de phase inventée.
 *
 * Règle de bascule (jours calendaires Europe/Paris, écart RÉEL signé) :
 * - écart ≥ 8 jours          → 'consolider'
 * - 0 ≤ écart ≤ 7 jours      → 'simulations' (bascule à J-7 inclus,
 *                              jusqu'au jour de l'épreuve inclus)
 * - écart < 0 (épreuve passée) ou pas de date → null
 *
 * Attention : `getDaysUntilExam()` (`exam-countdown.ts`) plafonne l'écart
 * à 0, ce qui rendrait « J-0 » éternel après l'épreuve. La phase se fonde
 * donc sur l'écart signé calculé ici, jamais sur la valeur plafonnée.
 */

import { diffDayIds, type ParisDayId,parisDayId } from './habit';

export type ExamPhase = 'consolider' | 'simulations';

/** Nombre de jours avant l'épreuve où commence la phase Simulations (J-7 inclus). */
export const SIMULATIONS_START_DAYS_BEFORE = 7;

/**
 * Écart calendaire signé, en jours Europe/Paris, entre `today` et la date
 * d'épreuve : positif avant l'épreuve, 0 le jour J, négatif après.
 * `null` si aucune date d'épreuve datée n'est disponible.
 */
export function getSignedDaysUntilExam(today: Date, examDate: Date | null): number | null {
  if (!examDate || !Number.isFinite(examDate.getTime()) || !Number.isFinite(today.getTime())) {
    return null;
  }
  return diffDayIds(parisDayId(today), parisDayId(examDate));
}

/** Phase déduite d'un écart signé déjà calculé (voir `getSignedDaysUntilExam`). */
export function examPhaseFromSignedDays(signedDays: number | null): ExamPhase | null {
  if (signedDays === null) return null;
  if (signedDays < 0) return null;
  return signedDays <= SIMULATIONS_START_DAYS_BEFORE ? 'simulations' : 'consolider';
}

/**
 * Phase de préparation pour un jour donné. Fonction pure : mêmes entrées,
 * même phase, aucun accès à l'horloge ni à une source externe.
 */
export function getExamPhase(today: Date, examDate: Date | null): ExamPhase | null {
  return examPhaseFromSignedDays(getSignedDaysUntilExam(today, examDate));
}

/**
 * Variante par jour Paris (`YYYY-MM-DD`), pour les assemblages qui
 * raisonnent déjà en `ParisDayId` (mission du jour, `assembleDailyHabit`) :
 * le jour de référence est le jour Paris de la mission, pas l'instant
 * d'exécution. La date d'épreuve est ramenée à son jour Paris.
 */
export function getSignedDaysUntilExamForParisDay(
  parisDay: ParisDayId,
  examDate: Date | null,
): number | null {
  if (!examDate || !Number.isFinite(examDate.getTime())) return null;
  return diffDayIds(parisDay, parisDayId(examDate));
}

/** Phase pour un jour Paris donné (voir `getSignedDaysUntilExamForParisDay`). */
export function getExamPhaseForParisDay(parisDay: ParisDayId, examDate: Date | null): ExamPhase | null {
  return examPhaseFromSignedDays(getSignedDaysUntilExamForParisDay(parisDay, examDate));
}
