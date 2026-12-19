import { upsertPrice } from '@/features/pricing/controllers/upsert-price';
import { upsertProduct } from '@/features/pricing/controllers/upsert-product';
import { type OfferId, OFFERS, pickOfferPrices } from '@/features/pricing/offers';
import { getStripeAdmin } from '@/libs/stripe/stripe-admin';
import { getSupabaseAdminClient } from '@/libs/supabase/supabase-admin';

/**
 * Resynchronisation complète du catalogue Stripe -> Supabase (`products`,
 * `prices`).
 *
 * Pourquoi elle existe : la sync historique ne repose que sur les webhooks
 * `product.created/updated` et `price.created/updated`. Un produit créé dans
 * Stripe avant la mise en place du webhook (ou pendant une panne de
 * l'endpoint, ou sans ces événements cochés dans le Dashboard) n'émettra plus
 * jamais d'événement : les tables restent vides et la page tarifs ne voyait
 * aucun prix. Cette resync relit tout le catalogue actif dans Stripe et
 * réécrit Supabase. Idempotente (upserts), sans effet sur les paiements.
 *
 * Déclenchée uniquement par la route admin protégée
 * `POST /api/admin/stripe-resync` (jamais automatiquement).
 */
export async function resyncStripeCatalog(): Promise<{
  products: number;
  prices: number;
  offers: Record<OfferId, { priceId: string; amountCents: number } | null>;
  warnings: string[];
}> {
  const stripe = getStripeAdmin();
  const warnings: string[] = [];

  let productCount = 0;
  for await (const product of stripe.products.list({ active: true, limit: 100 })) {
    await upsertProduct(product);
    productCount += 1;
    const variant = product.metadata?.price_card_variant;
    if (!variant) {
      warnings.push(
        `Produit Stripe ${product.id} (${product.name}) sans métadonnée price_card_variant : ` +
          `ajouter price_card_variant=mensuel (abonnement) ou examen (Pass annuel) dans le Dashboard Stripe.`,
      );
    }
  }

  let priceCount = 0;
  for await (const price of stripe.prices.list({ active: true, limit: 100, expand: ['data.product'] })) {
    await upsertPrice(price);
    priceCount += 1;
  }

  // Vérification post-resync : chaque offre vendue doit retrouver son prix.
  const { data } = await getSupabaseAdminClient()
    .from('products')
    .select('*, prices(*)')
    .eq('active', true);
  const picked = pickOfferPrices((data ?? []) as Parameters<typeof pickOfferPrices>[0]);
  const offers = {} as Record<OfferId, { priceId: string; amountCents: number } | null>;
  for (const offerId of Object.keys(OFFERS) as OfferId[]) {
    const price = picked[offerId];
    offers[offerId] = price ? { priceId: price.id, amountCents: price.unit_amount ?? 0 } : null;
    if (!price) {
      warnings.push(
        `Offre ${offerId} introuvable après resync : aucun prix Stripe actif de ${OFFERS[offerId].amountCents} centimes ` +
          `(${OFFERS[offerId].checkoutMode === 'subscription' ? 'récurrent mensuel' : 'paiement unique'}) ` +
          `avec price_card_variant=${OFFERS[offerId].stripeVariants.join(' ou ')}.`,
      );
    }
  }

  return { products: productCount, prices: priceCount, offers, warnings };
}
