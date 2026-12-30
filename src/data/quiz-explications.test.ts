import { describe, expect, it } from 'vitest';

import { quizQuestions } from '@/data/quiz-questions';

describe('explications du quiz', () => {
  it('chaque question servie a une explication non vide', () => {
    // 252 questions historiques + 359 de la banque Fondamentaux (lot
    // exceptionnel, 2026-12-30), toutes conservées par le filtre cadre légal.
    expect(quizQuestions.length).toBe(611);
    const sans = quizQuestions.filter((q) => !q.explication?.trim());
    expect(sans.map((q) => q.id)).toEqual([]);
  });

  it('aucun code de fascicule visible dans les explications', () => {
    for (const q of quizQuestions) {
      expect(q.explication ?? '').not.toMatch(/\bF\d{2}\b|\bME[12]\b/);
    }
  });

  it('corrections factuelles verrouillées', () => {
    const byId = new Map(quizQuestions.map((q) => [q.id, q]));
    const flagrance = byId.get('opj-s-002');
    expect(flagrance?.options[flagrance.correctIndex]).toContain('procureur de la République');
    const perquisition = byId.get('opj-s-004');
    expect(perquisition?.options[perquisition.correctIndex]).toContain('6 h et 21 h');
  });
});
