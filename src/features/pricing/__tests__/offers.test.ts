import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  canPurchaseOffer,
  loginPathForOffer,
  OFFERS,
  parseOfferParam,
  pickOfferPrices,
  priceMatchesOffer,
  resumeCheckoutPath,
  signupPathForOffer,
} from '@/features/pricing/offers';
import type { Price, ProductWithPrices } from '@/features/pricing/types';

function price(partial: Partial<Price>): Price {
  return {
    id: 'price_test',
    product_id: 'prod_test',
    active: true,
    currency: 'eur',
    description: null,
    type: 'one_time',
    unit_amount: 3000,
    interval: null,
    interval_count: null,
    trial_period_days: null,
    metadata: {},
    ...partial,
  } as Price;
}

function product(variant: string | null, prices: Price[]): ProductWithPrices {
  return {
    id: `prod_${variant ?? 'sans_variant'}`,
    active: true,
    name: 'Produit test',
    description: null,
    image: null,
    metadata: variant ? { price_card_variant: variant } : {},
    prices,
  } as ProductWithPrices;
}

const monthlyPrice = price({ id: 'price_mensuel', type: 'recurring', interval: 'month', unit_amount: 499 });
const passPrice = price({ id: 'price_pass', type: 'one_time', unit_amount: 3000 });

describe('offres affichées (source de vérité)', () => {
  it('mensuel 4,99 €/mois et Pass annuel 30 € paiement unique', () => {
    expect(OFFERS.mensuel.priceLabel).toBe('4,99 €');
    expect(OFFERS.mensuel.amountCents).toBe(499);
    expect(OFFERS.mensuel.checkoutMode).toBe('subscription');
    expect(OFFERS.pass.priceLabel).toBe('30 €');
    expect(OFFERS.pass.amountCents).toBe(3000);
    expect(OFFERS.pass.checkoutMode).toBe('payment');
  });

  it('sync Supabase vide : aucun prix résolu, mais les offres restent affichables', () => {
    expect(pickOfferPrices([])).toEqual({ mensuel: null, pass: null });
    expect(OFFERS.mensuel.priceLabel).toBe('4,99 €');
    expect(OFFERS.pass.priceLabel).toBe('30 €');
  });

  it('la page tarifs ne contient plus le fallback « configuration Stripe en cours »', () => {
    const server = readFileSync(
      join(process.cwd(), 'src/features/pricing/components/pricing-page-server.tsx'),
      'utf8',
    );
    const page = readFileSync(join(process.cwd(), 'src/components/pricing/PricingThreeColumnPage.tsx'), 'utf8');
    expect(server).not.toContain('configuration Stripe en cours');
    expect(page).not.toContain('configuration Stripe en cours');
    expect(server).not.toContain('PricingFallbackPlans');
  });
});

describe('sélection des prix synchronisés', () => {
  it('variants historiques mensuel / examen', () => {
    const picked = pickOfferPrices([product('mensuel', [monthlyPrice]), product('examen', [passPrice])]);
    expect(picked.mensuel?.id).toBe('price_mensuel');
    expect(picked.pass?.id).toBe('price_pass');
  });

  it('variant annuel accepté pour le Pass (ancien bug : calculé puis ignoré)', () => {
    const picked = pickOfferPrices([product('annuel', [passPrice])]);
    expect(picked.pass?.id).toBe('price_pass');
  });

  it('métadonnée absente : repli sur le montant exact', () => {
    const picked = pickOfferPrices([product(null, [monthlyPrice, passPrice])]);
    expect(picked.mensuel?.id).toBe('price_mensuel');
    expect(picked.pass?.id).toBe('price_pass');
  });

  it('ancien prix (9,90 € / 49 €) jamais vendu à la place des offres actuelles', () => {
    const oldMonthly = price({ id: 'price_old_m', type: 'recurring', interval: 'month', unit_amount: 990 });
    const oldPass = price({ id: 'price_old_p', type: 'one_time', unit_amount: 4900 });
    const picked = pickOfferPrices([product('mensuel', [oldMonthly]), product('examen', [oldPass])]);
    expect(picked).toEqual({ mensuel: null, pass: null });
    expect(priceMatchesOffer('mensuel', oldMonthly)).toBe(false);
    expect(priceMatchesOffer('pass', oldPass)).toBe(false);
  });

  it('prix inactif ou mauvaise devise rejetés', () => {
    expect(priceMatchesOffer('pass', price({ active: false }))).toBe(false);
    expect(priceMatchesOffer('pass', price({ currency: 'usd' }))).toBe(false);
    expect(priceMatchesOffer('mensuel', price({ type: 'recurring', interval: 'year', unit_amount: 499 }))).toBe(false);
  });
});

describe('offre préservée tarifs -> inscription/connexion -> checkout', () => {
  it('parse des paramètres d’URL', () => {
    expect(parseOfferParam('pass')).toBe('pass');
    expect(parseOfferParam('examen')).toBe('pass');
    expect(parseOfferParam('annuel')).toBe('pass');
    expect(parseOfferParam('mensuel')).toBe('mensuel');
    expect(parseOfferParam('nimporte')).toBeNull();
    expect(parseOfferParam(null)).toBeNull();
  });

  it('chemins de préservation et de reprise automatique', () => {
    expect(signupPathForOffer('pass')).toBe('/inscription?offer=pass');
    expect(loginPathForOffer('mensuel')).toBe('/login?offer=mensuel');
    expect(resumeCheckoutPath('pass')).toBe('/pricing?offer=pass&checkout=1');
    expect(signupPathForOffer(null)).toBe('/inscription');
  });

  it('branchements auth : offre transmise et reprise après connexion', () => {
    const read = (p: string) => readFileSync(join(process.cwd(), p), 'utf8');
    expect(read('src/app/(auth)/inscription/page.tsx')).toContain('resumeCheckoutPath(offer)');
    expect(read('src/app/(auth)/login/page.tsx')).toContain('resumeCheckoutPath(offer)');
    expect(read('src/app/(auth)/signup/signup-form.tsx')).toContain('resumeCheckoutPath(offer)');
    expect(read('src/app/(auth)/post-login/page.tsx')).toContain("nextPath.startsWith('/pricing')");
    expect(read('src/app/(auth)/auth/callback/route.ts')).toContain("nextPath.startsWith('/pricing')");
    expect(read('src/components/pricing/PricingThreeColumnPage.tsx')).toContain('signupPathForOffer(offer)');
  });
});

describe('anti double achat', () => {
  it('Pass actif bloque un nouvel achat de Pass, pas le mensuel', () => {
    expect(canPurchaseOffer('pass', { passActive: true, subscriptionActive: false })).toEqual({
      allowed: false,
      reason: 'pass_actif',
    });
    expect(canPurchaseOffer('mensuel', { passActive: true, subscriptionActive: false })).toEqual({
      allowed: true,
    });
  });

  it('abonnement actif bloque un second abonnement mensuel', () => {
    expect(canPurchaseOffer('mensuel', { passActive: false, subscriptionActive: true })).toEqual({
      allowed: false,
      reason: 'abonnement_actif',
    });
    expect(canPurchaseOffer('pass', { passActive: false, subscriptionActive: true })).toEqual({
      allowed: true,
    });
  });

  it('blocage aussi côté serveur dans l’action checkout, prix résolu côté serveur', () => {
    const action = readFileSync(
      join(process.cwd(), 'src/features/pricing/actions/create-checkout-action.ts'),
      'utf8',
    );
    expect(action).toContain('canPurchaseOffer');
    expect(action).toContain('getPremiumPass');
    expect(action).toContain('resolveOfferPrice');
    // Le client ne fournit plus l'identifiant de prix vendu.
    expect(action).not.toContain('price: price.id');
  });

  it('route de resync admin protégée par secret', () => {
    const route = readFileSync(join(process.cwd(), 'src/app/api/admin/stripe-resync/route.ts'), 'utf8');
    expect(route).toContain('STRIPE_RESYNC_SECRET');
    expect(route).toContain('Bearer');
    expect(route).toContain('401');
  });
});
