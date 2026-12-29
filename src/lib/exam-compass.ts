/**
 * Boussole du jour J (plan « mécaniques Duolingo, forme Apple », Lot 1).
 *
 * Dérivation UNIQUE, pure et partagée par toutes les surfaces qui disent
 * « où en est le candidat par rapport à son examen » : badge de la carte
 * mission au dashboard et ligne boussole de l'accueil connecté (via
 * `/api/home-state`). Une seule dérivation = zéro écart de libellé ou de
 * chiffre entre les écrans, comme l'exige le critère du lot.
 *
 * Règles, reprises des disciplines déjà en vigueur dans le produit :
 * - session datée (janvier 2027) : phase et J-x réels, libellés figés
 *   historiques de la carte mission (« Mission du jour · phase
 *   Consolider — J-x avant l'épreuve du 8 janvier », « Phase
 *   Simulations — dernière semaine avant l'épreuve du 8 janvier ») ;
 * - session de juin 2027 (repère de planification) : la ligne dit le
 *   repère et l'absence de jour officiel — aucun J-x, aucune phase,
 *   jamais de compte à rebours exact inventé ;
 * - épreuve passée ou aucune phase : aucune ligne (jamais de « J-0 »
 *   éternel).
 *
 * Durée de mission : le produit annonce déjà « ≈ 12 min » pour sa
 * mission standard de 3 quêtes (scène de l'accueil, chapitre anonyme).
 * Le libellé n'est donc produit que pour une mission de 3 quêtes —
 * pour 1 ou 2 quêtes, aucun chiffre n'est supposé.
 */

import type { ExamPhase } from './exam-phase';
import { type ExamSessionId,examSessionTargetPhrase } from './exam-session';

export type ExamCompassInput = {
  examPhase: ExamPhase | null;
  daysUntilExam: number | null;
  examSessionId: ExamSessionId;
  examSessionIsPlanningAnchor: boolean;
  /** Nombre de quêtes de la mission du jour (0 à 3). */
  questsTotal: number;
};

export type ExamCompass = {
  /** Ligne boussole affichable, ou `null` quand il n'y a rien de vrai à dire. */
  line: string | null;
  /** Durée indicative de la mission complète, ou `null` hors mission standard. */
  missionDurationLabel: string | null;
};

/** Nombre de quêtes de la mission standard à laquelle se rattache le « ≈ 12 min » produit. */
export const STANDARD_MISSION_QUESTS = 3;
export const STANDARD_MISSION_DURATION_LABEL = '≈ 12 min au total';

export function buildExamCompass(input: ExamCompassInput): ExamCompass {
  const missionDurationLabel =
    input.questsTotal === STANDARD_MISSION_QUESTS ? STANDARD_MISSION_DURATION_LABEL : null;

  if (input.examSessionIsPlanningAnchor) {
    return {
      line: 'Session de juin 2027 — repère de planification : 1er juin (jour officiel non communiqué)',
      missionDurationLabel,
    };
  }

  const target = examSessionTargetPhrase(input.examSessionId);
  if (input.examPhase === 'simulations') {
    return { line: `Phase Simulations — dernière semaine avant ${target}`, missionDurationLabel };
  }
  if (input.examPhase === 'consolider' && input.daysUntilExam !== null) {
    return {
      line: `Mission du jour · phase Consolider — J-${input.daysUntilExam} avant ${target}`,
      missionDurationLabel,
    };
  }
  return { line: null, missionDurationLabel };
}
