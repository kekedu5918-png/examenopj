import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { getSession } from '@/features/account/controllers/get-session';
import { hasPremiumAccess } from '@/features/account/controllers/has-premium-access';
import { loginPathForOffer, OFFERS, parseOfferParam, resumeCheckoutPath } from '@/features/pricing/offers';
import { openGraphForPage } from '@/utils/seo-metadata';

import { OAuthSection } from '../oauth-buttons';
import { AlreadySignedInPanel } from '../signup/already-signed-in';
import { SignUpForm } from '../signup/signup-form';

// Lot cap-9 SEO (A-S5) : métadonnées propres à la page (avant : description
// générique héritée du layout, au vouvoiement et au chiffre de quiz
// périmé, og:url pointant vers l'accueil). Le noindex vient
// toujours du layout (auth) — ne pas le redéfinir ici.
const signupTitle = 'Créer un compte';
const signupDescription =
  'Crée ton compte gratuit ExamenOPJ : 7 jours d’accès complet sans carte, 168 fiches infractions, 252 questions de quiz et 425 flashcards pour préparer ton examen OPJ 2027.';
export const metadata: Metadata = {
  title: signupTitle,
  description: signupDescription,
  alternates: { canonical: '/inscription' },
  ...openGraphForPage('/inscription', 'Créer un compte | ExamenOPJ', signupDescription),
};

export default async function InscriptionPage({
  searchParams = {},
}: {
  searchParams?: { offer?: string };
}) {
  // Offre choisie sur la page tarifs : préservée à travers l'inscription,
  // reprise automatique du checkout ensuite (jamais perdue, jamais en boucle).
  const offer = parseOfferParam(searchParams.offer);
  const session = await getSession();
  const premium = session ? await hasPremiumAccess() : false;

  if (session && offer) {
    redirect(resumeCheckoutPath(offer));
  }

  if (session && premium) {
    redirect('/account');
  }

  const alreadyConnectedNoPremium = session && !premium;

  return (
    <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.auth} pad='compact' innerClassName='flex min-h-[70vh] items-center justify-center'>
    <div className='w-full max-w-md'>
      <div className='w-full space-y-4 rounded-xl border border-ij-border bg-ij-surface p-6 shadow-ij-card'>
        <h1 className='[font-family:Georgia,serif] text-2xl font-bold text-ij-text'>
          {alreadyConnectedNoPremium ? 'Ton compte' : 'Créer un compte'}
        </h1>
        <p className='text-sm text-ij-text-subtle'>
          {alreadyConnectedNoPremium
            ? 'Poursuis avec le contenu gratuit ou passe au Premium.'
            : offer
              ? `Tu as choisi : ${OFFERS[offer].name} (${OFFERS[offer].priceLabel} ${OFFERS[offer].periodLabel}). Crée ton compte : tu commenceras par 7 jours d’accès complet sans carte, le temps de décider.`
              : "Après confirmation de ton e-mail : 7 jours d’accès complet automatique (identique au Premium), puis gratuit ou abonnement. Aucune carte bancaire pour s’inscrire."}
        </p>

        {alreadyConnectedNoPremium ? (
          <AlreadySignedInPanel offer={offer} />
        ) : (
          <>
            <OAuthSection nextPath={offer ? resumeCheckoutPath(offer) : undefined} />
            <SignUpForm offer={offer} />
          </>
        )}

        {!alreadyConnectedNoPremium ? (
          <p className='text-center text-sm text-ij-text'>
            Déjà inscrit ?{' '}
            <Link href={loginPathForOffer(offer)} className='text-ij-accent underline underline-offset-2'>
              Se connecter
            </Link>
          </p>
        ) : null}
        <p className='text-center text-xs text-ij-text-subtle'>
          En t’inscrivant, tu acceptes nos{' '}
          <Link href='/cgv' className='text-ij-accent underline underline-offset-2'>
            CGV
          </Link>{' '}
          et nos{' '}
          <Link href='/mentions-legales' className='text-ij-accent underline underline-offset-2'>
            mentions légales
          </Link>
          .
        </p>
      </div>
    </div>
    </InteriorPageShell>
  );
}
