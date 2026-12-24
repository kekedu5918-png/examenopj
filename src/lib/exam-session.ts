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
