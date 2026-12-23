/**
 * Garde serveur du checkout Stripe — fermée par défaut (lot P0-4).
 *
 * Contexte : aucun encaissement réel n'est autorisé tant que le statut
 * permettant de vendre (autorisation de cumul + structure) n'est pas en
 * place. Le code ne doit donc jamais créer de session Checkout « live »
 * par simple présence d'une clé live dans l'environnement.
 *
 * Double verrou, tous deux désactivés par défaut (fail-closed) :
 * 1. `STRIPE_CHECKOUT_ENABLED=true` est requis pour tout checkout,
 *    y compris en mode test. Absent ou différent de `true` (casse et
 *    espaces tolérés) => checkout inactif, aucune session créée.
 * 2. Avec une clé live (`sk_live_…` / `rk_live_…`),
 *    `STRIPE_LIVE_CHECKOUT_ENABLED=true` est en plus requis. Activer le
 *    checkout de test ne suffit donc jamais à encaisser réellement.
 *
 * Une clé absente ou d'un format inconnu bloque aussi le checkout :
 * on ne devine jamais le mode. La valeur de la clé n'est ni journalisée
 * ni retournée, seul son préfixe de mode est lu.
 *
 * Activation future (hors de ce lot, décision explicite requise) :
 * poser les deux variables à `true` dans l'environnement de production
 * uniquement après autorisation de cumul, statut, CGV et passage du plan
 * d'hébergement en offre commerciale. Pour tester : clé `sk_test_…` +
 * `STRIPE_CHECKOUT_ENABLED=true`, sans toucher au verrou live.
 */

import { isLegalIdentityComplete, LEGAL_IDENTITY, type LegalIdentityField } from '@/constants/legal-identity';

export type StripeKeyMode = 'test' | 'live' | 'unknown' | 'missing';

export type CheckoutGuardVerdict =
  | { allowed: true; mode: 'test' | 'live' }
  | {
      allowed: false;
      mode: StripeKeyMode;
      reason:
        | 'checkout_disabled'
        | 'live_not_enabled'
        | 'unknown_key_mode'
        | 'missing_key'
        | 'legal_identity_incomplete';
    };

type CheckoutGuardEnv = {
  STRIPE_SECRET_KEY?: string;
  STRIPE_CHECKOUT_ENABLED?: string;
  STRIPE_LIVE_CHECKOUT_ENABLED?: string;
  [key: string]: string | undefined;
};

function isExplicitlyTrue(value: string | undefined): boolean {
  return value?.trim().toLowerCase() === 'true';
}

/** Classe une clé Stripe par son seul préfixe de mode, sans exposer sa valeur. */
export function stripeKeyMode(secretKey: string | undefined): StripeKeyMode {
  if (!secretKey) return 'missing';
  if (secretKey.startsWith('sk_test_') || secretKey.startsWith('rk_test_')) return 'test';
  if (secretKey.startsWith('sk_live_') || secretKey.startsWith('rk_live_')) return 'live';
  return 'unknown';
}

export function evaluateCheckoutGuard(
  env: CheckoutGuardEnv = process.env,
  identity: Record<LegalIdentityField, string | null> = LEGAL_IDENTITY,
): CheckoutGuardVerdict {
  const mode = stripeKeyMode(env.STRIPE_SECRET_KEY);

  if (!isExplicitlyTrue(env.STRIPE_CHECKOUT_ENABLED)) {
    return { allowed: false, mode, reason: 'checkout_disabled' };
  }
  if (mode === 'missing') return { allowed: false, mode, reason: 'missing_key' };
  if (mode === 'unknown') return { allowed: false, mode, reason: 'unknown_key_mode' };
  if (mode === 'live' && !isExplicitlyTrue(env.STRIPE_LIVE_CHECKOUT_ENABLED)) {
    return { allowed: false, mode, reason: 'live_not_enabled' };
  }
  // Troisième verrou (lot cap-9, A-L4) : tant qu'un champ d'identité
  // légale est `null` dans LEGAL_IDENTITY, aucune ouverture — même avec
  // les deux verrous Stripe ouverts et une clé live. Vendre sans mentions
  // légales complètes (éditeur identifiable, médiateur…) ne doit pas
  // pouvoir arriver par inadvertance.
  if (!isLegalIdentityComplete(identity)) {
    return { allowed: false, mode, reason: 'legal_identity_incomplete' };
  }
  return { allowed: true, mode };
}

/** Message utilisateur générique : ne révèle ni le mode ni la configuration. */
export const CHECKOUT_UNAVAILABLE_MESSAGE =
  'Le paiement est momentanément indisponible : aucun montant n’a été débité. ' +
  'Vous pouvez continuer à utiliser l’accès gratuit et réessayer plus tard.';
