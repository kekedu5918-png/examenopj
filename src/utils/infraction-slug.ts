/**
 * Slugs publics lisibles des fiches infractions : dérivés du nom de
 * l'infraction (ex. « non-assistance-a-personne-en-peril »), jamais des
 * identifiants internes positionnels du catalogue, qui restent la clé de
 * progression des comptes et ne doivent pas apparaître dans les URL.
 */

export type InfractionSlugSource = {
  id: string;
  infraction: string;
  legal: string;
};

/** Ancien slug codé (identifiant interne positionnel) encore présent dans des liens partagés / indexés. */
export const LEGACY_INFRACTION_SLUG_PATTERN = /^[a-z]\d{2}(?:-p\d)?(?:-[a-z]+)?-r\d+$/;

const LEADING_ARTICLE = /^(?:le|la|les)\s+|^l['’]\s*/i;

export function plainInfractionName(raw: string): string {
  return raw
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function slugifyInfractionName(raw: string): string {
  const name = plainInfractionName(raw)
    .replace(/≥/g, ' au moins ')
    .replace(/≤/g, ' au plus ')
    .replace(/>/g, ' plus de ')
    .replace(/</g, ' moins de ')
    .replace(LEADING_ARTICLE, '');
  const slug = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’]/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
  return slug || 'infraction';
}

function legalArticleSuffix(legal: string): string | null {
  const match = legal.match(/art\.?\s*([A-Z]?\s?\d[\d-]*)/i);
  if (!match) return null;
  const article = match[1]!.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return article ? `art-${article}` : null;
}

/**
 * Correspondance id interne -> slug public, déterministe sur tout le
 * catalogue. En cas d'homonymes, le numéro d'article désambiguïse ; à défaut,
 * un suffixe numérique stable (ordre du catalogue).
 */
export function buildInfractionSlugMap(
  catalog: readonly InfractionSlugSource[],
): Map<string, string> {
  const taken = new Set<string>();
  const map = new Map<string, string>();
  for (const item of catalog) {
    const base = slugifyInfractionName(item.infraction);
    let slug = base;
    if (taken.has(slug)) {
      const article = legalArticleSuffix(item.legal);
      if (article && !taken.has(`${base}-${article}`)) {
        slug = `${base}-${article}`;
      } else {
        let n = 2;
        while (taken.has(`${base}-${n}`)) n += 1;
        slug = `${base}-${n}`;
      }
    }
    taken.add(slug);
    map.set(item.id, slug);
  }
  return map;
}

export function infractionSlugFor(
  item: InfractionSlugSource,
  catalog: readonly InfractionSlugSource[],
): string {
  return buildInfractionSlugMap(catalog).get(item.id) ?? slugifyInfractionName(item.infraction);
}

export type ResolvedInfractionSlug<T extends InfractionSlugSource> = {
  item: T;
  /** Slug public canonique (lisible). */
  slug: string;
  /** Vrai si l'URL demandée utilisait l'ancien identifiant codé : rediriger en 301. */
  isLegacy: boolean;
};

export function resolveInfractionSlug<T extends InfractionSlugSource>(
  catalog: readonly T[],
  requestedSlug: string,
): ResolvedInfractionSlug<T> | null {
  const slugMap = buildInfractionSlugMap(catalog);
  const bySlug = catalog.find((item) => slugMap.get(item.id) === requestedSlug);
  if (bySlug) return { item: bySlug, slug: requestedSlug, isLegacy: false };
  const byLegacyId = catalog.find((item) => item.id === requestedSlug);
  if (byLegacyId) {
    return { item: byLegacyId, slug: slugMap.get(byLegacyId.id)!, isLegacy: true };
  }
  return null;
}
