import { describe, expect, it } from 'vitest';

import {
  applySessionOutcomes,
  computeRetestMetrics,
  emptyRetestLedger,
  type RetestOutcome,
} from './retest';

const fail = (itemKey: string, extra: Partial<RetestOutcome> = {}): RetestOutcome => ({
  itemKey,
  source: 'quiz',
  pointKey: 'quiz-theme:7',
  pointLabel: 'la garde à vue',
  label: `Question ${itemKey}`,
  themeLabel: 'Garde à vue',
  ok: false,
  ...extra,
});
const pass = (itemKey: string, extra: Partial<RetestOutcome> = {}): RetestOutcome => ({
  ...fail(itemKey, extra),
  ok: true,
});

describe('applySessionOutcomes — marquage « à re-tester »', () => {
  it('une erreur de session est marquée « à re-tester », jamais « corrigée » à chaud', () => {
    const { ledger, marked, resolved } = applySessionOutcomes(emptyRetestLedger(), {
      sessionId: 's1',
      day: '2026-12-20',
      outcomes: [fail('q1')],
    });
    expect(marked).toHaveLength(1);
    expect(resolved).toHaveLength(0);
    expect(ledger.records[0].status).toBe('a-retester');
    expect(ledger.records[0].resolvedDay).toBeNull();
    expect(ledger.records[0].markedDay).toBe('2026-12-20');
  });

  it('réussite dans la MÊME session que l’échec : pas de correction', () => {
    const first = applySessionOutcomes(emptyRetestLedger(), {
      sessionId: 's1',
      day: '2026-12-20',
      outcomes: [fail('q1'), pass('q1')],
    });
    expect(first.ledger.records[0].status).toBe('a-retester');
    expect(first.resolved).toHaveLength(0);
  });

  it('réussite le même JOUR dans une session ultérieure : pas de correction', () => {
    const first = applySessionOutcomes(emptyRetestLedger(), {
      sessionId: 's1',
      day: '2026-12-20',
      outcomes: [fail('q1')],
    });
    const second = applySessionOutcomes(first.ledger, {
      sessionId: 's2',
      day: '2026-12-20',
      outcomes: [pass('q1')],
    });
    expect(second.ledger.records[0].status).toBe('a-retester');
    expect(second.resolved).toHaveLength(0);
    expect(second.stillPending).toHaveLength(1);
  });

  it('re-test réussi à J+1 sans aide : « corrigée »', () => {
    const first = applySessionOutcomes(emptyRetestLedger(), {
      sessionId: 's1',
      day: '2026-12-20',
      outcomes: [fail('q1')],
    });
    const second = applySessionOutcomes(first.ledger, {
      sessionId: 's2',
      day: '2026-12-21',
      outcomes: [pass('q1')],
    });
    expect(second.resolved).toHaveLength(1);
    expect(second.ledger.records[0].status).toBe('corrigee');
    expect(second.ledger.records[0].resolvedDay).toBe('2026-12-21');
  });

  it('re-test réussi à J+3 : « corrigée » aussi', () => {
    const first = applySessionOutcomes(emptyRetestLedger(), {
      sessionId: 's1',
      day: '2026-12-20',
      outcomes: [fail('q1')],
    });
    const second = applySessionOutcomes(first.ledger, {
      sessionId: 's2',
      day: '2026-12-23',
      outcomes: [pass('q1')],
    });
    expect(second.ledger.records[0].status).toBe('corrigee');
  });

  it('re-test ÉCHOUÉ à J+1 : reste « à re-tester », fenêtre réancrée sur le nouvel échec', () => {
    const first = applySessionOutcomes(emptyRetestLedger(), {
      sessionId: 's1',
      day: '2026-12-20',
      outcomes: [fail('q1')],
    });
    const second = applySessionOutcomes(first.ledger, {
      sessionId: 's2',
      day: '2026-12-21',
      outcomes: [fail('q1')],
    });
    expect(second.ledger.records[0].status).toBe('a-retester');
    expect(second.ledger.records[0].markedDay).toBe('2026-12-21');
    // Une réussite le jour même du nouvel échec ne corrige toujours pas.
    const third = applySessionOutcomes(second.ledger, {
      sessionId: 's3',
      day: '2026-12-21',
      outcomes: [pass('q1')],
    });
    expect(third.ledger.records[0].status).toBe('a-retester');
    const fourth = applySessionOutcomes(third.ledger, {
      sessionId: 's4',
      day: '2026-12-22',
      outcomes: [pass('q1')],
    });
    expect(fourth.ledger.records[0].status).toBe('corrigee');
  });

  it('réussite AVEC aide à J+1 : pas de correction', () => {
    const first = applySessionOutcomes(emptyRetestLedger(), {
      sessionId: 's1',
      day: '2026-12-20',
      outcomes: [fail('q1')],
    });
    const second = applySessionOutcomes(first.ledger, {
      sessionId: 's2',
      day: '2026-12-21',
      outcomes: [pass('q1', { aided: true })],
    });
    expect(second.ledger.records[0].status).toBe('a-retester');
  });

  it('idempotence : la même session rejouée n’a aucun effet', () => {
    const first = applySessionOutcomes(emptyRetestLedger(), {
      sessionId: 's1',
      day: '2026-12-20',
      outcomes: [fail('q1')],
    });
    const replay = applySessionOutcomes(first.ledger, {
      sessionId: 's1',
      day: '2026-12-20',
      outcomes: [fail('q1')],
    });
    expect(replay.marked).toHaveLength(0);
    expect(replay.ledger.records[0].errorEvents).toHaveLength(1);
  });

  it('un item « corrigée » qui échoue à nouveau redevient « à re-tester »', () => {
    const s1 = applySessionOutcomes(emptyRetestLedger(), {
      sessionId: 's1',
      day: '2026-12-20',
      outcomes: [fail('q1')],
    });
    const s2 = applySessionOutcomes(s1.ledger, {
      sessionId: 's2',
      day: '2026-12-21',
      outcomes: [pass('q1')],
    });
    expect(s2.ledger.records[0].status).toBe('corrigee');
    const s3 = applySessionOutcomes(s2.ledger, {
      sessionId: 's3',
      day: '2026-12-25',
      outcomes: [fail('q1')],
    });
    expect(s3.ledger.records[0].status).toBe('a-retester');
    expect(s3.ledger.records[0].resolvedDay).toBeNull();
  });
});

describe('computeRetestMetrics — taux de réussite au re-test J+1/J+3', () => {
  it('aucun re-test éligible : taux null, jamais inventé', () => {
    const { ledger } = applySessionOutcomes(emptyRetestLedger(), {
      sessionId: 's1',
      day: '2026-12-20',
      outcomes: [fail('q1')],
    });
    const metrics = computeRetestMetrics(ledger);
    expect(metrics.pendingCount).toBe(1);
    expect(metrics.retestSuccessRateJ1J3).toBeNull();
  });

  it('1 corrigée au premier re-test J+1, 1 échouée au premier re-test J+2 : taux 0,5', () => {
    let ledger = applySessionOutcomes(emptyRetestLedger(), {
      sessionId: 's1',
      day: '2026-12-20',
      outcomes: [fail('q1'), fail('q2')],
    }).ledger;
    ledger = applySessionOutcomes(ledger, {
      sessionId: 's2',
      day: '2026-12-21',
      outcomes: [pass('q1')],
    }).ledger;
    ledger = applySessionOutcomes(ledger, {
      sessionId: 's3',
      day: '2026-12-22',
      outcomes: [fail('q2')],
    }).ledger;
    const metrics = computeRetestMetrics(ledger);
    expect(metrics.retestedInWindow).toBe(2);
    expect(metrics.correctedAtFirstWindowRetest).toBe(1);
    expect(metrics.retestSuccessRateJ1J3).toBe(0.5);
    expect(metrics.correctedCount).toBe(1);
  });

  it('un premier re-test à J+5 ne compte pas dans la fenêtre J+1/J+3', () => {
    let ledger = applySessionOutcomes(emptyRetestLedger(), {
      sessionId: 's1',
      day: '2026-12-20',
      outcomes: [fail('q1')],
    }).ledger;
    ledger = applySessionOutcomes(ledger, {
      sessionId: 's2',
      day: '2026-12-25',
      outcomes: [pass('q1')],
    }).ledger;
    const metrics = computeRetestMetrics(ledger);
    expect(metrics.correctedCount).toBe(1);
    expect(metrics.retestedInWindow).toBe(0);
    expect(metrics.retestSuccessRateJ1J3).toBeNull();
  });
});
