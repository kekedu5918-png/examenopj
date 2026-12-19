import { SYNTHESES_THEMES } from '@/data/syntheses-registry';
import { normalizeForSearch } from '@/utils/search-normalize';

/**
 * Recherche publique du hero : infractions ET fondamentaux.
 * Avant, le hero cherchait uniquement dans les infractions, donc
 * « garde à vue » (exemple affiché) menait à 0 résultat alors que la
 * fiche fondamentaux et la synthèse existent.
 */

export type RechercheResultat = {
  kind: 'fondamentaux' | 'infractions';
  title: string;
  detail: string;
  href: string;
  /** 0 = titre commence par la requête, 1 = titre la contient, 2 = corps. */
  rank: number;
};

export type RechercheInfraction = {
  id: string;
  infraction: string;
  legal: string;
  groupTitle: string;
  materiel: string;
  moral: string;
};

export type RechercheFondamental = {
  slug: string;
  title: string;
  description?: string;
  tags: string[];
};

/** Fiches synthèse hors catalogue des 46, mais bien réelles et publiques. */
export const RECHERCHE_SYNTHESES: readonly RechercheFondamental[] = [
  {
    slug: 'garde-a-vue-audition-libre',
    title: 'Garde à vue et audition libre — synthèse',
    description:
      'Placement, durées par régime, droits avec délais et autorités, mineurs, audition libre et auto-test pour l’oral OPJ.',
    tags: ['garde à vue', 'audition libre', 'synthèse'],
  },
  ...SYNTHESES_THEMES.map((t) => ({
    slug: t.slug,
    title: `${t.titre} — synthèse`,
    description: t.description,
    tags: ['synthèse', ...t.sections.map((section) => section.titre)],
  })),
];

function cleanLabel(label: string): string {
  return label.replace(/\*\*/g, '').trim();
}

/**
 * Correspondance : phrase exacte normalisée, ou tous les mots significatifs
 * (≥ 3 lettres) présents. « garde a vue » trouve « La garde à vue ».
 */
export function matchesRecherche(haystack: string, query: string): boolean {
  const hay = normalizeForSearch(haystack);
  const q = normalizeForSearch(query);
  if (!q) return false;
  if (hay.includes(q)) return true;
  const tokens = q.split(' ').filter((t) => t.length >= 3);
  return tokens.length > 0 && tokens.every((t) => hay.includes(t));
}

function rankFor(title: string, query: string): number {
  const t = normalizeForSearch(cleanLabel(title));
  const q = normalizeForSearch(query);
  if (t.startsWith(q)) return 0;
  if (matchesRecherche(title, query)) return 1;
  return 2;
}

export function searchPublicContent(
  query: string,
  infractions: readonly RechercheInfraction[],
  fondamentaux: readonly RechercheFondamental[],
  limitPerKind = 12
): { fondamentaux: RechercheResultat[]; infractions: RechercheResultat[]; total: number } {
  const q = query.trim();
  if (!q) return { fondamentaux: [], infractions: [], total: 0 };

  const fond: RechercheResultat[] = [...fondamentaux, ...RECHERCHE_SYNTHESES]
    .filter((f) => matchesRecherche(`${f.title} ${f.description ?? ''} ${f.tags.join(' ')}`, q))
    .map((f) => ({
      kind: 'fondamentaux' as const,
      title: f.title,
      detail: f.description ?? 'Fiche fondamentaux',
      href: `/fondamentaux/${f.slug}`,
      rank: rankFor(f.title, q),
    }))
    .sort((a, b) => a.rank - b.rank || a.title.localeCompare(b.title, 'fr'))
    .slice(0, limitPerKind);

  const infr: RechercheResultat[] = infractions
    .filter((i) => matchesRecherche(`${i.infraction} ${i.legal} ${i.groupTitle} ${i.materiel} ${i.moral}`, q))
    .map((i) => ({
      kind: 'infractions' as const,
      title: cleanLabel(i.infraction),
      detail: `${i.legal} · ${i.groupTitle}`,
      href: `/infractions?inf=${encodeURIComponent(i.id)}`,
      rank: rankFor(i.infraction, q),
    }))
    .sort((a, b) => a.rank - b.rank || a.title.localeCompare(b.title, 'fr'))
    .slice(0, limitPerKind);

  return { fondamentaux: fond, infractions: infr, total: fond.length + infr.length };
}
