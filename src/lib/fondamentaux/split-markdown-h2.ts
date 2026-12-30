import { sectionAnchorSlug } from '@/lib/fiche-section-anchor';

/**
 * Découpe un markdown en sections pour accordéons (tout bloc avant le premier ## + chaque ##).
 *
 * Nettoyage candidat (défense en profondeur, le contenu source est déjà propre) :
 * - les scans de synthèse `![p. xx](…)` ne partent jamais dans le payload ;
 * - le H1 du corps est retiré où qu'il soit dans l'intro (il doublait le
 *   titre du hero dans l'accordéon « Introduction et repères » sur 39/46 fiches,
 *   parce que des images précédaient le H1 et bloquaient l'ancien strip).
 */
const PAGE_SCAN_IMAGE = /^!\[(?:Capture )?p\. \d+[^\]]*\]\([^)]+\)\s*$/gm;

export function stripPageScanImages(markdown: string): string {
  return markdown.replace(PAGE_SCAN_IMAGE, '').replace(/\n{3,}/g, '\n\n');
}

export function splitMarkdownByH2(markdown: string): Array<{ id: string; title: string; bodyMd: string }> {
  const trimmed = stripPageScanImages(markdown).trim();
  if (!trimmed) return [];

  const re = /^## (.+)$/gm;
  const matches = [...trimmed.matchAll(re)];
  const out: Array<{ id: string; title: string; bodyMd: string }> = [];

  if (matches.length === 0) {
    const bodyMd = trimmed.replace(/^#\s[^\n]*\n+/u, '').trim();
    return bodyMd ? [{ id: 'contenu', title: 'Contenu', bodyMd }] : [];
  }

  const head = trimmed
    .slice(0, matches[0].index!)
    .replace(/^#\s[^\n]*$/mu, '')
    .trim();
  const usedIds = new Set<string>();
  if (head) {
    out.push({ id: 'intro', title: 'Introduction et repères', bodyMd: head });
    usedIds.add('intro');
  }

  for (let i = 0; i < matches.length; i++) {
    const title = matches[i][1].trim();
    const start = matches[i].index! + matches[i][0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index! : trimmed.length;
    const bodyMd = trimmed.slice(start, end).trim();
    // Id de section = slug canonique du titre (source de vérité
    // unique, `src/lib/fiche-section-anchor.ts`) : c'est ce format
    // que la banque quiz référence dans `ficheSection`, et l'id DOM
    // rendu par l'accordéon est `fiche-section-<id>`. Un titre répété
    // dans la même fiche reçoit un suffixe -2, -3…
    const baseSlug = sectionAnchorSlug(title) || `section-${i}`;
    let id = baseSlug;
    for (let n = 2; usedIds.has(id); n++) {
      id = `${baseSlug}-${n}`;
    }
    usedIds.add(id);
    out.push({ id, title, bodyMd });
  }

  return out;
}

/** Retire le titre `# …` de tête (même précédé d'images) pour éviter le doublon avec le hero V3. */
export function stripLeadingH1(markdown: string): string {
  const clean = stripPageScanImages(markdown);
  const firstH2 = clean.search(/^## /mu);
  const head = firstH2 === -1 ? clean : clean.slice(0, firstH2);
  const rest = firstH2 === -1 ? '' : clean.slice(firstH2);
  return `${head.replace(/^#\s[^\n]*\n*/mu, '')}${rest}`.trimStart();
}
