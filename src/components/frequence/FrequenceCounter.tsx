'use client';

import { useEffect, useRef, useState } from 'react';

import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import { FQ_MOTION } from '@/lib/frequence';

/**
 * Compteur animé FRÉQUENCE (Lot 2 de la refonte, 2026-12-30) — primitive
 * du système de mouvement, pas un composant de surface.
 *
 * Contrat du système (plan de refonte, Lot 2) :
 * - la valeur monte de `from` vers `value` quand le compteur entre à
 *   l'écran (IntersectionObserver), en `FQ_MOTION.durations.count` ms
 *   sur la courbe unique `cubic-bezier(.2,.8,.2,1)` — aucun easing
 *   ad hoc, aucune bibliothèque ;
 * - `prefers-reduced-motion` : valeur finale immédiate, zéro rAF ;
 * - usage réservé aux bilans et synthèses (relevé de session, compteurs
 *   produit) — jamais en décoration d'un écran de lecture. Le
 *   branchement sur le bilan de quiz appartient au Lot 4.
 *
 * Accessibilité : le nombre animé est `aria-hidden`, la valeur finale
 * est portée par un texte `sr-only` — un lecteur d'écran n'entend
 * jamais une valeur intermédiaire, et aucun `aria-label` n'est posé
 * sur un élément générique (violation axe `aria-prohibited-attr`
 * attrapée par le spec design-system pendant ce lot).
 */

function cubicBezierSolver(x1: number, y1: number, x2: number, y2: number) {
  // Résolution de la courbe de Bézier cubique CSS (Newton, repli
  // dichotomie) — même famille d'implémentation que les moteurs CSS.
  const sampleX = (t: number) =>
    3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t;
  const sampleY = (t: number) =>
    3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t;
  const sampleDX = (t: number) =>
    3 * (1 - t) * (1 - t) * x1 + 6 * (1 - t) * t * (x2 - x1) + 3 * t * t * (1 - x2);
  return (x: number) => {
    let t = x;
    for (let i = 0; i < 5; i += 1) {
      const err = sampleX(t) - x;
      if (Math.abs(err) < 1e-4) return sampleY(t);
      const d = sampleDX(t);
      if (Math.abs(d) < 1e-4) break;
      t -= err / d;
    }
    let lo = 0;
    let hi = 1;
    t = x;
    while (hi - lo > 1e-4) {
      if (sampleX(t) < x) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return sampleY(t);
  };
}

const fqEase = cubicBezierSolver(0.2, 0.8, 0.2, 1);

const defaultFormat = (n: number) => new Intl.NumberFormat('fr-FR').format(Math.round(n));

export function FrequenceCounter({
  value,
  from = 0,
  durationMs = FQ_MOTION.durations.count,
  format = defaultFormat,
  className,
}: {
  value: number;
  from?: number;
  durationMs?: number;
  format?: (n: number) => string;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<number>(from);
  const startedRef = useRef(false);

  useEffect(() => {
    if (reduced) {
      setDisplay(value);
      startedRef.current = true;
      return;
    }
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const startAnimation = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / durationMs);
        setDisplay(from + (value - from) * fqEase(p));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (typeof IntersectionObserver === 'undefined') {
      startAnimation();
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startAnimation();
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduced, value, from, durationMs]);

  return (
    <span ref={ref} className={className} data-fq-counter data-value={value}>
      <span aria-hidden='true'>{format(display)}</span>
      <span className='sr-only'>{format(value)}</span>
    </span>
  );
}
