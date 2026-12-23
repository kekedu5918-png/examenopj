/** @vitest-environment jsdom */

/**
 * Chantier 6 (revue générale 2026-12-23) — accès anticipé à l'auto-test
 * sur la fiche infraction : la barre sommaire mobile, visible dès le
 * premier écran, mène en 1 tap au bloc « Vérifie que tu sais », qui reste
 * unique et à sa place (après le contenu).
 */

import { afterEach, describe, expect, it, vi } from 'vitest';

import { cleanup, render, screen, within } from '@testing-library/react';

vi.mock('@/features/infractions/actions/restitution-actions', () => ({
  answerRestitutionQuizAction: vi.fn(async () => ({ ok: false, error: 'test' })),
}));

vi.mock('@/features/infractions/actions/par-coeur-schedule-actions', () => ({
  recordParCoeurReviewAction: vi.fn(async () => ({ mode: 'visitor', ok: true })),
}));

vi.mock('@/features/examenopj/actions/record-flashcard-review', () => ({
  recordFlashcardReview: vi.fn(async () => ({ ok: true })),
}));

// jsdom n’a pas IntersectionObserver (requis par framer-motion et les
// sommaires) : stub inerte, le suivi de section n’est pas l’objet du test.
class IntersectionObserverStub {
  root = null;
  rootMargin = '';
  thresholds: number[] = [];
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal('IntersectionObserver', IntersectionObserverStub);

import InfractionSlugPage from './page';

describe('Fiche infraction — accès anticipé à « Vérifie que tu sais »', () => {
  afterEach(() => cleanup());

  it('lien d’accès anticipé dans la barre mobile, avant le bloc, bloc unique dans le DOM', () => {
    const { container } = render(<>{InfractionSlugPage({ params: { slug: 'meurtre' } })}</>);

    // Le bloc « Vérifie que tu sais » : une seule instance, un seul id.
    const blocs = container.querySelectorAll('#verifie-que-tu-sais');
    expect(blocs).toHaveLength(1);
    expect(screen.getAllByRole('heading', { name: 'Vérifie que tu sais' })).toHaveLength(1);

    // Accès anticipé : le sommaire mobile (premier écran) contient un lien
    // tactile vers l’ancre du bloc, avec le libellé exact du bloc.
    const barre = screen.getByRole('navigation', { name: 'Sommaire de la fiche' });
    const lien = within(barre).getByRole('link', { name: 'Vérifie que tu sais' });
    expect(lien.getAttribute('href')).toBe('#verifie-que-tu-sais');
    expect(lien.className).toContain('min-h-11');

    // L’accès anticipé précède le bloc dans le DOM (le bloc reste après le
    // contenu, c’est l’accès qui change, pas sa position) et le bloc reste
    // après la section des peines.
    const bloc = blocs[0];
    expect(
      barre.compareDocumentPosition(bloc) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    const peines = container.querySelector('#peines');
    expect(peines).not.toBeNull();
    expect(
      peines!.compareDocumentPosition(bloc) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    // Le sommaire latéral desktop pointe vers la même ancre unique.
    const sommaireDesktop = screen.getByRole('navigation', { name: 'Sommaire' });
    expect(
      within(sommaireDesktop)
        .getByRole('link', { name: 'Vérifie que tu sais' })
        .getAttribute('href'),
    ).toBe('#verifie-que-tu-sais');
  });
});
