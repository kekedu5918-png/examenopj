/** @vitest-environment jsdom */

import { afterEach, describe, expect, it } from 'vitest';

import { cleanup, render } from '@testing-library/react';

import { RouteSkeleton, type RouteSkeletonVariant } from './route-skeleton';

afterEach(() => cleanup());

const VARIANTS: RouteSkeletonVariant[] = [
  'liste',
  'cartes',
  'fiche',
  'entrainement',
  'editorial',
  'offres',
];

describe('RouteSkeleton — squelettes par famille de routes (finitions design)', () => {
  it('chaque variante annonce sa famille et ne rend aucun contenu visible', () => {
    for (const variant of VARIANTS) {
      const { container, unmount } = render(
        <RouteSkeleton label={`Chargement ${variant}…`} variant={variant} />,
      );
      const root = container.querySelector('[data-skeleton-variant]');
      expect(root?.getAttribute('data-skeleton-variant')).toBe(variant);
      expect(root?.getAttribute('role')).toBe('status');
      // Aucun faux contenu : le seul texte du DOM est le libellé sr-only.
      expect(container.textContent?.trim()).toBe(`Chargement ${variant}…`);
      unmount();
    }
  });

  it('les variantes ont des structures distinctes (pas un squelette unique déguisé)', () => {
    const htmlByVariant = new Map<string, string>();
    for (const variant of VARIANTS) {
      const { container, unmount } = render(<RouteSkeleton variant={variant} />);
      htmlByVariant.set(variant, container.innerHTML);
      unmount();
    }
    expect(new Set(htmlByVariant.values()).size).toBe(VARIANTS.length);
  });

  it('la variante par défaut reste éditoriale (loading racine)', () => {
    const { container } = render(<RouteSkeleton />);
    expect(container.querySelector('[data-skeleton-variant]')?.getAttribute('data-skeleton-variant')).toBe(
      'editorial',
    );
  });
});
