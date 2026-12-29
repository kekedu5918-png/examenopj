import { describe, expect, it } from 'vitest';

import { computeMissionMetrics, type MissionMetricsJournalRow } from './mission-metrics';

const row = (
  user_id: string,
  paris_day: string,
  kind = 'quiz_session',
  extra: Partial<MissionMetricsJournalRow> = {},
): MissionMetricsJournalRow => ({ user_id, paris_day, kind, source_ref: 's1', idempotency_key: 'k1', ...extra });

describe('computeMissionMetrics', () => {
  it('journal vide : fenêtre nulle, taux nuls — jamais de 0 % fabriqué', () => {
    const m = computeMissionMetrics([], '2026-12-29');
    expect(m.window).toBeNull();
    expect(m.distinctActiveUsers).toBe(0);
    expect(m.returnsJ1).toEqual({ eligible: 0, returned: 0, rate: null });
    expect(m.returnsJ7.rate).toBeNull();
  });

  it('utilisateurs actifs par jour et distincts, réservations quota exclues', () => {
    const m = computeMissionMetrics(
      [
        row('u1', '2026-12-27'),
        row('u1', '2026-12-27', 'flashcard_review'),
        row('u2', '2026-12-27'),
        row('u1', '2026-12-28'),
        // Réservation de quota historique : pas une activité réelle.
        row('u3', '2026-12-28', 'quiz_session', { source_ref: 'quota:abc', idempotency_key: 'quota:abc' }),
      ],
      '2026-12-29',
    );
    expect(m.distinctActiveUsers).toBe(2);
    expect(m.activeUsersPerDay).toEqual([
      { parisDay: '2026-12-27', users: 2 },
      { parisDay: '2026-12-28', users: 1 },
    ]);
    expect(m.window).toEqual({ from: '2026-12-27', to: '2026-12-28' });
  });

  it('retour J+1 : seuls les horizons entièrement observables sont éligibles', () => {
    // Aujourd'hui = 2026-12-29. u1 actif les 27, 28 et 29 : retours
    // J+1 du 27→28 et du 28→29 ; le 29 a pour horizon le 30, non
    // observable → non éligible. u2 actif le 27 seulement (retour non).
    const m = computeMissionMetrics(
      [row('u1', '2026-12-27'), row('u1', '2026-12-28'), row('u1', '2026-12-29'), row('u2', '2026-12-27')],
      '2026-12-29',
    );
    expect(m.returnsJ1.eligible).toBe(3);
    expect(m.returnsJ1.returned).toBe(2);
    expect(m.returnsJ1.rate).toBeCloseTo(2 / 3);
  });

  it('retour J+7 : horizon d’une semaine, même discipline', () => {
    const m = computeMissionMetrics(
      [row('u1', '2026-12-20'), row('u1', '2026-12-27'), row('u2', '2026-12-20')],
      '2026-12-29',
    );
    expect(m.returnsJ7.eligible).toBe(2);
    expect(m.returnsJ7.returned).toBe(1);
    expect(m.returnsJ7.rate).toBe(0.5);
  });

  it('complétions de quêtes comptées à part, par jour distinct', () => {
    const m = computeMissionMetrics(
      [
        row('u1', '2026-12-28', 'mission_quest_completed'),
        row('u1', '2026-12-28', 'mission_quest_completed'),
        row('u2', '2026-12-29', 'mission_quest_completed'),
        row('u1', '2026-12-28', 'quiz_session'),
      ],
      '2026-12-29',
    );
    expect(m.questCompletions).toBe(3);
    expect(m.questCompletionDays).toBe(2);
  });
});
