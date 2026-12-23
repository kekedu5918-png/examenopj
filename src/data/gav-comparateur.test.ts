import { describe, expect, it } from 'vitest';

import { GAV_COMPARATIF_GAV_AL, GAV_DUREES } from '@/data/gav-audition-libre';
import {
  flashcardIndexForCritere,
  frisePourcent,
  GAV_CRITERES,
  GAV_ENTRAINEMENT,
  GAV_FRISE_MAX_HEURES,
  GAV_REGIMES_FRISE,
} from '@/data/gav-comparateur';

describe('gav-comparateur — données du comparateur (direction C)', () => {
  it('reprend tous les critères de la fiche, valeurs inchangées, dans le même ordre', () => {
    expect(GAV_CRITERES).toHaveLength(GAV_COMPARATIF_GAV_AL.length);
    GAV_COMPARATIF_GAV_AL.forEach((row, i) => {
      const critere = GAV_CRITERES[i]!;
      expect(critere.nom).toBe(row['Critère']);
      expect(critere.gav).toBe(row['Garde à vue']);
      expect(critere.auditionLibre).toBe(row['Audition libre']);
      expect(critere.flashcardIndex).toBe(i + 1);
    });
  });

  it('chaque question d’entraînement vise un critère réel du comparatif', () => {
    for (const q of GAV_ENTRAINEMENT) {
      expect(flashcardIndexForCritere(q.critere)).not.toBeNull();
      expect(q.fait.length).toBeGreaterThan(10);
      expect(q.pourquoi.length).toBeGreaterThan(10);
    }
  });

  it('entraînement : les 13 critères du comparatif sont tous testés, une question chacun', () => {
    expect(GAV_ENTRAINEMENT).toHaveLength(GAV_CRITERES.length);
    expect(new Set(GAV_ENTRAINEMENT.map((q) => q.critere))).toEqual(
      new Set(GAV_CRITERES.map((c) => c.nom)),
    );
  });

  it('entraînement : chaque feedback est sourcé par un article, cité aussi dans le pourquoi', () => {
    for (const q of GAV_ENTRAINEMENT) {
      expect(q.article).toMatch(/Art\.|CJPM/);
      expect(q.pourquoi).toMatch(/art\.|Art\./);
    }
  });

  it('entraînement : équilibre garde à vue / audition libre non devinable par majorité', () => {
    const gav = GAV_ENTRAINEMENT.filter((q) => q.reponse === 0).length;
    const al = GAV_ENTRAINEMENT.filter((q) => q.reponse === 1).length;
    expect(Math.abs(gav - al)).toBeLessThanOrEqual(1);
  });

  it('frise : plafonds convertis depuis la fiche, échelle linéaire vraie', () => {
    expect(GAV_REGIMES_FRISE).toHaveLength(GAV_DUREES.length);
    const plafonds = Object.fromEntries(GAV_REGIMES_FRISE.map((r) => [r.nom, r.plafondHeures]));
    expect(plafonds).toEqual({
      'Droit commun majeur': 48,
      'Criminalité organisée (706-73 sauf 21°)': 96,
      'Passeur stupéfiants « in corpore »': 120,
      'Terrorisme (706-73 11°)': 144,
      'Retenue mineur 10–13 ans': 24,
      'GAV mineur 13–16 ans': 48,
      'GAV mineur 16–18 ans': 48,
    });
    for (const r of GAV_REGIMES_FRISE) {
      expect(r.plafondHeures).toBe(r.baseHeures + r.prolongationHeures);
      expect(r.plafondHeures).toBeLessThanOrEqual(GAV_FRISE_MAX_HEURES);
      expect(r.autorite.length).toBeGreaterThan(0);
      expect(r.condition.length).toBeGreaterThan(0);
    }
    // Durée initiale verrouillée : 24 h pour tous les régimes de garde à
    // vue, dérogatoires compris — le reste n'est que prolongations. Seule
    // la retenue du mineur de 10–13 ans (pas une GAV) part de 12 h.
    for (const r of GAV_REGIMES_FRISE) {
      expect(r.baseHeures).toBe(r.nom.startsWith('Retenue') ? 12 : 24);
    }
    // Linéarité : la largeur est exactement la proportion des heures.
    expect(frisePourcent(0)).toBe(0);
    expect(frisePourcent(72)).toBe(50);
    expect(frisePourcent(144)).toBe(100);
    expect(frisePourcent(36)).toBe(25);
  });
});
