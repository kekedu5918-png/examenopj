/** @vitest-environment jsdom */

import { afterEach, describe, expect, it, vi } from 'vitest';

import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { FicheSommaireMobile } from './FicheSommaireMobile';

const ITEMS = [
  { id: 'fiche-essentiel', label: 'Essentiel' },
  { id: 'element-legal', label: 'Élément légal' },
  { id: 'element-materiel', label: 'Élément matériel' },
  { id: 'verifie-que-tu-sais', label: 'Vérifie que tu sais' },
];

describe('FicheSommaireMobile — accès anticipé à l’auto-test (chantier 6)', () => {
  afterEach(() => cleanup());

  it('rend une ancre tactile par section, barre sticky masquée dès lg', () => {
    render(<FicheSommaireMobile items={ITEMS} highlightId='verifie-que-tu-sais' />);
    const nav = screen.getByRole('navigation', { name: 'Sommaire de la fiche' });
    // L'épinglage et le masquage desktop sont portés par l'enveloppe sticky
    // (elle porte aussi l'indice de défilement, D3) ; la barre elle-même
    // reste la zone défilante.
    expect(nav.parentElement?.className).toContain('sticky');
    expect(nav.parentElement?.className).toContain('lg:hidden');
    expect(nav.className).toContain('overflow-x-auto');
    for (const item of ITEMS) {
      const lien = screen.getByRole('link', { name: item.label });
      expect(lien.getAttribute('href')).toBe(`#${item.id}`);
      expect(lien.className).toContain('min-h-11');
      expect(lien.className).toContain('shrink-0');
    }
  });

  it('D3 : indice de défilement visible tant que des rubriques restent hors écran', () => {
    render(<FicheSommaireMobile items={ITEMS} highlightId='verifie-que-tu-sais' />);
    const nav = screen.getByRole('navigation', { name: 'Sommaire de la fiche' });
    // jsdom ne connaît pas la géométrie : on simule une rangée de 964 px
    // pour 390 px visibles, comme mesuré par l'audit.
    Object.defineProperty(nav, 'scrollWidth', { value: 964, configurable: true });
    Object.defineProperty(nav, 'clientWidth', { value: 390, configurable: true });
    fireEvent(window, new Event('resize'));
    expect(screen.getByTestId('fiche-sommaire-scroll-hint')).toBeTruthy();
    // En fin de rangée, l'indice disparaît.
    Object.defineProperty(nav, 'scrollLeft', { value: 574, configurable: true });
    fireEvent.scroll(nav);
    expect(screen.queryByTestId('fiche-sommaire-scroll-hint')).toBeNull();
  });

  it('le chip « Vérifie que tu sais » est mis en avant (accent) dès le premier écran', () => {
    render(<FicheSommaireMobile items={ITEMS} highlightId='verifie-que-tu-sais' />);
    const chip = screen.getByRole('link', { name: 'Vérifie que tu sais' });
    expect(chip.className).toContain('bg-ij-accent-soft');
    expect(chip.className).toContain('text-ij-accent');
    // Les autres chips restent neutres.
    expect(screen.getByRole('link', { name: 'Essentiel' }).className).not.toContain(
      'bg-ij-accent-soft',
    );
  });

  it('sans highlightId, aucun chip n’est mis en avant', () => {
    render(<FicheSommaireMobile items={ITEMS} />);
    expect(screen.getByRole('link', { name: 'Vérifie que tu sais' }).className).not.toContain(
      'bg-ij-accent-soft',
    );
  });

  it('marque la section choisie en aria-current, une seule à la fois', () => {
    render(<FicheSommaireMobile items={ITEMS} highlightId='verifie-que-tu-sais' />);
    fireEvent.click(screen.getByRole('link', { name: 'Élément légal' }));
    expect(screen.getByRole('link', { name: 'Élément légal' }).getAttribute('aria-current')).toBe(
      'true',
    );
    expect(screen.getByRole('link', { name: 'Essentiel' }).getAttribute('aria-current')).toBeNull();
    fireEvent.click(screen.getByRole('link', { name: 'Vérifie que tu sais' }));
    expect(screen.getByRole('link', { name: 'Vérifie que tu sais' }).getAttribute('aria-current')).toBe(
      'true',
    );
    expect(screen.getByRole('link', { name: 'Élément légal' }).getAttribute('aria-current')).toBeNull();
  });

  it('clic sur l’auto-test : défilement fluide vers le bloc quand il existe', () => {
    const bloc = document.createElement('section');
    bloc.id = 'verifie-que-tu-sais';
    const scrollIntoView = vi.fn();
    bloc.scrollIntoView = scrollIntoView;
    document.body.appendChild(bloc);
    render(<FicheSommaireMobile items={ITEMS} highlightId='verifie-que-tu-sais' />);
    fireEvent.click(screen.getByRole('link', { name: 'Vérifie que tu sais' }));
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
    bloc.remove();
  });

  it('moins de 2 sections : rien n’est rendu', () => {
    const { container } = render(
      <FicheSommaireMobile items={[{ id: 'peines', label: 'Peines' }]} />,
    );
    expect(container.innerHTML).toBe('');
  });
});
