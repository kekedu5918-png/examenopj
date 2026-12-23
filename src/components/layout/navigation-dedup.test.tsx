/** @vitest-environment jsdom */

/**
 * Garde-fous du chantier 3 (revue générale 2026-12-23) — navigation
 * dédupliquée :
 * 1. Un seul vocabulaire pour `/fondamentaux` : « Fondamentaux »
 *    partout dans la navigation (jamais « Fiches », qui désignait la
 *    même destination dans la barre basse et prêtait à confusion avec
 *    les fiches infractions).
 * 2. Un seul déclencheur visible du tiroir mobile : le bouton « Menu »
 *    de la barre basse (zone du pouce). Le hamburger de l'en-tête
 *    mobile, qui ouvrait le même tiroir, a été supprimé.
 * 3. Pas de doublon barre basse / menu : le Quiz ne figure plus dans
 *    la barre basse, il vit dans le groupe « S'entraîner » du menu.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  MOBILE_DRAWER_PRIMARY_LINKS,
  NAV_FONDAMENTAUX_LINK,
  NAV_PRIMARY_LINKS,
  SITE_HEADER_ENTRAINER_LINKS,
  SITE_HEADER_EPREUVES_LINKS,
} from '@/app/navigation';
import { cleanup, render, screen } from '@testing-library/react';

import { SiteHeaderClient } from './SiteHeaderClient';

vi.mock('next/navigation', () => ({
  usePathname: () => '/infractions',
}));

afterEach(() => {
  cleanup();
});

const ALL_NAV_LISTS = [
  NAV_PRIMARY_LINKS,
  MOBILE_DRAWER_PRIMARY_LINKS,
  SITE_HEADER_EPREUVES_LINKS,
  SITE_HEADER_ENTRAINER_LINKS,
] as const;

describe('Vocabulaire unique — destination /fondamentaux', () => {
  it('toutes les listes de navigation la nomment « Fondamentaux »', () => {
    for (const list of ALL_NAV_LISTS) {
      for (const item of list) {
        if (item.href === NAV_FONDAMENTAUX_LINK.href) {
          expect(item.label).toBe('Fondamentaux');
        }
        expect(item.label).not.toContain('Fiches');
      }
    }
  });

  it('aucun composant de navigation n’utilise « Fiches » comme libellé court de /fondamentaux', () => {
    const root = process.cwd();
    for (const file of [
      'src/components/layout/SiteHeaderClient.tsx',
      'src/components/account/AccountBottomNav.tsx',
    ]) {
      const source = readFileSync(join(root, file), 'utf8');
      expect(source).not.toContain("shortLabel: 'Fiches'");
      expect(source).not.toContain("shortLabel='Fiches'");
    }
  });

  it('rendu : la barre basse affiche « Fondamentaux », jamais « Fiches »', () => {
    render(
      <SiteHeaderClient
        homeHref='/'
        isLoggedIn={false}
        isPremium={false}
        signOut={async () => ({ data: null, error: null })}
        trialReminder={null}
      />,
    );
    const bottomNav = screen.getByRole('navigation', { name: 'Navigation rapide' });
    expect(bottomNav.textContent).toContain('Fondamentaux');
    expect(bottomNav.textContent).not.toContain('Fiches');
  });
});

describe('Un seul déclencheur de menu', () => {
  it('le code ne contient qu’un seul appel d’ouverture du tiroir mobile', () => {
    const source = readFileSync(
      join(process.cwd(), 'src/components/layout/SiteHeaderClient.tsx'),
      'utf8',
    );
    expect(source.match(/setMobileOpen\(true\)/g)).toHaveLength(1);
    expect(source).not.toContain("aria-label='Ouvrir le menu'");
  });

  it('rendu : un seul bouton ouvre le menu, dans la barre basse', () => {
    render(
      <SiteHeaderClient
        homeHref='/'
        isLoggedIn={false}
        isPremium={false}
        signOut={async () => ({ data: null, error: null })}
        trialReminder={null}
      />,
    );
    const triggers = screen
      .getAllByRole('button')
      .filter((b) => b.getAttribute('aria-expanded') !== null && b.textContent?.includes('Menu'));
    expect(triggers).toHaveLength(1);
    const bottomNav = screen.getByRole('navigation', { name: 'Navigation rapide' });
    expect(bottomNav.contains(triggers[0])).toBe(true);
  });
});

describe('Pas de doublon barre basse / menu', () => {
  it('rendu : le Quiz n’est pas dans la barre basse (il vit dans « S’entraîner »)', () => {
    render(
      <SiteHeaderClient
        homeHref='/'
        isLoggedIn={false}
        isPremium={false}
        signOut={async () => ({ data: null, error: null })}
        trialReminder={null}
      />,
    );
    const bottomNav = screen.getByRole('navigation', { name: 'Navigation rapide' });
    expect(bottomNav.textContent).not.toContain('Quiz');
    expect(bottomNav.querySelectorAll('a')).toHaveLength(3);
    // La destination Quiz reste atteignable via le groupe S'entraîner.
    expect(SITE_HEADER_ENTRAINER_LINKS.some((l) => l.href === '/entrainement/quiz' && l.label === 'Quiz')).toBe(true);
  });
});
