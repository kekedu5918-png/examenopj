/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { FlashcardInterface } from './FlashcardInterface';
import type { PreparedFlashcard } from './types';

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

const PREPARED: PreparedFlashcard = {
  card: {
    id: 'carte-1',
    theme: 1,
    domaine: 'DPG',
    categorieSlug: null,
    nom: 'Le vol',
    legal: 'Art. 311-1 CP',
    facet: 'legal',
    due: false,
  },
};

function renderInterface(direction = 1, reduced = false) {
  mockMatchMedia(reduced);
  const handlers = {
    onAnswer: vi.fn(),
    onPrevious: vi.fn(),
    onNext: vi.fn(),
    onRandom: vi.fn(),
  };
  const { container } = render(
    <FlashcardInterface
      prepared={PREPARED}
      sessionToken="jeton"
      index={0}
      total={3}
      direction={direction}
      themeLabel="Thème 1"
      themeNum={1}
      counts={{ know: 0, review: 0, dontKnow: 0 }}
      {...handlers}
    />,
  );
  return { handlers, container };
}

describe('FlashcardInterface — transition directionnelle sans délai', () => {
  afterEach(() => cleanup());

  it('direction « suivant » exposée, navigation cliquable immédiatement (aucun verrouillage pendant l’animation)', () => {
    const { handlers, container } = renderInterface(1);
    const root = container.querySelector('[data-fluidite-direction]');
    expect(root?.getAttribute('data-fluidite-direction')).toBe('1');
    expect(root?.getAttribute('data-reduced-motion')).toBe('false');

    // Les boutons répondent dès le montage, sans attendre 400 ms.
    fireEvent.click(screen.getByRole('button', { name: /Suivante/ }));
    expect(handlers.onNext).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: /Précédente/ }));
    expect(handlers.onPrevious).toHaveBeenCalledTimes(1);
  });

  it('direction « précédent » exposée (-1) : le glissement d’entrée sera inversé', () => {
    const { container } = renderInterface(-1);
    expect(container.querySelector('[data-fluidite-direction]')?.getAttribute('data-fluidite-direction')).toBe('-1');
  });

  it('aria de la carte inchangé : rôle bouton et libellé de retournement', () => {
    renderInterface(1);
    expect(screen.getByRole('button', { name: /Cliquer pour révéler la réponse/ })).toBeTruthy();
  });
});

describe('FlashcardInterface — prefers-reduced-motion', () => {
  beforeEach(() => mockMatchMedia(true));
  afterEach(() => cleanup());

  it('état instantané signalé et navigation toujours immédiate', () => {
    const { handlers, container } = renderInterface(1, true);
    expect(container.querySelector('[data-fluidite-direction]')?.getAttribute('data-reduced-motion')).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: /Suivante/ }));
    expect(handlers.onNext).toHaveBeenCalledTimes(1);
  });
});
