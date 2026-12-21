/** @vitest-environment jsdom */

import { afterEach, describe, expect, it } from 'vitest';

import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { GavMobileSommaire } from './GavMobileSommaire';

const ITEMS = [
  { id: 'comparatif', label: 'Comparer' },
  { id: 'placement', label: 'Placement' },
  { id: 'droits', label: 'Droits' },
  { id: 'auto-test', label: 'Auto-test' },
];

describe('GavMobileSommaire — navigation par sections (synthèse garde à vue)', () => {
  afterEach(() => cleanup());

  it('rend une ancre tactile par section, barre sticky masquée dès lg', () => {
    render(<GavMobileSommaire items={ITEMS} />);
    const nav = screen.getByRole('navigation', { name: 'Sommaire de la synthèse' });
    expect(nav.className).toContain('sticky');
    expect(nav.className).toContain('lg:hidden');
    for (const item of ITEMS) {
      const lien = screen.getByRole('link', { name: item.label });
      expect(lien.getAttribute('href')).toBe(`#${item.id}`);
      expect(lien.className).toContain('min-h-11');
    }
  });

  it('marque la section choisie en aria-current, une seule à la fois', () => {
    render(<GavMobileSommaire items={ITEMS} />);
    fireEvent.click(screen.getByRole('link', { name: 'Droits' }));
    expect(screen.getByRole('link', { name: 'Droits' }).getAttribute('aria-current')).toBe('true');
    expect(screen.getByRole('link', { name: 'Comparer' }).getAttribute('aria-current')).toBeNull();
    fireEvent.click(screen.getByRole('link', { name: 'Auto-test' }));
    expect(screen.getByRole('link', { name: 'Auto-test' }).getAttribute('aria-current')).toBe('true');
    expect(screen.getByRole('link', { name: 'Droits' }).getAttribute('aria-current')).toBeNull();
  });
});
