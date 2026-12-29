/**
 * Valeurs JS des tokens de la DA H : miroir exact des tokens CSS `--ij-*`
 * définis dans `src/styles/globals.css` (source de vérité unique depuis
 * le lot « design — système complet », 2026-12-28).
 *
 * À n'utiliser que là où une classe Tailwind ne peut pas s'appliquer :
 * attributs SVG (`stroke`), tableaux de couleurs JS (confettis, anneaux),
 * styles calculés. Partout ailleurs, les classes tokens font foi :
 * `bg-ij-accent`, `text-ij-text-muted`, `border-ij-border-medium`… —
 * une seule définition par rôle, dans globals.css. La synchronisation
 * de ce miroir avec globals.css est vérifiée par `a11y-guard.test.ts`.
 */
export const SEMANTIC_COLORS = {
  accent: '#1B4D3E',
  success: '#1B4D3E',
  warning: '#92600A',
  danger: '#991B1B',
  accentSoft: '#E8EFE9',
  accentMid: '#4A6A5F',
  warningSoft: '#F3ECD9',
  warningDeep: '#7A5B12',
  dangerSoft: '#F7E8E6',
  dangerDeep: '#8C2B1F',
  disabledBg: '#E9EBE7',
  disabledText: '#3F4A45',
} as const;

export type SemanticColorRole = keyof typeof SEMANTIC_COLORS;

/** Échelle neutre unique de la DA H (fonds, filets, encres). */
export const NEUTRAL_COLORS = {
  bg: '#F7F7F5',
  surface: '#FFFFFE',
  surface2: '#F0F0EC',
  surface3: '#F1F1EE',
  border: '#E6E6E1',
  borderMedium: '#C9C9C2',
  borderStrong: '#B8B8B0',
  text: '#111113',
  textMuted: '#6B6B70',
  textSubtle: '#5F5F64',
  primary: '#111113',
} as const;

export type NeutralColorRole = keyof typeof NEUTRAL_COLORS;
