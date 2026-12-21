/** @vitest-environment jsdom */

import { afterEach, describe, expect, it } from 'vitest';

import { cleanup, render, screen } from '@testing-library/react';

import { METHODO_SOUS_PAGES, MethodoSousNav } from './MethodoUi';

afterEach(() => cleanup());

describe('MethodoSousNav compacte (P1-A)', () => {
  it('une seule rangée défilante mobile, 12 rubriques, page courante marquée', () => {
    render(<MethodoSousNav current='/methodologie/grilles' />);
    const nav = screen.getByTestId('methodo-sous-nav');
    expect(nav.className).toContain('flex-nowrap');
    expect(nav.className).toContain('overflow-x-auto');
    expect(nav.className).toContain('sm:flex-wrap');
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(METHODO_SOUS_PAGES.length);
    for (const link of links) {
      expect(link.className).toContain('min-h-11');
      expect(link.className).toContain('shrink-0');
    }
    expect(screen.getByRole('link', { name: 'Grilles /20' }).getAttribute('aria-current')).toBe('page');
  });
});
