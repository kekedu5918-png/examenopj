'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

/**
 * Compteur animé partagé (lot « fluidité — boucle d'entraînement »).
 *
 * Règles, alignées sur la prévisualisation `previews-fluidite` et sur la
 * gestion existante du reduced-motion du site (`usePrefersReducedMotion`,
 * spec e2e `home-reduced-motion`) :
 * - la PREMIÈRE valeur reçue est affichée telle quelle, sans défilement
 *   (jamais de départ à zéro quand aucune valeur précédente n'existe) ;
 * - quand la valeur CHANGE pendant la session d'affichage, le compteur
 *   défile de l'ancienne valeur vers la nouvelle en ~750 ms, ease-out
 *   cubique (approximation de `cubic-bezier(0.22, 1, 0.36, 1)`) ;
 * - la valeur finale affichée est TOUJOURS exactement la valeur cible :
 *   le dernier tick pose `target`, sans arrondi résiduel ;
 * - `prefers-reduced-motion: reduce` → valeur finale immédiate, aucun RAF ;
 * - nettoyage : tout RAF en cours est annulé au démontage et à chaque
 *   changement de cible (pas de boucle de rendu incontrôlée).
 *
 * Le défilement est un rendu de valeur (texte), pas une animation de
 * layout : aucun style n'est animé par ce hook.
 */

export const ANIMATED_COUNTER_DURATION_MS = 750;

export function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

function subscribeReduced(callback: () => void) {
  try {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    mq.addEventListener('change', callback);
    return () => mq.removeEventListener('change', callback);
  } catch {
    return () => {};
  }
}

function getReducedSnapshot() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

/**
 * Même source que `usePrefersReducedMotion`, mais tolère les
 * environnements sans `matchMedia` (jsdom de certains tests unitaires
 * existants) en retombant sur « pas de réduction ».
 */
export function usePrefersReducedMotionSafe(): boolean {
  return useSyncExternalStore(subscribeReduced, getReducedSnapshot, getServerSnapshot);
}

export type UseAnimatedCounterOptions = {
  durationMs?: number;
  /** Force le mode réduit (tests) ; défaut : préférence système. */
  reducedMotion?: boolean;
};

export function useAnimatedCounter(
  target: number,
  { durationMs = ANIMATED_COUNTER_DURATION_MS, reducedMotion }: UseAnimatedCounterOptions = {},
): number {
  const systemReduced = usePrefersReducedMotionSafe();
  const reduced = reducedMotion ?? systemReduced;
  const [displayed, setDisplayed] = useState(target);
  const displayedRef = useRef(target);
  const rafRef = useRef(0);

  useEffect(() => {
    const from = displayedRef.current;
    if (reduced || from === target || durationMs <= 0) {
      displayedRef.current = target;
      setDisplayed(target);
      return;
    }
    let start: number | null = null;
    const tick = (now: number) => {
      if (start === null) start = now;
      const t = Math.min(1, (now - start) / durationMs);
      if (t >= 1) {
        displayedRef.current = target;
        setDisplayed(target);
        rafRef.current = 0;
        return;
      }
      const value = Math.round(from + (target - from) * easeOutCubic(t));
      displayedRef.current = value;
      setDisplayed(value);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, [target, reduced, durationMs]);

  return displayed;
}

const INTEGER_RE = /\d+/g;

/**
 * Variante texte : anime les entiers d'une chaîne quand elle change
 * (ex. bilan « 1/3 quêtes du jour » → « 2/3 quêtes du jour »), en
 * interpolant chaque entier depuis la chaîne précédente correspondante.
 * Si la structure change (nombre d'entiers différent ou texte autour
 * différent), la nouvelle chaîne est affichée immédiatement : jamais de
 * valeur transitoire fausse assemblée à partir d'un autre libellé.
 * Première chaîne reçue : affichée telle quelle.
 */
export function useAnimatedValueText(target: string, options?: UseAnimatedCounterOptions): string {
  const [displayed, setDisplayed] = useState(target);
  const previousRef = useRef(target);
  const rafRef = useRef(0);
  const systemReduced = usePrefersReducedMotionSafe();
  const reduced = options?.reducedMotion ?? systemReduced;
  const durationMs = options?.durationMs ?? ANIMATED_COUNTER_DURATION_MS;

  useEffect(() => {
    const previous = previousRef.current;
    previousRef.current = target;
    if (reduced || previous === target || durationMs <= 0) {
      setDisplayed(target);
      return;
    }
    const prevInts = previous.match(INTEGER_RE)?.map(Number) ?? [];
    const nextInts = target.match(INTEGER_RE)?.map(Number) ?? [];
    const prevTemplate = previous.replace(INTEGER_RE, '#');
    const nextTemplate = target.replace(INTEGER_RE, '#');
    if (prevInts.length === 0 || prevInts.length !== nextInts.length || prevTemplate !== nextTemplate) {
      setDisplayed(target);
      return;
    }
    if (prevInts.every((v, i) => v === nextInts[i])) {
      setDisplayed(target);
      return;
    }
    let start: number | null = null;
    const renderAt = (t: number) => {
      const eased = easeOutCubic(t);
      let index = 0;
      return target.replace(INTEGER_RE, () => {
        const from = prevInts[index] ?? 0;
        const to = nextInts[index] ?? 0;
        index += 1;
        return String(Math.round(from + (to - from) * eased));
      });
    };
    const tick = (now: number) => {
      if (start === null) start = now;
      const t = Math.min(1, (now - start) / durationMs);
      if (t >= 1) {
        setDisplayed(target);
        rafRef.current = 0;
        return;
      }
      setDisplayed(renderAt(t));
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, [target, reduced, durationMs]);

  return displayed;
}
