import { describe, expect, it } from 'vitest';

import { JURIDICTIONS_EXECUTION } from '@/data/synthese-juridictions-execution';
import { LIBERTES_PUBLIQUES } from '@/data/synthese-libertes-publiques';
import type { SyntheseTheme } from '@/data/syntheses-types';

const themes: SyntheseTheme[] = [LIBERTES_PUBLIQUES, JURIDICTIONS_EXECUTION];

function visibleStrings(theme: SyntheseTheme): string[] {
  return [
    theme.slug,
    theme.titre,
    theme.description,
    theme.source,
    ...theme.stats.flatMap((s) => [s.valeur, s.label]),
    ...theme.sections.flatMap((section) => [
      section.id,
      section.titre,
      section.essentiel,
      ...section.points,
      ...(section.tableau ? [...section.tableau.colonnes, ...section.tableau.lignes.flat()] : []),
      ...(section.pieges ?? []),
    ]),
    ...theme.autotest.flatMap((item) => [item.id, item.question, item.reponse, item.source]),
    ...(theme.limites ?? []),
  ];
}

describe('synthèses libertés publiques et juridictions/exécution', () => {
  it('slugs attendus et distincts', () => {
    expect(LIBERTES_PUBLIQUES.slug).toBe('libertes-publiques');
    expect(JURIDICTIONS_EXECUTION.slug).toBe('juridictions-execution');
  });

  it('nombre de sections : 8 libertés publiques (sûreté et vie privée comprises), 3 juridictions/exécution', () => {
    expect(LIBERTES_PUBLIQUES.sections).toHaveLength(8);
    expect(LIBERTES_PUBLIQUES.sections.map((s) => s.id)).toContain('surete');
    expect(LIBERTES_PUBLIQUES.sections.map((s) => s.id)).toContain('vie-privee');
    expect(JURIDICTIONS_EXECUTION.sections).toHaveLength(3);
  });

  it('stats = 4 et auto-test substantiel pour chaque thème', () => {
    for (const theme of themes) {
      expect(theme.stats).toHaveLength(4);
      expect(theme.autotest.length).toBeGreaterThanOrEqual(10);
      expect(theme.autotest.length).toBeLessThanOrEqual(16);
      const ids = theme.autotest.map((item) => item.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const item of theme.autotest) {
        expect(item.question.trim().length).toBeGreaterThan(0);
        expect(item.reponse.trim().length).toBeGreaterThan(0);
        expect(item.source.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('sections complètes : essentiel et points non vides', () => {
    for (const theme of themes) {
      const ids = theme.sections.map((section) => section.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const section of theme.sections) {
        expect(section.essentiel.trim().length).toBeGreaterThan(0);
        expect(section.points.length).toBeGreaterThan(0);
        if (section.tableau) {
          for (const ligne of section.tableau.lignes) {
            expect(ligne).toHaveLength(section.tableau.colonnes.length);
          }
        }
      }
    }
  });

  it('aucun code de fascicule visible dans les chaînes affichées', () => {
    for (const theme of themes) {
      for (const value of visibleStrings(theme)) {
        expect(value).not.toMatch(/F0[0-9]|F1[0-9]|ME[12]|fascicule/i);
      }
    }
  });
});
