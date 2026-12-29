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
    // (grand-parente depuis le lot Par cœur d'abord : la rangée flex
    // intercale la flèche HORS de la zone défilante) ; la barre elle-même
    // reste la zone défilante.
    expect(nav.parentElement?.parentElement?.className).toContain('sticky');
    expect(nav.parentElement?.parentElement?.className).toContain('lg:hidden');
    expect(nav.className).toContain('overflow-x-auto');
    for (const item of ITEMS) {
      const lien = screen.getByRole('link', { name: item.label });
      expect(lien.getAttribute('href')).toBe(`#${item.id}`);
      expect(lien.className).toContain('min-h-11');
      expect(lien.className).toContain('shrink-0');
    }
  });

  it('Par cœur d’abord : la flèche ne masque aucun chip (hors zone défilante, pas de fondu)', () => {
    render(<FicheSommaireMobile items={ITEMS} highlightId='verifie-que-tu-sais' />);
    const nav = screen.getByRole('navigation', { name: 'Sommaire de la fiche' });
    Object.defineProperty(nav, 'scrollWidth', { value: 964, configurable: true });
    Object.defineProperty(nav, 'clientWidth', { value: 390, configurable: true });
    fireEvent(window, new Event('resize'));
    const hint = screen.getByTestId('fiche-sommaire-scroll-hint');
    // La flèche est une sœur de la barre, pas un calque par-dessus.
    expect(nav.contains(hint)).toBe(false);
    expect(hint.className).not.toContain('absolute');
    expect(hint.className).not.toContain('gradient');
    // Correctif M2 : plus de snap — il recalaît la barre et annulait le
    // centrage du chip actif demandé au scrollTo.
    expect(nav.className).not.toContain('snap-x');
    for (const item of ITEMS) {
      expect(screen.getByRole('link', { name: item.label }).className).not.toContain('snap-start');
    }
  });

  it('D3 + M2 : indice visible tant qu’il reste du défilement, emplacement fixe sans micro-saut', () => {
    render(<FicheSommaireMobile items={ITEMS} highlightId='verifie-que-tu-sais' />);
    const nav = screen.getByRole('navigation', { name: 'Sommaire de la fiche' });
    // jsdom ne connaît pas la géométrie : on simule une rangée de 964 px
    // pour 390 px visibles, comme mesuré par l'audit.
    Object.defineProperty(nav, 'scrollWidth', { value: 964, configurable: true });
    Object.defineProperty(nav, 'clientWidth', { value: 390, configurable: true });
    fireEvent(window, new Event('resize'));
    const hint = screen.getByTestId('fiche-sommaire-scroll-hint');
    // L'emplacement est toujours monté, à largeur fixe : la barre ne
    // change pas de largeur quand la flèche s'éteint.
    expect(hint.className).toContain('w-8');
    expect(hint.querySelector('span')?.className).not.toContain('invisible');
    // En fin de rangée, la flèche devient invisible — sans démontage.
    Object.defineProperty(nav, 'scrollLeft', { value: 574, configurable: true });
    fireEvent.scroll(nav);
    const hintApres = screen.getByTestId('fiche-sommaire-scroll-hint');
    expect(hintApres.className).toContain('w-8');
    expect(hintApres.querySelector('span')?.className).toContain('invisible');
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
