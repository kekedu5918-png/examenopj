import Link from 'next/link';
import { redirect } from 'next/navigation';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { getSession } from '@/features/account/controllers/get-session';
import { hasPremiumAccess } from '@/features/account/controllers/has-premium-access';
import { loginPathForOffer, OFFERS, parseOfferParam, resumeCheckoutPath } from '@/features/pricing/offers';

import { OAuthSection } from '../oauth-buttons';
import { AlreadySignedInPanel } from '../signup/already-signed-in';
import { SignUpForm } from '../signup/signup-form';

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
    <main className='w-full max-w-md'>
      <div className='w-full space-y-4 rounded-xl border border-ij-border bg-ij-surface p-6 shadow-ij-card'>
        <h1 className='text-2xl font-bold text-ds-text-primary'>
          {alreadyConnectedNoPremium ? 'Votre compte' : 'Créer un compte'}
        </h1>
        <p className='text-sm text-ij-text-muted'>
          {alreadyConnectedNoPremium
            ? 'Poursuivez avec le contenu gratuit ou passez au Premium.'
            : offer
              ? `Vous avez choisi : ${OFFERS[offer].name} (${OFFERS[offer].priceLabel} ${OFFERS[offer].periodLabel}). Créez votre compte, le paiement sécurisé Stripe suivra immédiatement.`
              : "Dès la création du compte : 7 jours d’accès complet automatique (identique au Premium), puis freemium ou abonnement. Aucune carte bancaire pour s’inscrire."}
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
        <p className='text-center text-xs text-ij-text-muted'>
          En vous inscrivant, vous acceptez nos{' '}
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
    </main>
    </InteriorPageShell>
  );
}
