import { describe, expect, it } from 'vitest';

import { fasciculesList } from '@/data/fascicules-list';
import { INFRACTIONS_ESSENTIEL } from '@/data/infractions-essentiel';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { getCourseSummaries } from '@/lib/content/courses';
import {
  buildFondamentauxThemeSections,
  buildInfractionsThemeSections,
  countEntries,
} from '@/lib/essentiel-theme';
import { buildInfractionSlugMap } from '@/utils/infraction-slug';

/**
 * Garde-fous du lot 1 « L'essentiel par thème » : les compteurs attendus
 * sont calculés depuis les données (catalogue, essentiels, résumés de
 * cours), jamais écrits en dur dans le code de la vue. Les assertions
 * 168/46 ci-dessous sont la preuve de couverture, pas la source.
 */
describe('Vue « L’essentiel par thème » — couverture depuis les données', () => {
  it('infractions : chaque fiche du catalogue apparaît exactement une fois, avec son essentiel existant', () => {
    const catalog = getInfractionsCatalog();
    const slugById = buildInfractionSlugMap(catalog);
    const sections = buildInfractionsThemeSections(catalog, INFRACTIONS_ESSENTIEL, slugById);

    expect(countEntries(sections)).toBe(catalog.length);
    expect(catalog.length).toBe(168);

    const seen = new Set<string>();
    for (const section of sections) {
      // Le titre de section vient de la taxonomie existante des thèmes du programme.
      expect(fasciculesList.map((f) => f.titre)).toContain(section.titre);
      for (const entry of section.entries) {
        expect(seen.has(entry.key), `doublon ${entry.key}`).toBe(false);
        seen.add(entry.key);
        // Aucun contenu dupliqué en dur : l'essentiel affiché EST l'objet des données.
        expect(entry.essentiel).toBe(INFRACTIONS_ESSENTIEL[entry.key]);
        expect(entry.href).toBe(`/infractions/${slugById.get(entry.key)}`);
      }
    }
    for (const item of catalog) expect(seen.has(item.id), `fiche absente ${item.id}`).toBe(true);
  });

  it('fondamentaux : chaque fiche apparaît exactement une fois, avec l’essentiel de son frontmatter', async () => {
    const summaries = await getCourseSummaries();
    const sections = buildFondamentauxThemeSections(summaries);

    expect(summaries.length).toBe(46);
    expect(countEntries(sections)).toBe(summaries.length);

    const bySlug = new Map(summaries.map((s) => [s.slug, s]));
    const seen = new Set<string>();
    for (const section of sections) {
      expect(section.titre).toMatch(/^Partie (I|II|III|IV|V|VI)$/);
      for (const entry of section.entries) {
        expect(seen.has(entry.key), `doublon ${entry.key}`).toBe(false);
        seen.add(entry.key);
        expect(entry.essentiel).toBe(bySlug.get(entry.key)?.essentiel);
        expect(entry.href).toBe(`/fondamentaux/${entry.key}`);
      }
    }
    for (const s of summaries) expect(seen.has(s.slug), `fiche absente ${s.slug}`).toBe(true);
  });

  it('aucune entrée sans essentiel complet (5 lignes)', async () => {
    const catalog = getInfractionsCatalog();
    const sections = [
      ...buildInfractionsThemeSections(catalog, INFRACTIONS_ESSENTIEL, buildInfractionSlugMap(catalog)),
      ...buildFondamentauxThemeSections(await getCourseSummaries()),
    ];
    for (const section of sections) {
      for (const entry of section.entries) {
        for (const ligne of [
          entry.essentiel.quoi,
          entry.essentiel.quand,
          entry.essentiel.pouvoirs,
          entry.essentiel.delai,
          entry.essentiel.piege,
        ]) {
          expect(ligne.length, `${entry.key} : ligne incomplète`).toBeGreaterThanOrEqual(20);
        }
      }
    }
  });
});
