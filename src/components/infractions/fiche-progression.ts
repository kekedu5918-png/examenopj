import type { ParCoeurSchedule, ParCoeurScheduleEntry } from './par-coeur-queue';

/**
 * État de progression d'une fiche dans la liste /infractions
 * (lot « progression visible dans la liste », 2026-12-30).
 *
 * Source unique : le planning SM-2 du mode Par cœur (`par-coeur`,
 * table `flashcard_reviews` synchronisée au compte, miroir local) —
 * une preuve DIFFÉRÉE par construction : l'intervalle ne grandit que
 * par des notations réussies répétées (SM-2 : 0 → 1 j → 6 j → ×
 * facteur d'aisance), et la file ne re-présente normalement une fiche
 * notée qu'à son échéance — en pratique, des jours différents. Jamais
 * un score de quiz à chaud, jamais la coche manuelle « Je maîtrise »
 * (déclarative, affichée à part).
 *
 * Vocabulaire = celui du Lot 5 du plan « mécaniques Duolingo, forme
 * Apple » (états fondés sur les preuves différées) :
 * - `jamais-ouverte` : aucune notation Par cœur pour cette fiche ;
 * - `a-retester` : la dernière notation est un échec (« Je ne sais
 *   pas ») — l'erreur n'a pas encore été re-testée avec succès un
 *   jour ultérieur ;
 * - `en-cours` : travaillée au Par cœur, pas encore ancrée ;
 * - `ancree` : intervalle SM-2 ≥ 6 jours — au moins deux notations
 *   réussies espacées par les échéances successives de la file, en
 *   pratique à des jours différents (règle du plan : « intervalle
 *   SM-2 ≥ 6 jours selon la file »).
 */
export type FicheProgressionState = 'jamais-ouverte' | 'en-cours' | 'a-retester' | 'ancree';

/** Seuil d'ancrage du plan (Lot 5) : intervalle SM-2 d'au moins 6 jours. */
export const ANCRE_INTERVAL_DAYS = 6;

export function deriveFicheProgression(
  entry: ParCoeurScheduleEntry | undefined,
): FicheProgressionState {
  if (!entry) return 'jamais-ouverte';
  // Le dernier geste fait foi : un échec (« dontKnow ») casse la preuve
  // tant qu'un re-test ultérieur n'a pas réussi — le SM-2 remet alors
  // l'intervalle à 1 j, donc ce cas ne coexiste pas avec l'ancrage sur
  // les données produites par le produit ; l'ordre protège les données
  // héritées ou fusionnées.
  if (entry.bucket === 'dontKnow') return 'a-retester';
  if (entry.intervalDays >= ANCRE_INTERVAL_DAYS) return 'ancree';
  return 'en-cours';
}

export type ProgressionSummary = {
  total: number;
  /** Fiches ayant au moins une notation Par cœur. */
  worked: number;
  ancrees: number;
  enCours: number;
  aRetester: number;
  jamaisOuvertes: number;
};

/** Compteur d'ensemble de la liste, calculé sur le catalogue entier. */
export function summarizeProgression(
  ids: readonly string[],
  schedule: ParCoeurSchedule,
): ProgressionSummary {
  const summary: ProgressionSummary = {
    total: ids.length,
    worked: 0,
    ancrees: 0,
    enCours: 0,
    aRetester: 0,
    jamaisOuvertes: 0,
  };
  for (const id of ids) {
    const state = deriveFicheProgression(schedule[id]);
    if (state === 'ancree') summary.ancrees += 1;
    else if (state === 'en-cours') summary.enCours += 1;
    else if (state === 'a-retester') summary.aRetester += 1;
    else summary.jamaisOuvertes += 1;
  }
  summary.worked = summary.total - summary.jamaisOuvertes;
  return summary;
}

/**
 * L'état ne s'affiche que s'il est réel : compte connecté confirmé par
 * la synchronisation (mode `account`) ET au moins une fiche déjà
 * travaillée. Sans donnée, la liste reste exactement celle d'avant le
 * lot — aucun état par défaut, aucun compteur à zéro trompeur.
 */
export function shouldShowProgression(
  mode: 'pending' | 'visitor' | 'account' | 'unavailable',
  summary: ProgressionSummary | null,
): boolean {
  return mode === 'account' && summary !== null && summary.worked > 0;
}

export const FICHE_PROGRESSION_LABEL: Record<FicheProgressionState, string> = {
  'jamais-ouverte': 'Jamais ouverte',
  'en-cours': 'En cours',
  'a-retester': 'À re-tester',
  ancree: 'Ancrée',
};
