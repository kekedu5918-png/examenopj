import { getInfractionEssentiel } from '@/data/infractions-essentiel';
import type {
  InfractionFamilyId,
  PublicInfractionItem,
  PublicInfractionSummaryItem,
} from '@/data/infractions-public';
import {
  type InfractionCatalogItem,
  infractionToRecapFilter,
  type RecapFasciculeId,
  recapFilterUrlParam,
} from '@/data/recapitulatif-data';
import { extractMotPourMotSegments } from '@/utils/mot-pour-mot';

export const FAMILY_BY_THEME: Record<RecapFasciculeId, InfractionFamilyId> = {
  F01: 'personnes',
  F02: 'biens',
  F03: 'circulation',
  F04: 'ordre-public',
  F05: 'stupefiants',
  F06: 'mineurs-famille',
  F07: 'armes',
};

const ORDER_BY_THEME: Record<RecapFasciculeId, number> = {
  F01: 1,
  F02: 2,
  F03: 3,
  F04: 4,
  F05: 5,
  F06: 6,
  F07: 7,
};

/**
 * Convertit le catalogue interne en forme publique avant envoi au client :
 * codes de support, champs de source et notes éditoriales internes retirés.
 */
export function toPublicInfractionItem(item: InfractionCatalogItem, raw?: InfractionCatalogItem): PublicInfractionItem {
  return {
    id: item.id,
    family: FAMILY_BY_THEME[item.fascicule],
    themeOrder: ORDER_BY_THEME[item.fascicule],
    partLabel: item.fasciculePart,
    groupTitle: item.groupTitle,
    infraction: item.infraction,
    legal: item.legal,
    materiel: item.materiel,
    moral: item.moral,
    priorite: item.priorite,
    alsoFamilies: item.alsoInFascicules?.map((f) => FAMILY_BY_THEME[f]),
    noteExamen: item.noteExamen,
    flashcardsCat: item.flashcardsCat,
    tentative: item.tentative,
    complicite: item.complicite,
    elementsValides: item.elementsSource === 'fascicule_audit' ? true : undefined,
    recapParam: recapFilterUrlParam(infractionToRecapFilter(item)),
    motPourMot: {
      materiel: extractMotPourMotSegments(raw?.materiel ?? item.materiel),
      moral: extractMotPourMotSegments(raw?.moral ?? item.moral),
    },
    peines: item.peines
      ? {
          peineSimple: item.peines.peineSimple,
          aggravantes: item.peines.aggravantes,
          tentative: item.peines.tentative,
          complicite: item.peines.complicite,
          immunite: item.peines.immunite,
        }
      : undefined,
  };
}

export function toPublicInfractionsCatalog(
  items: InfractionCatalogItem[],
  rawItems?: InfractionCatalogItem[],
): PublicInfractionItem[] {
  const rawById = new Map((rawItems ?? []).map((i) => [i.id, i]));
  return items.map((item) => toPublicInfractionItem(item, rawById.get(item.id)));
}

import { buildInfractionSlugMap } from '@/utils/infraction-slug';

/** Extrait d'affichage des cartes quand aucun segment mot pour mot n'existe :
 * texte plein (markdown retiré), tronqué comme le repli historique des cartes. */
function extraitCarte(text: string): string {
  const plain = text.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
  return plain.length > 160 ? `${plain.slice(0, 157)}…` : plain;
}

/**
 * Carte résumée pour la page liste `/infractions` : dérivée de la forme
 * publique complète (mêmes valeurs pour les champs conservés), sans les
 * textes de détail — ils vivent sur `/infractions/[slug]`.
 */
export function toPublicInfractionSummary(
  full: PublicInfractionItem,
  slug: string,
): PublicInfractionSummaryItem {
  const essentiel = getInfractionEssentiel(full.id);
  return {
    id: full.id,
    slug,
    family: full.family,
    themeOrder: full.themeOrder,
    partLabel: full.partLabel,
    groupTitle: full.groupTitle,
    infraction: full.infraction,
    legal: full.legal,
    priorite: full.priorite,
    alsoFamilies: full.alsoFamilies,
    noteExamen: full.noteExamen,
    ...(essentiel
      ? {
          essentiel: {
            etiquette: essentiel.etiquettes?.[0] ?? 'Définition',
            quoi: extraitCarte(essentiel.quoi),
          },
        }
      : {}),
    peineSimple: full.peines ? full.peines.peineSimple : undefined,
    recapParam: full.recapParam,
    motPourMot: full.motPourMot,
    ...(full.motPourMot.materiel.length === 0
      ? { materielExtrait: extraitCarte(full.materiel) }
      : {}),
    ...(full.motPourMot.moral.length === 0 ? { moralExtrait: extraitCarte(full.moral) } : {}),
  };
}

export function toPublicInfractionSummaryCatalog(
  items: InfractionCatalogItem[],
  rawItems?: InfractionCatalogItem[],
): PublicInfractionSummaryItem[] {
  const full = toPublicInfractionsCatalog(items, rawItems);
  const slugMap = buildInfractionSlugMap(full);
  return full.map((item) => toPublicInfractionSummary(item, slugMap.get(item.id) ?? item.id));
}

import { themeShortLabel } from '@/data/fascicules-list';
import type { PublicRecapSection } from '@/data/infractions-public';
import { recapSections } from '@/data/recapitulatif-data';

/** Sections récapitulatif publiques : aucun code interne, lignes nettoyées. */
export function toPublicRecapSections(): PublicRecapSection[] {
  return recapSections.map((s) => ({
    id: s.id,
    themeLabel: themeShortLabel(Number(s.fascicule.slice(1))),
    partLabel: s.fasciculePart,
    groupTitle: s.groupTitle,
    headerClass: s.headerClass,
    filterParam:
      s.fascicule === 'F01'
        ? s.fasciculePart === 'Partie 1'
          ? 'personnes-partie-1'
          : 'personnes-partie-2'
        : recapFilterUrlParam(
            ({ F02: 'f02', F03: 'f03', F04: 'f04', F05: 'f05', F06: 'f06', F07: 'f07' } as const)[
              s.fascicule as 'F02' | 'F03' | 'F04' | 'F05' | 'F06' | 'F07'
            ],
          ),
    // Double classement sans doublon au catalogue : les fiches rattachées à
    // une autre famille (ex. homicide et blessures routiers, aussi en
    // circulation) sont réinjectées dans la première section de cette famille.
    rows: [
      ...s.rows,
      ...(recapSections.find((x) => x.fascicule === s.fascicule) === s
        ? recapSections
            .filter((x) => x.fascicule !== s.fascicule)
            .flatMap((x) => x.rows.filter((r) => r.alsoInFascicules?.includes(s.fascicule)))
        : []),
    ]
      .filter((r) => !r.infraction.includes('À compléter') && !r.fusionnee)
      .map((r) => ({
        infraction: r.infraction,
        legal: r.legal,
        materiel: r.materiel,
        moral: r.moral,
        priorite: r.priorite,
        noteExamen: r.noteExamen,
      })),
  }));
}
