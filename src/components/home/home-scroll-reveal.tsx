'use client';

import { useLayoutEffect } from 'react';

/**
 * Apparition douce au scroll des blocs de l'accueil marqués
 * `data-home-reveal`. Amélioration progressive stricte : l'état masqué
 * (`.home-reveal-pending`, globals.css) n'est ajouté qu'ici, après
 * hydratation, et seulement aux éléments encore hors écran. Sans JS,
 * avant hydratation et en `prefers-reduced-motion`, tout reste visible —
 * aucun contenu n'est masqué par le rendu serveur.
 */
export function HomeScrollReveal() {
  useLayoutEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const els = Array.from(
      document.querySelectorAll<HTMLElement>('[data-home-light] [data-home-reveal]'),
    );
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('home-reveal-in');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );

    for (const el of els) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        // Déjà à l'écran : jamais masqué, aucun effet appliqué.
        el.classList.add('home-reveal-in');
      } else {
        el.classList.add('home-reveal-pending');
        io.observe(el);
      }
    }

    return () => io.disconnect();
  }, []);
  return null;
}
