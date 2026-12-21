import { describe, expect, it } from 'vitest';

import { COPIES_ANNOTEES, getCopieAnnotee } from './copies-annotees-data';

describe('copies annotées des méthodologies', () => {
  it('une copie complète par épreuve, extraits annotés et exercices corrigés', () => {
    expect(COPIES_ANNOTEES.map((c) => c.epreuve)).toEqual(['epreuve-1', 'epreuve-2', 'epreuve-3']);
    for (const copie of COPIES_ANNOTEES) {
      expect(getCopieAnnotee(copie.epreuve)).toBe(copie);
      expect(copie.extraits.length, copie.epreuve).toBeGreaterThanOrEqual(4);
      expect(copie.exercices.length, copie.epreuve).toBeGreaterThanOrEqual(3);
      expect(copie.aRetravailler.length, copie.epreuve).toBeGreaterThanOrEqual(3);
      const types = new Set(copie.extraits.map((e) => e.annotation.type));
      expect(types, copie.epreuve).toEqual(new Set(['point-fort', 'erreur', 'methode']));
      for (const extrait of copie.extraits) {
        expect(extrait.texte.trim().length).toBeGreaterThan(0);
        expect(extrait.annotation.commentaire.trim().length).toBeGreaterThan(0);
        if (extrait.annotation.type === 'erreur') {
          expect(extrait.annotation.reformulation?.trim().length, copie.epreuve).toBeGreaterThan(0);
        }
      }
      for (const exercice of copie.exercices) {
        expect(exercice.choix.length, exercice.id).toBeGreaterThanOrEqual(3);
        expect(exercice.bonneReponse, exercice.id).toBeGreaterThanOrEqual(0);
        expect(exercice.bonneReponse, exercice.id).toBeLessThan(exercice.choix.length);
        expect(exercice.explication.trim().length, exercice.id).toBeGreaterThan(0);
      }
    }
  });

  it('aucun code interne visible, copies présentées comme fictives', () => {
    const visible = JSON.stringify(COPIES_ANNOTEES);
    expect(visible).not.toMatch(/\bF\d{2}\b|\bME[12]\b/);
    expect(visible.toLowerCase()).not.toContain('fascicule');
    expect(visible.toLowerCase()).toContain('ficti');
  });
});
