import { describe, expect, it } from 'vitest';

import { applyTargetedSessionToMission, buildDailyMission, type DailyMissionInput } from './mission';
import {
  applySessionOutcomes,
  emptyRetestLedger,
  type RetestLedger,
  type RetestOutcome,
  type RetestRecord,
} from './retest';
import {
  acceptTomorrowSession,
  computeTomorrowMetrics,
  findTomorrowCandidate,
  isRefusalActive,
  recordTomorrowProposal,
  refuseTomorrowSession,
} from './tomorrow-session';

const TODAY = '2026-12-23';

function recordWithErrors(
  pointKey: string,
  pointLabel: string,
  events: { day: string; sessionId: string }[],
  itemKey = `item-${pointKey}`,
): RetestRecord {
  return {
    itemKey,
    source: 'quiz',
    pointKey,
    pointLabel,
    label: 'Question',
    themeLabel: pointLabel,
    status: 'a-retester',
    markedDay: events[events.length - 1].day,
    markedSessionId: events[events.length - 1].sessionId,
    resolvedDay: null,
    errorEvents: events,
    retestEvents: [],
  };
}

const GAV = 'quiz-theme:7';
const GAV_LABEL = 'les délais de prolongation de la GAV';

describe('findTomorrowCandidate — déclenchement strict', () => {
  it('1 seule erreur → rien', () => {
    const records = [recordWithErrors(GAV, GAV_LABEL, [{ day: '2026-12-22', sessionId: 's1' }])];
    expect(findTomorrowCandidate(records, [], TODAY)).toBeNull();
  });

  it('2 erreurs dans la MÊME session → rien', () => {
    const records = [
      recordWithErrors(GAV, GAV_LABEL, [{ day: '2026-12-22', sessionId: 's1' }], 'q1'),
      recordWithErrors(GAV, GAV_LABEL, [{ day: '2026-12-22', sessionId: 's1' }], 'q2'),
    ];
    expect(findTomorrowCandidate(records, [], TODAY)).toBeNull();
  });

  it('2 erreurs, 2 sessions, mais la première il y a plus de 14 jours → rien', () => {
    const records = [
      recordWithErrors(
        GAV,
        GAV_LABEL,
        [
          { day: '2026-12-08', sessionId: 's1' },
          { day: '2026-12-22', sessionId: 's2' },
        ],
        'q1',
      ),
    ];
    expect(findTomorrowCandidate(records, [], TODAY)).toBeNull();
  });

  it('2 erreurs, 2 sessions, dans les 14 jours → éligible, justification chiffrée exacte', () => {
    const records = [
      recordWithErrors(
        GAV,
        GAV_LABEL,
        [
          { day: '2026-12-15', sessionId: 's1' },
          { day: '2026-12-22', sessionId: 's2' },
        ],
        'q1',
      ),
      recordWithErrors(GAV, GAV_LABEL, [{ day: '2026-12-22', sessionId: 's2' }], 'q2'),
    ];
    const candidate = findTomorrowCandidate(records, [], TODAY);
    expect(candidate).not.toBeNull();
    expect(candidate?.errorCount).toBe(3);
    expect(candidate?.sessionCount).toBe(2);
    expect(candidate?.justification).toBe(
      '3 erreurs sur les délais de prolongation de la GAV, en 2 sessions sur 14 jours',
    );
    expect(candidate?.href).toBe('/entrainement/quiz?mode=module&f=7');
  });

  it('borne de fenêtre : erreur à J−13 compte, erreur à J−14 ne compte pas', () => {
    const inWindow = [
      recordWithErrors(
        GAV,
        GAV_LABEL,
        [
          { day: '2026-12-10', sessionId: 's1' },
          { day: '2026-12-22', sessionId: 's2' },
        ],
        'q1',
      ),
    ];
    expect(findTomorrowCandidate(inWindow, [], TODAY)).not.toBeNull();
    const outWindow = [
      recordWithErrors(
        GAV,
        GAV_LABEL,
        [
          { day: '2026-12-09', sessionId: 's1' },
          { day: '2026-12-22', sessionId: 's2' },
        ],
        'q1',
      ),
    ];
    expect(findTomorrowCandidate(outWindow, [], TODAY)).toBeNull();
  });

  it('refus actif (moins de 7 jours) → le point n’est pas reproposé', () => {
    const records = [
      recordWithErrors(
        GAV,
        GAV_LABEL,
        [
          { day: '2026-12-15', sessionId: 's1' },
          { day: '2026-12-22', sessionId: 's2' },
        ],
        'q1',
      ),
      recordWithErrors(GAV, GAV_LABEL, [{ day: '2026-12-22', sessionId: 's2' }], 'q2'),
    ];
    const refusals = [{ pointKey: GAV, refusedDay: '2026-12-20' }];
    expect(findTomorrowCandidate(records, refusals, TODAY)).toBeNull();
    expect(isRefusalActive(refusals, GAV, '2026-12-26')).toBe(true);
    expect(isRefusalActive(refusals, GAV, '2026-12-27')).toBe(false);
    // Au 7e jour après le refus, le point redevient proposable.
    expect(findTomorrowCandidate(records, refusals, '2026-12-27')).not.toBeNull();
  });
});

describe('acceptation / refus — registre', () => {
  it('acceptation : cible = demain, aucune heure, historique conservé', () => {
    const records = [
      recordWithErrors(
        GAV,
        GAV_LABEL,
        [
          { day: '2026-12-15', sessionId: 's1' },
          { day: '2026-12-22', sessionId: 's2' },
        ],
        'q1',
      ),
      recordWithErrors(GAV, GAV_LABEL, [{ day: '2026-12-22', sessionId: 's2' }], 'q2'),
    ];
    const candidate = findTomorrowCandidate(records, [], TODAY)!;
    const ledger = acceptTomorrowSession(
      { ...emptyRetestLedger(), records },
      candidate,
      TODAY,
    );
    expect(ledger.accepted?.targetDay).toBe('2026-12-24');
    expect(ledger.accepted?.pointKey).toBe(GAV);
    expect(ledger.acceptances).toHaveLength(1);
  });

  it('refus : suppression de 7 jours enregistrée, sans autre pénalité', () => {
    const ledger = refuseTomorrowSession(emptyRetestLedger(), GAV, TODAY);
    expect(ledger.refusals).toEqual([{ pointKey: GAV, refusedDay: TODAY }]);
    expect(ledger.accepted).toBeNull();
    expect(ledger.records).toHaveLength(0);
  });

  it('mesures : taux d’acceptation et réalisation du lendemain depuis le registre', () => {
    let ledger: RetestLedger = { ...emptyRetestLedger() };
    const candidate = {
      pointKey: GAV,
      pointLabel: GAV_LABEL,
      errorCount: 2,
      sessionCount: 2,
      justification: '2 erreurs sur les délais de prolongation de la GAV, en 2 sessions sur 14 jours',
      href: '/entrainement/quiz?mode=module&f=7',
      lastErrorDay: '2026-12-22',
    };
    ledger = recordTomorrowProposal(ledger, GAV, TODAY);
    ledger = recordTomorrowProposal(ledger, GAV, TODAY); // dédupliquée
    ledger = acceptTomorrowSession(ledger, candidate, TODAY);
    let metrics = computeTomorrowMetrics(ledger, '2026-12-24');
    expect(metrics.proposalsShown).toBe(1);
    expect(metrics.acceptanceRate).toBe(1);
    expect(metrics.realized).toBe(false);
    // Le lendemain, une session sur le point enregistre des résultats.
    const outcome: RetestOutcome = {
      itemKey: 'q1',
      source: 'quiz',
      pointKey: GAV,
      pointLabel: GAV_LABEL,
      label: 'Question q1',
      themeLabel: 'Garde à vue',
      ok: true,
    };
    ledger = applySessionOutcomes(ledger, {
      sessionId: 's-next',
      day: '2026-12-24',
      outcomes: [outcome],
    }).ledger;
    metrics = computeTomorrowMetrics(ledger, '2026-12-24');
    expect(metrics.realized).toBe(false); // q1 n’était pas suivie : rien à mesurer
    const failOutcome: RetestOutcome = { ...outcome, ok: false };
    ledger = applySessionOutcomes(
      {
        ...ledger,
        records: [
          recordWithErrors(GAV, GAV_LABEL, [{ day: '2026-12-22', sessionId: 's2' }], 'q1'),
        ],
      },
      { sessionId: 's-next-2', day: '2026-12-24', outcomes: [failOutcome] },
    ).ledger;
    metrics = computeTomorrowMetrics(ledger, '2026-12-24');
    expect(metrics.realized).toBe(true);
  });
});

describe('applyTargetedSessionToMission — budget fermé et veto SM-2', () => {
  const baseInput: DailyMissionInput = {
    parisDay: '2026-12-24',
    hasFullAccess: true,
    dueCards: [
      { cardId: 'c1', nextReviewAt: '2026-12-23T08:00:00.000Z', intervalDays: 1 },
      { cardId: 'c2', nextReviewAt: '2026-12-23T09:00:00.000Z', intervalDays: 1 },
    ],
    now: new Date('2026-12-24T08:00:00.000Z'),
    mistakeCount: 4,
    weakestTheme: null,
    masteredDefinitions: 2,
    totalDefinitions: 40,
    nextLesson: { title: 'La garde à vue', href: '/parcours/gav' },
    usedToday: { quizQuestions: 0, flashcards: 0 },
    doneToday: { flashcardsReviewed: 0, quizQuestions: 0, definitionsMastered: 0, lessonsCompleted: 0 },
  };
  const accepted = {
    pointKey: GAV,
    pointLabel: GAV_LABEL,
    href: '/entrainement/quiz?mode=module&f=7',
    justification: '3 erreurs sur les délais de prolongation de la GAV, en 2 sessions sur 14 jours',
    errorCount: 3,
    targetDay: '2026-12-24',
  };

  it('remplace un bloc, garde 3 quêtes, nomme le bloc remplacé', () => {
    const mission = buildDailyMission(baseInput);
    expect(mission.quests).toHaveLength(3);
    const result = applyTargetedSessionToMission(mission, accepted, 0);
    expect(result.quests).toHaveLength(3);
    const targeted = result.quests.find((q) => q.kind === 'targeted_session');
    expect(targeted).toBeTruthy();
    expect(targeted?.target).toBe(3);
    expect(targeted?.detail).toContain('elle remplace');
    expect(targeted?.detail).toContain(accepted.justification);
  });

  it('veto SM-2 : la quête des cartes dues est toujours conservée, en tête', () => {
    const mission = buildDailyMission(baseInput);
    expect(mission.quests[0].kind).toBe('due_cards');
    const result = applyTargetedSessionToMission(mission, accepted, 0);
    expect(result.quests.some((q) => q.kind === 'due_cards')).toBe(true);
    expect(result.quests[0].kind).toBe('due_cards');
  });

  it('mauvais jour cible : mission inchangée', () => {
    const mission = buildDailyMission(baseInput);
    const result = applyTargetedSessionToMission(
      mission,
      { ...accepted, targetDay: '2026-12-25' },
      0,
    );
    expect(result).toBe(mission);
  });

  it('progression réelle : la quête passe « done » quand le point a été retravaillé', () => {
    const mission = buildDailyMission(baseInput);
    const result = applyTargetedSessionToMission(mission, accepted, 3);
    const targeted = result.quests.find((q) => q.kind === 'targeted_session');
    expect(targeted?.status).toBe('done');
    expect(targeted?.progress).toBe(3);
  });

  it('aucune acceptation : mission inchangée', () => {
    const mission = buildDailyMission(baseInput);
    expect(applyTargetedSessionToMission(mission, null, 0)).toBe(mission);
  });
});
