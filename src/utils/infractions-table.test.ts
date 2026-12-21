import { describe, expect, it } from 'vitest';

import type { PublicInfractionItem } from '@/data/infractions-public';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import {
  countByNature,
  countByPriorite,
  getInfractionNature,
  PRIORITE_META,
  shortLegalRef,
  sortInfractions,
} from '@/utils/infractions-table';
import { toPublicInfractionsCatalog } from '@/utils/public-infractions-catalog';

const base: Omit<PublicInfractionItem, 'id' | 'infraction' | 'legal' | 'family' | 'themeOrder' | 'recapParam' | 'motPourMot' | 'groupTitle' | 'priorite'> = {
  materiel: 'Matériel',
  moral: 'Moral',
};

function item(partial: Partial<PublicInfractionItem> & Pick<PublicInfractionItem, 'id' | 'infraction'>): PublicInfractionItem {
  return {
    family: 'biens',
    themeOrder: 2,
    recapParam: 'biens',
    motPourMot: { materiel: [], moral: [] },
    groupTitle: 'Biens',
    legal: 'Art. 311-1 C.P. — 3 ans / 45000 €',
    priorite: 'secours',
    ...base,
    ...partial,
  };
}

describe('tableau des infractions', () => {
  it('trie par priorité puis classification', () => {
    const rows = [
      item({ id: 'a', infraction: 'À connaître', priorite: 'secours' }),
      item({ id: 'b', infraction: 'Forte chance', priorite: 'freq' }),
      item({ id: 'c', infraction: 'Incontournable', priorite: 'core', family: 'personnes', themeOrder: 1 }),
    ];
    expect(sortInfractions(rows, 'priorite').map((r) => r.id)).toEqual(['c', 'b', 'a']);
    expect(sortInfractions(rows, 'priorite', 'desc').map((r) => r.id)).toEqual(['a', 'b', 'c']);
  });

  it('trie par classification, nom, article et nature', () => {
    const rows = [
      item({ id: 'biens', infraction: 'Vol', family: 'biens', themeOrder: 2, groupTitle: 'Vol', legal: 'Art. 311-1 C.P. — 3 ans' }),
      item({ id: 'personnes', infraction: 'Meurtre', family: 'personnes', themeOrder: 1, groupTitle: 'Vie', legal: 'Art. 221-1 C.P. — réclusion criminelle' }),
      item({ id: 'contra', infraction: 'Tapage', family: 'ordre-public', themeOrder: 4, groupTitle: 'Paix', legal: 'Art. R.623-2 C.P. — contravention de 3e classe' }),
    ];
    expect(sortInfractions(rows, 'classification').map((r) => r.id)).toEqual(['personnes', 'biens', 'contra']);
    expect(sortInfractions(rows, 'nom').map((r) => r.id)).toEqual(['personnes', 'contra', 'biens']);
    expect(sortInfractions(rows, 'article').map((r) => r.id)).toEqual(['personnes', 'biens', 'contra']);
    expect(sortInfractions(rows, 'nature').map((r) => r.id)).toEqual(['personnes', 'biens', 'contra']);
  });

  it('nature depuis les tableaux de classification des fascicules, jamais devinée', () => {
    expect(getInfractionNature({ legal: 'Art. 433-3 C.P.' })).toBe('delit');
    expect(getInfractionNature({ legal: 'Art. 221-1 C.P.' })).toBe('crime');
    expect(getInfractionNature({ legal: 'Art. R. 635-1 C.P.' })).toBe('contravention');
    // Article absent des sources : on ne devine pas.
    expect(getInfractionNature({ legal: 'Art. 999-9 C.P.' })).toBe('a-verifier');
    // Fiche mixte : contravention simple / délit aggravé.
    expect(
      getInfractionNature({ id: 'f01-p1-r7', legal: 'Art. R.624-1 C.P. (sans ITT) / Art. R.625-1 C.P. (ITT ≤ 8 j) / Art. 222-13 C.P. (circonstances aggravantes)' }),
    ).toBe('a-verifier');
  });

  it('compte les priorités et natures du catalogue complet', () => {
    const catalog = toPublicInfractionsCatalog(getInfractionsCatalog());
    const priorites = countByPriorite(catalog);
    const natures = countByNature(catalog);
    expect(priorites.core + priorites.freq + priorites.secours).toBe(168);
    // Nature classée depuis les fascicules : 162/168, 6 mixtes ou sans source
    // (222-14 al. 6 classé délit comme 222-14, F01 p.61-63).
    expect(natures).toEqual({ crime: 11, delit: 149, contravention: 2, 'a-verifier': 6 });
    expect(priorites.core).toBeGreaterThan(0);
    expect(priorites.freq).toBeGreaterThan(0);
  });

  it('affiche une méthodologie honnête, sans promesse de sujet', () => {
    expect(PRIORITE_META.core.dots).toBe(3);
    expect(PRIORITE_META.freq.label).toBe('Forte chance');
    expect(PRIORITE_META.secours.description).toContain('sans signal renforcé');
  });

  it('raccourcit la référence légale pour les lignes mobiles', () => {
    expect(shortLegalRef('Art. 221-18 C.P. (loi n° 2025-622 du 09/07/2025)')).toBe('Art. 221-18 C.P.');
    expect(shortLegalRef('Art. 221-1 C.P.')).toBe('Art. 221-1 C.P.');
    expect(shortLegalRef('Art. 221-3 C.P. — qualification du meurtre aggravé par la préméditation')).toBe('Art. 221-3 C.P.');
  });
});
