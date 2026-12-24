/**
 * Fluidité de la boucle d'entraînement (quiz + flashcards) — couche
 * présentation uniquement.
 *
 * Référence : `previews-fluidite/RAPPORT.md` — easing unique
 * `cubic-bezier(0.22, 1, 0.36, 1)`, durées 200-500 ms, animations
 * uniquement sur `transform` et `opacity`.
 *
 * Contrainte critique : l'animation accompagne le changement d'état,
 * elle ne le retient jamais. Les états (question, carte, feedback)
 * changent de façon synchrone dans les composants ; ces helpers ne
 * produisent que les paramètres visuels (variantes + transition)
 * consommés par Framer Motion. Aucun `setTimeout`, aucun verrouillage
 * d'input : le candidat peut enchaîner immédiatement, l'animation en
 * cours est simplement remplacée par la suivante.
 */

/** Easing unique de la boucle d'entraînement (forme tableau Framer Motion). */
export const FLUIDITE_EASE = [0.22, 1, 0.36, 1] as const;

/** Même easing, forme CSS. */
export const FLUIDITE_EASE_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)';

/** Durées (secondes, format Framer Motion) — toutes entre 200 et 500 ms. */
export const FLUIDITE_DURATION = {
  /** Changement de question / de carte : fondu + glissement directionnel. */
  slide: 0.4,
  /** Feedback de réponse du quiz : translateY + opacity (~420 ms, rapport). */
  feedback: 0.42,
  /** Sortie de l'écran remplacé (chevauche l'entrée, ne la précède pas). */
  exit: 0.2,
} as const;

/** Amplitude du glissement directionnel (px, transform uniquement). */
export const FLUIDITE_SLIDE_X = 24;
/** Amplitude du glissement vertical du feedback (px). */
export const FLUIDITE_FEEDBACK_Y = 12;

type SlideVariant = { opacity: number; x: number };

/**
 * Point de départ d'un écran qui entre : décalé dans le sens de la
 * navigation (`direction > 0` = suivant, l'écran arrive par la droite ;
 * `direction < 0` = précédent, il arrive par la gauche).
 * En reduced-motion, l'écran naît directement à sa place.
 */
export function fluiditeSlideEnter(direction: number, reducedMotion: boolean): SlideVariant {
  if (reducedMotion) return { opacity: 1, x: 0 };
  return { opacity: 0, x: (direction < 0 ? -1 : 1) * FLUIDITE_SLIDE_X };
}

/** Point de sortie : glissement inverse du sens de navigation. */
export function fluiditeSlideExit(direction: number, reducedMotion: boolean): SlideVariant {
  if (reducedMotion) return { opacity: 0, x: 0 };
  return { opacity: 0, x: (direction < 0 ? 1 : -1) * FLUIDITE_SLIDE_X };
}

/** Transition d'un changement d'écran. Durée 0 en reduced-motion. */
export function fluiditeSlideTransition(reducedMotion: boolean) {
  return {
    duration: reducedMotion ? 0 : FLUIDITE_DURATION.slide,
    ease: [...FLUIDITE_EASE] as [number, number, number, number],
  };
}

/** Transition de sortie — plus courte, elle chevauche l'entrée. */
export function fluiditeExitTransition(reducedMotion: boolean) {
  return {
    duration: reducedMotion ? 0 : FLUIDITE_DURATION.exit,
    ease: [...FLUIDITE_EASE] as [number, number, number, number],
  };
}

/** Point de départ du feedback de réponse : 12 px plus bas, transparent. */
export function fluiditeFeedbackEnter(reducedMotion: boolean): { opacity: number; y: number } {
  return reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: FLUIDITE_FEEDBACK_Y };
}

/** Transition du feedback (~420 ms). Durée 0 en reduced-motion. */
export function fluiditeFeedbackTransition(reducedMotion: boolean) {
  return {
    duration: reducedMotion ? 0 : FLUIDITE_DURATION.feedback,
    ease: [...FLUIDITE_EASE] as [number, number, number, number],
  };
}
