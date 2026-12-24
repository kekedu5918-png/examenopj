import { diffDayIds, type ParisDayId } from './habit';
import {
  type AcceptedTomorrowSession,
  type RetestLedger,
  type RetestRecord,
  type RetestRefusal,
  tomorrowOf,
} from './retest';

/**
 * Session de demain en un tap, fondée sur preuve (lot « plan sincère »,
 * chantier 2).
 *
 * Déclenchement STRICT, sans assouplissement : un point ne devient
 * éligible que si le registre des erreurs (`retest.ts`) montre au moins
 * 2 erreurs sur ce même point, commises dans au moins 2 sessions
 * DISTINCTES, sur les 14 derniers jours (jour Paris, fenêtre inclusive
 * [aujourd'hui − 13, aujourd'hui]). En dessous, rien n'est proposé.
 *
 * La proposition affiche toujours sa justification chiffrée exacte.
 * L'acceptation insère la session ciblée dans la mission du lendemain à
 * budget fermé (voir `applyTargetedSessionToMission` dans `mission.ts`) :
 * elle remplace un bloc, ne s'additionne jamais, et ne peut pas évincer
 * les cartes SM-2 dues. Aucune heure n'est imposée : la session acceptée
 * apparaît comme un repère dans la mission du lendemain, comme la carte
 * « Demain » du dashboard.
 *
 * Refus sans pénalité : le point n'est plus reproposé pendant
 * 7 jours (jour Paris du refus + 6 jours suivants).
 */

export const ELIGIBILITY_WINDOW_DAYS = 14;
export const ELIGIBILITY_MIN_ERRORS = 2;
export const ELIGIBILITY_MIN_SESSIONS = 2;
export const REFUSAL_SUPPRESSION_DAYS = 7;

export type TomorrowCandidate = {
  pointKey: string;
  pointLabel: string;
  /** Erreurs comptées dans la fenêtre (sessions distinctes ou non). */
  errorCount: number;
  /** Sessions distinctes ayant produit ces erreurs, dans la fenêtre. */
  sessionCount: number;
  /** Justification chiffrée, affichée telle quelle dans la proposition. */
  justification: string;
  href: string;
  /** Jour de la dernière erreur dans la fenêtre (départage). */
  lastErrorDay: ParisDayId;
};

/** Lien de la session ciblée, déduit du point (mécanismes existants). */
export function targetedSessionHref(pointKey: string): string {
  if (pointKey.startsWith('quiz-theme:')) {
    const numero = pointKey.slice('quiz-theme:'.length);
    return `/entrainement/quiz?mode=module&f=${numero}`;
  }
  if (pointKey.startsWith('card-theme:')) return '/entrainement/flashcards';
  if (pointKey.startsWith('par-coeur:')) return '/infractions?vue=mot-pour-mot';
  return '/entrainement/quiz';
}

/**
 * Barème E2 et justifications (lot 6 du plan « parcours candidat ») :
 * aucun point du registre ne relève aujourd'hui d'une épreuve — les
 * `pointKey` sont préfixés `quiz-theme:`, `card-theme:` ou `par-coeur:`
 * (et `theme:` côté bilan), et l'examen blanc ne produit aucun outcome
 * de re-test. La justification ci-dessous ne cite donc aucun poste du
 * barème E2 (articulation / PV / rapport), et aucun rattachement n'est
 * inventé pour l'y brancher. Si un point « épreuve » apparaît un jour,
 * sa justification devra nommer le poste suivi de l'étiquette
 * « barème du site — reconstruit » — jamais un chiffre de barème seul.
 * Garde-fou automatisé : `bareme-e2-justifications.test.ts`.
 */
export function justificationFor(pointLabel: string, errorCount: number, sessionCount: number): string {
  return `${errorCount} erreur${errorCount > 1 ? 's' : ''} sur ${pointLabel}, en ${sessionCount} session${sessionCount > 1 ? 's' : ''} sur ${ELIGIBILITY_WINDOW_DAYS} jours`;
}

/** Vrai si le refus de ce point est encore actif au jour donné. */
export function isRefusalActive(
  refusals: readonly RetestRefusal[],
  pointKey: string,
  today: ParisDayId,
): boolean {
  return refusals.some(
    (r) => r.pointKey === pointKey && diffDayIds(r.refusedDay, today) < REFUSAL_SUPPRESSION_DAYS,
  );
}

/**
 * Point éligible à une session ciblée demain, ou `null`.
 * Choix déterministe : le plus d'erreurs, puis le plus de sessions, puis
 * l'erreur la plus récente ; égalité parfaite → le premier pointKey par
 * ordre alphabétique (stable, pas d'arbitraire d'itération).
 */
export function findTomorrowCandidate(
  records: readonly RetestRecord[],
  refusals: readonly RetestRefusal[],
  today: ParisDayId,
): TomorrowCandidate | null {
  const byPoint = new Map<
    string,
    { pointLabel: string; events: { day: ParisDayId; sessionId: string }[] }
  >();
  for (const record of records) {
    for (const event of record.errorEvents) {
      const age = diffDayIds(event.day, today);
      if (age < 0 || age >= ELIGIBILITY_WINDOW_DAYS) continue;
      const entry = byPoint.get(record.pointKey) ?? { pointLabel: record.pointLabel, events: [] };
      entry.events.push(event);
      byPoint.set(record.pointKey, entry);
    }
  }
  let best: TomorrowCandidate | null = null;
  for (const [pointKey, { pointLabel, events }] of byPoint) {
    const errorCount = events.length;
    const sessionCount = new Set(events.map((e) => e.sessionId)).size;
    if (errorCount < ELIGIBILITY_MIN_ERRORS || sessionCount < ELIGIBILITY_MIN_SESSIONS) continue;
    if (isRefusalActive(refusals, pointKey, today)) continue;
    const lastErrorDay = events.map((e) => e.day).sort((a, b) => diffDayIds(a, b))[0];
    const candidate: TomorrowCandidate = {
      pointKey,
      pointLabel,
      errorCount,
      sessionCount,
      justification: justificationFor(pointLabel, errorCount, sessionCount),
      href: targetedSessionHref(pointKey),
      lastErrorDay,
    };
    if (
      !best ||
      candidate.errorCount > best.errorCount ||
      (candidate.errorCount === best.errorCount && candidate.sessionCount > best.sessionCount) ||
      (candidate.errorCount === best.errorCount &&
        candidate.sessionCount === best.sessionCount &&
        diffDayIds(best.lastErrorDay, candidate.lastErrorDay) > 0) ||
      (candidate.errorCount === best.errorCount &&
        candidate.sessionCount === best.sessionCount &&
        candidate.lastErrorDay === best.lastErrorDay &&
        candidate.pointKey < best.pointKey)
    ) {
      best = candidate;
    }
  }
  return best;
}

/** Acceptation en un tap : la session visera la mission de demain. */
export function acceptTomorrowSession(
  ledger: RetestLedger,
  candidate: TomorrowCandidate,
  today: ParisDayId,
): RetestLedger {
  const accepted: AcceptedTomorrowSession = {
    pointKey: candidate.pointKey,
    pointLabel: candidate.pointLabel,
    href: candidate.href,
    justification: candidate.justification,
    errorCount: candidate.errorCount,
    sessionCount: candidate.sessionCount,
    acceptedDay: today,
    targetDay: tomorrowOf(today),
  };
  return {
    ...ledger,
    accepted,
    acceptances: [
      ...ledger.acceptances,
      { pointKey: candidate.pointKey, acceptedDay: today, targetDay: accepted.targetDay },
    ].slice(-100),
  };
}

/** Refus en un tap : sans pénalité, suppression de 7 jours pour ce point. */
export function refuseTomorrowSession(
  ledger: RetestLedger,
  pointKey: string,
  today: ParisDayId,
): RetestLedger {
  const refusals = [
    ...ledger.refusals.filter((r) => r.pointKey !== pointKey),
    { pointKey, refusedDay: today },
  ];
  return { ...ledger, refusals };
}

/** Enregistre qu'une proposition a été affichée (dénominateur des taux). */
export function recordTomorrowProposal(
  ledger: RetestLedger,
  pointKey: string,
  day: ParisDayId,
): RetestLedger {
  if (ledger.proposals.some((p) => p.pointKey === pointKey && p.day === day)) return ledger;
  return { ...ledger, proposals: [...ledger.proposals, { pointKey, day }].slice(-100) };
}

/** Nombre de résultats (échecs ou re-tests) enregistrés sur un point un jour donné. */
export function countPointOutcomesOnDay(
  records: readonly RetestRecord[],
  pointKey: string,
  day: ParisDayId,
): number {
  let count = 0;
  for (const record of records) {
    if (record.pointKey !== pointKey) continue;
    count += record.errorEvents.filter((e) => e.day === day).length;
    count += record.retestEvents.filter((e) => e.day === day).length;
  }
  return count;
}

/**
 * Mesures du chantier 2, calculables depuis le registre persisté :
 * - taux d'acceptation = sessions acceptées / propositions affichées
 *   (chaque acceptation suppose une proposition ; on compte les
 *   propositions enregistrées par `recordTomorrowProposal`) ;
 * - réalisation le lendemain = la session acceptée a produit au moins
 *   un résultat enregistré sur le point au jour cible (le registre ne
 *   voit que les items déjà suivis — c'est exactement le périmètre de
 *   la session ciblée, qui re-teste les erreurs du point) ;
 * - évolution des erreurs répétées = nombre d'événements d'erreur sur
 *   le point avant / après le jour cible, lisible dans `errorEvents`.
 * Les événements PostHog `tomorrow_session_*` donnent la même lecture
 * côté analytics, après consentement.
 */
export function computeTomorrowMetrics(
  ledger: RetestLedger,
  today: ParisDayId,
): {
  proposalsShown: number;
  acceptedCount: number;
  acceptanceRate: number | null;
  realized: boolean | null;
} {
  const proposalsShown = ledger.proposals.length;
  const acceptedCount = ledger.acceptances.length;
  let realized: boolean | null = null;
  const lastDueAcceptance = [...ledger.acceptances]
    .reverse()
    .find((a) => diffDayIds(a.targetDay, today) >= 0);
  if (lastDueAcceptance) {
    realized =
      countPointOutcomesOnDay(ledger.records, lastDueAcceptance.pointKey, lastDueAcceptance.targetDay) >
      0;
  }
  return {
    proposalsShown,
    acceptedCount,
    acceptanceRate: proposalsShown > 0 ? acceptedCount / proposalsShown : null,
    realized,
  };
}
