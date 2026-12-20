import { describe, expect, it } from 'vitest';

import { matchesInfractionFamily } from '@/data/infractions-family-filter';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { toPublicInfractionsCatalog } from '@/utils/public-infractions-catalog';
import { normalizeForSearch } from '@/utils/search-normalize';

describe('catalogue des infractions', () => {
  const catalog = getInfractionsCatalog();

  it('compte 164 fiches (homicide routier fusionné, sans doublon)', () => {
    expect(catalog).toHaveLength(164);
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

  it('homicide routier fusionné : une seule fiche, visible personnes et circulation', () => {
    const homicides = toPublicInfractionsCatalog(catalog).filter((i) =>
      normalizeForSearch(i.infraction).includes('homicide routier'),
    );
    expect(homicides).toHaveLength(1);
    expect(matchesInfractionFamily(homicides[0]!, 'personnes')).toBe(true);
    expect(matchesInfractionFamily(homicides[0]!, 'circulation')).toBe(true);
    expect(homicides[0]!.peines?.peineSimple).toContain('7 ans');
  });

  it('rend les blessures routières visibles en Circulation sans doublon', () => {
    const blessures = toPublicInfractionsCatalog(catalog).filter((i) =>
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

  it('ids positionnels stables : ancres de début de section (progression compte rattachée)', () => {
    // Si ce test casse, un réordonnancement a décalé les ids : la progression
    // « Je maîtrise » stockée pointerait sur les mauvaises fiches.
    const byId = new Map(catalog.map((i) => [i.id, i.infraction]));
    expect(byId.get('f01-p1-r0')).toContain('meurtre');
    expect(byId.get('f03-circulation-r0')).toBeDefined();
    expect(byId.get('f04-etat-r0')).toBeDefined();
    expect(byId.get('f05-stupefiants-r0')).toBeDefined();
    for (const item of catalog) {
      expect(item.id).toMatch(/^[a-z0-9][a-z0-9-]{0,79}$/);
    }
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
