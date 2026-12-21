import { describe, expect, it } from 'vitest';

import { matchesInfractionFamily } from '@/data/infractions-family-filter';
import { getInfractionsCatalog, recapSections } from '@/data/recapitulatif-data';
import { toPublicInfractionsCatalog } from '@/utils/public-infractions-catalog';
import { normalizeForSearch } from '@/utils/search-normalize';

describe('catalogue des infractions', () => {
  const catalog = getInfractionsCatalog();

  it('compte 168 fiches (homicide routier fusionné, sans doublon)', () => {
    expect(catalog).toHaveLength(168);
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

  it.each([
    ['le refus de se soumettre aux vérifications de l’imprégnation alcoolique', 'L. 234-8', '3 ans'],
    ['le refus de se soumettre aux vérifications de l’usage de stupéfiants', 'L. 235-3', '3 ans'],
    ['le blanchiment', '324-1', '5 ans'],
    ['les actes de terrorisme', '421-1', '421-3'],
  ])('fiche ajoutée lot contenu : %s (art. %s), priorité, piège et peine de référence', (name, article, peine) => {
    const item = catalog.find(
      (i) => normalizeForSearch(i.infraction.replace(/\*\*/g, '')) === normalizeForSearch(name),
    );
    expect(item, name).toBeDefined();
    expect(item?.legal).toContain(article);
    expect(item?.priorite).toBe('freq');
    expect(item?.noteExamen).toContain('Piège');
    expect(item?.peines?.peineSimple).toContain(peine);
    expect(item?.materiel).toContain('**');
    expect(item?.moral).toContain('**');
  });

  it('blanchiment et terrorisme : peines aggravées de référence liées à la fiche', () => {
    const blanchiment = catalog.find((i) => normalizeForSearch(i.infraction.replace(/\*\*/g, '')) === 'le blanchiment');
    expect(blanchiment?.peines?.aggravantes).toHaveLength(2);
    expect(blanchiment?.peines?.aggravantes[0]?.peine).toContain('10 ans');
    const terrorisme = catalog.find(
      (i) => normalizeForSearch(i.infraction.replace(/\*\*/g, '')) === 'les actes de terrorisme',
    );
    expect(terrorisme?.peines?.aggravantes.length).toBeGreaterThanOrEqual(7);
    expect(terrorisme?.peines?.aggravantes[0]?.peine).toContain('perpétuité');
  });

  it('priorité examen explicite sur 168/168 fiches, piège sur chaque core/fréquence', () => {
    // Aucune ligne ne repose sur le défaut « secours » du catalogue :
    // la priorité est écrite dans les données, ligne par ligne.
    for (const section of recapSections) {
      for (const row of section.rows) {
        expect(row.priorite, row.infraction).toBeDefined();
      }
    }
    const count = (p: string) => catalog.filter((i) => i.priorite === p).length;
    expect(count('core') + count('freq') + count('secours')).toBe(168);
    expect(count('core')).toBeGreaterThan(0);
    expect(count('freq')).toBeGreaterThan(0);
    for (const item of catalog.filter((i) => i.priorite !== 'secours')) {
      expect(item.noteExamen?.length, item.infraction).toBeGreaterThan(20);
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
