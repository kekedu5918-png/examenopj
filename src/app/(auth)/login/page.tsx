import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { getSession } from '@/features/account/controllers/get-session';
import { hasPremiumAccess } from '@/features/account/controllers/has-premium-access';
import { OFFERS, parseOfferParam, resumeCheckoutPath, signupPathForOffer } from '@/features/pricing/offers';
import { safeInternalPath } from '@/utils/safe-internal-path';
import { openGraphForPage } from '@/utils/seo-metadata';

import { OAuthSection } from '../oauth-buttons';

import { LoginForm } from './login-form';

// Lot cap-9 SEO (A-S5) : métadonnées propres à la page (avant : description
// générique héritée du layout, au vouvoiement et au chiffre de quiz
// périmé, og:url pointant vers l'accueil). Le noindex vient
// toujours du layout (auth) — ne pas le redéfinir ici.
const loginTitle = 'Connexion';
const loginDescription =
  'Connecte-toi à ton compte ExamenOPJ : retrouve tes 168 fiches infractions, tes 252 questions de quiz, tes 425 flashcards et ta progression pour préparer ton examen OPJ 2027.';
export const metadata: Metadata = {
  title: loginTitle,
  description: loginDescription,
  alternates: { canonical: '/login' },
  ...openGraphForPage('/login', 'Connexion | ExamenOPJ', loginDescription),
};

type LoginPageProps = {
  searchParams?: { next?: string; error?: string; offer?: string };
};

function loginQueryBanner(error: string | undefined): string | null {
  if (!error) return null;
  if (error === 'auth_callback') {
    return 'Connexion interrompue après le lien e-mail ou OAuth. Réessaie depuis la page de connexion ou demande un nouveau lien.';
  }
  if (error === '1') {
    return 'La précédente tentative a échoué. Réessaie ci-dessous.';
  }
  return null;
}

export default async function LoginPage({ searchParams = {} }: LoginPageProps) {
  // Offre choisie sur la page tarifs : après connexion, reprise du checkout.
  const offer = parseOfferParam(searchParams.offer);
  const session = await getSession();
  const premium = session ? await hasPremiumAccess() : false;
  const nextPath = safeInternalPath(
    searchParams.next,
    offer ? resumeCheckoutPath(offer) : '/account',
  );

  if (session && offer) {
    redirect(resumeCheckoutPath(offer));
  }

  if (session && nextPath.startsWith('/pricing')) {
    redirect(nextPath);
  }

  if (session && premium) {
    redirect('/account');
  }

  if (session && !premium) {
    redirect(nextPath);
  }

  const banner = loginQueryBanner(searchParams.error);

  return (
    <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.auth} pad='compact' innerClassName='flex min-h-[70vh] items-center justify-center'>
    <div className='w-full max-w-md'>
      <div className='w-full space-y-4 rounded-xl border border-ij-border bg-ij-surface p-6 shadow-ij-card'>
        <h1 className='[font-family:Georgia,serif] text-2xl font-bold text-ij-text'>Connexion</h1>
        {offer ? (
          <p className='text-sm text-ij-text-subtle'>
            Tu as choisi : {OFFERS[offer].name} ({OFFERS[offer].priceLabel} {OFFERS[offer].periodLabel}).
            Connecte-toi, le paiement sécurisé Stripe suivra immédiatement.
          </p>
        ) : null}
        {banner ? (
          <p className='rounded-md border border-ij-danger/40 bg-ij-surface px-3 py-2 text-sm text-ij-danger'>
            {banner}{' '}
            {searchParams.error !== 'auth_callback' ? (
              <>
                <Link href={signupPathForOffer(offer)} className='underline underline-offset-2'>
                  Créer un compte
                </Link>
                .
              </>
            ) : null}
          </p>
        ) : null}
        <OAuthSection nextPath={offer ? resumeCheckoutPath(offer) : undefined} />
        <LoginForm nextPath={nextPath} />
        <p className='text-center text-sm text-ij-text'>
          Pas encore de compte ?{' '}
          <Link href={signupPathForOffer(offer)} className='text-ij-accent font-semibold underline underline-offset-2'>
            S&apos;inscrire gratuitement
          </Link>
        </p>
      </div>
    </div>
    </InteriorPageShell>
  );
}
