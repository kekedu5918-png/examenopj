import { describe, expect, it } from 'vitest';

import {
  buildReadinessSnapshot,
  computeReadinessIndex,
  countAnchoredCards,
  countValidatedLessons,
  quizThemeBestScores,
  READINESS_WEIGHTS,
  type ReadinessInput,
} from './readiness';

const empty: ReadinessInput = {
  quizAttempts: [],
  flashcardReviews: [],
  masteredDefinitionIds: [],
  lessonProgress: [],
};

describe('indice de préparation décomposé', () => {
  it('poids totalisent 1 et formule 0,40/0,25/0,20/0,15 appliquée', () => {
    expect(Object.values(READINESS_WEIGHTS).reduce((a, b) => a + b, 0)).toBeCloseTo(1);
    // Moitié de chaque composante -> indice 50.
    const input: ReadinessInput = {
      quizAttempts: Array.from({ length: 15 }, (_, i) => ({ fasciculeNum: i + 1, percent: 50 })),
      flashcardReviews: Array.from({ length: 203 }, (_, i) => ({ cardId: `fc-${i}`, intervalDays: 6 })),
      masteredDefinitionIds: Array.from({ length: 82 }, (_, i) => `def-${i}`), // ~moitié de 165
      lessonProgress: Array.from({ length: 17 }, (_, i) => ({ lessonId: `l-${i}`, score: 80 })),
    };
    const readiness = computeReadinessIndex(input);
    expect(readiness.index).toBeGreaterThan(48);
    expect(readiness.index).toBeLessThan(52);
    expect(readiness.components.map((c) => c.key)).toEqual([
      'quizThemes',
      'anchoredCards',
      'definitions',
      'lessons',
    ]);
    const pointsSum = readiness.components.reduce((s, c) => s + c.points, 0);
    expect(Math.abs(pointsSum - readiness.index)).toBeLessThanOrEqual(0.2);
  });

  it('maximum = 100, vide = 0, jamais présenté comme probabilité', () => {
    const full: ReadinessInput = {
      quizAttempts: Array.from({ length: 15 }, (_, i) => ({ fasciculeNum: i + 1, percent: 100 })),
      flashcardReviews: Array.from({ length: 406 }, (_, i) => ({ cardId: `fc-${i}`, intervalDays: 30 })),
      masteredDefinitionIds: Array.from({ length: 165 }, (_, i) => `def-${i}`),
      lessonProgress: Array.from({ length: 35 }, (_, i) => ({ lessonId: `l-${i}`, score: 100 })),
    };
    expect(computeReadinessIndex(full).index).toBe(100);
    const zero = computeReadinessIndex(empty);
    expect(zero.index).toBe(0);
    expect(zero.disclaimer).toContain('pas une probabilité');
  });

  it('quiz thèmes : meilleur score par thème, thème non tenté = 0, global ignoré', () => {
    const best = quizThemeBestScores([
      { fasciculeNum: 1, percent: 40 },
      { fasciculeNum: 1, percent: 80 },
      { fasciculeNum: 1, percent: 60 },
      { fasciculeNum: null, percent: 100 },
      { fasciculeNum: 99, percent: 100 },
    ]);
    expect([...best.entries()]).toEqual([[1, 80]]);
    const readiness = computeReadinessIndex({
      ...empty,
      quizAttempts: [{ fasciculeNum: 1, percent: 80 }],
    });
    const quiz = readiness.components[0];
    expect(quiz.numerator).toBe(1);
    expect(quiz.denominator).toBe(15);
    expect(quiz.ratio).toBeCloseTo(80 / 1500);
  });

  it('cartes ancrées : intervalle ≥ 6 jours, dédupliquées par carte (scopes)', () => {
    const { anchored, reviewed } = countAnchoredCards([
      { cardId: 'a', intervalDays: 1 },
      { cardId: 'a', intervalDays: 6 }, // autre scope, intervalle max retenu
      { cardId: 'b', intervalDays: 5 },
      { cardId: 'c', intervalDays: 15 },
    ]);
    expect(reviewed).toBe(3);
    expect(anchored).toBe(2);
  });

  it('parcours : leçons validées ≥ 80, dédupliquées au meilleur score', () => {
    expect(
      countValidatedLessons([
        { lessonId: 'l1', score: 79 },
        { lessonId: 'l1', score: 80 },
        { lessonId: 'l2', score: 79 },
        { lessonId: 'l3', score: 100 },
      ]),
    ).toBe(2);
  });

  it('définitions : doublons ignorés', () => {
    const readiness = computeReadinessIndex({ ...empty, masteredDefinitionIds: ['vol', 'vol', ' '] });
    expect(readiness.components[2].numerator).toBe(1);
  });
});

describe('calibration', () => {
  it('en calibration si < 3 sessions quiz OU < 20 cartes révisées', () => {
    const few = computeReadinessIndex({
      ...empty,
      quizAttempts: [
        { fasciculeNum: 1, percent: 80 },
        { fasciculeNum: 2, percent: 80 },
      ],
      flashcardReviews: Array.from({ length: 25 }, (_, i) => ({ cardId: `fc-${i}`, intervalDays: 1 })),
    });
    expect(few.calibration.isCalibrating).toBe(true);
    expect(few.calibration.reasons).toEqual(['quiz_sessions']);

    const fewCards = computeReadinessIndex({
      ...empty,
      quizAttempts: Array.from({ length: 3 }, () => ({ fasciculeNum: 1, percent: 80 })),
      flashcardReviews: Array.from({ length: 19 }, (_, i) => ({ cardId: `fc-${i}`, intervalDays: 1 })),
    });
    expect(fewCards.calibration.reasons).toEqual(['cards_reviewed']);
  });

  it('hors calibration aux seuils exacts, snapshot sérialisable', () => {
    const input: ReadinessInput = {
      ...empty,
      quizAttempts: Array.from({ length: 3 }, () => ({ fasciculeNum: 1, percent: 80 })),
      flashcardReviews: Array.from({ length: 20 }, (_, i) => ({ cardId: `fc-${i}`, intervalDays: 6 })),
    };
    expect(computeReadinessIndex(input).calibration.isCalibrating).toBe(false);
    const snapshot = buildReadinessSnapshot(input, '2026-12-19');
    expect(snapshot).toMatchObject({
      parisDay: '2026-12-19',
      isCalibrating: false,
      quizSessions: 3,
      cardsReviewed: 20,
    });
    expect(snapshot.components).toHaveLength(4);
    expect(() => JSON.stringify(snapshot)).not.toThrow();
  });
});
