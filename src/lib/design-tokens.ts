/**
 * Valeurs JS des rôles sémantiques de la DA H (lot design « finitions »,
 * 2026-12-28) : miroir exact des tokens CSS `--ij-*` définis dans
 * `src/styles/globals.css` (accent/success #1B4D3E, warning #92600A,
 * danger #991B1B).
 *
 * À n'utiliser que là où une classe Tailwind ne peut pas s'appliquer :
 * attributs SVG (`stroke`), tableaux de couleurs JS (confettis, anneaux),
 * styles calculés. Partout ailleurs, les classes tokens font foi :
 * `bg-ij-accent`, `text-ij-success`, `border-ij-warning`,
 * `text-ij-danger`… — une seule définition par rôle, dans globals.css.
 */
export const SEMANTIC_COLORS = {
  accent: '#1B4D3E',
  success: '#1B4D3E',
  warning: '#92600A',
  danger: '#991B1B',
} as const;

export type SemanticColorRole = keyof typeof SEMANTIC_COLORS;
