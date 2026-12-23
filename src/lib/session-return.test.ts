import { describe, expect, it } from 'vitest';

import {
  buildExamenBlancReturn,
  buildFlashcardsReturn,
  buildParCoeurReturn,
  buildQuizReturn,
  countDueByTomorrow,
  weakestThemeFromOutcomes,
} from './session-return';

// 2026-12-20 18:00 Paris (CET, UTC+1).
const NOW = new Date('2026-12-20T17:00:00.000Z');

describe('countDueByTomorrow — échéances réelles, jour Paris', () => {
  it('compte demain, aujourd’hui et le retard, ignore le reste', () => {
    const dues = countDueByTomorrow(
      [
        '2026-12-21T09:00:00.000Z', // demain Paris
        '2026-12-21T23:30:00.000Z', // 22 déc. 00:30 Paris : après-demain
        '2026-12-20T08:00:00.000Z', // aujourd’hui
        '2026-12-18T08:00:00.000Z', // en retard
        '2026-12-27T08:00:00.000Z', // plus tard
        null,
        undefined,
        'pas-une-date',
      ],
      NOW,
    );
    expect(dues).toEqual({ dueByTomorrow: 3, overdueOrToday: 2, dueTomorrow: 1 });
  });

  it('planning vide : zéro, aucun chiffre inventé', () => {
    expect(countDueByTomorrow([], NOW).dueByTomorrow).toBe(0);
  });
});

describe('weakestThemeFromOutcomes — point faible seulement si données réelles', () => {
  it('nomme le thème au taux d’échec le plus élevé', () => {
    const weak = weakestThemeFromOutcomes([
      { themeLabel: 'Personnes', ok: false },
      { themeLabel: 'Personnes', ok: false },
      { themeLabel: 'Personnes', ok: true },
      { themeLabel: 'Biens', ok: false },
      { themeLabel: 'Biens', ok: true },
      { themeLabel: 'Biens', ok: true },
    ]);
    expect(weak).toEqual({ themeLabel: 'Personnes', failed: 2, total: 3 });
  });

  it('une seule question sur un thème ne suffit pas à le juger', () => {
    expect(
      weakestThemeFromOutcomes([
        { themeLabel: 'Personnes', ok: false },
        { themeLabel: 'Biens', ok: true },
        { themeLabel: 'Biens', ok: true },
      ]),
    ).toBeNull();
  });

  it('égalité parfaite : aucun point faible deviné', () => {
    expect(
      weakestThemeFromOutcomes([
        { themeLabel: 'Personnes', ok: false },
        { themeLabel: 'Personnes', ok: true },
        { themeLabel: 'Biens', ok: false },
        { themeLabel: 'Biens', ok: true },
      ]),
    ).toBeNull();
  });

  it('aucun échec : null', () => {
    expect(
      weakestThemeFromOutcomes([
        { themeLabel: 'Personnes', ok: true },
        { themeLabel: 'Personnes', ok: true },
      ]),
    ).toBeNull();
  });
});

describe('buildQuizReturn', () => {
  it('sécurisé, file d’erreurs demain, point faible réel', () => {
    const retour = buildQuizReturn({
      correct: 6,
      total: 10,
      mistakeQueueCount: 4,
      outcomes: [
        { themeLabel: 'Procédure', ok: false },
        { themeLabel: 'Procédure', ok: false },
        { themeLabel: 'Procédure', ok: true },
      ],
    });
    expect(retour.secured.value).toBe('6/10');
    expect(retour.tomorrow.value).toBe('4 questions');
    expect(retour.weakPoint?.value).toBe('Procédure');
  });

  it('session parfaite : état vide honnête, pas de point faible', () => {
    const retour = buildQuizReturn({
      correct: 10,
      total: 10,
      mistakeQueueCount: 0,
      outcomes: [{ themeLabel: 'Biens', ok: true }],
    });
    expect(retour.tomorrow.value).toBe('Rien en file');
    expect(retour.weakPoint).toBeNull();
  });
});

describe('buildFlashcardsReturn', () => {
  it('demain vient du planning SM-2, y compris les « je savais » à intervalle 1 jour', () => {
    const retour = buildFlashcardsReturn({
      know: 3,
      review: 1,
      dontKnow: 1,
      scheduleNextReviewAts: [
        '2026-12-21T10:00:00.000Z',
        '2026-12-21T11:00:00.000Z',
        '2026-12-26T10:00:00.000Z',
      ],
      outcomes: [],
      now: NOW,
    });
    expect(retour.secured.value).toBe('3 cartes');
    expect(retour.tomorrow.value).toBe('2 cartes');
    expect(retour.tomorrow.detail).toContain('programmées pour demain');
  });

  it('aucune échéance demain : dit tel quel', () => {
    const retour = buildFlashcardsReturn({
      know: 5,
      review: 0,
      dontKnow: 0,
      scheduleNextReviewAts: ['2026-12-26T10:00:00.000Z'],
      outcomes: [],
      now: NOW,
    });
    expect(retour.tomorrow.value).toBe('Rien de dû');
  });
});

describe('buildParCoeurReturn', () => {
  it('définitions sécurisées du paquet et dues de la file', () => {
    const retour = buildParCoeurReturn({
      knowInPack: 7,
      gradedInPack: 10,
      masteredTotal: 42,
      selectionTotal: 168,
      scheduleNextReviewAts: ['2026-12-21T10:00:00.000Z', '2026-12-19T10:00:00.000Z'],
      outcomes: [
        { themeLabel: 'Personnes', ok: false },
        { themeLabel: 'Personnes', ok: false },
        { themeLabel: 'Biens', ok: true },
        { themeLabel: 'Biens', ok: true },
      ],
      now: NOW,
    });
    expect(retour.secured.value).toBe('7/10 définitions');
    expect(retour.secured.detail).toContain('42/168');
    expect(retour.tomorrow.value).toBe('2 définitions');
    expect(retour.weakPoint?.value).toBe('Personnes');
  });
});

describe('buildExamenBlancReturn', () => {
  it('pas d’échéance inventée : demain = auto-évaluation non validée', () => {
    const retour = buildExamenBlancReturn({
      wordCount: 850,
      totalPoints: 20,
      autoEvalChecked: 2,
      autoEvalTotal: 5,
      firstUncheckedAutoEval: 'Les cadres juridiques sont-ils cités ?',
    });
    expect(retour.secured.value).toBe('Copie soumise');
    expect(retour.tomorrow.value).toBe('3 points à reprendre');
    expect(retour.tomorrow.detail).toContain('Aucune révision automatique');
    expect(retour.weakPoint?.detail).toBe('Les cadres juridiques sont-ils cités ?');
  });

  it('auto-évaluation bouclée : état vide honnête', () => {
    const retour = buildExamenBlancReturn({
      wordCount: 850,
      totalPoints: 20,
      autoEvalChecked: 5,
      autoEvalTotal: 5,
      firstUncheckedAutoEval: null,
    });
    expect(retour.tomorrow.value).toBe('Auto-évaluation bouclée');
    expect(retour.weakPoint).toBeNull();
  });
});

describe('erreurs nommées (chantier 1) — chaque erreur, individuellement', () => {
  it('nomme chaque erreur avec son point et sa référence, à côté du point faible agrégé', () => {
    const retour = buildQuizReturn({
      correct: 1,
      total: 3,
      mistakeQueueCount: 2,
      outcomes: [
        {
          themeLabel: 'Garde à vue',
          ok: false,
          itemKey: 'q1',
          itemLabel: 'Quelle est la durée maximale de prolongation ?',
          reference: 'Art. 63 CPP',
          pointKey: 'quiz-theme:7',
          pointLabel: 'les délais de prolongation de la GAV',
        },
        {
          themeLabel: 'Garde à vue',
          ok: false,
          itemKey: 'q2',
          itemLabel: 'Qui autorise la prolongation ?',
          pointKey: 'quiz-theme:7',
          pointLabel: 'les délais de prolongation de la GAV',
        },
        { themeLabel: 'Garde à vue', ok: true, itemKey: 'q3', itemLabel: 'Question réussie' },
      ],
    });
    expect(retour.namedErrors).toHaveLength(2);
    expect(retour.namedErrors[0]).toMatchObject({
      itemKey: 'q1',
      label: 'Quelle est la durée maximale de prolongation ?',
      reference: 'Art. 63 CPP',
      pointLabel: 'les délais de prolongation de la GAV',
    });
    expect(retour.namedErrors[1].reference).toBeUndefined();
    // Le point faible agrégé existant est conservé.
    expect(retour.weakPoint?.value).toBe('Garde à vue');
    // Le registre de re-test reçoit tous les items suivis, réussis ou non.
    expect(retour.retestOutcomes).toHaveLength(3);
    expect(retour.retestOutcomes.find((o) => o.itemKey === 'q3')?.ok).toBe(true);
  });

  it('sans identifiant d’item : rien n’est nommé ni suivi (pas d’invention)', () => {
    const retour = buildQuizReturn({
      correct: 0,
      total: 2,
      mistakeQueueCount: 2,
      outcomes: [
        { themeLabel: 'Procédure', ok: false },
        { themeLabel: 'Procédure', ok: false },
      ],
    });
    expect(retour.namedErrors).toEqual([]);
    expect(retour.retestOutcomes).toEqual([]);
    expect(retour.weakPoint?.value).toBe('Procédure');
  });

  it('examen blanc : aucune erreur nommée, aucun re-test inventé', () => {
    const retour = buildExamenBlancReturn({
      wordCount: 100,
      totalPoints: 20,
      autoEvalChecked: 0,
      autoEvalTotal: 5,
      firstUncheckedAutoEval: 'Point X',
    });
    expect(retour.namedErrors).toEqual([]);
    expect(retour.retestOutcomes).toEqual([]);
  });
});
