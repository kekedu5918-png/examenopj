import { describe, expect, it } from 'vitest';

import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { normalizeForSearch } from '@/utils/search-normalize';

/**
 * Peines et circonstances aggravantes extraites des fascicules officiels
 * F01 à F07 (version 01/12/2025), sections IV et V de chaque chapitre.
 * Référence consultable, pas à apprendre par cœur.
 */
describe('peines et circonstances aggravantes des 165 fiches', () => {
  const catalog = getInfractionsCatalog();
  const byFam = (f: string) => catalog.filter((i) => i.fascicule === f);

  it('chaque fiche a une entrée peines', () => {
    expect(catalog).toHaveLength(165);
    expect(catalog.filter((i) => i.peines)).toHaveLength(165);
  });

  it.each([
    ['F01', 69, 69, 53],
    ['F02', 27, 27, 21],
    ['F03', 13, 12, 4],
    ['F04', 24, 20, 11],
    ['F05', 9, 9, 8],
    ['F06', 20, 20, 12],
    ['F07', 3, 3, 3],
  ])('%s : %i fiches, %i peines simples, %i avec aggravantes', (fam, total, peines, agg) => {
    const rows = byFam(fam);
    expect(rows).toHaveLength(total);
    expect(rows.filter((i) => i.peines?.peineSimple)).toHaveLength(peines);
    expect(rows.filter((i) => (i.peines?.aggravantes.length ?? 0) > 0)).toHaveLength(agg);
  });

  it('les 5 fiches sans peine simple le disent en libellé candidat', () => {
    const sans = catalog.filter((i) => !i.peines?.peineSimple);
    expect(sans).toHaveLength(5);
    for (const item of sans) {
      expect(normalizeForSearch(item.peines?.source ?? '')).toContain(
        'peine simple non renseignee dans le programme officiel',
      );
    }
  });

  it.each([
    ['le meurtre', '30 ans'],
    ['escroquerie', '5 ans'],
    ['outrage', '7 500'],
  ])('verrouille la peine simple : %s contient %s', (name, expected) => {
    const item = catalog.find((i) => normalizeForSearch(i.infraction).includes(name));
    expect(item?.peines?.peineSimple).toContain(expected);
  });

  it('chaque aggravante a une circonstance et une peine', () => {
    for (const item of catalog) {
      for (const a of item.peines?.aggravantes ?? []) {
        expect(a.circonstance.length).toBeGreaterThan(0);
        expect(a.peine.length).toBeGreaterThan(0);
      }
    }
  });
});
