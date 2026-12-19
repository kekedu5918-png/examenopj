/**
 * Normalisation pour la recherche plein texte : minuscules, suppression des
 * accents (décomposition NFD + retrait des diacritiques) et espaces réduits.
 * À appliquer des deux côtés (requête et contenu indexé) pour que
 * « sequestration » trouve « séquestration » et « stupefiants » trouve
 * « stupéfiants », sans casser la recherche par article (« 433-3 »).
 */
export function normalizeForSearch(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}
