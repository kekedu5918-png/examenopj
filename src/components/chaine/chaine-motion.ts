import type { CSSProperties } from 'react';

/**
 * Fluidité de la Chaîne de qualifications (directions A et B) — constantes
 * de mouvement, calquées sur la prévisualisation validée
 * (`previews-fluidite/preview.html` / `RAPPORT.md`).
 *
 * Easing unique, durées 150–450 ms, animations UNIQUEMENT sur
 * `transform` et `opacity` (le tracé de la coche anime
 * `stroke-dashoffset`, propriété de peinture SVG, sans recalcul de
 * mise en page). Aucune bibliothèque ajoutée : les classes
 * `chaine-*` de `src/styles/globals.css` portent les keyframes.
 *
 * `prefers-reduced-motion` : aucun style d'animation n'est posé
 * (voir `chaineRiseClassName` / `chaineRiseStyle`) et les classes CSS
 * sont en outre neutralisées par le bloc global en tête de
 * `globals.css` ainsi que par la règle `[data-reduced-motion='true']`.
 * Les états finaux sont donc affichés instantanément.
 */
export const CHAINE_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)' as const;

export const CHAINE_MOTION = {
  /** Pression d'un bouton (scale 0,98). */
  pressMs: 150,
  /** Sélection d'une réponse (bordure + radio). */
  selectMs: 250,
  /** Activation du nœud suivant (fond + halo). */
  nodeActivationMs: 300,
  /** Coche du nœud validé qui se dessine (tracé SVG). */
  checkMs: 380,
  /** Fondu croisé entre maillons (fondu + glissement ~10 px). */
  screenMs: 400,
  /** Feedback / récap qui glisse et fond (translateY ~12 px → 0). */
  riseMs: 420,
  /** Segment du fil qui se remplit (scaleX, origine à gauche). */
  segmentMs: 450,
  /** Décalage de cascade entre blocs successifs. */
  cascadeStepMs: 110,
} as const;

/** Classe d'apparition en cascade, ou rien en reduced-motion (état final direct). */
export function chaineRiseClassName(reduced: boolean): string {
  return reduced ? '' : 'chaine-rise';
}

/** Classe de fondu croisé entre écrans, ou rien en reduced-motion. */
export function chaineScreenClassName(reduced: boolean): string {
  return reduced ? '' : 'chaine-screen-enter';
}

/**
 * Rang dans la cascade (0 = feedback, 1 = piège écarté, 2 = PRQC,
 * 3 = éléments, 4 = aperçu, 5 = action) consommé par
 * `animation-delay: calc(var(--chaine-i) * 110ms)` en CSS.
 * En reduced-motion, aucun délai ni style n'est posé.
 */
export function chaineRiseStyle(index: number, reduced: boolean): CSSProperties | undefined {
  if (reduced) return undefined;
  return { '--chaine-i': index } as CSSProperties;
}
