import { Suspense } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Check } from 'lucide-react';

import { AccountLearningShortcuts } from '@/components/account/AccountLearningShortcuts';
import { AccountSectionCard } from '@/components/account/AccountSectionCard';
import { EngagementPreferencesCard } from '@/components/account/EngagementPreferencesCard';
import { AccountCheckoutSuccessAnalytics } from '@/components/analytics/CheckoutReturnAnalytics';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { Button } from '@/components/ui/button';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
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
    accountCreatedAt: session.user.created_at,
  });

  const checkoutSuccess = searchParams.checkout === 'success';
  const purchasedOffer = parseOfferParam(searchParams.offer);

  return (
    <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.account} pad='default'>
      <Suspense fallback={null}>
        <AccountCheckoutSuccessAnalytics />
      </Suspense>
      <section className='rounded-2xl border border-ds-border bg-ds-bg-secondary/90 px-4 py-10 ring-1 ring-ds-border/80   sm:px-6 sm:py-12'>
        <h1 className='text-center font-sans text-2xl font-bold tracking-tight text-ds-text-primary sm:text-3xl'>
          Mon compte
        </h1>
        <p className='mx-auto mb-10 max-w-lg text-center text-sm leading-relaxed text-ds-text-muted'>
          Pilotage de votre préparation : accès pédagogique, communications et facturation — tout au même endroit.
        </p>

        {checkoutSuccess ? (
          <div
            className='mb-6 rounded-2xl border border-ij-success/40 bg-ij-success/10 px-5 py-5'
            role='status'
          >
            <h2 className='text-base font-bold text-ij-success'>
              Paiement confirmé — bienvenue en Premium
              {purchasedOffer ? ` (${OFFERS[purchasedOffer].name}, ${OFFERS[purchasedOffer].priceLabel})` : ''}
            </h2>
            <p className='mt-1 text-sm text-ds-text-muted'>
              {plan.hasPaidAccess
                ? 'Votre accès Premium est actif. Voici ce qui est débloqué :'
                : 'Votre paiement Stripe est bien reçu. L’activation peut prendre quelques secondes le temps de la confirmation Stripe : rechargez cette page si votre formule ci-dessous n’est pas encore à jour. Voici ce qui sera débloqué :'}
            </p>
            <ul className='mt-3 space-y-1.5'>
              {PREMIUM_UNLOCKED_ITEMS.map((item) => (
                <li key={item} className='flex gap-2 text-sm text-ds-text-primary'>
                  <Check className='mt-0.5 h-4 w-4 shrink-0 text-ij-success' aria-hidden />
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
                    className='rounded-xl border border-ij-success/30 bg-ij-success/5 px-4 py-3'
                  >
                    <p className='flex items-center gap-2 text-sm font-bold text-ds-text-primary'>
                      <Check className='h-4 w-4 shrink-0 text-ij-success' aria-hidden />
                      {line.title}
                    </p>
                    <p className='mt-1 text-sm text-ds-text-muted'>{line.detail}</p>
                  </div>
                ))}
                {plan.passActive && plan.subscriptionActive ? (
                  <p className='text-sm text-ds-text-muted'>
                    Vous cumulez un Pass annuel et un abonnement mensuel : l’abonnement fait doublon, vous
                    pouvez le résilier sans perdre l’accès couvert par le Pass.
                  </p>
                ) : null}
              </div>
            ) : (
              <div className='space-y-3 text-sm text-ds-text-muted '>
                <p>
                  Vous êtes sur le plan gratuit : ni Pass annuel, ni abonnement mensuel, ni essai en cours.
                </p>
                <p className='text-ds-text-muted/90 '>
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
      </section>
    </InteriorPageShell>
  );
}
