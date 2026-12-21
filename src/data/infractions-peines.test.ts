import { describe, expect, it } from 'vitest';

import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { normalizeForSearch } from '@/utils/search-normalize';

/**
 * Peines et circonstances aggravantes extraites des fascicules officiels
 * F01 à F07 (version 01/12/2025), sections IV et V de chaque chapitre.
 * Référence consultable, pas à apprendre par cœur.
 */
describe('peines et circonstances aggravantes des 168 fiches', () => {
  const catalog = getInfractionsCatalog();
  const byFam = (f: string) => catalog.filter((i) => i.fascicule === f);

  it('chaque fiche a une entrée peines', () => {
    expect(catalog).toHaveLength(168);
    expect(catalog.filter((i) => i.peines)).toHaveLength(168);
  });

  it.each([
    ['F01', 69, 69, 53],
    ['F02', 28, 28, 22],
    ['F03', 14, 14, 4],
    ['F04', 25, 25, 12],
    ['F05', 9, 9, 8],
    ['F06', 20, 20, 12],
    ['F07', 3, 3, 3],
  ])('%s : %i fiches, %i peines simples, %i avec aggravantes', (fam, total, peines, agg) => {
    const rows = byFam(fam);
    expect(rows).toHaveLength(total);
    expect(rows.filter((i) => i.peines?.peineSimple)).toHaveLength(peines);
    expect(rows.filter((i) => (i.peines?.aggravantes.length ?? 0) > 0)).toHaveLength(agg);
  });

  it('toutes les fiches ont une peine simple renseignée (corrections du 2026-12-21)', () => {
    // Les 4 dernières fiches F04 sans peine (432-15, 433-17 et les deux fiches
    // trafic d'influence / corruption) ont été renseignées depuis les textes.
    const sans = catalog.filter((i) => !i.peines?.peineSimple);
    expect(sans).toHaveLength(0);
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
