'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Lock, RotateCcw, ShieldCheck, X } from 'lucide-react';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import {
  type CorrectionPreviewData,
  PremiumCorrectionPreview,
} from '@/components/pricing/PremiumCorrectionPreview';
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
  /** Extrait gratuit d'une copie annotée réelle, résolu côté serveur. */
  correctionPreview?: CorrectionPreviewData | null;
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
  correctionPreview = null,
  createCheckoutAction,
}: PricingThreeColumnPageProps) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const autoCheckoutDone = useRef(false);

  // Prix affichés : source de vérité OFFERS (4,99 € / 30 €), indépendante de
  // l'état de la synchronisation Stripe -> Supabase.
  const monthlyLabel = OFFERS.mensuel.priceLabel;
  const examLabel = OFFERS.pass.priceLabel;

  function renderPaidCta(offer: OfferId) {
    const verdict = canPurchaseOffer(offer, {
      passActive: !!passActiveUntil,
      subscriptionActive,
    });
    if (!verdict.allowed) {
      return (
        <Link
          href='/account'
          className='mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-ij-accent/50 bg-ij-accent-soft py-3.5 text-sm font-bold text-ij-accent transition-colors hover:border-ij-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
        >
          {verdict.reason === 'pass_actif' && passActiveUntil
            ? `Pass annuel actif jusqu’au ${formatFrDate(passActiveUntil)}`
            : 'Abonnement mensuel déjà actif — voir mon compte'}
        </Link>
      );
    }
    if (!checkoutOpen && isLoggedIn) {
      return (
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
      );
    }
    return (
      <>
        <button
          type='button'
          disabled={pending}
          onClick={() => checkout(offer)}
          className='mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-ij-accent py-3.5 text-sm font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 disabled:cursor-not-allowed disabled:opacity-60'
        >
          {pending
            ? 'Redirection…'
            : !checkoutOpen
              ? offer === 'mensuel'
                ? `Commencer l’essai gratuit — puis ${monthlyLabel}/mois`
                : `Commencer l’essai gratuit — puis le Pass à ${examLabel}`
              : isLoggedIn
                ? offer === 'mensuel'
                  ? `S’abonner — ${monthlyLabel}/mois`
                  : `Prendre le Pass annuel — ${examLabel}`
                : offer === 'mensuel'
                  ? `Créer un compte et s’abonner — ${monthlyLabel}/mois`
                  : `Créer un compte et prendre le Pass — ${examLabel}`}
          {!pending ? <ArrowRight className='h-4 w-4' aria-hidden /> : null}
        </button>
        <p className='mt-3 text-center text-xs text-ij-text-muted'>
          {!checkoutOpen
            ? 'Essai 7 jours sans carte · Le paiement en ligne ouvrira prochainement'
            : offer === 'mensuel'
              ? 'Sans engagement · Résiliable à tout moment'
              : 'Paiement unique · Pass annuel, 12 mois d’accès'}
        </p>
      </>
    );
  }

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
          Tu démarres gratuitement, sans carte bancaire. Avec Premium, tu débloques tout jusqu’au jour J :
          4,99 €/mois sans engagement, ou 30 € pour le Pass annuel.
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

      <section className='h-card mx-auto mb-10 mt-0 max-w-3xl px-6 py-6' aria-label='Confiance et paiement'>
        <ul className='grid gap-4 text-[15px] leading-relaxed text-ij-text-muted sm:grid-cols-3'>
          <li className='flex gap-2.5'>
            <Lock className='mt-0.5 size-4 shrink-0 text-ij-accent' aria-hidden />
            <span><strong className='text-ij-text'>Paiement par carte via Stripe</strong> (PCI DSS). Aucune coordonnée bancaire ne transite par ce site.</span>
          </li>
          <li className='flex gap-2.5'>
            <ShieldCheck className='mt-0.5 size-4 shrink-0 text-ij-accent' aria-hidden />
            <span><strong className='text-ij-text'>Essai de 7 jours sans carte</strong>. Après, tu repasses en gratuit si tu ne continues pas. Mensuel sans engagement, résiliable à tout moment.</span>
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

      <div className='relative grid gap-8 lg:grid-cols-3 lg:items-start lg:gap-6'>
        <section className='h-card flex flex-col p-6 md:p-8'>
          <p className='text-xs font-bold uppercase tracking-widest text-ij-text-muted'>Gratuit</p>
          <p className='mt-2 font-ij-serif text-3xl font-bold text-ij-text'>0 €</p>
          <p className='mt-1 text-sm text-ij-text-muted'>Pour découvrir la méthode</p>
          <ul className='mt-6 flex-1 space-y-2.5'>
            <RowOk>Méthode de base des 3 épreuves</RowOk>
            <RowOk>168 fiches : essentiel et éléments</RowOk>
            <RowOk>Diagnostic de départ</RowOk>
            <RowOk>Enquête Alpha en exemple gratuit</RowOk>
            <RowNo>Corrigés complets et copies annotées</RowNo>
            <RowNo>Atelier avec correction</RowNo>
          </ul>
          <Link
            href='/inscription'
            className='mt-8 flex min-h-12 w-full items-center justify-center rounded-xl border border-ij-border bg-ij-surface py-3.5 text-sm font-semibold text-ij-text transition-colors hover:border-ij-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Commencer gratuitement
          </Link>
        </section>

        <section className='h-card flex flex-col p-6 md:p-8'>
          <p className='text-xs font-bold uppercase tracking-widest text-ij-text-muted'>Premium mensuel</p>
          <p className='mt-2 font-ij-serif text-3xl font-bold text-ij-text md:text-4xl'>
            {monthlyLabel}
            <span className='text-lg font-medium text-ij-text-muted'> / mois</span>
          </p>
          <p className='mt-1 text-sm text-ij-text-muted'>Essai gratuit 7 jours, sans carte</p>
          <ul className='mt-6 flex-1 space-y-2.5'>
            <RowOk>Tout le contenu gratuit, et en plus :</RowOk>
            <RowOk>Catalogue complet des cartouches</RowOk>
            <RowOk>Examens blancs corrigés</RowOk>
            <RowOk>Atelier PV et rapport avec correction</RowOk>
            <RowOk>Modèle de copie complet</RowOk>
            <RowOk>Quiz et flashcards en illimité</RowOk>
          </ul>
          {renderPaidCta('mensuel')}
        </section>

        <section className='relative flex flex-col rounded-2xl border-2 border-ij-accent bg-ij-surface p-6 shadow-ij-card md:p-8'>
          <span className='mb-3 self-start rounded-full bg-ij-accent px-3 py-1 text-xs font-bold text-white'>
            Couvre les deux sessions 2027
          </span>
          <p className='text-xs font-bold uppercase tracking-widest text-ij-text-muted'>Pass annuel</p>
          <p className='mt-2 font-ij-serif text-3xl font-bold text-ij-text md:text-4xl'>
            {examLabel}
            <span className='text-lg font-medium text-ij-text-muted'> / 12 mois</span>
          </p>
          <p className='mt-1 text-sm text-ij-text-muted'>Un seul paiement — soit 2,50 €/mois</p>
          <ul className='mt-6 flex-1 space-y-2.5'>
            <RowOk>Tout le Premium mensuel</RowOk>
            <RowOk>Écrits de janvier ET de juin 2027 couverts</RowOk>
            <RowOk>Pas de renouvellement surprise : un paiement unique</RowOk>
            <RowOk>Satisfait ou remboursé 14 jours, dès l’ouverture des souscriptions</RowOk>
          </ul>
          {renderPaidCta('pass')}
        </section>
      </div>

      {!checkoutOpen ? (
        <p className='mt-6 text-center text-sm text-ij-text-muted'>
          Souscription en ligne bientôt ouverte — ces garanties s’appliqueront dès l’ouverture.
        </p>
      ) : null}

      {correctionPreview ? <PremiumCorrectionPreview preview={correctionPreview} /> : null}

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
    a: "Oui. Les fiches suivent le programme officiel et ses dernières mises à jour, y compris la loi du 9 juillet 2025 (homicide routier — art. 221-18 C.P.) et les évolutions récentes du Code de procédure pénale.",
  },
  {
    q: 'Puis-je tester avant de payer ?',
    a: "Oui. Quand tu crées ton compte, tu as 7 jours d'essai complet, sans carte bancaire. Ensuite, tu repasses en gratuit : 46 fiches fondamentaux, 168 infractions avec le mode Par cœur, l'enquête Alpha, l'exercice d'articulation avec le corrigé Alpha, le parcours en 7 leçons, et 5 questions de quiz et 5 flashcards par jour.",
  },
  {
    q: 'Comment fonctionne la garantie satisfait ou remboursé ?',
    a: "Dès l'ouverture des souscriptions, tu auras 14 jours après l'achat pour demander un remboursement intégral, sans justification, par simple e-mail. Cette garantie s'appliquera aussi bien au mensuel qu'au pass annuel.",
  },
  {
    q: 'Le site est-il accessible sur mobile ?',
    a: "Oui, tout fonctionne sur ton téléphone, ta tablette ou ton ordinateur : quiz, flashcards, fiches et enquêtes. Les flashcards reviennent au bon moment grâce à la répétition espacée (SM-2), pensée pour des sessions courtes de 5 à 10 minutes.",
  },
  {
    q: "Y a-t-il des supports pour l'épreuve d'oral ?",
    a: "Oui. La présentation de l'épreuve 3 est en accès libre. Sa méthodologie détaillée (préparation à l'oral, compte rendu au magistrat, structure et exemples) est dans Premium, comme celles des épreuves 1 et 2. Premium couvre aussi l'écrit : tu rédiges un PV ou un rapport de synthèse à partir d'une enquête, et tu as la correction.",
  },
  {
    q: "Que se passe-t-il après l'examen ?",
    a: "Ton Pass annuel reste actif 12 mois à partir de l'achat. Si tu le prends dès l'ouverture des souscriptions, il te couvre pour les examens du 8 janvier et de juin 2027. Après, tu peux en reprendre un. Pour le mensuel, tu résilies quand tu veux depuis ton espace.",
  },
];

function PricingFaq() {
  return (
    <section className='mx-auto mt-16 max-w-3xl' aria-labelledby='pricing-faq-title'>
      <h2 id='pricing-faq-title' className='text-center text-2xl font-bold text-ij-text md:text-3xl'>
        Questions fréquentes
      </h2>
      <p className='mt-2 text-center text-sm text-ij-text-muted'>
        Les réponses aux questions que tu te poses avant de choisir.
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
