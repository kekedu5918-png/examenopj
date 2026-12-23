import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { LEGAL_IDENTITY } from '@/constants/legal-identity';
import { OFFERS } from '@/features/pricing/offers';
import { evaluateCheckoutGuard, stripeKeyMode } from '@/libs/stripe/checkout-guard';

/**
 * Lot P0-4 — aucun encaissement réel autorisé (pas de statut) :
 * le checkout doit être inactif par défaut, et une clé live ne doit
 * jamais suffire à créer une session de paiement réel.
 * Les clés ci-dessous sont des valeurs factices de test unitaire.
 */
const TEST_KEY = 'sk_test_dummy_for_unit_test';

/** Identité légale complète FACTICE, uniquement pour tester le chemin
 * « autorisé » du garde-fou (A-L4) : aucune de ces valeurs n'existe dans
 * LEGAL_IDENTITY, qui reste entièrement null. */
const COMPLETE_IDENTITY = {
  nom: 'Test Unitaire',
  formeJuridique: 'micro-entreprise',
  adresse: '1 rue de Test, 75000 Paris',
  siren: '000000000',
  immatriculation: 'non immatriculé',
  tva: 'TVA non applicable, art. 293 B du CGI',
  directeurPublication: 'Test Unitaire',
  telephone: '0600000000',
  mediateur: 'Médiateur de test',
} as const;
const LIVE_KEY = 'sk_live_dummy_for_unit_test';

describe('garde checkout Stripe — fermée par défaut', () => {
  it('bloque tout checkout sans activation explicite, même en mode test', () => {
    expect(evaluateCheckoutGuard({ STRIPE_SECRET_KEY: TEST_KEY })).toEqual({
      allowed: false,
      mode: 'test',
      reason: 'checkout_disabled',
    });
    expect(
      evaluateCheckoutGuard({ STRIPE_SECRET_KEY: TEST_KEY, STRIPE_CHECKOUT_ENABLED: 'false' }),
    ).toMatchObject({ allowed: false, reason: 'checkout_disabled' });
    expect(
      evaluateCheckoutGuard({ STRIPE_SECRET_KEY: TEST_KEY, STRIPE_CHECKOUT_ENABLED: '1' }),
    ).toMatchObject({ allowed: false, reason: 'checkout_disabled' });
  });

  it('autorise le mode test uniquement avec STRIPE_CHECKOUT_ENABLED=true', () => {
    expect(
      evaluateCheckoutGuard({ STRIPE_SECRET_KEY: TEST_KEY, STRIPE_CHECKOUT_ENABLED: 'true' }, COMPLETE_IDENTITY),
    ).toEqual({ allowed: true, mode: 'test' });
  });

  it('bloque une clé live même si le checkout (test) est activé', () => {
    expect(
      evaluateCheckoutGuard({ STRIPE_SECRET_KEY: LIVE_KEY, STRIPE_CHECKOUT_ENABLED: 'true' }),
    ).toEqual({ allowed: false, mode: 'live', reason: 'live_not_enabled' });
    expect(
      evaluateCheckoutGuard({
        STRIPE_SECRET_KEY: LIVE_KEY,
        STRIPE_CHECKOUT_ENABLED: 'true',
        STRIPE_LIVE_CHECKOUT_ENABLED: 'false',
      }),
    ).toMatchObject({ allowed: false, reason: 'live_not_enabled' });
  });

  it("n'autorise le live qu'avec les deux verrous explicitement ouverts", () => {
    expect(
      evaluateCheckoutGuard(
        {
          STRIPE_SECRET_KEY: LIVE_KEY,
          STRIPE_CHECKOUT_ENABLED: 'true',
          STRIPE_LIVE_CHECKOUT_ENABLED: 'true',
        },
        COMPLETE_IDENTITY,
      ),
    ).toEqual({ allowed: true, mode: 'live' });
    // Le verrou live seul ne suffit pas : le kill-switch global prime.
    expect(
      evaluateCheckoutGuard({ STRIPE_SECRET_KEY: LIVE_KEY, STRIPE_LIVE_CHECKOUT_ENABLED: 'true' }),
    ).toMatchObject({ allowed: false, reason: 'checkout_disabled' });
  });

  it('échoue fermé sans clé ou avec un format de clé inconnu', () => {
    expect(evaluateCheckoutGuard({ STRIPE_CHECKOUT_ENABLED: 'true' })).toEqual({
      allowed: false,
      mode: 'missing',
      reason: 'missing_key',
    });
    expect(
      evaluateCheckoutGuard({
        STRIPE_SECRET_KEY: 'UPDATE_THIS_WITH_YOUR_STRIPE_SK',
        STRIPE_CHECKOUT_ENABLED: 'true',
        STRIPE_LIVE_CHECKOUT_ENABLED: 'true',
      }),
    ).toEqual({ allowed: false, mode: 'unknown', reason: 'unknown_key_mode' });
  });

  it('classe les clés restreintes par mode sans exposer leur valeur', () => {
    expect(stripeKeyMode('rk_test_dummy')).toBe('test');
    expect(stripeKeyMode('rk_live_dummy')).toBe('live');
    expect(stripeKeyMode(undefined)).toBe('missing');
    expect(stripeKeyMode('pk_live_dummy')).toBe('unknown');
  });
});

describe('garde checkout Stripe — verrou identité légale (A-L4)', () => {
  it("bloque l'ouverture tant qu'un champ de LEGAL_IDENTITY est null, même avec les deux verrous ouverts et une clé live", () => {
    // LEGAL_IDENTITY réel : 9/9 champs null à ce jour.
    expect(
      evaluateCheckoutGuard({
        STRIPE_SECRET_KEY: LIVE_KEY,
        STRIPE_CHECKOUT_ENABLED: 'true',
        STRIPE_LIVE_CHECKOUT_ENABLED: 'true',
      }),
    ).toEqual({ allowed: false, mode: 'live', reason: 'legal_identity_incomplete' });
    expect(
      evaluateCheckoutGuard(
        { STRIPE_SECRET_KEY: TEST_KEY, STRIPE_CHECKOUT_ENABLED: 'true' },
        { ...COMPLETE_IDENTITY, mediateur: null },
      ),
    ).toMatchObject({ allowed: false, reason: 'legal_identity_incomplete' });
  });

  it('LEGAL_IDENTITY reste entièrement null (aucune identité inventée)', () => {
    for (const value of Object.values(LEGAL_IDENTITY)) expect(value).toBeNull();
  });
});

describe('garde checkout Stripe — câblage serveur', () => {
  const action = readFileSync(
    join(process.cwd(), 'src/features/pricing/actions/create-checkout-action.ts'),
    'utf8',
  );

  it("l'action checkout évalue la garde avant toute création de session", () => {
    expect(action).toContain('evaluateCheckoutGuard()');
    expect(action.indexOf('evaluateCheckoutGuard()')).toBeLessThan(
      action.indexOf('checkout.sessions.create'),
    );
    // La garde prime aussi sur la résolution de prix et la création client.
    expect(action.indexOf('evaluateCheckoutGuard()')).toBeLessThan(
      action.indexOf('resolveOfferPrice(offer)'),
    );
  });

  it('les prix affichés restent 4,99 €/mois et Pass 30 €', () => {
    expect(OFFERS.mensuel.amountCents).toBe(499);
    expect(OFFERS.mensuel.priceLabel).toBe('4,99 €');
    expect(OFFERS.pass.amountCents).toBe(3000);
    expect(OFFERS.pass.priceLabel).toBe('30 €');
  });

  it("l'exemple d'environnement documente les verrous désactivés, sans valeur", () => {
    const example = readFileSync(join(process.cwd(), '.env.local.example'), 'utf8');
    expect(example).toContain('# STRIPE_CHECKOUT_ENABLED=false');
    expect(example).toContain('# STRIPE_LIVE_CHECKOUT_ENABLED=false');
    // Aucune ligne active (non commentée) n'active un verrou.
    expect(example).not.toMatch(/^STRIPE_(LIVE_)?CHECKOUT_ENABLED=/m);
  });
});
