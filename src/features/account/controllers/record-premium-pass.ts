import type Stripe from 'stripe';

import { getPremiumPassAccessUntil } from '@/constants/site';
import { isFullyRefunded } from '@/features/access/premium-pass';
import { upsertPrice } from '@/features/pricing/controllers/upsert-price';
import { getStripeAdmin } from '@/libs/stripe/stripe-admin';
import { getSupabaseAdminClient } from '@/libs/supabase/supabase-admin';
import type { Database } from '@/libs/supabase/types';

function idOf(value: string | { id: string } | null | undefined): string | null {
  if (!value) return null;
  return typeof value === 'string' ? value : value.id;
}

/**
 * Enregistre un achat unique Pass annuel depuis checkout.session.completed
 * (mode payment). Idempotent : upsert sur l'id de session Checkout.
 * Retourne false si la session n'est pas un Pass payé (autre produit one-time).
 */
export async function recordPremiumPassFromCheckout(
  checkoutSession: Stripe.Checkout.Session,
): Promise<boolean> {
  if (checkoutSession.mode !== 'payment' || checkoutSession.payment_status !== 'paid') {
    console.info(
      `[stripe webhook] pass_skip session=${checkoutSession.id} mode=${checkoutSession.mode} payment_status=${checkoutSession.payment_status}`,
    );
    return false;
  }

  const customerId = idOf(checkoutSession.customer);
  if (!customerId) throw new Error(`Checkout ${checkoutSession.id} sans customer Stripe`);

  const stripe = getStripeAdmin();
  const session = await stripe.checkout.sessions.retrieve(checkoutSession.id, {
    expand: ['line_items.data.price.product', 'payment_intent.latest_charge'],
  });
  const line = session.line_items?.data[0];
  const price = line?.price;
  const product = price && typeof price.product === 'object' ? price.product : null;
  const variant = product && 'metadata' in product ? product.metadata?.price_card_variant : undefined;
  // Reconnaissance du Pass : métadonnées posées par notre serveur à la
  // création du checkout (fiables même si le produit Stripe n'a pas de
  // métadonnée), sinon variant produit historique `examen` ou `annuel`.
  const isPass =
    session.metadata?.offer === 'pass' ||
    session.metadata?.price_card_variant === 'examen' ||
    variant === 'examen' ||
    variant === 'annuel';

  if (!isPass) {
    console.info(
      `[stripe webhook] pass_skip session=${session.id} variant=${variant ?? 'inconnue'} (pas le Pass annuel)`,
    );
    return false;
  }

  // `premium_passes.price_id` référence `prices` : si la sync catalogue est
  // vide, l'insertion du Pass échouait en FK après un paiement réel. On
  // synchronise produit + prix depuis la session expandée ; en dernier
  // recours on enregistre le Pass sans price_id plutôt que perdre le droit.
  let syncedPriceId: string | null = null;
  if (price) {
    try {
      await upsertPrice(price);
      syncedPriceId = price.id;
    } catch (e) {
      console.error('[stripe webhook] sync prix du Pass impossible, price_id null', price.id, e);
    }
  }

  const admin = getSupabaseAdminClient();
  const { data: customerData, error: noCustomerError } = await admin
    .from('customers')
    .select('id')
    .eq('stripe_customer_id', customerId)
    .single();
  if (noCustomerError) throw noCustomerError;
  const userId = customerData.id;

  const paymentIntent =
    session.payment_intent && typeof session.payment_intent === 'object'
      ? session.payment_intent
      : null;
  const charge =
    paymentIntent?.latest_charge && typeof paymentIntent.latest_charge === 'object'
      ? paymentIntent.latest_charge
      : null;
  const fullyRefunded = !!charge && isFullyRefunded(charge.amount, charge.amount_refunded);

  const row: Database['public']['Tables']['premium_passes']['Insert'] = {
    id: session.id,
    user_id: userId,
    stripe_customer_id: customerId,
    stripe_checkout_session_id: session.id,
    stripe_payment_intent_id: idOf(session.payment_intent),
    stripe_charge_id: charge?.id ?? null,
    price_id: syncedPriceId,
    amount_total: session.amount_total,
    currency: session.currency,
    status: fullyRefunded ? 'refunded' : 'active',
    purchased_at: new Date(session.created * 1000).toISOString(),
    access_until: getPremiumPassAccessUntil(new Date(session.created * 1000)).toISOString(),
    refunded_at: fullyRefunded ? new Date().toISOString() : null,
    metadata: { price_card_variant: 'examen' },
    updated_at: new Date().toISOString(),
  };

  const { error } = await admin.from('premium_passes').upsert([row], { onConflict: 'id' });
  if (error) throw error;
  console.info(
    `[stripe webhook] pass_recorded session=${session.id} user=${userId} status=${row.status} access_until=${row.access_until}`,
  );
  return true;
}

/**
 * Remboursement Stripe : retire le droit correspondant, Pass ou abonnement,
 * uniquement en remboursement intégral. Un remboursement partiel conserve
 * l'accès et est journalisé. Les autres droits actifs ne sont pas touchés.
 */
export async function handleChargeRefunded(charge: Stripe.Charge): Promise<void> {
  const fullyRefunded = isFullyRefunded(charge.amount, charge.amount_refunded);
  if (!fullyRefunded) {
    console.info(
      `[stripe webhook] refund_partial charge=${charge.id} refunded=${charge.amount_refunded}/${charge.amount} acces_conserve`,
    );
    return;
  }

  const admin = getSupabaseAdminClient();
  const now = new Date().toISOString();
  const paymentIntentId = idOf(charge.payment_intent);

  // Pass annuel : retrouver par charge, sinon par payment intent.
  let passQuery = admin
    .from('premium_passes')
    .update({ status: 'refunded', refunded_at: now, updated_at: now })
    .eq('status', 'active');
  passQuery = paymentIntentId
    ? passQuery.or(`stripe_charge_id.eq.${charge.id},stripe_payment_intent_id.eq.${paymentIntentId}`)
    : passQuery.eq('stripe_charge_id', charge.id);
  const { data: refundedPasses, error: passError } = await passQuery.select('id, user_id');
  if (passError) throw passError;
  if (refundedPasses && refundedPasses.length > 0) {
    console.info(
      `[stripe webhook] refund_pass_revoked charge=${charge.id} passes=${refundedPasses.map((p) => p.id).join(',')}`,
    );
    return;
  }

  // Abonnement : la charge est rattachée à une facture d'abonnement.
  const invoiceId = idOf(charge.invoice);
  if (!invoiceId) {
    console.info(`[stripe webhook] refund_no_match charge=${charge.id} aucun pass ni facture`);
    return;
  }
  const invoice = await getStripeAdmin().invoices.retrieve(invoiceId);
  const subscriptionId = idOf(invoice.subscription as string | { id: string } | null);
  if (!subscriptionId) {
    console.info(`[stripe webhook] refund_no_match charge=${charge.id} facture sans abonnement`);
    return;
  }
  const { data: canceled, error: subError } = await admin
    .from('subscriptions')
    .update({ status: 'canceled', canceled_at: now, ended_at: now })
    .eq('id', subscriptionId)
    .in('status', ['trialing', 'active'])
    .select('id, user_id');
  if (subError) throw subError;
  console.info(
    `[stripe webhook] refund_subscription_revoked charge=${charge.id} subscription=${subscriptionId} rows=${canceled?.length ?? 0}`,
  );
}
