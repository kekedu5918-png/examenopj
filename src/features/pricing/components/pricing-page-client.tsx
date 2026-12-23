'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

import { PricingCheckoutCancelledAnalytics } from '@/components/analytics/CheckoutReturnAnalytics';
import type { CorrectionPreviewData } from '@/components/pricing/PremiumCorrectionPreview';
import { PricingThreeColumnPage } from '@/components/pricing/PricingThreeColumnPage';
import type { CreateCheckoutResult } from '@/features/pricing/actions/create-checkout-action';
import { type OfferId, parseOfferParam, signupPathForOffer } from '@/features/pricing/offers';
import { NEUTRAL_PRICING_STATE, parsePricingState, type PricingState } from '@/features/pricing/pricing-state';

type CreateCheckoutFn = (args: { offer: OfferId }) => Promise<CreateCheckoutResult>;

export type PricingPageClientProps = {
  /** État réel du garde checkout Stripe (serveur, non personnel). */
  checkoutOpen: boolean;
  /** Extrait gratuit d'une copie annotée réelle, résolu côté serveur. */
  correctionPreview: CorrectionPreviewData;
  createCheckoutAction: CreateCheckoutFn;
};

/**
 * Page tarifs publique (ISR) + personnalisation cliente (lot cap-9-2).
 *
 * Le HTML servi affiche les vraies offres (4,99 €/mois, Pass annuel
 * 30 €, source de vérité `offers.ts`) dans l'état neutre anonyme —
 * identique pour tous, donc cacheable. Ce qui dépendait du visiteur
 * arrive après montage :
 * - `?offer=` / `?checkout=` : lus dans `window.location` après
 *   montage (la lecture de `searchParams` côté serveur forçait le
 *   dynamique ; `useSearchParams` provoquerait un bailout CSR qui
 *   viderait le HTML servi — régression déjà vue sur /infractions) ;
 * - connexion / Pass / abonnement : via `/api/pricing-state`
 *   (`private, no-store`), comme l'en-tête depuis le lot cache ;
 * - reprise du checkout après connexion (`?offer=…&checkout=1`) : si
 *   l'état chargé dit « non connecté », redirection cliente vers
 *   l'inscription avec l'offre préservée — c'est le `redirect()`
 *   serveur historique, déplacé côté client ; si connecté,
 *   `autoCheckout` relance le paiement comme avant.
 */
export function PricingPageClient({ checkoutOpen, correctionPreview, createCheckoutAction }: PricingPageClientProps) {
  const router = useRouter();
  const [state, setState] = useState<PricingState>(NEUTRAL_PRICING_STATE);
  const [stateLoaded, setStateLoaded] = useState(false);
  const [offer, setOffer] = useState<OfferId | null>(null);
  const [checkoutParam, setCheckoutParam] = useState<string | null>(null);
  const redirected = useRef(false);

  const wantsCheckout = checkoutParam === '1' && !!offer;

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      setOffer(parseOfferParam(params.get('offer')));
      setCheckoutParam(params.get('checkout'));
    } catch {
      /* URL illisible : la page reste la vitrine tarifaire complète */
    }

    let cancelled = false;
    fetch('/api/pricing-state', { cache: 'no-store', credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        const parsed = parsePricingState(data);
        if (parsed) setState(parsed);
        setStateLoaded(true);
      })
      .catch(() => {
        if (!cancelled) setStateLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!stateLoaded || redirected.current) return;
    if (wantsCheckout && !state.isLoggedIn) {
      redirected.current = true;
      router.replace(signupPathForOffer(offer));
    }
  }, [stateLoaded, wantsCheckout, state.isLoggedIn, offer, router]);

  return (
    <>
      <Suspense fallback={null}>
        <PricingCheckoutCancelledAnalytics />
      </Suspense>
      <PricingThreeColumnPage
        isLoggedIn={state.isLoggedIn}
        initialOffer={offer}
        autoCheckout={wantsCheckout && stateLoaded && state.isLoggedIn}
        passActiveUntil={state.passActiveUntil}
        subscriptionActive={state.subscriptionActive}
        checkoutOpen={checkoutOpen}
        correctionPreview={correctionPreview}
        checkoutCancelled={checkoutParam === 'cancelled'}
        createCheckoutAction={createCheckoutAction}
      />
    </>
  );
}
