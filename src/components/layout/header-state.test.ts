import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { NEUTRAL_HEADER_STATE, parseHeaderState } from './header-state';

describe('header-state — état neutre du shell public', () => {
  it('est strictement anonyme : aucun état connecté, aucun chiffre personnel', () => {
    expect(NEUTRAL_HEADER_STATE).toEqual({
      homeHref: '/',
      isLoggedIn: false,
      isPremium: false,
      trialReminder: null,
      streak: 0,
      xp: null,
    });
  });
});

describe('parseHeaderState — validation de la réponse /api/header-state', () => {
  it('accepte un état connecté complet', () => {
    expect(
      parseHeaderState({
        homeHref: '/account',
        isLoggedIn: true,
        isPremium: true,
        trialReminder: { daysLeft: 2, endsAtIso: '2026-12-30T00:00:00.000Z' },
        streak: 5,
        xp: 1234,
      }),
    ).toEqual({
      homeHref: '/account',
      isLoggedIn: true,
      isPremium: true,
      trialReminder: { daysLeft: 2, endsAtIso: '2026-12-30T00:00:00.000Z' },
      streak: 5,
      xp: 1234,
    });
  });

  it('rejette les réponses malformées (l’en-tête reste alors neutre)', () => {
    expect(parseHeaderState(null)).toBeNull();
    expect(parseHeaderState('connecté')).toBeNull();
    expect(parseHeaderState({ isLoggedIn: 'oui' })).toBeNull();
    expect(
      parseHeaderState({ homeHref: 'https://exemple.fr', isLoggedIn: true, isPremium: false, trialReminder: null, streak: 0, xp: null }),
    ).toBeNull();
    expect(
      parseHeaderState({ homeHref: '/', isLoggedIn: true, isPremium: false, trialReminder: null, streak: -1, xp: null }),
    ).toBeNull();
    expect(
      parseHeaderState({ homeHref: '/', isLoggedIn: true, isPremium: false, trialReminder: null, streak: 0, xp: 'beaucoup' }),
    ).toBeNull();
  });
});

describe('garde-fous cache — le HTML public ne doit plus lire la session', () => {
  const read = (rel: string) => readFileSync(join(process.cwd(), rel), 'utf8');

  it('Header.tsx (client) ne contient aucune lecture de session serveur', () => {
    const header = read('src/components/layout/Header.tsx');
    expect(header).toContain("'use client'");
    expect(header).not.toContain('getSession');
    expect(header).not.toContain('getSubscription');
    expect(header).not.toContain('getPremiumPass');
    expect(header).not.toContain('createSupabaseServerClient');
    // Lot 3 bis : la lecture d'état vit dans le shell FRÉQUENCE monté
    // par Header.tsx — même garde : état lu via /api/header-state,
    // jamais côté serveur, état neutre au premier rendu.
    const shell = read('src/components/layout/FrequenceHeader.tsx');
    expect(shell).toContain('/api/header-state');
    expect(shell).toContain('NEUTRAL_HEADER_STATE');
    expect(shell).not.toContain('getSession');
    expect(shell).not.toContain('createSupabaseServerClient');
  });

  it('/api/header-state est dynamique et strictement no-store', () => {
    const route = read('src/app/api/header-state/route.ts');
    expect(route).toContain("export const dynamic = 'force-dynamic'");
    expect(route).toContain('private, no-store');
  });

  it('le layout racine ne suspend plus le Header derrière un rendu par requête', () => {
    const layout = read('src/app/layout.tsx');
    expect(layout).toContain('<Header />');
    expect(layout).not.toContain('<Suspense fallback={null}>');
  });
});
