/** @vitest-environment jsdom */

/**
 * Lot design C (2026-12-20) — finitions P2 :
 * index SEO replié mais crawlable, fondamentaux dédupliqués (tags max 2,
 * filtre unique, ancres), minuteur examen
 * blanc sticky et mode focus qui masque/restaure le chrome.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { CoursFichesListClient } from '@/components/cours/CoursFichesListClient';
import { ExamenBlancClient } from '@/components/entrainement/ExamenBlancClient';
import { HomeInfractionsSeoIndex } from '@/components/home/home-infractions-seo-index';
import type { PublicCourseSummary } from '@/lib/content/courses';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';

afterEach(() => {
  cleanup();
  delete document.body.dataset.sessionFocus;
});

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({ ok: true, json: async () => ({ account: false, copy: null }) })),
  );
});

describe('accueil : index SEO replié sans casser le référencement', () => {
  it('liens rendus dans le DOM, details fermé par défaut', () => {
    const catalog = Array.from({ length: 80 }, (_, i) => ({
      id: `inf-${i}`,
      infraction: `Infraction ${i}`,
    })) as Parameters<typeof HomeInfractionsSeoIndex>[0]['catalog'];
    const { container } = render(<HomeInfractionsSeoIndex catalog={catalog} />);
    const details = container.querySelector('details');
    expect(details).not.toBeNull();
    expect(details?.hasAttribute('open')).toBe(false);
    // 72 liens d'index + lien page dédiée + lien « parcourir tout ».
    const links = within(details as HTMLElement).getAllByRole('link', { hidden: true });
    expect(links.length).toBeGreaterThanOrEqual(72);
    expect(links[0]?.getAttribute('href')).toMatch(/^\/infractions\//);
    expect(screen.getByText(/Afficher l’index/)).toBeTruthy();
  });
});

describe('fondamentaux : liste dédupliquée, filtre unique, ancres, tags max 2', () => {
  const items: PublicCourseSummary[] = [
    {
      slug: 'garde-a-vue',
      title: 'Garde à vue',
      description: 'Placement et droits.',
      tags: ['Procédure', 'GAV', 'Délais', 'Droits', 'Mineurs'],
      themeLabel: 'Procédure',
      partieIndex: 2,
      chapitre: 3,
    },
    // Doublon de slug : ne doit produire qu'une carte.
    { slug: 'garde-a-vue', title: 'Garde à vue (doublon)', tags: [], partieIndex: 2 },
    { slug: 'perquisition', title: 'Perquisition', tags: ['Domicile'], partieIndex: 2 },
  ];

  it('une carte par slug, 2 tags max sans doublon thème, chips sans select, ancres présentes', () => {
    const { container } = render(
      <CoursFichesListClient
        items={items}
        syntheses={[
          { slug: 'garde-a-vue', titre: 'Synthèse doublon fiche', description: 'x' },
          { slug: 'synthese-gav', titre: 'Synthèse GAV', description: 'y' },
        ]}
      />,
    );
    expect(screen.getAllByTestId('fondamentaux-card')).toHaveLength(2);
    expect(container.querySelector('select')).toBeNull();
    const chips = screen.getByTestId('fondamentaux-filter-partie');
    expect(within(chips).getAllByRole('button')).toHaveLength(7);
    expect(screen.getByRole('link', { name: /Synthèses \(1\)/ }).getAttribute('href')).toBe(
      '#fondamentaux-syntheses',
    );
    expect(screen.getByRole('link', { name: /Fiches du programme \(2\)/ }).getAttribute('href')).toBe(
      '#fondamentaux-fiches',
    );
    // Synthèse qui répète une fiche : écartée.
    expect(screen.queryByText('Synthèse doublon fiche')).toBeNull();
    const card = screen.getAllByTestId('fondamentaux-card')[0] as HTMLElement;
    // Tags affichés : GAV + Délais (Procédure = thème déjà affiché, max 2).
    expect(within(card).getByText('GAV')).toBeTruthy();
    expect(within(card).getByText('Délais')).toBeTruthy();
    expect(within(card).queryByText('Droits')).toBeNull();
    expect(within(card).queryByText('Mineurs')).toBeNull();
  });
});

describe('examen blanc : minuteur sticky et mode focus', () => {
  it('timer sticky, focus masque puis restaure le chrome', async () => {
    render(
      <ExamenBlancClient
        jeux={[{ id: 'jeu-1', label: 'Jeu 1', description: 'Sujets fictifs' }]}
        sujets={[
          {
            id: 'sujet-test',
            jeu: 'jeu-1',
            epreuve: 'Épreuve 1',
            titre: 'Sujet de test',
            dureeMinutes: 180,
            coefficient: 2,
            consignes: ['Qualifier les infractions.'],
            sujet: [{ titre: 'Faits', paragraphes: ['Un fait.'] }],
          },
        ]}
      />,
    );
    const timer = await screen.findByTestId('examen-blanc-timer');
    expect(timer.className).toContain('sticky');
    const focusButton = within(timer).getByRole('button', { name: /Mode focus/ });
    fireEvent.click(focusButton);
    expect(document.body.dataset.sessionFocus).toBe('1');
    fireEvent.click(within(timer).getByRole('button', { name: /Quitter le focus/ }));
    expect(document.body.dataset.sessionFocus).toBeUndefined();
  });
});
