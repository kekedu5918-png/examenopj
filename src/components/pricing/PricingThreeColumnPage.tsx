'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Lock, RotateCcw, ShieldCheck, X } from 'lucide-react';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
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
  /** État réel du garde checkout Stripe (serveur) : fermé par défaut.
      Pilote l’honnêteté du CTA : pas de promesse de paiement immédiat
      quand le paiement en ligne n’est pas ouvert. */
  checkoutOpen?: boolean;
  createCheckoutAction: CreateCheckoutFn;
};

function RowOk({ children }: { children: React.ReactNode }) {
  return (
    <li className='flex gap-2 text-[15px] leading-relaxed text-ij-text'>
      <Check className='mt-0.5 h-4 w-4 shrink-0 text-ij-accent' aria-hidden />
      <span>{children}</span>
    </li>
  );
}

function RowNo({ children }: { children: React.ReactNode }) {
  return (
    <li className='flex gap-2 text-[15px] leading-relaxed text-ij-text-muted'>
      <X className='mt-0.5 h-4 w-4 shrink-0 text-ij-text/25' aria-hidden />
      <span>{children}</span>
    </li>
  );
}

function ExamSessionNotice() {
  return (
    <p className='text-center text-[15px] font-medium text-ij-text-muted'>
      Examens 2027 — 8 janvier et juin.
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
  checkoutOpen = false,
  createCheckoutAction,
}: PricingThreeColumnPageProps) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [billing, setBilling] = useState<'monthly' | 'session'>(
    initialOffer === 'pass' ? 'session' : 'monthly',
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
    if (!checkoutOpen || !autoCheckout || !isLoggedIn || !initialOffer || autoCheckoutDone.current) return;
    autoCheckoutDone.current = true;
    const verdict = canPurchaseOffer(initialOffer, {
      passActive: !!passActiveUntil,
      subscriptionActive,
    });
    if (!verdict.allowed) return; // état actif déjà affiché, pas de double achat
    void checkout(initialOffer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkoutOpen, autoCheckout, isLoggedIn, initialOffer]);

  return (
    <InteriorPageShell maxWidth='5xl' glow={SHELL_GLOW.pricing} pad='default' innerClassName='py-14 md:py-20'>
      <header className='relative mb-12 text-center'>
        <p className='h-eyebrow'>Tarifs</p>
        <h1 className='mt-2 text-4xl font-bold tracking-tight text-ij-text sm:text-5xl'>Choisis ton accès</h1>
        <p className='mx-auto mt-3 max-w-xl leading-relaxed text-ij-text-muted'>
          Gratuit pour démarrer, sans carte bancaire. Premium pour tout débloquer jusqu’au jour J —
          4,99 €/mois sans engagement, ou 30 € le pass annuel.
        </p>
        <div className='mx-auto mt-8 max-w-xl'>
          <ExamSessionNotice />
        </div>
      </header>

      {error ? (
        <p className='mb-8 rounded-xl border border-ij-danger/40 bg-ij-surface px-4 py-3 text-sm text-ij-danger' role='alert'>
          {error}
        </p>
      ) : null}

      {checkoutCancelled && !error ? (
        <p className='mb-8 rounded-xl border border-ij-warning/50 bg-ij-surface px-4 py-3 text-sm text-ij-warning' role='status'>
          Paiement annulé : aucun montant n’a été débité. Ton offre reste sélectionnée ci-dessous si tu
          souhaites réessayer.
        </p>
      ) : null}

      {passActiveUntil ? (
        <p className='mb-8 rounded-xl border border-ij-accent/40 bg-ij-accent-soft px-4 py-3 text-sm text-ij-success' role='status'>
          Ton Pass annuel est actif jusqu’au {formatFrDate(passActiveUntil)} : tout le contenu Premium est
          débloqué, aucun nouvel achat de Pass n’est nécessaire.
        </p>
      ) : null}

      <div
        className='mx-auto mb-10 grid w-full max-w-xl grid-cols-2 items-stretch gap-1 rounded-3xl border border-ij-border bg-ij-surface p-1.5 shadow-ij-soft sm:rounded-full'
        role='group'
        aria-labelledby={`${groupId}-label`}
      >
        <span id={`${groupId}-label`} className='sr-only'>
          Mode de facturation Premium
        </span>
        <button
          type='button'
          aria-pressed={billing === 'monthly'}
          onClick={() => setBilling('monthly')}
          className={cn(
            'min-h-11 rounded-full px-3 py-2.5 text-center text-sm font-semibold leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:px-5 sm:text-sm',
            billing === 'monthly'
              ? 'bg-ij-accent text-white'
              : 'text-ij-text-muted hover:text-ij-text',
          )}
        >
          Mensuel · {monthlyLabel}/mois
        </button>
        <button
          type='button'
          aria-pressed={billing === 'session'}
          onClick={() => setBilling('session')}
          className={cn(
            'min-h-11 rounded-full px-3 py-2.5 text-center text-sm font-semibold leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:px-5 sm:text-sm',
            billing === 'session'
              ? 'bg-ij-accent text-white'
              : 'text-ij-text-muted hover:text-ij-text',
          )}
        >
          Pass annuel · 30 €
        </button>
      </div>

      <section className='h-card mx-auto mb-10 mt-0 max-w-3xl px-6 py-6' aria-label='Confiance et paiement'>
        <ul className='grid gap-4 text-[15px] leading-relaxed text-ij-text-muted sm:grid-cols-3'>
          <li className='flex gap-2.5'>
            <Lock className='mt-0.5 size-4 shrink-0 text-ij-accent' aria-hidden />
            <span><strong className='text-ij-text'>Paiement par carte via Stripe</strong> (PCI DSS). Aucune coordonnée bancaire ne transite par ce site.</span>
          </li>
          <li className='flex gap-2.5'>
            <ShieldCheck className='mt-0.5 size-4 shrink-0 text-ij-accent' aria-hidden />
            <span><strong className='text-ij-text'>Essai 7 jours sans carte</strong>, puis gratuit. Mensuel sans engagement, résiliable à tout moment.</span>
          </li>
          <li className='flex gap-2.5'>
            <RotateCcw className='mt-0.5 size-4 shrink-0 text-ij-accent' aria-hidden />
            <span><strong className='text-ij-text'>Satisfait ou remboursé 14 jours</strong>, sans justification, sur le mensuel comme sur le pass.</span>
          </li>
        </ul>
        <p className='mt-4 text-[13px] text-ij-text-muted'>
          Le paiement en ligne n’est pas encore ouvert : ces garanties s’appliqueront dès l’ouverture des
          souscriptions. L’essai de 7 jours et l’accès gratuit sont disponibles dès maintenant, sans carte.
        </p>
        <p className='mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ij-border pt-4 text-[13px] text-ij-text-muted'>
          <span>Site indépendant, non affilié à l’administration.</span>
          <Link href='/cgv' className='inline-flex min-h-11 items-center font-medium text-ij-accent underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'>
            Conditions générales de vente
          </Link>
          <Link href='/mentions-legales' className='inline-flex min-h-11 items-center font-medium text-ij-accent underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'>
            Mentions légales
          </Link>
        </p>
      </section>

      <div className='relative grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-10'>
        <section
          className={cn(
'relative flex flex-col rounded-2xl border-2 border-ij-accent bg-ij-surface p-6 shadow-ij-card md:p-8 lg:order-2',
          )}
        >
          <p className='text-xs font-bold uppercase tracking-widest text-ij-text-muted'>Premium</p>
          {billing === 'monthly' ? (
            <p className='mt-2 font-ij-serif text-3xl font-bold text-ij-text md:text-4xl'>
              {monthlyLabel}
              <span className='text-lg font-medium text-ij-text-muted'> / mois</span>
            </p>
          ) : (
            <>
              <p className='mt-2 font-ij-serif text-3xl font-bold text-ij-text md:text-4xl'>{examLabel}</p>
              <p className='mt-1 text-sm text-ij-text-muted'>Pass annuel · 12 mois d’accès, paiement unique</p>
            </>
          )}
          <ul className='mt-6 flex-1 space-y-2.5'>
            <RowOk>TOUT le contenu gratuit</RowOk>
            <RowOk>9 enquêtes Premium d’entraînement : Bravo avec documents corrigés, 8 scénarios guidés acte par acte (PV attendus, pièges, corrigé) + examen blanc chronométré</RowOk>
            <RowOk>Quiz illimité + stats de progression</RowOk>
            <RowOk>Flashcards illimitées avec répétition espacée</RowOk>
            <RowOk>Méthodologies détaillées des épreuves 1, 2 et 3</RowOk>
            <RowOk>Exercices de méthodologie corrigés et suivi de progression</RowOk>
            <RowOk>Modèles de PV alignés sur le programme officiel</RowOk>
            <RowOk>Articulation : modèles corrigés Bravo et enquête incidente</RowOk>
            <RowOk>Sujets d’entraînement PV et rapport avec correction</RowOk>
            <RowOk>Rapport de synthèse type examen</RowOk>
            <RowOk>Contenu aligné sur le programme officiel en vigueur</RowOk>
          </ul>
          {!purchaseVerdict.allowed ? (
            <Link
              href='/account'
              className='mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-ij-accent/50 bg-ij-accent-soft py-3.5 text-sm font-bold text-ij-accent transition-colors hover:border-ij-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
            >
              {purchaseVerdict.reason === 'pass_actif' && passActiveUntil
                ? `Pass annuel actif jusqu’au ${formatFrDate(passActiveUntil)}`
                : 'Abonnement mensuel déjà actif — voir mon compte'}
            </Link>
          ) : !checkoutOpen && isLoggedIn ? (
            <>
              <Link
                href='/dashboard'
                className='mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-ij-accent py-3.5 text-sm font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
              >
                Aller à mon espace
                <ArrowRight className='h-4 w-4' aria-hidden />
              </Link>
              <p className='mt-3 text-center text-xs text-ij-text-muted'>
                Le paiement en ligne n’est pas encore ouvert : aucun achat n’est possible pour le
                moment. L’essai de 7 jours et l’accès gratuit restent disponibles sans carte.
              </p>
            </>
          ) : (
            <>
              <button
                type='button'
                disabled={pending}
                onClick={() => checkout(selectedOffer)}
                className={cn(
'mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-ij-accent py-3.5 text-sm font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 disabled:cursor-not-allowed disabled:opacity-60',
                )}
              >
                {pending
                  ? 'Redirection…'
                  : !checkoutOpen
                    ? billing === 'monthly'
                      ? `Commencer l’essai gratuit — puis ${monthlyLabel}/mois`
                      : `Commencer l’essai gratuit — puis le Pass à ${examLabel}`
                    : isLoggedIn
                      ? billing === 'monthly'
                        ? `S’abonner — ${monthlyLabel}/mois`
                        : `Prendre le Pass annuel — ${examLabel}`
                      : billing === 'monthly'
                        ? `Créer un compte et s’abonner — ${monthlyLabel}/mois`
                        : `Créer un compte et prendre le Pass — ${examLabel}`}
                {!pending ? <ArrowRight className='h-4 w-4' aria-hidden /> : null}
              </button>
              <p className='mt-3 text-center text-xs text-ij-text-muted'>
                {!checkoutOpen
                  ? 'Essai 7 jours sans carte · Le paiement en ligne ouvrira prochainement'
                  : billing === 'monthly'
                    ? 'Sans engagement · Résiliable à tout moment'
                    : 'Paiement unique · Pass annuel, 12 mois d’accès'}
              </p>
            </>
          )}
        </section>
        <section className='h-card flex flex-col p-6 md:p-8 lg:order-1'>
          <p className='text-xs font-bold uppercase tracking-widest text-ij-text-muted'>Gratuit</p>
          <p className='mt-2 font-ij-serif text-3xl font-bold text-ij-text'>0 €</p>
          <p className='mt-1 text-sm text-ij-text-muted'>Pour découvrir</p>
          <ul className='mt-6 flex-1 space-y-2.5'>
            <RowOk>46 fiches fondamentaux en accès libre</RowOk>
            <RowOk>168 infractions, mode Par cœur mot pour mot inclus</RowOk>
            <RowOk>Enquête Alpha en exemple gratuit</RowOk>
            <RowOk>5 questions de quiz et 5 flashcards par jour</RowOk>
            <RowOk>Parcours cadres d’enquête en 7 leçons (compte gratuit)</RowOk>
            <RowOk>Articulation : exercice libre, corrigé Alpha inclus</RowOk>
            <RowNo>Premium — 9 enquêtes d’entraînement (Bravo corrigée + 8 scénarios guidés)</RowNo>
            <RowNo>Premium — Ateliers PV et rapport de synthèse, avec correction</RowNo>
            <RowNo>Premium — Quiz et flashcards illimités</RowNo>
            <RowOk>Méthodologie en lecture libre : parcours, plans, découpages, grilles, diagnostic</RowOk>
            <RowNo>Premium — Méthodologies détaillées des épreuves 1, 2 et 3</RowNo>
            <RowNo>Premium — Exercices de méthodologie corrigés et suivi de progression</RowNo>
            <RowNo>Premium — Modèles de PV et modèles d’articulation Bravo / enquête incidente</RowNo>
          </ul>
          <Link
            href='/inscription'
            className='mt-8 flex min-h-12 w-full items-center justify-center rounded-xl border border-ij-border bg-ij-surface py-3.5 text-sm font-semibold text-ij-text transition-colors hover:border-ij-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Créer mon compte gratuit
          </Link>
        </section>

      </div>

      <PricingFaq />
    </InteriorPageShell>
  );
}

/* ─────────────── FAQ ─────────────── */

const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: 'Puis-je souscrire dès maintenant ?',
    a: "Pas encore : le paiement en ligne n'est pas ouvert. Tu peux créer un compte gratuit et profiter de l'essai de 7 jours sans carte bancaire. Les tarifs affichés (4,99 €/mois, Pass annuel 30 €) sont ceux qui s'appliqueront à l'ouverture des souscriptions.",
  },
  {
    q: "Quelle est la différence entre l'abonnement mensuel et le pass annuel ?",
    a: "Le mensuel à 4,99 €/mois donne un accès complet sans engagement, résiliable à tout moment. Le pass annuel à 30 € est un paiement unique qui débloque tout le contenu pendant 12 mois à partir de l'achat, ce qui couvre les examens du 8 janvier et de juin 2027. Si tu prévois de réviser plus de 6 mois, le pass est plus économique.",
  },
  {
    q: 'Le contenu est-il à jour des dernières lois ?',
    a: "Oui. Toutes les fiches sont alignées sur les dernières mises à jour officielles du programme, y compris la loi du 9 juillet 2025 (homicide routier — art. 221-18 C.P.) et les évolutions récentes du Code de procédure pénale.",
  },
  {
    q: 'Puis-je tester avant de payer ?',
    a: "Oui. La création d'un compte donne accès à 7 jours d'essai complet, puis bascule en plan gratuit : 46 fiches fondamentaux, 168 infractions avec le mode Par cœur, enquête Alpha, exercice d'articulation avec corrigé Alpha, parcours en 7 leçons, et 5 questions de quiz comme 5 flashcards par jour. Aucune carte bancaire n'est demandée à l'inscription.",
  },
  {
    q: 'Comment fonctionne la garantie satisfait ou remboursé ?',
    a: "Dès l'ouverture des souscriptions, tu auras 14 jours après l'achat pour demander un remboursement intégral, sans justification, par simple e-mail. Cette garantie s'appliquera aussi bien au mensuel qu'au pass annuel.",
  },
  {
    q: 'Le site est-il accessible sur mobile ?',
    a: "Oui, l'interface est entièrement responsive. Quiz, flashcards, fiches et enquêtes fonctionnent sur smartphone, tablette et ordinateur. Les flashcards utilisent un algorithme de répétition espacée (SM-2) optimisé pour les sessions courtes (5 à 10 minutes).",
  },
  {
    q: "Y a-t-il des supports pour l'épreuve d'oral ?",
    a: "Oui. La présentation de l'épreuve 3 est en accès libre, et sa méthodologie détaillée (préparation à l'oral, compte rendu au magistrat, structure et exemples) est incluse dans le Premium, comme les méthodologies détaillées des épreuves 1 et 2. Le Premium couvre aussi l'écrit : rédaction d'un PV ou d'un rapport de synthèse à partir d'une enquête, avec correction.",
  },
  {
    q: "Que se passe-t-il après l'examen ?",
    a: "Le pass annuel reste accessible 12 mois à partir de l'achat, renouvelable par un nouvel achat. Il couvre ainsi les examens du 8 janvier et de juin 2027 pour un achat dès l'ouverture des souscriptions. Pour le mensuel, tu peux résilier à tout moment depuis ton espace personnel.",
  },
];

function PricingFaq() {
  return (
    <section className='mx-auto mt-16 max-w-3xl' aria-labelledby='pricing-faq-title'>
      <h2 id='pricing-faq-title' className='text-center text-2xl font-bold text-ij-text md:text-3xl'>
        Questions fréquentes
      </h2>
      <p className='mt-2 text-center text-sm text-ij-text-muted'>
        Tout ce qu&apos;il faut savoir avant de souscrire.
      </p>
      <div className='mt-8 space-y-3'>
        {FAQ_ITEMS.map((item, idx) => (
          <details
            key={idx}
            className='h-card group p-5 transition-colors open:border-ij-accent/50'
          >
            <summary className='flex min-h-11 cursor-pointer items-center justify-between gap-3 text-[15px] font-semibold text-ij-text outline-none transition-colors hover:text-ij-accent focus-visible:text-ij-accent'>
              <span>{item.q}</span>
              <span className='text-xl text-ij-text-muted transition-transform group-open:rotate-45' aria-hidden>
                +
              </span>
            </summary>
            <p className='mt-3 text-[15px] leading-relaxed text-ij-text-muted'>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
