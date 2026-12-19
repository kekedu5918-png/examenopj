import Stripe from 'stripe';

import { upsertProduct } from '@/features/pricing/controllers/upsert-product';
import { getStripeAdmin } from '@/libs/stripe/stripe-admin';
import { getSupabaseAdminClient } from '@/libs/supabase/supabase-admin';
import type { Database } from '@/libs/supabase/types';

type Price = Database['public']['Tables']['prices']['Row'];

export async function upsertPrice(price: Stripe.Price) {
  const productId = typeof price.product === 'string' ? price.product : price.product?.id ?? '';

  // `prices.product_id` référence `products` : si l'événement price.* arrive
  // avant product.* (ou si product.* a été manqué), l'upsert échouait en FK
  // et le prix n'entrait jamais dans Supabase. On synchronise donc le produit
  // parent d'abord, depuis l'objet expandé ou via l'API Stripe.
  if (productId) {
    if (typeof price.product === 'object' && price.product && !('deleted' in price.product)) {
      await upsertProduct(price.product as Stripe.Product);
    } else {
      const { data: existing } = await getSupabaseAdminClient()
        .from('products')
        .select('id')
        .eq('id', productId)
        .maybeSingle();
      if (!existing) {
        const product = await getStripeAdmin().products.retrieve(productId);
        await upsertProduct(product);
      }
    }
  }

  const priceData: Price = {
    id: price.id,
    product_id: productId,
    active: price.active,
    currency: price.currency,
    description: price.nickname ?? null,
    type: price.type,
    unit_amount: price.unit_amount ?? null,
    interval: price.recurring?.interval ?? null,
    interval_count: price.recurring?.interval_count ?? null,
    trial_period_days: price.recurring?.trial_period_days ?? null,
    metadata: price.metadata,
  };

  const { error } = await getSupabaseAdminClient().from('prices').upsert([priceData]);

  if (error) {
    throw error;
  } else {
    console.info(`Price inserted/updated: ${price.id}`);
  }
}
