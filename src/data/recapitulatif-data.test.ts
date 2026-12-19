import { describe, expect, it } from 'vitest';

import { matchesInfractionFamily } from '@/data/infractions-family-filter';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { normalizeForSearch } from '@/utils/search-normalize';

describe('catalogue des infractions', () => {
  const catalog = getInfractionsCatalog();

  it('compte 165 fiches', () => {
    expect(catalog).toHaveLength(165);
  });

  it.each(['433-3', '433-3-1', '433-10', '441-5', '441-6'])(
    'contient la fiche Nation/État/paix publique art. %s en F04',
    (article) => {
      const item = catalog.find((i) => i.legal.includes(`Art. ${article} C.P.`));
      expect(item).toBeDefined();
      expect(item?.fascicule).toBe('F04');
      expect(item?.materiel.length).toBeGreaterThan(0);
      expect(item?.moral.length).toBeGreaterThan(0);
    },
  );

  it('rend les blessures routières visibles en Circulation sans doublon', () => {
    const blessures = catalog.filter((i) =>
      normalizeForSearch(i.infraction).includes('blessures routieres'),
    );
    expect(blessures).toHaveLength(2);
    for (const item of blessures) {
      expect(matchesInfractionFamily(item, 'personnes')).toBe(true);
      expect(matchesInfractionFamily(item, 'circulation')).toBe(true);
    }
    const ids = catalog.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('recherche sans accents dans le catalogue', () => {
    const haystacks = catalog.map((i) =>
      normalizeForSearch(`${i.infraction} ${i.legal} ${i.groupTitle} ${i.materiel} ${i.moral}`),
    );
    expect(haystacks.some((h) => h.includes(normalizeForSearch('sequestration')))).toBe(true);
    expect(haystacks.some((h) => h.includes(normalizeForSearch('stupefiants')))).toBe(true);
    expect(haystacks.some((h) => h.includes(normalizeForSearch('433-3')))).toBe(true);
  });
});
