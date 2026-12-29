import { describe, expect, it } from 'vitest';

import { buildExamCompass } from './exam-compass';

const janvier = {
  examSessionId: 'janvier-2027' as const,
  examSessionIsPlanningAnchor: false,
};

describe('buildExamCompass — session datée (janvier 2027)', () => {
  it('Consolider : libellé historique exact de la carte mission, J-x réel', () => {
    const compass = buildExamCompass({
      ...janvier,
      examPhase: 'consolider',
      daysUntilExam: 10,
      questsTotal: 3,
    });
    expect(compass.line).toBe(
      'Mission du jour · phase Consolider — J-10 avant l’épreuve du 8 janvier',
    );
  });

  it('Simulations : libellé historique exact, sans J-x', () => {
    const compass = buildExamCompass({
      ...janvier,
      examPhase: 'simulations',
      daysUntilExam: 3,
      questsTotal: 3,
    });
    expect(compass.line).toBe('Phase Simulations — dernière semaine avant l’épreuve du 8 janvier');
    expect(compass.line).not.toMatch(/J-\d/);
  });

  it('épreuve passée (aucune phase) : aucune ligne, jamais de J-0 éternel', () => {
    const compass = buildExamCompass({
      ...janvier,
      examPhase: null,
      daysUntilExam: null,
      questsTotal: 3,
    });
    expect(compass.line).toBeNull();
  });

  it('Consolider sans J-x connu : aucune ligne plutôt qu’un chiffre supposé', () => {
    const compass = buildExamCompass({
      ...janvier,
      examPhase: 'consolider',
      daysUntilExam: null,
      questsTotal: 3,
    });
    expect(compass.line).toBeNull();
  });
});

describe('buildExamCompass — session de juin 2027 (repère de planification)', () => {
  const juin = {
    examSessionId: 'juin-2027' as const,
    examSessionIsPlanningAnchor: true,
    examPhase: null,
    daysUntilExam: null,
  };

  it('la ligne dit le repère et l’absence de jour officiel', () => {
    const compass = buildExamCompass({ ...juin, questsTotal: 3 });
    expect(compass.line).toBe(
      'Session de juin 2027 — repère de planification : 1er juin (jour officiel non communiqué)',
    );
  });

  it('aucun J-x exact inventé, aucune phase, même si des valeurs traînent', () => {
    const compass = buildExamCompass({
      ...juin,
      examPhase: 'simulations',
      daysUntilExam: 154,
      questsTotal: 3,
    });
    expect(compass.line).not.toMatch(/J-\d/);
    expect(compass.line).not.toMatch(/Simulations|Consolider/);
  });
});

describe('buildExamCompass — durée de mission', () => {
  it('mission standard de 3 quêtes : le « ≈ 12 min » déjà annoncé par le produit', () => {
    const compass = buildExamCompass({
      ...janvier,
      examPhase: 'consolider',
      daysUntilExam: 10,
      questsTotal: 3,
    });
    expect(compass.missionDurationLabel).toBe('≈ 12 min au total');
  });

  it('mission de 1 ou 2 quêtes : aucun chiffre supposé', () => {
    for (const questsTotal of [0, 1, 2]) {
      const compass = buildExamCompass({
        ...janvier,
        examPhase: 'consolider',
        daysUntilExam: 10,
        questsTotal,
      });
      expect(compass.missionDurationLabel).toBeNull();
    }
  });
});
