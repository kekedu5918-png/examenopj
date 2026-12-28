/** @vitest-environment jsdom */

import { afterEach, describe, expect, it, vi } from 'vitest';

import { cleanup, render, screen } from '@testing-library/react';

import { SegmentError } from './segment-error';

afterEach(() => cleanup());

describe('SegmentError — copie contextuelle par segment (finitions design)', () => {
  it('affiche le message du segment, sans promesse de progression, et le retour exact', () => {
    render(
      <SegmentError
        error={new Error('boom')}
        reset={vi.fn()}
        logTag='pricing'
        title='Impossible de charger les tarifs'
        message='Les tarifs n’ont pas pu s’afficher. Réessaie, ou reviens à l’accueil.'
        backHref='/'
        backLabel='Retour à l’accueil'
      />,
    );
    expect(screen.getByText(/Les tarifs n’ont pas pu s’afficher/)).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/progression/i);
    const back = screen.getByRole('link', { name: 'Retour à l’accueil' });
    expect(back.getAttribute('href')).toBe('/');
    expect(screen.getByRole('button', { name: 'Réessayer' })).toBeTruthy();
  });

  it('le message est propre à chaque segment (pas de texte partagé générique)', () => {
    const { unmount } = render(
      <SegmentError
        error={new Error('boom')}
        reset={vi.fn()}
        logTag='methodologie'
        title='Impossible de charger la méthodologie'
        message='Le contenu de méthodologie n’a pas pu s’afficher. Réessaie, ou reviens au sommaire de la méthodologie.'
        backHref='/methodologie'
        backLabel='Retour au sommaire de la méthodologie'
      />,
    );
    expect(screen.getByText(/Le contenu de méthodologie n’a pas pu s’afficher/)).toBeTruthy();
    expect(screen.queryByText(/tarifs/i)).toBeNull();
    unmount();
  });
});
