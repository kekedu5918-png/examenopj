import { describe, expect, it } from 'vitest';

import {
  AGGRAVANTES_27,
  AGGRAVANTES_CATEGORIES,
  CIRCONSTANCES_AGGRAVANTES,
} from '@/data/synthese-circonstances-aggravantes';
import { CLASSIFICATIONS } from '@/data/synthese-classifications';
import { POLICE_JUDICIAIRE_ACTES } from '@/data/synthese-police-judiciaire';

const themes = [CIRCONSTANCES_AGGRAVANTES, POLICE_JUDICIAIRE_ACTES, CLASSIFICATIONS];
const blob = JSON.stringify({ themes, AGGRAVANTES_27 });

describe('synthèses aggravantes / police judiciaire / classifications', () => {
  it('AGGRAVANTES_27 compte exactement 27 circonstances, noms uniques', () => {
    expect(AGGRAVANTES_27).toHaveLength(27);
    expect(new Set(AGGRAVANTES_27.map((a) => a.nom)).size).toBe(27);
  });

  it('chaque aggravante porte article, catégorie filtrable et effet', () => {
    for (const aggravante of AGGRAVANTES_27) {
      expect(aggravante.article.length).toBeGreaterThan(0);
      expect(AGGRAVANTES_CATEGORIES).toContain(aggravante.categorie);
      expect(aggravante.effet.length).toBeGreaterThan(10);
    }
    const parCategorie = Object.fromEntries(
      AGGRAVANTES_CATEGORIES.map((c) => [c, AGGRAVANTES_27.filter((a) => a.categorie === c).length])
    );
    expect(parCategorie).toEqual({
      Préparation: 3,
      Moyen: 5,
      Auteur: 7,
      Victime: 8,
      Conséquence: 3,
      Lieu: 1,
    });
  });

  it('les 10 définitions générales 132-71 à 132-80 ouvrent la grille, sans 132-78 inventé', () => {
    const articles = AGGRAVANTES_27.slice(0, 10).map((a) => a.article);
    expect(articles).toEqual([
      'Art. 132-71 CP',
      'Art. 132-71-1 CP',
      'Art. 132-72 CP',
      'Art. 132-73 CP',
      'Art. 132-74 CP',
      'Art. 132-75 CP',
      'Art. 132-76 CP',
      'Art. 132-77 CP',
      'Art. 132-79 CP',
      'Art. 132-80 CP',
    ]);
    expect(blob).not.toContain('132-78 CP');
    expect(CIRCONSTANCES_AGGRAVANTES.limites?.join(' ')).toContain('132-78');
  });

  it('sections attendues par thème', () => {
    expect(CIRCONSTANCES_AGGRAVANTES.sections.map((s) => s.id)).toEqual(['notion-effet-peine', 'lecture-grille']);
    expect(POLICE_JUDICIAIRE_ACTES.sections.map((s) => s.id)).toEqual([
      'commission-rogatoire',
      'criminalite-organisee',
      'deces-disparitions',
      'entraide',
    ]);
    expect(CLASSIFICATIONS.sections.map((s) => s.id)).toEqual([
      'armes-categories',
      'armes-regimes',
      'stupefiants-classification',
    ]);
  });

  it('aucun code interne ni mention interdite dans les chaînes affichées', () => {
    expect(blob.toLowerCase()).not.toContain('fascicule');
    expect(blob).not.toMatch(/\b[FM]\d{1,2}\b/);
    expect(blob).not.toMatch(/\bME\d\b/);
    for (const theme of themes) {
      expect(theme.source).toContain('Support');
      expect(theme.source).toContain('01/12/2025');
    }
  });

  it('auto-test de 8 à 12 items par thème, ids uniques et sources propres', () => {
    for (const theme of themes) {
      expect(theme.autotest.length).toBeGreaterThanOrEqual(8);
      expect(theme.autotest.length).toBeLessThanOrEqual(12);
      const ids = theme.autotest.map((i) => i.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const item of theme.autotest) {
        expect(item.question.length).toBeGreaterThan(10);
        expect(item.reponse.length).toBeGreaterThan(10);
        expect(item.source).toContain('Support officiel');
      }
    }
  });

  it('police judiciaire : usage de stupéfiants hors criminalité organisée, plafond préliminaire 5 ans', () => {
    expect(blob).toContain('Usage de stupéfiants hors criminalité organisée');
    expect(blob).toContain('222-34 à 222-40');
    expect(blob).toContain('75-3');
    expect(blob).toContain('plafond 5 ans');
    for (const duree of ['96 h', '120 h', '144 h', '8 jours', '10 jours']) {
      expect(blob).toContain(duree);
    }
  });

  it('classifications : seuils armes et définition légale des stupéfiants', () => {
    for (const seuil of ['100 ml', '20 joules', '21 munitions', '60 cm', '222-41']) {
      expect(blob).toContain(seuil);
    }
    expect(CLASSIFICATIONS.limites?.length).toBeGreaterThanOrEqual(2);
  });
});
