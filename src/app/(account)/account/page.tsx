import { Suspense } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Check } from 'lucide-react';

import { AccountLearningShortcuts } from '@/components/account/AccountLearningShortcuts';
import { AccountSectionCard } from '@/components/account/AccountSectionCard';
import { EngagementPreferencesCard } from '@/components/account/EngagementPreferencesCard';
import { ExamSessionPicker } from '@/components/account/ExamSessionPicker';
import { SignOutButton } from '@/components/account/SignOutButton';
import { AccountCheckoutSuccessAnalytics } from '@/components/analytics/CheckoutReturnAnalytics';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { Button } from '@/components/ui/button';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { getTrialStartAt } from '@/features/access/trial-window';
import {
  buildAccountPlanStatus,
  PREMIUM_UNLOCKED_ITEMS,
} from '@/features/account/account-plan-status';
import { getPremiumPass } from '@/features/account/controllers/get-premium-pass';
import { getSession } from '@/features/account/controllers/get-session';
import { getSubscription } from '@/features/account/controllers/get-subscription';
import { OFFERS, parseOfferParam } from '@/features/pricing/offers';

export default async function AccountPage({
  searchParams = {},
}: {
  searchParams?: { checkout?: string; offer?: string };
}) {
  const [session, subscription, pass] = await Promise.all([
    getSession(),
    getSubscription(),
    getPremiumPass(),
  ]);

  if (!session) {
    redirect('/login');
  }

  const plan = buildAccountPlanStatus({
    pass,
    subscription,
    // L’essai démarre à la confirmation du compte (e-mail confirmé),
    // pas à sa création : voir getTrialStartAt.
    accountCreatedAt: getTrialStartAt(session.user),
  });

  const checkoutSuccess = searchParams.checkout === 'success';
  const purchasedOffer = parseOfferParam(searchParams.offer);

  return (
    <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.account} pad='default'>
      <Suspense fallback={null}>
        <AccountCheckoutSuccessAnalytics />
      </Suspense>
      <section className='rounded-2xl border border-ij-border bg-ij-surface/90 px-4 py-10 ring-1 ring-ij-border/80   sm:px-6 sm:py-12'>
        <h1 className='[font-family:Georgia,serif] text-center text-2xl font-bold tracking-tight text-ij-text sm:text-3xl'>
          Mon compte
        </h1>
        <p className='mx-auto mb-10 max-w-lg text-center text-sm leading-relaxed text-ij-text-subtle'>
          Pilotage de votre préparation : accès pédagogique, communications et facturation — tout au même endroit.
        </p>

        {checkoutSuccess ? (
          <div
            className='mb-6 rounded-2xl border border-ij-accent/40 bg-ij-surface px-5 py-5'
            role='status'
          >
            <h2 className='[font-family:Georgia,serif] text-base font-bold text-ij-accent'>
              Paiement confirmé — bienvenue en Premium
              {purchasedOffer ? ` (${OFFERS[purchasedOffer].name}, ${OFFERS[purchasedOffer].priceLabel})` : ''}
            </h2>
            <p className='mt-1 text-sm text-ij-text-subtle'>
              {plan.hasPaidAccess
                ? 'Votre accès Premium est actif. Voici ce qui est débloqué :'
                : 'Votre paiement Stripe est bien reçu. L’activation peut prendre quelques secondes le temps de la confirmation Stripe : rechargez cette page si votre formule ci-dessous n’est pas encore à jour. Voici ce qui sera débloqué :'}
            </p>
            <ul className='mt-3 space-y-1.5'>
              {PREMIUM_UNLOCKED_ITEMS.map((item) => (
                <li key={item} className='flex gap-2 text-sm text-ij-text'>
                  <Check className='mt-0.5 h-4 w-4 shrink-0 text-ij-accent' aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button size='sm' className='mt-4' asChild>
              <Link href='/dashboard'>Commencer à réviser</Link>
            </Button>
          </div>
        ) : null}

        <div className='flex flex-col gap-5'>
          <AccountSectionCard
            title='Préparation OPJ'
            description='Les raccourcis les plus utiles pour progresser sans friction.'
          >
            <AccountLearningShortcuts />
          </AccountSectionCard>

          <AccountSectionCard
            id='preferences-email'
            title='Rappels et communications'
            description='Vous gardez le contrôle : activation explicite, conformité RGPD.'
          >
            <EngagementPreferencesCard />
          </AccountSectionCard>

          <AccountSectionCard
            id='preferences-session'
            title='Session visée'
            description='La session d’examen sur laquelle se calent ta phase et ton compte à rebours.'
          >
            <ExamSessionPicker variant='card' />
          </AccountSectionCard>

          <AccountSectionCard
            title='Votre formule'
            description='Abonnement et facturation sécurisés via Stripe.'
            footer={
              plan.subscriptionActive ? (
                <Button size='sm' variant='secondary' asChild>
                  <Link href='/manage-subscription'>Gérer mon abonnement</Link>
                </Button>
              ) : plan.passActive ? (
                <Button size='sm' variant='secondary' asChild>
                  <Link href='/dashboard'>Accéder au contenu Premium</Link>
                </Button>
              ) : (
                <Button size='sm' variant='secondary' asChild>
                  <Link href='/pricing'>
                    {plan.trialActive ? 'Passer Premium avant la fin de l’essai' : 'Voir les offres Premium'}
                  </Link>
                </Button>
              )
            }
          >
            {plan.lines.length > 0 ? (
              <div className='space-y-4'>
                {plan.lines.map((line) => (
                  <div
                    key={line.kind}
                    className='rounded-xl border border-ij-accent/30 bg-ij-surface-2 px-4 py-3'
                  >
                    <p className='flex items-center gap-2 text-sm font-bold text-ij-text'>
                      <Check className='h-4 w-4 shrink-0 text-ij-accent' aria-hidden />
                      {line.title}
                    </p>
                    <p className='mt-1 text-sm text-ij-text-subtle'>{line.detail}</p>
                  </div>
                ))}
                {plan.passActive && plan.subscriptionActive ? (
                  <p className='text-sm text-ij-text-subtle'>
                    Vous cumulez un Pass annuel et un abonnement mensuel : l’abonnement fait doublon, vous
                    pouvez le résilier sans perdre l’accès couvert par le Pass.
                  </p>
                ) : null}
              </div>
            ) : (
              <div className='space-y-3 text-sm text-ij-text-subtle '>
                <p>
                  Vous êtes sur le plan gratuit : ni Pass annuel, ni abonnement mensuel, ni essai en cours.
                </p>
                <p className='text-ij-text-subtle '>
                  Premium : 4,99&nbsp;€/mois sans engagement, ou Pass annuel 30&nbsp;€ en paiement unique pour
                  12 mois d’accès. Détail sur la page{' '}
                  <Link className='font-medium text-ij-accent underline underline-offset-2 hover:text-ij-accent ' href='/pricing'>
                    Tarifs
                  </Link>
                  .
                </p>
              </div>
            )}
          </AccountSectionCard>
        </div>

        {/* Déconnexion (Lot 3 bis) : elle vivait dans le menu compte de
            l'ancien chrome H, retiré par la bascule FRÉQUENCE — elle est
            rendue ici, sur la page compte. */}
        <div className='mt-8 flex justify-end'>
          <SignOutButton />
        </div>
      </section>
    </InteriorPageShell>
  );
}
