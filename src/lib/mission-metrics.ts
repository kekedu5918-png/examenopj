/**
 * Mesures de la boucle de mission (plan « Duolingo / Apple », Lot 0).
 *
 * Agrégats purs calculés depuis le journal d'activité serveur
 * (`activity_journal`) — la source qui existe pour TOUS les comptes,
 * consentement analytics ou non. Ils répondent aux questions du plan :
 * les candidats sont-ils actifs, reviennent-ils à J+1 et à J+7, les
 * quêtes de mission se terminent-elles ?
 *
 * Discipline : activité RÉELLE uniquement (les réservations de quota
 * historiques du journal sont exclues, comme partout ailleurs), jours
 * Europe/Paris tels qu'écrits dans le journal, aucune extrapolation :
 * un taux n'est calculé que sur les couples (utilisateur, jour) dont
 * l'horizon d'observation est entièrement dans le passé.
 */

import {
  addDaysToDayId,
  diffDayIds,
  isQuotaReservationJournalRow,
  type ParisDayId,
} from './habit';

export type MissionMetricsJournalRow = {
  user_id: string;
  paris_day: string;
  kind: string;
  source_ref?: string | null;
  idempotency_key?: string | null;
};

export type ReturnRate = {
  /** Couples (utilisateur, jour actif) dont l'horizon est observable. */
  eligible: number;
  /** Parmi eux, ceux revenus actifs à l'horizon. */
  returned: number;
  /** `null` quand rien n'est éligible — jamais un 0 % fabriqué. */
  rate: number | null;
};

export type MissionMetrics = {
  /** Fenêtre couverte par les lignes fournies (jours Paris, bornes incluses). */
  window: { from: ParisDayId; to: ParisDayId } | null;
  activeUsersPerDay: { parisDay: ParisDayId; users: number }[];
  distinctActiveUsers: number;
  /** Entrées journal `mission_quest_completed` (activité réelle). */
  questCompletions: number;
  /** Jours distincts avec au moins une quête de mission terminée. */
  questCompletionDays: number;
  returnsJ1: ReturnRate;
  returnsJ7: ReturnRate;
};

function rate(eligible: number, returned: number): ReturnRate {
  return { eligible, returned, rate: eligible > 0 ? returned / eligible : null };
}

export function computeMissionMetrics(
  rows: readonly MissionMetricsJournalRow[],
  today: ParisDayId,
): MissionMetrics {
  const real = rows.filter((r) => !isQuotaReservationJournalRow(r));

  // Jours actifs par utilisateur.
  const daysByUser = new Map<string, Set<ParisDayId>>();
  const usersByDay = new Map<ParisDayId, Set<string>>();
  let questCompletions = 0;
  const questDays = new Set<ParisDayId>();

  for (const row of real) {
    const day = row.paris_day as ParisDayId;
    if (!daysByUser.has(row.user_id)) daysByUser.set(row.user_id, new Set());
    daysByUser.get(row.user_id)!.add(day);
    if (!usersByDay.has(day)) usersByDay.set(day, new Set());
    usersByDay.get(day)!.add(row.user_id);
    if (row.kind === 'mission_quest_completed') {
      questCompletions += 1;
      questDays.add(day);
    }
  }

  const sortedDays = [...usersByDay.keys()].sort();
  const activeUsersPerDay = sortedDays.map((parisDay) => ({
    parisDay,
    users: usersByDay.get(parisDay)!.size,
  }));

  // Retours : pour chaque jour actif d'un utilisateur, l'horizon
  // (J+1 / J+7) n'est éligible que s'il est entièrement observable
  // (jour + horizon ≤ aujourd'hui).
  const returns = (horizon: number): ReturnRate => {
    let eligible = 0;
    let returned = 0;
    for (const days of daysByUser.values()) {
      for (const day of days) {
        const target = addDaysToDayId(day, horizon);
        if (diffDayIds(target, today) < 0) continue; // horizon pas encore observable
        eligible += 1;
        if (days.has(target)) returned += 1;
      }
    }
    return rate(eligible, returned);
  };

  return {
    window:
      sortedDays.length > 0
        ? { from: sortedDays[0], to: sortedDays[sortedDays.length - 1] }
        : null,
    activeUsersPerDay,
    distinctActiveUsers: daysByUser.size,
    questCompletions,
    questCompletionDays: questDays.size,
    returnsJ1: returns(1),
    returnsJ7: returns(7),
  };
}
