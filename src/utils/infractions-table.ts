import { NATURE_BY_ARTICLE, NATURE_BY_ID, NATURE_MIXTE_IDS } from '@/data/infraction-nature';
import type { InfractionCatalogItem, RecapPriorite } from '@/data/recapitulatif-data';
import { PRIORITE_ORDER } from '@/data/recapitulatif-data';
import { derivePeineFromLegal, stripMdBold } from '@/utils/infraction-display-derive';

export type InfractionNature = 'crime' | 'delit' | 'contravention' | 'a-verifier';
export type InfractionSortKey = 'priorite' | 'classification' | 'nom' | 'article' | 'nature';
export type SortDirection = 'asc' | 'desc';

export const PRIORITE_META: Record<
  RecapPriorite,
  { label: string; shortLabel: string; dots: 1 | 2 | 3; description: string }
> = {
  core: {
    label: 'Incontournable',
    shortLabel: 'Incontournable',
    dots: 3,
    description: 'À savoir par cœur en premier : qualification centrale et très transversale.',
  },
  freq: {
    label: 'Forte chance',
    shortLabel: 'Forte chance',
    dots: 2,
    description: 'Forte chance d’être mobilisée dans un cas pratique ou à l’oral : à maîtriser juste après les incontournables.',
  },
  secours: {
    label: 'À connaître',
    shortLabel: 'À connaître',
    dots: 1,
    description: 'Dans le référentiel à connaître, sans signal renforcé de priorité dans nos données éditoriales.',
  },
};

export const NATURE_META: Record<InfractionNature, { label: string; order: number }> = {
  crime: { label: 'Crime', order: 0 },
  delit: { label: 'Délit', order: 1 },
  contravention: { label: 'Contravention', order: 2 },
  'a-verifier': { label: 'Nature variable', order: 3 },
};

/**
 * Nature issue des tableaux de classification des fascicules SDCP
 * (voir src/data/infraction-nature.ts), sinon déduite du libellé de peine
 * déjà présent dans la fiche. Jamais devinée : les fiches mixtes ou sans
 * source restent en « nature variable » (libellé candidat, pas un TODO interne).
 */
export function getInfractionNature(
  item: Pick<InfractionCatalogItem, 'legal'> & Partial<Pick<InfractionCatalogItem, 'id'>>,
): InfractionNature {
  if (item.id && NATURE_MIXTE_IDS.has(item.id)) return 'a-verifier';
  if (item.id && NATURE_BY_ID[item.id]) return NATURE_BY_ID[item.id]!;
  const articles = item.legal.match(/(?:R\.|L\.)?\s?\d{3,4}-\d+(?:-\d+)?/g) ?? [];
  for (const raw of articles) {
    const nature = NATURE_BY_ARTICLE[raw.replace(/\s/g, '')];
    if (nature) return nature;
  }
  const peine = derivePeineFromLegal(item.legal);
  if (peine.label === '—') return 'a-verifier';
  if (peine.tier === 'crime') return 'crime';
  if (peine.tier === 'contravention') return 'contravention';
  return 'delit';
}

export function getPriorite(item: Pick<InfractionCatalogItem, 'priorite'>): RecapPriorite {
  return item.priorite ?? 'secours';
}

const FASCICULE_ORDER: Record<InfractionCatalogItem['fascicule'], number> = {
  F01: 1,
  F02: 2,
  F03: 3,
  F04: 4,
  F05: 5,
  F06: 6,
  F07: 7,
};

function compareText(a: string, b: string): number {
  return stripMdBold(a).localeCompare(stripMdBold(b), 'fr', { numeric: true, sensitivity: 'base' });
}

export function compareInfractions(
  a: InfractionCatalogItem,
  b: InfractionCatalogItem,
  sortKey: InfractionSortKey,
  direction: SortDirection = 'asc',
): number {
  const dir = direction === 'asc' ? 1 : -1;
  let cmp = 0;

  if (sortKey === 'priorite') {
    cmp = PRIORITE_ORDER[getPriorite(a)] - PRIORITE_ORDER[getPriorite(b)];
    if (cmp === 0) cmp = FASCICULE_ORDER[a.fascicule] - FASCICULE_ORDER[b.fascicule];
    if (cmp === 0) cmp = compareText(a.groupTitle, b.groupTitle);
    if (cmp === 0) cmp = compareText(a.infraction, b.infraction);
  } else if (sortKey === 'classification') {
    cmp = FASCICULE_ORDER[a.fascicule] - FASCICULE_ORDER[b.fascicule];
    if (cmp === 0) cmp = compareText(a.groupTitle, b.groupTitle);
    if (cmp === 0) cmp = PRIORITE_ORDER[getPriorite(a)] - PRIORITE_ORDER[getPriorite(b)];
    if (cmp === 0) cmp = compareText(a.infraction, b.infraction);
  } else if (sortKey === 'nom') {
    cmp = compareText(a.infraction, b.infraction);
  } else if (sortKey === 'article') {
    cmp = compareText(a.legal, b.legal);
    if (cmp === 0) cmp = compareText(a.infraction, b.infraction);
  } else {
    cmp = NATURE_META[getInfractionNature(a)].order - NATURE_META[getInfractionNature(b)].order;
    if (cmp === 0) cmp = PRIORITE_ORDER[getPriorite(a)] - PRIORITE_ORDER[getPriorite(b)];
    if (cmp === 0) cmp = compareText(a.infraction, b.infraction);
  }

  return cmp * dir;
}

export function sortInfractions(
  items: InfractionCatalogItem[],
  sortKey: InfractionSortKey,
  direction: SortDirection = 'asc',
): InfractionCatalogItem[] {
  return [...items].sort((a, b) => compareInfractions(a, b, sortKey, direction));
}

export function countByPriorite(items: InfractionCatalogItem[]): Record<RecapPriorite, number> {
  return items.reduce<Record<RecapPriorite, number>>(
    (acc, item) => {
      acc[getPriorite(item)] += 1;
      return acc;
    },
    { core: 0, freq: 0, secours: 0 },
  );
}

export function countByNature(items: InfractionCatalogItem[]): Record<InfractionNature, number> {
  return items.reduce<Record<InfractionNature, number>>(
    (acc, item) => {
      acc[getInfractionNature(item)] += 1;
      return acc;
    },
    { crime: 0, delit: 0, contravention: 0, 'a-verifier': 0 },
  );
}

/** Référence courte pour les lignes mobiles : sans parenthèses ni glose. */
export function shortLegalRef(legal: string): string {
  const sansParenthese = legal.split(' (')[0].trim();
  if (sansParenthese.length <= 36) return sansParenthese;
  return sansParenthese.split(' — ')[0].trim();
}

