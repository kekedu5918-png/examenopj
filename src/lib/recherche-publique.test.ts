import { describe, expect, it } from 'vitest';

import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { getCourseSummaries } from '@/lib/content/courses';
import { matchesRecherche, searchPublicContent } from '@/lib/recherche-publique';

/**
 * Verrouillage recherche du hero : l'exemple affiché « garde à vue »
 * doit trouver la fiche fondamentaux et la synthèse (avant : 0 résultat,
 * la recherche ne couvrait que les infractions).
 */
describe('recherche publique infractions + fondamentaux', () => {
  it('« garde à vue » trouve la fiche et la synthèse fondamentaux', async () => {
    const fondamentaux = await getCourseSummaries();
    const results = searchPublicContent('garde à vue', getInfractionsCatalog(), fondamentaux);
    const hrefs = results.fondamentaux.map((r) => r.href);
    expect(hrefs).toContain('/fondamentaux/garde-a-vue');
    expect(hrefs).toContain('/fondamentaux/garde-a-vue-audition-libre');
    expect(results.total).toBeGreaterThan(0);
  });

  it('sans accents aussi : « garde a vue »', async () => {
    const fondamentaux = await getCourseSummaries();
    const results = searchPublicContent('garde a vue', getInfractionsCatalog(), fondamentaux);
    expect(results.fondamentaux.map((r) => r.href)).toContain('/fondamentaux/garde-a-vue');
  });

  it('« escroquerie » trouve des infractions', async () => {
    const fondamentaux = await getCourseSummaries();
    const results = searchPublicContent('escroquerie', getInfractionsCatalog(), fondamentaux);
    expect(results.infractions.length).toBeGreaterThan(0);
    expect(results.infractions[0].href).toMatch(/^\/infractions\?inf=/);
  });

  it('requête vide ou sans correspondance : aucun résultat, pas d’erreur', async () => {
    const fondamentaux = await getCourseSummaries();
    expect(searchPublicContent('', getInfractionsCatalog(), fondamentaux).total).toBe(0);
    expect(searchPublicContent('zzzzqqqq', getInfractionsCatalog(), fondamentaux).total).toBe(0);
  });

  it('matchesRecherche exige les mots significatifs', () => {
    expect(matchesRecherche('La garde à vue', 'garde à vue')).toBe(true);
    expect(matchesRecherche('La garde à vue', 'garde prison')).toBe(false);
  });
});
