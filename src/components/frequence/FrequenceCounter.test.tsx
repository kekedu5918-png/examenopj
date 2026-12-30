/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { act, cleanup, render } from '@testing-library/react';

import { FrequenceCounter } from './FrequenceCounter';

let reducedMotion = false;
let rafCallback: FrameRequestCallback | null = null;
let nowValue = 1000;

class IntersectionObserverStub {
  private cb: IntersectionObserverCallback;
  constructor(cb: IntersectionObserverCallback) {
    this.cb = cb;
  }
  observe() {
    this.cb(
      [{ isIntersecting: true } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    );
  }
  unobserve() {}
  disconnect() {}
}

beforeEach(() => {
  reducedMotion = false;
  rafCallback = null;
  nowValue = 1000;
  vi.stubGlobal('IntersectionObserver', IntersectionObserverStub);
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
    rafCallback = cb;
    return 1;
  });
  vi.stubGlobal('cancelAnimationFrame', () => {});
  vi.spyOn(performance, 'now').mockImplementation(() => nowValue);
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: reducedMotion && query.includes('prefers-reduced-motion'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function visibleNumber(container: HTMLElement): number {
  const span = container.querySelector('[aria-hidden="true"]');
  return Number((span?.textContent ?? '').replace(/[^0-9]/g, ''));
}

describe('FrequenceCounter — primitive de compteur animé (Lot 2)', () => {
  it('reduced-motion : valeur finale immédiate, aucun rAF', () => {
    reducedMotion = true;
    const { container } = render(<FrequenceCounter value={754} />);
    expect(visibleNumber(container)).toBe(754);
    expect(rafCallback).toBeNull();
    // La valeur finale est le texte accessible (sr-only) ; le nombre
    // animé est masqué, et aucun aria-label sur l’élément générique.
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute('aria-label')).toBeNull();
    expect(root.getAttribute('data-value')).toBe('754');
    expect(container.querySelector('.sr-only')?.textContent).toBe('754');
  });

  it('anime de 0 vers la valeur sur la durée, puis s’arrête à la valeur exacte', () => {
    const { container } = render(<FrequenceCounter value={611} durationMs={900} />);
    expect(visibleNumber(container)).toBe(0);
    expect(rafCallback).toBeTypeOf('function');
    // Mi-course : valeur intermédiaire, strictement entre départ et cible.
    act(() => {
      rafCallback!(1000 + 450);
    });
    const mid = visibleNumber(container);
    expect(mid).toBeGreaterThan(0);
    expect(mid).toBeLessThan(611);
    // Fin de course : valeur exacte.
    act(() => {
      rafCallback!(1000 + 900);
    });
    expect(visibleNumber(container)).toBe(611);
  });

  it('respecte un format personnalisé', () => {
    reducedMotion = true;
    const { container } = render(
      <FrequenceCounter value={82} format={(n) => `${Math.round(n)} %`} />,
    );
    expect(container.textContent).toContain('82 %');
  });
});
