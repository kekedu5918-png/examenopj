import { stripeMetadataToStringRecord } from '@/features/pricing/models/product-metadata';
import type { Price, ProductWithPrices } from '@/features/pricing/types';

/**
 * Offres Premium — source de vérité affichée.
 *
 * Les prix ci-dessous sont ceux décidés par Kevin (4,99 €/mois, Pass annuel
 * 30 € en paiement unique pour 12 mois glissants). La page tarifs les affiche
 * toujours, même si la synchronisation Stripe -> Supabase (`products`/`prices`)
 * est vide : aucun identifiant Stripe n'est inventé ici, l'identifiant réel du
 * prix est résolu côté serveur au moment du checkout (voir
 * `resolve-offer-price.ts`), d'abord dans Supabase, sinon directement dans
 * l'API Stripe.
 */
export type OfferId = 'mensuel' | 'pass';

export type Offer = {
  id: OfferId;
  name: string;
  /** Montant attendu, en centimes EUR. Un prix Stripe d'un autre montant n'est jamais vendu. */
  amountCents: number;
  priceLabel: string;
  periodLabel: string;
  /** Valeur attendue de la métadonnée Stripe `price_card_variant` (valeurs historiques). */
  stripeVariants: readonly string[];
  checkoutMode: 'subscription' | 'payment';
};

export const OFFERS: Record<OfferId, Offer> = {
  mensuel: {
    id: 'mensuel',
    name: 'Premium mensuel',
    amountCents: 499,
    priceLabel: '4,99 €',
    periodLabel: '/ mois',
    stripeVariants: ['mensuel'],
    checkoutMode: 'subscription',
  },
  pass: {
    id: 'pass',
    name: 'Pass annuel',
    amountCents: 3000,
    priceLabel: '30 €',
    periodLabel: 'paiement unique, 12 mois d’accès',
    // `examen` est la valeur historique (fixtures + webhook) ; `annuel` est
    // accepté car c'est le nom naturel de l'offre dans le Dashboard Stripe.
    stripeVariants: ['examen', 'annuel'],
    checkoutMode: 'payment',
  },
};

/** Normalise un paramètre d'URL / une valeur libre en offre connue, ou null. */
export function parseOfferParam(raw: string | null | undefined): OfferId | null {
  if (!raw) return null;
  const v = raw.trim().toLowerCase();
  if (v === 'mensuel' || v === 'monthly' || v === 'month') return 'mensuel';
  if (v === 'pass' || v === 'examen' || v === 'annuel' || v === 'session' || v === 'yearly') return 'pass';
  return null;
}

/** Page tarifs avec reprise automatique du checkout pour l'offre choisie (après auth). */
export function resumeCheckoutPath(offer: OfferId): string {
  return `/pricing?offer=${offer}&checkout=1`;
}

/** Inscription en préservant l'offre choisie sur la page tarifs. */
export function signupPathForOffer(offer: OfferId | null): string {
  return offer ? `/inscription?offer=${offer}` : '/inscription';
}

/** Connexion en préservant l'offre choisie sur la page tarifs. */
export function loginPathForOffer(offer: OfferId | null): string {
  return offer ? `/login?offer=${offer}` : '/login';
}

/**
 * Un prix synchronisé n'est utilisable pour une offre que s'il correspond
 * exactement à l'offre vendue : montant, devise, type et intervalle.
 * Évite de vendre un ancien prix (ex. 9,90 € / 49 €) resté dans Supabase.
 */
export function priceMatchesOffer(
  offer: OfferId,
  price: Pick<Price, 'active' | 'currency' | 'type' | 'interval' | 'unit_amount'>,
): boolean {
  const def = OFFERS[offer];
  if (price.active === false) return false;
  if ((price.currency ?? 'eur').toLowerCase() !== 'eur') return false;
  if (price.unit_amount !== def.amountCents) return false;
  if (offer === 'mensuel') return price.type === 'recurring' && price.interval === 'month';
  return price.type === 'one_time';
}

/**
 * Sélectionne, parmi les produits synchronisés dans Supabase, le prix de
 * chaque offre. Deux passes : d'abord la métadonnée `price_card_variant`,
 * ensuite — si la métadonnée est absente dans Stripe — le montant exact.
 * Retourne null par offre quand la sync est vide ou incohérente : l'affichage
 * reste assuré par OFFERS, et le checkout résout le prix via l'API Stripe.
 */
export function pickOfferPrices(products: ProductWithPrices[]): Record<OfferId, Price | null> {
  const byVariant: Partial<Record<OfferId, Price>> = {};
  const byAmount: Partial<Record<OfferId, Price>> = {};

  for (const product of products) {
    if (product.active === false) continue;
    const variant = stripeMetadataToStringRecord(product.metadata)?.price_card_variant;
    for (const price of product.prices ?? []) {
      for (const offerId of Object.keys(OFFERS) as OfferId[]) {
        if (!priceMatchesOffer(offerId, price)) continue;
        if (variant && OFFERS[offerId].stripeVariants.includes(variant)) {
          byVariant[offerId] ??= price;
        } else if (!variant) {
          byAmount[offerId] ??= price;
        }
      }
    }
  }

  return {
    mensuel: byVariant.mensuel ?? byAmount.mensuel ?? null,
    pass: byVariant.pass ?? byAmount.pass ?? null,
  };
}

/** Anti double achat : un Pass actif bloque un nouvel achat de Pass (idem mensuel). */
export function canPurchaseOffer(
  offer: OfferId,
  owned: { passActive: boolean; subscriptionActive: boolean },
): { allowed: true } | { allowed: false; reason: 'pass_actif' | 'abonnement_actif' } {
  if (offer === 'pass' && owned.passActive) return { allowed: false, reason: 'pass_actif' };
  if (offer === 'mensuel' && owned.subscriptionActive) {
    return { allowed: false, reason: 'abonnement_actif' };
  }
  return { allowed: true };
}
