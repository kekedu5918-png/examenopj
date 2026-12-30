/** @vitest-environment jsdom */

/**
 * Bloc « Aujourd'hui » du hub (Lot 3, 2026-12-29) :
 * - sans état de reprise, la session générique du produit s'affiche
 *   (trois gestes, ≈ 12 minutes, un seul CTA primaire) ;
 * - avec un état de reprise valide via /api/home-state, la vraie
 *   prochaine action de la mission la remplace — mêmes libellés et
 *   mêmes chiffres que l'accueil connecté (source unique Lot 1) ;
 * - un état malformé ou un échec réseau laisse la version anonyme.
 */

import { afterEach, describe, expect, it, vi } from 'vitest';

import { cleanup, render, screen, waitFor } from '@testing-library/react';

import { HubToday } from './hub-today';

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    ...rest
  }: {
    children: React.ReactNode;
    href: string;
    className?: string;
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const RESUME = {
  resume: {
    displayName: 'Candidat',
    compassLine: 'Mission du jour · phase Consolider — J-10 avant l’épreuve du 8 janvier',
    missionDurationLabel: '≈ 12 min au total',
    nextAction: {
      label: 'Réviser ce qui est dû',
      detail: '5 cartes sur 14 dues (quota gratuit du jour) · 0/5 cartes',
      href: '/entrainement/flashcards',
      ctaLabel: 'Réviser →',
    },
    questsDone: 1,
    questsTotal: 3,
    dueToday: 14,
    weakestTheme: null,
  },
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('HubToday', () => {
  it('anonyme : la session générique ≈ 12 minutes, trois gestes, un CTA primaire', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ ok: true, json: async () => ({ resume: null }) })),
    );
    render(<HubToday />);
    expect(await screen.findByText('Ta session du jour, en ≈ 12 minutes')).toBeTruthy();
    expect(screen.getByText('Quiz')).toBeTruthy();
    expect(screen.getByText('Par cœur')).toBeTruthy();
    expect(screen.getByText('Cartes')).toBeTruthy();
    const cta = screen.getByText('Commencer par le quiz').closest('a');
    expect(cta?.getAttribute('href')).toBe('/entrainement/quiz');
  });

  it('connecté : la vraie prochaine action remplace la session générique', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ ok: true, json: async () => RESUME })),
    );
    render(<HubToday />);
    expect(await screen.findByText('Réviser ce qui est dû')).toBeTruthy();
    await waitFor(() => {
      expect(screen.queryByText('Ta session du jour, en ≈ 12 minutes')).toBeNull();
    });
    expect(screen.getByText(/Mission du jour : 1\/3 quêtes terminée/)).toBeTruthy();
    expect(screen.getByText(/14 révisions dues aujourd’hui/)).toBeTruthy();
    expect(screen.getByText(/phase Consolider — J-10/)).toBeTruthy();
    const cta = screen.getByText('Réviser →').closest('a');
    expect(cta?.getAttribute('href')).toBe('/entrainement/flashcards');
  });

  it('état malformé : la version anonyme reste', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ ok: true, json: async () => ({ resume: { nextAction: { label: 1 } } }) })),
    );
    render(<HubToday />);
    expect(await screen.findByText('Ta session du jour, en ≈ 12 minutes')).toBeTruthy();
    await waitFor(() => {
      expect(screen.queryByText('Réviser ce qui est dû')).toBeNull();
    });
  });
});
