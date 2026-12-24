/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { act, renderHook } from '@testing-library/react';

import { useAnimatedCounter, useAnimatedValueText } from './use-animated-counter';

/**
 * RAF contrôlé à la main : chaque frame est déclenchée avec un temps
 * explicite, pour prouver le point de départ (ancienne valeur, jamais
 * zéro quand une valeur précédente existe), l'interpolation ease-out et
 * la valeur finale exacte.
 */
let rafQueue = new Map<number, FrameRequestCallback>();
let rafId = 0;
let nowMs = 0;

function flushFrame(offsetMs: number) {
  nowMs += offsetMs;
  const callbacks = [...rafQueue.values()];
  rafQueue = new Map();
  act(() => {
    callbacks.forEach((cb) => cb(nowMs));
  });
}

beforeEach(() => {
  rafQueue = new Map();
  rafId = 0;
  nowMs = 0;
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
    rafId += 1;
    rafQueue.set(rafId, cb);
    return rafId;
  });
  vi.stubGlobal('cancelAnimationFrame', (id: number) => {
    rafQueue.delete(id);
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useAnimatedCounter — fluidité mission/bilan', () => {
  it('première valeur : affichée telle quelle, aucun défilement depuis zéro', () => {
    const { result } = renderHook(() => useAnimatedCounter(5));
    expect(result.current).toBe(5);
    expect(rafQueue.size).toBe(0);
  });

  it('changement : défile de l’ancienne valeur vers la nouvelle, finale exacte', () => {
    const { result, rerender } = renderHook(({ v }) => useAnimatedCounter(v), {
      initialProps: { v: 3 },
    });
    expect(result.current).toBe(3);
    rerender({ v: 5 });
    // Aucun saut à zéro ni à la cible avant la première frame.
    expect(result.current).toBe(3);
    flushFrame(16); // première frame : t≈0 → encore l’ancienne valeur
    expect(result.current).toBe(3);
    flushFrame(359); // ~375 ms : ease-out cubique → déjà proche de la cible
    expect(result.current).toBeGreaterThan(3);
    expect(result.current).toBeLessThanOrEqual(5);
    flushFrame(400); // ≥ 750 ms écoulées depuis le départ → valeur finale exacte
    expect(result.current).toBe(5);
    expect(rafQueue.size).toBe(0);
  });

  it('changement décroissant : défile aussi, finale exacte', () => {
    const { result, rerender } = renderHook(({ v }) => useAnimatedCounter(v), {
      initialProps: { v: 8 },
    });
    rerender({ v: 2 });
    flushFrame(16);
    flushFrame(734);
    expect(result.current).toBe(2);
  });

  it('reduced-motion : valeur finale immédiate, aucun RAF', () => {
    const { result, rerender } = renderHook(
      ({ v }) => useAnimatedCounter(v, { reducedMotion: true }),
      { initialProps: { v: 3 } },
    );
    rerender({ v: 9 });
    expect(result.current).toBe(9);
    expect(rafQueue.size).toBe(0);
  });

  it('démontage pendant le défilement : RAF annulé, plus aucune frame', () => {
    const { rerender, unmount } = renderHook(({ v }) => useAnimatedCounter(v), {
      initialProps: { v: 0 },
    });
    rerender({ v: 10 });
    flushFrame(100);
    expect(rafQueue.size).toBe(1);
    unmount();
    expect(rafQueue.size).toBe(0);
  });

  it('changement en cours d’animation : repart de la valeur affichée, finale exacte', () => {
    const { result, rerender } = renderHook(({ v }) => useAnimatedCounter(v), {
      initialProps: { v: 0 },
    });
    rerender({ v: 10 });
    flushFrame(16); // première frame : départ de l’animation
    flushFrame(200); // ~200 ms plus tard : valeur intermédiaire visible
    const mid = result.current;
    expect(mid).toBeGreaterThan(0);
    expect(mid).toBeLessThan(10);
    rerender({ v: 4 });
    flushFrame(16);
    flushFrame(800);
    expect(result.current).toBe(4);
  });
});

describe('useAnimatedValueText — valeurs chiffrées du bilan', () => {
  it('première chaîne : telle quelle', () => {
    const { result } = renderHook(() => useAnimatedValueText('6/10'));
    expect(result.current).toBe('6/10');
  });

  it('même structure : l’entier défile, finale exacte', () => {
    const { result, rerender } = renderHook(({ v }) => useAnimatedValueText(v), {
      initialProps: { v: '1/3 quêtes du jour' },
    });
    rerender({ v: '2/3 quêtes du jour' });
    expect(result.current).toBe('1/3 quêtes du jour');
    flushFrame(16);
    flushFrame(800);
    expect(result.current).toBe('2/3 quêtes du jour');
  });

  it('structure différente : affichage immédiat, aucune valeur assemblée fausse', () => {
    const { result, rerender } = renderHook(({ v }) => useAnimatedValueText(v), {
      initialProps: { v: 'Lecture du compte…' },
    });
    rerender({ v: '1/3 quêtes du jour' });
    expect(result.current).toBe('1/3 quêtes du jour');
    expect(rafQueue.size).toBe(0);
  });

  it('reduced-motion : finale immédiate', () => {
    const { result, rerender } = renderHook(
      ({ v }) => useAnimatedValueText(v, { reducedMotion: true }),
      { initialProps: { v: '1/3 quêtes du jour' } },
    );
    rerender({ v: '3/3 quêtes du jour' });
    expect(result.current).toBe('3/3 quêtes du jour');
    expect(rafQueue.size).toBe(0);
  });
});
