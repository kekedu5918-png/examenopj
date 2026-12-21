'use server';

import { formatFrDate } from '@/features/account/account-plan-status';
import { getOrCreateCustomer } from '@/features/account/controllers/get-or-create-customer';
import { getPremiumPass } from '@/features/account/controllers/get-premium-pass';
import { getSession } from '@/features/account/controllers/get-session';
import { getSubscription } from '@/features/account/controllers/get-subscription';
import { resolveOfferPrice } from '@/features/pricing/controllers/resolve-offer-price';
import {
  canPurchaseOffer,
  type OfferId,
  OFFERS,
  parseOfferParam,
  signupPathForOffer,
} from '@/features/pricing/offers';
import type { Price } from '@/features/pricing/types';
import { CHECKOUT_UNAVAILABLE_MESSAGE, evaluateCheckoutGuard } from '@/libs/stripe/checkout-guard';
import { getStripeAdmin } from '@/libs/stripe/stripe-admin';
import { getURL } from '@/utils/get-url';

/** Retour JSON (pas `redirect`) pour que le client fasse la navigation : évite les conflits avec `useTransition` / erreur React #310. */
export type CreateCheckoutResult =
  | { ok: true; url: string }
  | { ok: false; redirectTo: string; error?: string }
  | { ok: false; error: string };

/**
 * Crée une session Stripe Checkout pour une offre (`mensuel` | `pass`).
 *
 * Le client choisit une offre, jamais un prix : l'identifiant Stripe est
 * résolu côté serveur (`resolveOfferPrice`, montant exact vérifié), ce qui
 * fonctionne même si la sync Stripe -> Supabase est vide et empêche de vendre
 * un prix arbitraire. L'ancien paramètre `price` reste accepté pour
 * compatibilité mais seul son type sert à déduire l'offre.
 *
 * Anti double achat côté serveur : Pass actif -> pas de nouveau checkout Pass
 * (idem abonnement mensuel actif), redirection vers le compte avec message.
 *
 * Garde P0-4 : checkout fermé par défaut (`checkout-guard.ts`). Sans
 * activation explicite — et, en live, sans second verrou explicite —
 * aucune session n'est créée, avant même l'auth, la résolution de prix
 * ou la création du client Stripe. Les prix affichés restent inchangés.
 */
export async function createCheckoutAction(args: {
  offer?: OfferId | string;
  price?: Price;
}): Promise<CreateCheckoutResult> {
  if (!evaluateCheckoutGuard().allowed) {
    return { ok: false, error: CHECKOUT_UNAVAILABLE_MESSAGE };
  }

  const offer: OfferId | null =
    parseOfferParam(args.offer) ??
    (args.price ? (args.price.type === 'recurring' ? 'mensuel' : 'pass') : null);
  if (!offer) {
    return { ok: false, error: 'Offre inconnue. Choisissez une formule sur la page Tarifs.' };
  }
  const def = OFFERS[offer];

  const session = await getSession();
  if (!session?.user) {
    // Offre préservée à travers l'inscription, reprise automatique après auth.
    return { ok: false, redirectTo: `${getURL()}${signupPathForOffer(offer)}` };
  }
  if (!session.user.email) {
    throw Error('Could not get email');
  }

  const [pass, subscription] = await Promise.all([getPremiumPass(), getSubscription()]);
  const verdict = canPurchaseOffer(offer, {
    passActive: !!pass,
    subscriptionActive: !!subscription,
  });
  if (!verdict.allowed) {
    const error =
      verdict.reason === 'pass_actif' && pass
        ? `Votre Pass annuel est déjà actif jusqu’au ${formatFrDate(pass.access_until)} : aucun nouvel achat nécessaire.`
        : 'Votre abonnement Premium mensuel est déjà actif : gérez-le depuis votre compte.';
    return { ok: false, redirectTo: `${getURL()}/account`, error };
  }

  const resolved = await resolveOfferPrice(offer);
  if (!resolved) {
    return {
      ok: false,
      error:
        `Le paiement ${def.name} (${def.priceLabel}) est momentanément indisponible : ` +
        'aucun prix Stripe actif ne correspond à cette offre. Réessayez plus tard ou contactez-nous.',
    };
  }

  const customer = await getOrCreateCustomer({
    userId: session.user.id,
    email: session.user.email,
  });

  const checkoutSession = await getStripeAdmin().checkout.sessions.create({
    payment_method_types: ['card'],
    billing_address_collection: 'required',
    customer,
    customer_update: {
      address: 'auto',
    },
    client_reference_id: session.user.id,
    // Métadonnées posées par le serveur : le webhook reconnaît le Pass même
    // si la métadonnée produit est absente dans Stripe.
    metadata: { offer, price_card_variant: def.stripeVariants[0] },
    ...(def.checkoutMode === 'subscription'
      ? { subscription_data: { metadata: { offer, price_card_variant: def.stripeVariants[0] } } }
      : {}),
    line_items: [
      {
        price: resolved.priceId,
        quantity: 1,
      },
    ],
    mode: def.checkoutMode,
    allow_promotion_codes: true,
    success_url: `${getURL()}/account?checkout=success&offer=${offer}`,
    cancel_url: `${getURL()}/pricing?checkout=cancelled&offer=${offer}`,
  });

  if (!checkoutSession?.url) {
    throw Error('checkoutSession is not defined');
  }

  return { ok: true, url: checkoutSession.url };
}
