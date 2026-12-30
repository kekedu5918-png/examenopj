/**
 * Source de vérité unique des ancres de section des fiches
 * (lot correctif ancre + icônes, 2026-12-30).
 *
 * Convention : l'ancre canonique d'une section est le slug de son
 * titre, calculé par `sectionAnchorSlug`. C'est ce format que la
 * banque quiz Fondamentaux stocke dans `ficheSection` (lien « Revoir
 * la fiche » après réponse), et c'est à partir de lui que chaque
 * rendu de fiche retrouve sa section :
 *
 * - fiches cours V3 : `splitMarkdownByH2` dérive l'id de section du
 *   slug canonique, et l'accordéon rend l'id DOM
 *   `fiche-section-<slug canonique>` (`ficheSectionDomId`) ;
 * - fiches legacy : `MarkdownArticle` pose le slug canonique comme
 *   `id` des titres h1/h2/h3 (ancre native du navigateur) ;
 * - synthèses : les accordéons résolvent le hash par
 *   `resolveFicheSectionId` (id propre, slug du titre, ou slug du
 *   titre débarrassé de sa numérotation « N. » d'affichage).
 *
 * Avant ce lot, la banque référençait le slug nu pendant que les
 * fiches rendaient des ids `fiche-section-h2-<index>-<slug tronqué>` :
 * aucun élément ne portait l'id visé et le lien arrivait en haut de
 * fiche (audit complet du 2026-12-30 au soir, §2.1).
 */

/** Préfixe des ids DOM des sections d'accordéon des fiches cours. */
export const FICHE_SECTION_ID_PREFIX = 'fiche-section-';

/**
 * Slug canonique d'un titre de section : minuscules, décomposition
 * NFD sans diacritiques, toute suite de caractères hors [a-z0-9]
 * devient un seul '-', '-' de bord retirés.
 */
export function sectionAnchorSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Id DOM rendu par l'accordéon d'une fiche cours pour une section. */
export function ficheSectionDomId(sectionId: string): string {
  return `${FICHE_SECTION_ID_PREFIX}${sectionId}`;
}

export type FicheSectionCandidate = {
  id: string;
  title: string;
};

/**
 * Résout un hash d'URL (avec ou sans '#', avec ou sans le préfixe
 * `fiche-section-`) vers l'id de la section cible parmi `candidates`,
 * ou `null` si aucune section ne correspond.
 *
 * Ordre de résolution : id exact, slug canonique du titre, slug du
 * titre sans sa numérotation d'affichage (« 3. Titre » → « Titre »).
 * Repli mono-section : si la fiche n'a qu'une seule section (fiche
 * sans H2, rendue en un bloc « Contenu »), tout hash non vide la
 * désigne — le `ficheSection` de la banque y vaut pour le titre H1
 * de la fiche entière.
 */
export function resolveFicheSectionId(
  hash: string,
  candidates: ReadonlyArray<FicheSectionCandidate>,
): string | null {
  let key = hash.replace(/^#/, '').trim();
  if (!key) return null;
  try {
    key = decodeURIComponent(key);
  } catch {
    /* hash non décodable : on le prend tel quel */
  }
  if (key.startsWith(FICHE_SECTION_ID_PREFIX)) {
    key = key.slice(FICHE_SECTION_ID_PREFIX.length);
  }
  if (!key) return null;
  for (const c of candidates) {
    if (c.id === key) return c.id;
  }
  for (const c of candidates) {
    if (sectionAnchorSlug(c.title) === key) return c.id;
  }
  for (const c of candidates) {
    const sansNumero = c.title.replace(/^\d+\.\s*/, '');
    if (sansNumero !== c.title && sectionAnchorSlug(sansNumero) === key) return c.id;
  }
  if (candidates.length === 1) return candidates[0].id;
  return null;
}
