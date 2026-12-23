import { TrackOnMount } from '@/components/analytics/TrackOnMount';
import { ExamenBlancWaitlistCard } from '@/components/entrainement/ExamenBlancWaitlistCard';
import { getCopieAnnotee } from '@/components/epreuves/copies-annotees-data';
import type { CorrectionPreviewData } from '@/components/pricing/PremiumCorrectionPreview';
import { createCheckoutAction } from '@/features/pricing/actions/create-checkout-action';
import { PricingPageClient } from '@/features/pricing/components/pricing-page-client';
import { AnalyticsEvents } from '@/lib/analytics/events';
import { evaluateCheckoutGuard } from '@/libs/stripe/checkout-guard';

/**
 * Page tarifs : affiche toujours les vraies offres (4,99 €/mois, Pass annuel
 * 30 €, source de vérité dans `offers.ts`), même si la synchronisation
 * Stripe -> Supabase est vide. Le prix Stripe réel est résolu côté serveur au
 * checkout. Plus de page d'attente de configuration ni de CTA en boucle
 * vers l'inscription : l'offre choisie est préservée (`?offer=`) et le
 * checkout reprend automatiquement après connexion (`?offer=…&checkout=1`).
 *
 * ISR (lot cap-9-2) : ce composant serveur ne lit ni la session, ni
 * les paramètres d'URL — le HTML est la vitrine tarifaire publique, identique
 * pour tous. La personnalisation (connexion, Pass, abonnement, offre
 * présélectionnée, reprise de checkout) est appliquée côté client par
 * `PricingPageClient` via `/api/pricing-state` (`private, no-store`),
 * comme l'en-tête depuis le lot cache. Seuls restent ici les éléments
 * non personnels : l'extrait gratuit de copie annotée et l'état du
 * garde checkout (réglage serveur, identique pour tous).
 */
export function PricingPageServer() {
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

  return (
    <>
      <TrackOnMount event={AnalyticsEvents.pricingViewed} />
      <PricingPageClient
        checkoutOpen={evaluateCheckoutGuard().allowed}
        correctionPreview={correctionPreview}
        createCheckoutAction={createCheckoutAction}
      />
      {/* Capture e-mail (cap-9 A-C1) : le paiement n'étant pas encore
          ouvert, la waitlist est la conversion possible depuis /pricing.
          Source « pricing », promesse janvier + juin 2027. */}
      <section aria-label='Être prévenu des sessions d’examen blanc' className='mx-auto max-w-6xl px-4 pb-10 sm:px-6'>
        <div className='mx-auto max-w-2xl'>
          <ExamenBlancWaitlistCard source='pricing' variant='compact' />
        </div>
      </section>
    </>
  );
}
