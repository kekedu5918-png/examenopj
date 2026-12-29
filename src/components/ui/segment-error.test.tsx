/** @vitest-environment jsdom */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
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

describe('SegmentError — retours des segments (lot « design — système complet »)', () => {
  // Invariant : le retour d'un segment ne boucle jamais sur le segment
  // en erreur (si sa page d'index est celle qui a échoué, y retourner
  // ré-échoue) et mène à une destination indépendante des données en
  // échec. Toutes les boundaries de segment passent par SegmentError.
  const SEGMENTS: Record<string, string> = {
    enquetes: '/epreuves',
    entrainement: '/',
    epreuves: '/methodologie',
    essentiel: '/fondamentaux',
    flashcards: '/entrainement',
    fondamentaux: '/infractions',
    infractions: '/fondamentaux',
    methodologie: '/epreuves',
    premium: '/pricing',
    pricing: '/',
    quiz: '/entrainement',
    recherche: '/',
  };

  it.each(Object.entries(SEGMENTS))(
    'le segment %s retourne vers %s (jamais vers lui-même) via SegmentError',
    (segment, expectedBack) => {
      const source = readFileSync(join(process.cwd(), 'src', 'app', segment, 'error.tsx'), 'utf8');
      expect(source, `${segment} doit utiliser SegmentError`).toContain('SegmentError');
      const back = source.match(/backHref='([^']+)'/);
      expect(back, `${segment} : backHref absent`).not.toBeNull();
      expect(back![1]).toBe(expectedBack);
      expect(back![1]).not.toBe(`/${segment}`);
      const message = source.match(/message='([^']+)'/);
      expect(message, `${segment} : message absent`).not.toBeNull();
      expect(message![1].length).toBeGreaterThan(40);
    },
  );
});
