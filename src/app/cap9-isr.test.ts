import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { parseHomeResume } from '@/components/home/home-page-personalized';
import { NEUTRAL_PRICING_STATE, parsePricingState } from '@/features/pricing/pricing-state';

/**
 * Lot cap-9-2 — ISR étendu aux pages de contenu.
 *
 * Verrou statique : les pages publiques passées en ISR ne doivent
 * plus jamais lire la session, les cookies ou les `searchParams`
 * dans leur rendu serveur — c'est ce qui forçait `private, no-store`
 * sur tout leur HTML. La personnalisation vit dans les routes
 * `/api/*-state` et `/api/premium/*`, toutes `private, no-store`.
 * Le pendant runtime (HTML byte-identique avec/sans cookie de
 * session, aucun `Set-Cookie`) est prouvé sur le build local, voir
 * le rapport du lot.
 */

const read = (rel: string) => readFileSync(join(process.cwd(), rel), 'utf8');

const ISR_PAGES: Record<string, string> = {
  accueil: 'src/app/page.tsx',
  pricing: 'src/app/pricing/page.tsx',
  fondamentaux: 'src/app/fondamentaux/page.tsx',
  copiesAnnnotees: 'src/app/methodologie/copies-annotees/page.tsx',
  enqueteDetail: 'src/app/enquetes/[slug]/page.tsx',
};

describe('cap-9 ISR — configuration des pages', () => {
  for (const [name, path] of Object.entries(ISR_PAGES)) {
    it(`${name} : revalidate 3600, pas de force-dynamic`, () => {
      const src = read(path);
      expect(src).toContain('export const revalidate = 3600');
      expect(src).not.toContain("dynamic = 'force-dynamic'");
    });
  }
});

describe('cap-9 ISR — aucune lecture personnelle dans le rendu serveur', () => {
  it('accueil : ni session, ni cookies, ni habitude du jour', () => {
    const src = read('src/app/page.tsx');
    expect(src).not.toContain('getSession');
    expect(src).not.toContain('cookies(');
    expect(src).not.toContain('getDailyHabit');
    expect(src).not.toContain('getContentAccess');
  });

  it('pricing : ni session, ni searchParams, ni accès contenu', () => {
    const page = read('src/app/pricing/page.tsx');
    const server = read('src/features/pricing/components/pricing-page-server.tsx');
    for (const src of [page, server]) {
      expect(src).not.toContain('getSession');
      expect(src).not.toContain('searchParams');
      expect(src).not.toContain('getSubscription');
      expect(src).not.toContain('getPremiumPass');
      expect(src).not.toContain('redirect(');
    }
  });

  it('fondamentaux : plus de searchParams dans la page', () => {
    expect(read('src/app/fondamentaux/page.tsx')).not.toContain('searchParams');
  });

  it('copies annotées : plus de getContentAccess dans la page', () => {
    expect(read('src/app/methodologie/copies-annotees/page.tsx')).not.toContain('getContentAccess');
  });

  it('enquêtes : plus de getContentAccess dans la page, params statiques présents', () => {
    const src = read('src/app/enquetes/[slug]/page.tsx');
    expect(src).not.toContain('getContentAccess');
    expect(src).toContain('generateStaticParams');
  });
});

describe('cap-9 ISR — les routes personnalisées restent privées', () => {
  it('/api/home-state : force-dynamic + private, no-store', () => {
    const src = read('src/app/api/home-state/route.ts');
    expect(src).toContain("export const dynamic = 'force-dynamic'");
    expect(src).toContain('private, no-store');
  });

  it('/api/pricing-state : force-dynamic + private, no-store', () => {
    const src = read('src/app/api/pricing-state/route.ts');
    expect(src).toContain("export const dynamic = 'force-dynamic'");
    expect(src).toContain('private, no-store');
  });

  it('/api/premium/enquetes/[slug] : accès revérifié, no-store', () => {
    const src = read('src/app/api/premium/enquetes/[slug]/route.ts');
    expect(src).toContain('getContentAccess');
    expect(src).toContain('no-store');
    expect(src).toContain('status: 403');
  });

  it('/api/premium/copies-annotees : accès revérifié, no-store', () => {
    const src = read('src/app/api/premium/copies-annotees/route.ts');
    expect(src).toContain('getContentAccess');
    expect(src).toContain('no-store');
    expect(src).toContain('status: 403');
  });
});

describe('cap-9 ISR — validation des états personnalisés', () => {
  it('pricing : état neutre strictement anonyme', () => {
    expect(NEUTRAL_PRICING_STATE).toEqual({
      isLoggedIn: false,
      passActiveUntil: null,
      subscriptionActive: false,
    });
  });

  it('pricing : parsePricingState accepte un état complet, rejette le malformé', () => {
    expect(
      parsePricingState({ isLoggedIn: true, passActiveUntil: '2027-06-01T00:00:00.000Z', subscriptionActive: false }),
    ).toEqual({ isLoggedIn: true, passActiveUntil: '2027-06-01T00:00:00.000Z', subscriptionActive: false });
    expect(parsePricingState({ isLoggedIn: 'oui' })).toBeNull();
    expect(parsePricingState(null)).toBeNull();
    expect(parsePricingState('x')).toBeNull();
  });

  it('accueil : parseHomeResume accepte un bloc Reprendre complet, rejette le malformé', () => {
    const resume = {
      displayName: 'Kevin',
      nextAction: { label: 'Quiz', detail: 'd', href: '/entrainement/quiz', ctaLabel: 'Go' },
      questsDone: 1,
      questsTotal: 3,
      dueToday: 5,
      weakestTheme: null,
    };
    // Lot 1 : les champs boussole, optionnels dans la réponse, sont
    // normalisés à `null` quand ils sont absents (réponse antérieure).
    expect(parseHomeResume({ resume })).toEqual({
      ...resume,
      compassLine: null,
      missionDurationLabel: null,
    });
    expect(
      parseHomeResume({
        resume: {
          ...resume,
          compassLine: 'Mission du jour · phase Consolider — J-10 avant l’épreuve du 8 janvier',
          missionDurationLabel: '≈ 12 min au total',
        },
      }),
    ).toEqual({
      ...resume,
      compassLine: 'Mission du jour · phase Consolider — J-10 avant l’épreuve du 8 janvier',
      missionDurationLabel: '≈ 12 min au total',
    });
    expect(parseHomeResume({ resume: null })).toBeNull();
    expect(parseHomeResume({ resume: { nextAction: { label: 1 } } })).toBeNull();
    expect(parseHomeResume(null)).toBeNull();
  });
});
