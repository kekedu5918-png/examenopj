import { Suspense } from 'react';
import { redirect } from 'next/navigation';

import { PricingCheckoutCancelledAnalytics } from '@/components/analytics/CheckoutReturnAnalytics';
import { TrackOnMount } from '@/components/analytics/TrackOnMount';
import { getCopieAnnotee } from '@/components/epreuves/copies-annotees-data';
import type { CorrectionPreviewData } from '@/components/pricing/PremiumCorrectionPreview';
import { PricingThreeColumnPage } from '@/components/pricing/PricingThreeColumnPage';
import { getPremiumPass } from '@/features/account/controllers/get-premium-pass';
import { getSession } from '@/features/account/controllers/get-session';
import { getSubscription } from '@/features/account/controllers/get-subscription';
import { createCheckoutAction } from '@/features/pricing/actions/create-checkout-action';
import { parseOfferParam, signupPathForOffer } from '@/features/pricing/offers';
import { AnalyticsEvents } from '@/lib/analytics/events';
import { evaluateCheckoutGuard } from '@/libs/stripe/checkout-guard';

export type PricingSearchParams = {
  offer?: string;
  checkout?: string;
};

/**
 * Page tarifs : affiche toujours les vraies offres (4,99 €/mois, Pass annuel
 * 30 €, source de vérité dans `offers.ts`), même si la synchronisation
 * Stripe -> Supabase est vide. Le prix Stripe réel est résolu côté serveur au
 * checkout. Plus de page d'attente de configuration ni de CTA en boucle
 * vers l'inscription : l'offre choisie est préservée (`?offer=`) et le
 * checkout reprend automatiquement après connexion (`?offer=…&checkout=1`).
 */
export async function PricingPageServer({ searchParams = {} }: { searchParams?: PricingSearchParams }) {
  const offer = parseOfferParam(searchParams.offer);
  const wantsCheckout = searchParams.checkout === '1' && !!offer;

  let session = null;
  try {
    session = await getSession();
  } catch (e) {
    console.error('[pricing] getSession', e);
  }

  if (wantsCheckout && !session) {
    redirect(signupPathForOffer(offer));
  }

  // Extrait gratuit de la vraie copie annotée épreuve 1 : deux extraits
  // lisibles avec annotations, le troisième sert de suite masquée.
  const copieE1 = getCopieAnnotee('epreuve-1');
  const correctionPreview: CorrectionPreviewData = {
    titre: copieE1.titre,
    contexte: copieE1.contexte,
    noteIndicative: copieE1.noteIndicative,
    extraitsVisibles: copieE1.extraits.slice(0, 2),
    suiteMasquee: copieE1.extraits[2]?.texte ?? '',
  };

  const [pass, subscription] = session
    ? await Promise.all([
        getPremiumPass().catch(() => null),
        getSubscription().catch(() => null),
      ])
    : [null, null];

  return (
    <>
      <Suspense fallback={null}>
        <PricingCheckoutCancelledAnalytics />
      </Suspense>
      <TrackOnMount event={AnalyticsEvents.pricingViewed} />
      <PricingThreeColumnPage
        isLoggedIn={!!session}
        initialOffer={offer}
        autoCheckout={wantsCheckout && !!session}
        passActiveUntil={pass?.access_until ?? null}
        subscriptionActive={!!subscription}
        checkoutOpen={evaluateCheckoutGuard().allowed}
        correctionPreview={correctionPreview}
        checkoutCancelled={searchParams.checkout === 'cancelled'}
        createCheckoutAction={createCheckoutAction}
      />
    </>
  );
}
