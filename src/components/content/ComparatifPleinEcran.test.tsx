/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';

import { COMPARATIF_ANIMATION_MS, ComparatifPleinEcran } from './ComparatifPleinEcran';

const PROPS = {
  id: 'comparatif-test-plein-ecran',
  titre: 'Comparer les trois cadres',
  essentiel: 'Tableau entier, différences en gras.',
  colonnes: ['Critère', 'Flagrance', 'Préliminaire'],
  lignes: [
    ['Début', '6 h – 21 h', '6 h – 21 h'],
    ['Durée', '8 jours + 8 jours', '2 ans'],
  ],
  highlightColumn: 1,
};

function mockMatchMedia(reduced: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: reduced && query.includes('prefers-reduced-motion'),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

describe('ComparatifPleinEcran — dialog plein écran', () => {
  beforeEach(() => {
    mockMatchMedia(false);
    vi.useFakeTimers();
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    document.documentElement.style.overflow = '';
  });

  it('fermé : déclencheur 44 px+, aria, tableau complet présent dans le DOM (SEO)', () => {
    render(<ComparatifPleinEcran {...PROPS} />);
    const trigger = screen.getByTestId('comparatif-trigger-comparatif-test-plein-ecran');
    expect(trigger.className).toContain('min-h-14');
    expect(trigger.getAttribute('aria-haspopup')).toBe('dialog');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.getAttribute('aria-controls')).toBe('comparatif-test-plein-ecran');
    // Contenu serveur : le tableau entier est là, masqué, avant ouverture.
    const wrap = screen.getByTestId('comparatif-plein-ecran-comparatif-test-plein-ecran');
    expect(wrap.getAttribute('data-phase')).toBe('ferme');
    expect(wrap.hasAttribute('hidden')).toBe(true);
    expect(wrap.textContent).toContain('8 jours + 8 jours');
    expect(wrap.textContent).toContain('2 ans');
  });

  it('ouverture 1 tap : dialog aria-modal, focus dans le panneau, différences en gras, critère figé', () => {
    render(<ComparatifPleinEcran {...PROPS} />);
    fireEvent.click(screen.getByTestId('comparatif-trigger-comparatif-test-plein-ecran'));
    const dialog = screen.getByRole('dialog');
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.getAttribute('aria-labelledby')).toBeTruthy();
    expect(document.getElementById(dialog.getAttribute('aria-labelledby')!)?.textContent).toContain(
      'Comparer les trois cadres',
    );
    expect(
      screen.getByTestId('comparatif-trigger-comparatif-test-plein-ecran').getAttribute('aria-expanded'),
    ).toBe('true');
    // Focus initial sur le bouton fermer (44 × 44 px).
    const fermer = screen.getByLabelText('Fermer le comparatif');
    expect(document.activeElement).toBe(fermer);
    expect(fermer.className).toContain('h-11');
    expect(fermer.className).toContain('w-11');
    // Défilement de la page verrouillé.
    expect(document.documentElement.style.overflow).toBe('hidden');
    // Colonne critère figée (sticky left) + en-tête figé (sticky top).
    const critere = screen.getByRole('rowheader', { name: 'Durée' });
    expect(critere.className).toContain('sticky');
    expect(critere.className).toContain('left-0');
    const entete = screen.getByRole('columnheader', { name: /Flagrance/ });
    expect(entete.className).toContain('sticky');
    expect(entete.className).toContain('top-0');
    expect(entete.getAttribute('aria-current')).toBe('true');
    // Différences en gras, valeurs identiques en graisse normale.
    const duree = screen.getByText('8 jours + 8 jours');
    expect(duree.getAttribute('data-difference')).toBe('true');
    expect(duree.className).toContain('font-bold');
    for (const cell of screen.getAllByText('6 h – 21 h')) {
      expect(cell.getAttribute('data-difference')).toBeNull();
      expect(cell.className).not.toContain('font-bold');
    }
  });

  it('Échap ferme et rend le focus exactement au déclencheur', () => {
    render(<ComparatifPleinEcran {...PROPS} />);
    const trigger = screen.getByTestId('comparatif-trigger-comparatif-test-plein-ecran');
    trigger.focus();
    fireEvent.click(trigger);
    expect(screen.getByRole('dialog')).toBeTruthy();
    fireEvent.keyDown(document, { key: 'Escape' });
    act(() => vi.advanceTimersByTime(COMPARATIF_ANIMATION_MS));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
    expect(document.documentElement.style.overflow).toBe('');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('scrim et bouton fermer ferment aussi, retour focus exact', () => {
    render(<ComparatifPleinEcran {...PROPS} />);
    const trigger = screen.getByTestId('comparatif-trigger-comparatif-test-plein-ecran');
    fireEvent.click(trigger);
    fireEvent.click(screen.getByTestId('comparatif-scrim'));
    act(() => vi.advanceTimersByTime(COMPARATIF_ANIMATION_MS));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);

    fireEvent.click(trigger);
    fireEvent.click(screen.getByLabelText('Fermer le comparatif'));
    act(() => vi.advanceTimersByTime(COMPARATIF_ANIMATION_MS));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('focus piégé : Tab boucle dans le panneau', () => {
    render(
      <ComparatifPleinEcran {...PROPS}>
        <a href='/fondamentaux/perquisition'>Fiche perquisition</a>
      </ComparatifPleinEcran>,
    );
    fireEvent.click(screen.getByTestId('comparatif-trigger-comparatif-test-plein-ecran'));
    const fermer = screen.getByLabelText('Fermer le comparatif');
    const lien = screen.getByRole('link', { name: 'Fiche perquisition' });
    lien.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(document.activeElement).toBe(fermer);
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(lien);
  });

  it('glisser vers le bas au-delà du seuil ferme ; petit glissement revient en place', () => {
    render(<ComparatifPleinEcran {...PROPS} />);
    const trigger = screen.getByTestId('comparatif-trigger-comparatif-test-plein-ecran');
    fireEvent.click(trigger);
    const zone = screen.getByTestId('comparatif-drag-zone');
    // Petit glissement : reste ouvert.
    fireEvent.pointerDown(zone, { clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(zone, { clientY: 130, pointerId: 1 });
    fireEvent.pointerUp(zone, { clientY: 130, pointerId: 1 });
    expect(screen.getByRole('dialog')).toBeTruthy();
    // Grand glissement : ferme, focus rendu au déclencheur.
    fireEvent.pointerDown(zone, { clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(zone, { clientY: 260, pointerId: 1 });
    fireEvent.pointerUp(zone, { clientY: 260, pointerId: 1 });
    act(() => vi.advanceTimersByTime(COMPARATIF_ANIMATION_MS));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('reduced-motion : fermeture sans délai d’animation', () => {
    mockMatchMedia(true);
    render(<ComparatifPleinEcran {...PROPS} />);
    const trigger = screen.getByTestId('comparatif-trigger-comparatif-test-plein-ecran');
    fireEvent.click(trigger);
    fireEvent.keyDown(document, { key: 'Escape' });
    act(() => vi.advanceTimersByTime(0));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('conteneur de tableau focusable/étiqueté, indicateur de scroll horizontal tant qu’une colonne reste à droite', () => {
    render(<ComparatifPleinEcran {...PROPS} />);
    fireEvent.click(screen.getByTestId('comparatif-trigger-comparatif-test-plein-ecran'));
    const scroll = screen.getByTestId('comparatif-scroll');
    expect(scroll.getAttribute('tabindex')).toBe('0');
    expect(scroll.getAttribute('role')).toBe('region');
    expect(scroll.getAttribute('aria-label')).toContain('Défilement horizontal');
    // jsdom ne mesure pas : simuler un tableau plus large que l'écran.
    Object.defineProperties(scroll, {
      scrollWidth: { value: 560, configurable: true },
      clientWidth: { value: 390, configurable: true },
      scrollLeft: { value: 0, configurable: true, writable: true },
    });
    fireEvent.scroll(scroll);
    expect(screen.getByTestId('comparatif-scroll-indicateur').textContent).toContain('Faites défiler');
    // Fin de course : l'indicateur disparaît.
    Object.defineProperty(scroll, 'scrollLeft', { value: 170, configurable: true });
    fireEvent.scroll(scroll);
    expect(screen.queryByTestId('comparatif-scroll-indicateur')).toBeNull();
  });

  it('animation dans la fourchette 220–260 ms', () => {
    expect(COMPARATIF_ANIMATION_MS).toBeGreaterThanOrEqual(220);
    expect(COMPARATIF_ANIMATION_MS).toBeLessThanOrEqual(260);
  });
});
