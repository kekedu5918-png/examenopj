'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, X } from 'lucide-react';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { formatFrDate } from '@/features/account/account-plan-status';
import type { CreateCheckoutResult } from '@/features/pricing/actions/create-checkout-action';
import { canPurchaseOffer, type OfferId, OFFERS, signupPathForOffer } from '@/features/pricing/offers';
import { AnalyticsEvents, track } from '@/lib/analytics/events';
import { cn } from '@/utils/cn';

type CreateCheckoutFn = (args: { offer: OfferId }) => Promise<CreateCheckoutResult>;

export type PricingThreeColumnPageProps = {
  isLoggedIn: boolean;
  /** Offre présélectionnée (retour d'inscription/connexion ou lien direct). */
  initialOffer?: OfferId | null;
  /** Reprise automatique du checkout après auth (`?offer=…&checkout=1`). */
  autoCheckout?: boolean;
  /** Date de fin du Pass annuel actif, si l'utilisateur en a un (anti double achat). */
  passActiveUntil?: string | null;
  subscriptionActive?: boolean;
  checkoutCancelled?: boolean;
  createCheckoutAction: CreateCheckoutFn;
};

function RowOk({ children }: { children: React.ReactNode }) {
  return (
    <li className='flex gap-2 text-sm text-ij-text'>
      <Check className='mt-0.5 h-4 w-4 shrink-0 text-ij-success' aria-hidden />
      <span>{children}</span>
    </li>
  );
}

function RowNo({ children }: { children: React.ReactNode }) {
  return (
    <li className='flex gap-2 text-sm text-ij-text-muted'>
      <X className='mt-0.5 h-4 w-4 shrink-0 text-ij-text/25' aria-hidden />
      <span>{children}</span>
    </li>
  );
}

function ExamSessionNotice() {
  return (
    <p className='text-center text-sm font-medium text-ij-text-muted'>
      Examens 2027 — 8 janvier et juin. Le pass annuel donne 12 mois d&apos;accès à partir de l&apos;achat.
    </p>
  );
}

export function PricingThreeColumnPage({
  isLoggedIn,
  initialOffer = null,
  autoCheckout = false,
  passActiveUntil = null,
  subscriptionActive = false,
  checkoutCancelled = false,
  createCheckoutAction,
}: PricingThreeColumnPageProps) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [billing, setBilling] = useState<'monthly' | 'session'>(
    initialOffer === 'mensuel' ? 'monthly' : 'session',
  );
  const groupId = useId();
  const autoCheckoutDone = useRef(false);

  // Prix affichés : source de vérité OFFERS (4,99 € / 30 €), indépendante de
  // l'état de la synchronisation Stripe -> Supabase.
  const monthlyLabel = OFFERS.mensuel.priceLabel;
  const examLabel = OFFERS.pass.priceLabel;
  const selectedOffer: OfferId = billing === 'monthly' ? 'mensuel' : 'pass';
  const purchaseVerdict = canPurchaseOffer(selectedOffer, {
    passActive: !!passActiveUntil,
    subscriptionActive,
  });

  async function checkout(offer: OfferId) {
    setError(null);
    if (!isLoggedIn) {
      // Offre préservée : après inscription/connexion, retour ici en reprise auto.
      window.location.href = signupPathForOffer(offer);
      return;
    }
    setPending(true);
    try {
      const result = await createCheckoutAction({ offer });
      if (!result.ok) {
        if ('redirectTo' in result && result.redirectTo) {
          window.location.href = result.redirectTo;
          return;
        }
        setError(result.error ?? 'Paiement indisponible.');
        setPending(false);
        return;
      }
      // Évite React #310 : PostHog/track peut mettre à jour le contexte pendant une transition ;
      // on reporte tracking + navigation au prochain tour (hors cycle de rendu React).
      const url = result.url;
      const payload = {
        offer,
        billing: offer === 'mensuel' ? ('monthly' as const) : ('one_time' as const),
      };
      window.setTimeout(() => {
        track(AnalyticsEvents.checkoutStart, payload);
        window.location.href = url;
      }, 0);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Paiement indisponible.');
      setPending(false);
    }
  }

  // Reprise automatique après inscription/connexion avec une offre choisie.
  useEffect(() => {
    if (!autoCheckout || !isLoggedIn || !initialOffer || autoCheckoutDone.current) return;
    autoCheckoutDone.current = true;
    const verdict = canPurchaseOffer(initialOffer, {
      passActive: !!passActiveUntil,
      subscriptionActive,
    });
    if (!verdict.allowed) return; // état actif déjà affiché, pas de double achat
    void checkout(initialOffer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoCheckout, isLoggedIn, initialOffer]);

  return (
    <InteriorPageShell maxWidth='5xl' glow={SHELL_GLOW.pricing} pad='default' innerClassName='py-14 md:py-20'>
      <header className='relative mb-12 text-center'>
        <SectionTitle
          badge='TARIFS'
          badgeClassName='text-ij-accent'
          title='Choisissez votre accès'
          titleAs='h1'
          titleGradient
          size='display'
          subtitle='Gratuit pour démarrer. Premium pour tout débloquer jusqu&apos;au jour J.'
          className='mx-auto max-w-2xl items-center text-center'
        />
        <div className='mx-auto mt-8 max-w-xl'>
          <ExamSessionNotice />
        </div>
      </header>

      {error ? (
        <p className='mb-8 rounded-lg border border-ij-danger/40 bg-ij-danger/10 px-4 py-3 text-sm text-ij-danger' role='alert'>
          {error}
        </p>
      ) : null}

      {checkoutCancelled && !error ? (
        <p className='mb-8 rounded-lg border border-ij-warning/40 bg-ij-warning/10 px-4 py-3 text-sm text-ij-warning' role='status'>
          Paiement annulé : aucun montant n’a été débité. Votre offre reste sélectionnée ci-dessous si vous
          souhaitez réessayer.
        </p>
      ) : null}

      {passActiveUntil ? (
        <p className='mb-8 rounded-lg border border-ij-success/40 bg-ij-success/10 px-4 py-3 text-sm text-ij-success' role='status'>
          Votre Pass annuel est actif jusqu’au {formatFrDate(passActiveUntil)} : tout le contenu Premium est
          débloqué, aucun nouvel achat de Pass n’est nécessaire.
        </p>
      ) : null}

      <div
        className='mx-auto mb-10 flex flex-wrap items-center justify-center gap-1 rounded-xl border border-ij-border bg-ij-surface p-1.5 shadow-inner shadow-ij-text/20 sm:inline-flex'
        role='group'
        aria-labelledby={`${groupId}-label`}
      >
        <span id={`${groupId}-label`} className='sr-only'>
          Mode de facturation Premium
        </span>
        <button
          type='button'
          onClick={() => setBilling('monthly')}
          className={cn(
            'rounded-2xl px-5 py-2.5 text-sm font-semibold transition',
            billing === 'monthly'
              ? 'bg-ij-accent text-ij-bg shadow-lg shadow-ij-accent/30'
              : 'text-ij-text-muted hover:text-ij-text',
          )}
        >
          Mensuel · {monthlyLabel}/mois
        </button>
        <button
          type='button'
          onClick={() => setBilling('session')}
          className={cn(
            'rounded-2xl px-5 py-2.5 text-sm font-semibold transition',
            billing === 'session'
              ? 'bg-gradient-to-r from-ij-warning to-ij-warning text-ij-bg shadow-ij-soft'
              : 'text-ij-text-muted hover:text-ij-text',
          )}
        >
          Pass annuel · 30 €, 12 mois d’accès
        </button>
      </div>

      <div className='relative grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-10'>
        <section className='flex flex-col rounded-xl border border-ij-border bg-gradient-to-b from-ij-surface to-ij-surface p-6 shadow-ij-card ring-1 ring-ij-border md:p-8'>
          <p className='text-xs font-bold uppercase tracking-widest text-ij-text-muted'>Plan gratuit</p>
          <p className='mt-2 font-display text-3xl font-bold text-ij-text'>
            GRATUIT · <span className='text-ij-text'>0 €</span>
          </p>
          <p className='mt-1 text-sm text-ij-text-muted'>Pour découvrir</p>
          <ul className='mt-6 flex-1 space-y-2.5'>
            <RowOk>46 fiches fondamentaux en accès libre</RowOk>
            <RowOk>5 quiz par jour</RowOk>
            <RowOk>Référentiel infractions (consultation)</RowOk>
            <RowOk>Parcours en 7 leçons</RowOk>
            <RowNo>Enquêtes complètes</RowNo>
            <RowNo>Ateliers PV et rapport de synthèse</RowNo>
            <RowNo>Quiz illimité</RowNo>
            <RowNo>Flashcards filtrées</RowNo>
            <RowNo>Modèles de PV</RowNo>
            <RowNo>Articulation interactive</RowNo>
          </ul>
          <Link
            href='/inscription'
            className='mt-8 flex w-full items-center justify-center rounded-2xl border border-ij-border bg-ij-surface py-3.5 text-sm font-semibold text-ij-text transition hover:border-ij-border-strong hover:bg-ij-surface-2'
          >
            Créer mon compte gratuit
          </Link>
        </section>

        <section
          className={cn(
            'relative flex flex-col overflow-hidden rounded-xl border-2 border-ij-accent/55 bg-gradient-to-b from-ij-accent-soft via-ij-surface to-transparent p-6 shadow-ij-card ring-1 ring-ij-accent/25 md:p-8',
            'lg:scale-[1.02] lg:z-10',
          )}
        >
          <div className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ij-surface to-transparent' aria-hidden />
          <div className='mb-3 flex flex-wrap gap-2'>
            <span className='rounded-full bg-ij-accent/25 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-ij-text'>
              Recommandé
            </span>
            <span className='rounded-full bg-ij-warning/25 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-ij-warning'>
              Paiement unique, sans renouvellement
            </span>
          </div>
          <p className='text-xs font-bold uppercase tracking-widest text-ij-text-muted'>Plan Premium</p>
          {billing === 'monthly' ? (
            <p className='mt-2 font-display text-3xl font-bold text-ij-text md:text-4xl'>
              PREMIUM · {monthlyLabel}
              <span className='text-lg font-medium text-ij-text-muted'> / mois</span>
            </p>
          ) : (
            <p className='mt-2 font-display text-3xl font-bold text-ij-text md:text-4xl'>
              PREMIUM · {examLabel}{' '}
              <span className='text-base font-normal text-ij-text-muted'>pass annuel, 12 mois d’accès</span>
            </p>
          )}
          <ul className='mt-6 flex-1 space-y-2.5'>
            <RowOk>TOUT le contenu gratuit</RowOk>
            <RowOk>46 fiches fondamentaux + référentiel infractions</RowOk>
            <RowOk>9 enquêtes Premium complètes + examen blanc chronométré</RowOk>
            <RowOk>Quiz illimité + stats de progression</RowOk>
            <RowOk>Flashcards avec répétition espacée</RowOk>
            <RowOk>Modèles de PV alignés sur le programme officiel</RowOk>
            <RowOk>Articulation interactive</RowOk>
            <RowOk>Sujets d’entraînement PV et rapport avec correction</RowOk>
            <RowOk>Rapport de synthèse type examen</RowOk>
            <RowOk>Mises à jour au fil de la formation</RowOk>
          </ul>
          {!purchaseVerdict.allowed ? (
            <Link
              href='/account'
              className='mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-ij-success/50 bg-ij-success/10 py-3.5 text-sm font-bold text-ij-success transition hover:bg-ij-success/15'
            >
              {purchaseVerdict.reason === 'pass_actif' && passActiveUntil
                ? `Pass annuel actif jusqu’au ${formatFrDate(passActiveUntil)}`
                : 'Abonnement mensuel déjà actif — voir mon compte'}
            </Link>
          ) : (
            <button
              type='button'
              disabled={pending}
              onClick={() => checkout(selectedOffer)}
              className={cn(
                'mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold text-ij-text shadow-lg shadow-ij-accent/35 transition',
                'bg-gradient-to-r from-ij-accent to-ij-accent hover:from-ij-accent hover:to-ij-accent disabled:cursor-not-allowed disabled:opacity-60',
              )}
            >
              {pending
                ? 'Redirection…'
                : isLoggedIn
                  ? billing === 'monthly'
                    ? `S’abonner — ${monthlyLabel}/mois`
                    : `Prendre le Pass annuel — ${examLabel}`
                  : billing === 'monthly'
                    ? `Créer un compte et s’abonner — ${monthlyLabel}/mois`
                    : `Créer un compte et prendre le Pass — ${examLabel}`}
              {!pending ? <ArrowRight className='h-4 w-4' aria-hidden /> : null}
            </button>
          )}
          <p className='mt-3 text-center text-xs text-ij-text-muted'>
            {billing === 'monthly' ? 'Sans engagement · Résiliable à tout moment' : 'Paiement unique · Pass annuel, 12 mois d’accès'}
          </p>
        </section>
      </div>

      <div className='relative mx-auto mt-14 max-w-3xl rounded-xl border border-ij-border bg-gradient-to-b from-ij-surface to-transparent px-6 py-6 text-center text-sm text-ij-text-muted shadow-ij-soft ring-1 ring-ij-border'>
        <p className='font-medium text-ij-text'>Satisfait ou remboursé 14 jours · Sans engagement sur le mensuel</p>
        <p className='mt-2 text-xs'>
          Site indépendant · Non affilié à l’administration
        </p>
      </div>

      <PricingFaq />
    </InteriorPageShell>
  );
}

/* ─────────────── FAQ ─────────────── */

const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "Quelle est la différence entre l'abonnement mensuel et le pass annuel ?",
    a: "Le mensuel à 4,99 €/mois donne un accès complet sans engagement, résiliable à tout moment. Le pass annuel à 30 € est un paiement unique qui débloque tout le contenu pendant 12 mois à partir de l'achat, ce qui couvre les examens du 8 janvier et de juin 2027. Si vous prévoyez de réviser plus de 6 mois, le pass est plus économique.",
  },
  {
    q: 'Le contenu est-il à jour des dernières lois ?',
    a: "Oui. Toutes les fiches sont alignées sur le cahier de mise à jour SDCP juillet-décembre 2025, y compris la loi du 9 juillet 2025 (homicide routier — art. 221-18 C.P.) et les évolutions récentes du Code de procédure pénale. Une étiquette « MAJ 2025 » signale les nouveautés.",
  },
  {
    q: 'Puis-je tester avant de payer ?',
    a: "Oui. La création d'un compte donne accès à 7 jours d'essai complet, puis bascule en plan gratuit (5 quiz/jour, fiches fondamentaux en accès libre, parcours en 7 leçons). Aucune carte bancaire n'est demandée à l'inscription.",
  },
  {
    q: 'Comment fonctionne la garantie satisfait ou remboursé ?',
    a: "Vous avez 14 jours après l'achat pour demander un remboursement intégral, sans justification, par simple e-mail. Cette garantie s'applique aussi bien au mensuel qu'au pass annuel.",
  },
  {
    q: 'Le site est-il accessible sur mobile ?',
    a: "Oui, l'interface est entièrement responsive. Quiz, flashcards, fiches et enquêtes fonctionnent sur smartphone, tablette et ordinateur. Les flashcards utilisent un algorithme de répétition espacée (SM-2) optimisé pour les sessions courtes (5 à 10 minutes).",
  },
  {
    q: "Y a-t-il des supports pour l'épreuve d'oral ?",
    a: "Oui. Le contenu Premium couvre l'épreuve écrite (rédaction d'un PV ou d'un rapport de synthèse à partir d'une enquête) et fournit les fondamentaux de procédure pénale, articulation et juridictions de jugement nécessaires aux oraux d'admission.",
  },
  {
    q: "Que se passe-t-il après l'examen ?",
    a: "Le pass annuel reste accessible 12 mois à partir de l'achat, renouvelable par un nouvel achat. Il couvre ainsi les examens du 8 janvier et de juin 2027 pour un achat dès maintenant. Pour le mensuel, vous pouvez résilier à tout moment depuis votre espace personnel.",
  },
];

function PricingFaq() {
  return (
    <section className='mx-auto mt-16 max-w-3xl' aria-labelledby='pricing-faq-title'>
      <h2 id='pricing-faq-title' className='text-center font-display text-2xl font-bold text-ij-text md:text-3xl'>
        Questions fréquentes
      </h2>
      <p className='mt-2 text-center text-sm text-ij-text-muted'>
        Tout ce qu&apos;il faut savoir avant de souscrire.
      </p>
      <div className='mt-8 space-y-3'>
        {FAQ_ITEMS.map((item, idx) => (
          <details
            key={idx}
            className='group rounded-2xl border border-ij-border bg-ij-surface p-5 shadow-sm shadow-ij-text/20 transition open:border-ij-accent/40 open:bg-ij-surface'
          >
            <summary className='flex cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-ij-text outline-none transition-colors hover:text-ij-accent focus-visible:text-ij-accent'>
              <span>{item.q}</span>
              <span className='text-xl text-ij-text-muted transition-transform group-open:rotate-45' aria-hidden>
                +
              </span>
            </summary>
            <p className='mt-3 text-sm leading-relaxed text-ij-text-muted'>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
