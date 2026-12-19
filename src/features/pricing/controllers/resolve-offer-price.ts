import type Stripe from 'stripe';

import { getProducts } from '@/features/pricing/controllers/get-products';
import { upsertPrice } from '@/features/pricing/controllers/upsert-price';
import { type OfferId, OFFERS, pickOfferPrices, priceMatchesOffer } from '@/features/pricing/offers';
import type { Price } from '@/features/pricing/types';
import { getStripeAdmin } from '@/libs/stripe/stripe-admin';

/**
 * Résout, côté serveur uniquement, l'identifiant Stripe réel du prix d'une
 * offre. Le client n'envoie jamais d'identifiant de prix : il choisit une
 * offre (`mensuel` | `pass`), le serveur retrouve le prix correspondant.
 *
 * Ordre de résolution :
 * 1. Prix synchronisés dans Supabase (`products`/`prices`), montant vérifié.
 * 2. Sinon, lecture directe du catalogue Stripe (produits/prix actifs,
 *    métadonnée `price_card_variant` puis montant exact), avec réécriture
 *    dans Supabase au passage : la sync se répare toute seule au premier
 *    checkout, même si les webhooks product/price ont été manqués.
 *
 * Retourne null si aucun prix Stripe actif ne correspond à l'offre vendue
 * (montant exact exigé : on ne vend jamais un ancien prix par accident).
 */
export async function resolveOfferPrice(offer: OfferId): Promise<{ priceId: string } | null> {
  const synced = pickOfferPrices(await getProducts())[offer];
  if (synced) return { priceId: synced.id };

  const def = OFFERS[offer];
  const stripe = getStripeAdmin();
  const candidates: Stripe.Price[] = [];
  for await (const price of stripe.prices.list({
    active: true,
    currency: 'eur',
    limit: 100,
    expand: ['data.product'],
  })) {
    const product = typeof price.product === 'object' ? price.product : null;
    if (!product || ('deleted' in product && product.deleted)) continue;
    if (!(product as Stripe.Product).active) continue;
    const asRow = {
      active: price.active,
      currency: price.currency,
      type: price.type,
      interval: price.recurring?.interval ?? null,
      unit_amount: price.unit_amount,
    } as Pick<Price, 'active' | 'currency' | 'type' | 'interval' | 'unit_amount'>;
    if (priceMatchesOffer(offer, asRow)) candidates.push(price);
  }

  const variantOf = (p: Stripe.Price) =>
    typeof p.product === 'object' && p.product && 'metadata' in p.product
      ? p.product.metadata?.price_card_variant
      : undefined;
  const chosen =
    candidates.find((p) => {
      const v = variantOf(p);
      return !!v && def.stripeVariants.includes(v);
    }) ?? candidates.find((p) => !variantOf(p)) ?? null;

  if (!chosen) {
    console.error(
      `[pricing] aucun prix Stripe actif pour l'offre ${offer} (${def.amountCents} centimes, ` +
        `price_card_variant=${def.stripeVariants.join('|')})`,
    );
    return null;
  }

  // Auto-réparation de la sync (best effort : ne bloque pas le checkout).
  try {
    await upsertPrice(chosen);
  } catch (e) {
    console.error('[pricing] resync du prix résolu impossible', chosen.id, e);
  }

  return { priceId: chosen.id };
}
