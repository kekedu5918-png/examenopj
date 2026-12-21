'use client';

import { useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

import { useIntersectionCounter } from '@/hooks/use-intersection-counter';

type HomeCounterProps = {
  value: number;
};

/**
 * Compteur de la bande « Le programme en chiffres » de l'accueil :
 * la valeur finale est le HTML initial (rendu serveur et première
 * hydratation alignés) ; après hydratation, montée sobre 0 → valeur
 * (~0,9 s, easing cubique) au premier passage dans le viewport, via le
 * hook partagé `useIntersectionCounter`. Jamais d'animation en
 * `prefers-reduced-motion` : la valeur finale seule.
 */
export function HomeCounter({ value }: HomeCounterProps) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const animate =
    reducedMotion !== true && typeof window !== 'undefined' && 'IntersectionObserver' in window;
  const displayed = useIntersectionCounter(ref, {
    finalValue: value,
    animate,
    durationMs: 900,
  });

  return (
    <span ref={ref} suppressHydrationWarning>
      {displayed.toLocaleString('fr-FR')}
    </span>
  );
}
