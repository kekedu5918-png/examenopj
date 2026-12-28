/**
 * Session d'examen visée par le candidat (pièce « date choisie »).
 *
 * Deux sessions 2027 existent, mais une seule a un jour officiel :
 * - `janvier-2027` : épreuve le 8 janvier 2027 (date officielle,
 *   `EXAM_OFFICIAL_DATE`).
 * - `juin-2027` : session annoncée pour juin 2027, jour officiel NON
 *   communiqué. La date effective utilisée pour la phase et le J-x est
 *   une ANCRE DE PLANIFICATION (1er juin 2027), jamais présentée comme
 *   la date officielle : tous les libellés destinés à l'affichage le
 *   disent explicitement.
 *
 * Module pur : aucune I/O, aucun accès à l'horloge sauf via le paramètre
 * `today` explicite. La persistance (localStorage / compte) vit dans les
 * composants et l'API, pas ici.
 */

import { EXAM_OFFICIAL_DATE } from '@/constants/site';

import {
  type ExamPhase,
  examPhaseFromSignedDays,
  getSignedDaysUntilExam,
} from './exam-phase';
import { type ParisDayId,parisDayId } from './habit';

export type ExamSessionId = 'janvier-2027' | 'juin-2027';

export type ExamSessionKind = 'official' | 'planning-anchor';

export type ExamSession = {
  id: ExamSessionId;
  kind: ExamSessionKind;
  /** Date effective de la session (officielle, ou ancre de planification). */
  effectiveDate: Date;
  /** Jour Paris de la date effective. */
  effectiveParisDay: ParisDayId;
  /** Libellé court de la session, ex. « 8 janvier 2027 ». */
  label: string;
  /** Libellé complet proposé dans le sélecteur de session. */
  optionLabel: string;
};

const JANVIER: ExamSession = {
  id: 'janvier-2027',
  kind: 'official',
  // EXAM_OFFICIAL_DATE est la source unique de la date officielle.
  effectiveDate: EXAM_OFFICIAL_DATE ?? new Date('2027-01-08T08:00:00+01:00'),
  effectiveParisDay: '2027-01-08',
  label: '8 janvier 2027',
  optionLabel: '8 janvier 2027',
};

/** Ancre de planification juin : 1er juin 2027, 08:00 Europe/Paris (CEST, +02:00). */
const JUIN_ANCHOR = new Date('2027-06-01T08:00:00+02:00');

const JUIN: ExamSession = {
  id: 'juin-2027',
  kind: 'planning-anchor',
  effectiveDate: JUIN_ANCHOR,
  effectiveParisDay: '2027-06-01',
  label: 'Juin 2027',
  optionLabel: 'Juin 2027 (jour officiel non communiqué — repère de planification : 1er juin)',
};

export const EXAM_SESSIONS: readonly ExamSession[] = [JANVIER, JUIN] as const;

export function getExamSession(id: ExamSessionId): ExamSession {
  return id === 'juin-2027' ? JUIN : JANVIER;
}

export function isExamSessionId(value: unknown): value is ExamSessionId {
  return value === 'janvier-2027' || value === 'juin-2027';
}

export type ResolvedExamSession = {
  session: ExamSession;
  id: ExamSessionId;
  /** Date effective à passer aux calculs de phase / J-x. */
  effectiveDate: Date;
  /** Vrai quand la date effective est l'ancre de planification (juin). */
  isPlanningAnchor: boolean;
  /** Vrai quand la session vient d'un choix explicite du candidat. */
  isExplicitChoice: boolean;
};

/**
 * Résout la session visée.
 *
 * - Choix explicite : il fait foi, même si la session est passée (la
 *   phase retombera alors à `null`, comme après l'épreuve aujourd'hui).
 * - Sans choix : session la plus proche non passée (le jour de la
 *   session compte comme non passé). Si toutes les sessions sont
 *   passées, on retombe sur `janvier-2027` — la phase sera `null`.
 */
export function resolveExamSession(
  choice: ExamSessionId | null,
  today: Date,
): ResolvedExamSession {
  if (choice !== null) {
    const session = getExamSession(choice);
    return {
      session,
      id: session.id,
      effectiveDate: session.effectiveDate,
      isPlanningAnchor: session.kind === 'planning-anchor',
      isExplicitChoice: true,
    };
  }
  const todayDay = parisDayId(today);
  const upcoming = EXAM_SESSIONS.find((s) => s.effectiveParisDay >= todayDay) ?? JANVIER;
  return {
    session: upcoming,
    id: upcoming.id,
    effectiveDate: upcoming.effectiveDate,
    isPlanningAnchor: upcoming.kind === 'planning-anchor',
    isExplicitChoice: false,
  };
}

/**
 * Formulation de la cible utilisée dans les libellés de phase.
 * Janvier : libellé historique exact. Juin : formulation vraie — un
 * repère de planification, pas une date d'épreuve annoncée.
 */
export function examSessionTargetPhrase(id: ExamSessionId): string {
  return id === 'juin-2027'
    ? 'ton repère de planification du 1er juin (session de juin 2027 — jour officiel non communiqué)'
    : 'l’épreuve du 8 janvier';
}

/** Libellé de la session visée, pour les en-têtes (« Session visée : … »). */
export function examSessionDisplayLabel(resolved: ResolvedExamSession): string {
  return resolved.isPlanningAnchor
    ? 'Juin 2027 (jour officiel non communiqué — repère de planification : 1er juin)'
    : '8 janvier 2027';
}

/** Libellé court de la session visée, pour les pilules et en-têtes compacts. */
export function examSessionShortLabel(resolved: ResolvedExamSession): string {
  return resolved.isPlanningAnchor ? 'Juin 2027 (repère : 1er juin)' : '8 janvier 2027';
}

/** Vocabulaire unique de la phase, affiché partout (mission, plan, panneau). */
export function examPhaseLabel(phase: ExamPhase | null): string | null {
  if (phase === 'consolider') return 'Consolider';
  if (phase === 'simulations') return 'Simulations';
  return null;
}

// ---------------------------------------------------------------------------
// Contexte d'examen unifié (chantier « date et phase unifiées », audit du
// 2026-12-28) : LA source unique consommée par le header, l'accueil, le
// plan hebdomadaire, le dashboard, la mission et l'écran de sortie. À
// partir de la session résolue, ce module — et lui seul — calcule
// l'écart signé, la phase canonique (Consolider / Simulations, bascule
// J-7) et l'intensité du plan hebdomadaire. Aucune autre surface ne doit
// recalculer une date ou une phase : la contradiction historique
// (mission « Consolider » servant une leçon nouvelle pendant que le plan
// hebdomadaire affichait « affutage — aucune notion nouvelle » à J-11)
// venait de trois calculs indépendants.
// ---------------------------------------------------------------------------

/**
 * Intensité du plan hebdomadaire, dérivée du MÊME écart signé que la
 * phase canonique. La règle « aucune notion nouvelle » (intensité
 * `affutage`) ne s'applique QUE dans la fenêtre Simulations (J-7 → J-0) :
 * tant que la phase est Consolider, le plan autorise les notions
 * nouvelles, exactement comme la mission.
 */
export type ExamPlanPhase = 'lointaine' | 'intermediaire' | 'proche' | 'affutage';

/** Plafonds de charge hebdomadaire du plan (minutes), par intensité. */
export const EXAM_PLAN_PLAFONDS: Record<ExamPlanPhase, number> = {
  lointaine: 240,
  intermediaire: 360,
  proche: 480,
  affutage: 360,
};

export function planPhaseForSignedDays(signedDays: number | null): ExamPlanPhase {
  if (signedDays === null || signedDays < 0) return 'affutage';
  if (signedDays <= 7) return 'affutage';
  if (signedDays <= 60) return 'proche';
  if (signedDays <= 120) return 'intermediaire';
  return 'lointaine';
}

export type ExamContext = ResolvedExamSession & {
  /** Écart calendaire signé (jours Paris) jusqu'à la date effective. */
  signedDays: number | null;
  /** Phase canonique unique : Consolider / Simulations / aucune. */
  phase: ExamPhase | null;
  /** Libellé de la phase canonique (« Consolider » / « Simulations »). */
  phaseLabel: string | null;
  /** Intensité du plan hebdomadaire, dérivée de la même phase. */
  planPhase: ExamPlanPhase;
  /** Plafond hebdomadaire du plan (minutes) pour cette intensité. */
  planPlafondMinutes: number;
  /** Libellé court de la session (pilules, en-têtes). */
  shortLabel: string;
  /** Libellé complet de la session (mentions « repère » incluses). */
  displayLabel: string;
};

/** Contexte complet à partir d'une session déjà résolue. */
export function examContextForResolved(
  resolved: ResolvedExamSession,
  today: Date,
): ExamContext {
  const signedDays = getSignedDaysUntilExam(today, resolved.effectiveDate);
  const phase = examPhaseFromSignedDays(signedDays);
  const planPhase = planPhaseForSignedDays(signedDays);
  return {
    ...resolved,
    signedDays,
    phase,
    phaseLabel: examPhaseLabel(phase),
    planPhase,
    planPlafondMinutes: EXAM_PLAN_PLAFONDS[planPhase],
    shortLabel: examSessionShortLabel(resolved),
    displayLabel: examSessionDisplayLabel(resolved),
  };
}

/** Contexte complet à partir du choix explicite (ou de son absence). */
export function getExamContext(choice: ExamSessionId | null, today: Date): ExamContext {
  return examContextForResolved(resolveExamSession(choice, today), today);
}

const longDayFormatter = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** « vendredi 8 janvier 2027 » depuis un jour Paris (`YYYY-MM-DD`). */
export function formatParisDayLong(parisDay: ParisDayId): string {
  return longDayFormatter.format(new Date(`${parisDay}T12:00:00Z`));
}

// ---------------------------------------------------------------------------
// Persistance locale (parse / serialize purs — l'accès localStorage vit
// dans les composants client).
// ---------------------------------------------------------------------------

export const EXAM_SESSION_STORAGE_KEY = 'examenopj:exam-session-v1';

/** Valeur stockée → choix explicite ; toute valeur invalide vaut `null`. */
export function parseExamSessionChoice(raw: string | null | undefined): ExamSessionId | null {
  return isExamSessionId(raw) ? raw : null;
}

export function serializeExamSessionChoice(choice: ExamSessionId): string {
  return choice;
}
