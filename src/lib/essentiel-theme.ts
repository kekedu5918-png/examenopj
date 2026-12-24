import { fasciculesList, themeShortLabel } from '@/data/fascicules-list';
import type { FicheEssentiel } from '@/lib/fondamentaux/fiche-frontmatter-v3';

/**
 * Vue « L'essentiel par thème » (lot 1, 2026-12-24) — regroupement
 * d'AFFICHAGE uniquement : aucun contenu nouveau, aucun résumé réécrit.
 * Chaque entrée reprend tel quel l'essentiel 5 lignes déjà porté par la
 * fiche (infractions : `INFRACTIONS_ESSENTIEL` ; fondamentaux :
 * frontmatter `essentiel` des 46 cours), avec un renvoi vers la fiche.
 *
 * Regroupement : les taxonomies déjà présentes dans les données, sans
 * mapping inventé —
 * - infractions : le thème du programme de leur fascicule
 *   (`fasciculesList` / `themeShortLabel`, comme le hub /infractions) ;
 * - fondamentaux : la partie du programme de leur frontmatter
 *   (`partieIndex` / `partieLabel`, comme le filtre du hub /fondamentaux).
 */

export type EssentielThemeEntry = {
  kind: 'infraction' | 'fondamental';
  /** Clé stable unique dans la vue (id catalogue ou slug cours). */
  key: string;
  titre: string;
  href: string;
  essentiel: FicheEssentiel;
};

export type EssentielThemeSection = {
  id: string;
  bloc: 'infractions' | 'fondamentaux';
  titre: string;
  /** Libellé court candidat pour la navigation par puces (thèmes infractions). */
  titreCourt?: string;
  entries: EssentielThemeEntry[];
};

export type InfractionThemeSource = {
  id: string;
  fascicule: string;
  infraction: string;
};

const PARTIE_ROMAIN = ['I', 'II', 'III', 'IV', 'V', 'VI'] as const;

export function buildInfractionsThemeSections(
  catalog: readonly InfractionThemeSource[],
  essentiels: Readonly<Record<string, FicheEssentiel>>,
  slugById: ReadonlyMap<string, string>,
): EssentielThemeSection[] {
  const byNumero = new Map<number, EssentielThemeEntry[]>();
  for (const item of catalog) {
    const essentiel = essentiels[item.id];
    const slug = slugById.get(item.id);
    if (!essentiel || !slug) continue;
    const numero = Number(item.fascicule.replace(/\D/g, ''));
    if (!Number.isFinite(numero)) continue;
    const entry: EssentielThemeEntry = {
      kind: 'infraction',
      key: item.id,
      titre: item.infraction.replace(/\*\*/g, '').replace(/\*/g, '').trim(),
      href: `/infractions/${slug}`,
      essentiel,
    };
    byNumero.set(numero, [...(byNumero.get(numero) ?? []), entry]);
  }
  return [...byNumero.entries()]
    .sort(([a], [b]) => a - b)
    .map(([numero, entries]) => ({
      id: `infractions-theme-${numero}`,
      bloc: 'infractions' as const,
      titre: fasciculesList.find((f) => f.numero === numero)?.titre ?? themeShortLabel(numero),
      titreCourt: themeShortLabel(numero),
      entries,
    }));
}

export type FondamentalThemeSource = {
  slug: string;
  title: string;
  partieIndex?: number;
  partieLabel?: string;
  essentiel?: FicheEssentiel;
};

export function buildFondamentauxThemeSections(
  summaries: readonly FondamentalThemeSource[],
): EssentielThemeSection[] {
  const byPartie = new Map<number, EssentielThemeEntry[]>();
  for (const item of summaries) {
    if (!item.essentiel || item.partieIndex == null) continue;
    const entry: EssentielThemeEntry = {
      kind: 'fondamental',
      key: item.slug,
      titre: item.title,
      href: `/fondamentaux/${item.slug}`,
      essentiel: item.essentiel,
    };
    byPartie.set(item.partieIndex, [...(byPartie.get(item.partieIndex) ?? []), entry]);
  }
  return [...byPartie.entries()]
    .sort(([a], [b]) => a - b)
    .map(([partieIndex, entries]) => ({
      id: `fondamentaux-partie-${partieIndex}`,
      bloc: 'fondamentaux' as const,
      titre: `Partie ${PARTIE_ROMAIN[partieIndex - 1] ?? partieIndex}`,
      entries,
    }));
}

export function countEntries(sections: readonly EssentielThemeSection[]): number {
  return sections.reduce((sum, s) => sum + s.entries.length, 0);
}
