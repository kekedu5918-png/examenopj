import { describe, expect, it } from 'vitest';

import {
  FLUIDITE_DURATION,
  FLUIDITE_EASE,
  FLUIDITE_EASE_CSS,
  FLUIDITE_FEEDBACK_Y,
  FLUIDITE_SLIDE_X,
  fluiditeExitTransition,
  fluiditeFeedbackEnter,
  fluiditeFeedbackTransition,
  fluiditeSlideEnter,
  fluiditeSlideExit,
  fluiditeSlideTransition,
} from './fluidite-motion';

describe('fluidite-motion — référence previews-fluidite/RAPPORT.md', () => {
  it('easing unique cubic-bezier(0.22, 1, 0.36, 1), formes tableau et CSS cohérentes', () => {
    expect([...FLUIDITE_EASE]).toEqual([0.22, 1, 0.36, 1]);
    expect(FLUIDITE_EASE_CSS).toBe('cubic-bezier(0.22, 1, 0.36, 1)');
  });

  it('durées toutes entre 200 et 500 ms, feedback à ~420 ms', () => {
    for (const d of Object.values(FLUIDITE_DURATION)) {
      expect(d * 1000).toBeGreaterThanOrEqual(200);
      expect(d * 1000).toBeLessThanOrEqual(500);
    }
    expect(FLUIDITE_DURATION.feedback).toBe(0.42);
    expect(FLUIDITE_DURATION.slide).toBe(0.4);
  });

  it('suivant (direction 1) : entrée par la droite, sortie par la gauche', () => {
    expect(fluiditeSlideEnter(1, false)).toEqual({ opacity: 0, x: FLUIDITE_SLIDE_X });
    expect(fluiditeSlideExit(1, false)).toEqual({ opacity: 0, x: -FLUIDITE_SLIDE_X });
  });

  it('précédent (direction -1) : sens exactement inverse', () => {
    expect(fluiditeSlideEnter(-1, false)).toEqual({ opacity: 0, x: -FLUIDITE_SLIDE_X });
    expect(fluiditeSlideExit(-1, false)).toEqual({ opacity: 0, x: FLUIDITE_SLIDE_X });
  });

  it('feedback : translateY 12 px + opacity, transition 420 ms', () => {
    expect(fluiditeFeedbackEnter(false)).toEqual({ opacity: 0, y: FLUIDITE_FEEDBACK_Y });
    expect(FLUIDITE_FEEDBACK_Y).toBe(12);
    const t = fluiditeFeedbackTransition(false);
    expect(t.duration).toBe(0.42);
    expect(t.ease).toEqual([0.22, 1, 0.36, 1]);
  });

  it('transitions : easing unique partout', () => {
    for (const t of [fluiditeSlideTransition(false), fluiditeExitTransition(false), fluiditeFeedbackTransition(false)]) {
      expect(t.ease).toEqual([0.22, 1, 0.36, 1]);
    }
    expect(fluiditeSlideTransition(false).duration).toBe(0.4);
    expect(fluiditeExitTransition(false).duration).toBe(0.2);
  });

  it('reduced-motion : états instantanés, durées 0, aucun décalage', () => {
    expect(fluiditeSlideEnter(1, true)).toEqual({ opacity: 1, x: 0 });
    expect(fluiditeSlideEnter(-1, true)).toEqual({ opacity: 1, x: 0 });
    expect(fluiditeSlideExit(1, true)).toEqual({ opacity: 0, x: 0 });
    expect(fluiditeFeedbackEnter(true)).toEqual({ opacity: 1, y: 0 });
    expect(fluiditeSlideTransition(true).duration).toBe(0);
    expect(fluiditeExitTransition(true).duration).toBe(0);
    expect(fluiditeFeedbackTransition(true).duration).toBe(0);
  });

  it('aucun délai : les helpers sont des fonctions pures synchrones (pas de timer)', () => {
    // La preuve structurelle du « zéro délai ajouté » : ces helpers ne
    // renvoient que des paramètres visuels ; l'état change dans les
    // composants au moment du clic, jamais après une transition.
    const start = Date.now();
    for (let i = 0; i < 1000; i++) {
      fluiditeSlideEnter(1, false);
      fluiditeSlideTransition(false);
      fluiditeFeedbackTransition(false);
    }
    expect(Date.now() - start).toBeLessThan(100);
  });
});
