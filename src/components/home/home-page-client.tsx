import Link from 'next/link';
import { ArrowRight, Check, Search } from 'lucide-react';

import { HomeCounter } from '@/components/home/home-counter';
import { HomeHeroSessionMark } from '@/components/home/home-hero-session';
import { HomeScrollReveal } from '@/components/home/home-scroll-reveal';
import {
  OFFRE_ESSAI_LABEL,
  OFFRE_GRATUIT_FEATURES,
  OFFRE_PASS_FEATURES,
  OFFRE_PREMIUM_FEATURES,
} from '@/constants/offre';

/**
 * Accueil allégé radicalement (2026-12-20) — direction H.
 * Trois écrans mobile maximum, footer compact inclus :
 * 1. promesse + une action ; 2. preuve de ce qu'on révise ;
 * 3. prix + confiance. Le reste vit sur les pages dédiées, ou replié
 * dans des <details> crawlables (index SEO, FAQ, liens du site).
 * Aucun chiffre personnel inventé : seuls les compteurs réels du catalogue.
 *
 * Refonte « Terminal » (2026-12-21, prévisualisations validées par Kevin) :
 * hero serif massif — 85svh avec aperçu de la section suivante pour le
 * visiteur anonyme, compact pour le connecté —, révélation ligne par
 * ligne une seule fois par session (cookie lu côté serveur, sinon
 * statique), gestes de la méthode en étapes numérotées 01/02/03,
 * compteurs animés à l'apparition, apparition douce au scroll en
 * amélioration progressive. Contenus et textes inchangés.
 */

export type InfractionPreviewItem = {
  id: string;
  infraction: string;
  familleLabel: string;
};

/**
 * État « reprendre » d’un visiteur connecté, lu côté serveur (session
 * Supabase + mission/indice réels via getDailyHabit). Aucun chiffre
 * inventé : uniquement la mission du jour, les dues réelles et le point
 * faible issu des quiz réellement tentés.
 */
export type HomeResume = {
  displayName: string | null;
  nextAction: { label: string; detail: string; href: string; ctaLabel: string };
  questsDone: number;
  questsTotal: number;
  dueToday: number;
  weakestTheme: { titre: string; bestPercent: number; href: string } | null;
};

export type HomePageClientProps = {
  catalogTotal: number;
  quizTotal: number;
  infractionPreview: InfractionPreviewItem[];
  resume?: HomeResume | null;
  /** Cookie de session `opj-hero-played` présent : le hero est rendu statique. */
  heroIntroPlayed?: boolean;
};

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ij-bg';
const monoLabel = 'text-xs font-semibold uppercase tracking-[0.08em]';

function formatCount(value: number): string {
  return value.toLocaleString('fr-FR');
}

function cleanInfractionLabel(label: string): string {
  return label.replace(/\*\*/g, '').trim();
}

export function HomePageClient({
  catalogTotal,
  quizTotal,
  infractionPreview,
  resume = null,
  heroIntroPlayed = false,
}: HomePageClientProps) {
  const proofs = [
    {
      eyebrow: 'Essentiel en 5 lignes',
      title: '5 lignes avant le détail',
      detail: 'Quoi · Quand · Pouvoirs · Délai · Piège, en tête de chaque fiche.',
      href: '/fondamentaux/perquisition',
      cta: 'Voir une fiche',
    },
    {
      eyebrow: 'Comparatifs directs',
      title: 'Cadres juridiques côte à côte',
      detail: 'Flagrance / préliminaire / commission rogatoire, garde à vue / audition libre.',
      href: '/fondamentaux/enquete-flagrance#comparatif-cadres',
      cta: 'Comparer les cadres',
    },
    {
      eyebrow: 'Entraînement quotidien',
      title: '12 minutes par jour',
      detail: `${formatCount(quizTotal)} questions corrigées, cartes de révision, Par cœur mot pour mot.`,
      href: '/entrainement',
      cta: 'Voir l’entraînement',
    },
  ];

  const plans = [
    {
      name: 'Gratuit',
      price: '0 €',
      period: 'sans carte',
      detail: 'Fondamentaux, infractions et Par cœur en accès libre.',
      features: OFFRE_GRATUIT_FEATURES,
      cta: 'Commencer',
      href: '/inscription',
      highlighted: false,
    },
    {
      name: 'Premium',
      price: '4,99 €',
      period: '/ mois',
      detail: 'Ateliers PV et rapport, enquêtes, examen blanc — tout en illimité.',
      features: OFFRE_PREMIUM_FEATURES,
      cta: 'Voir les tarifs',
      href: '/pricing',
      highlighted: false,
    },
    {
      name: 'Pass annuel',
      price: '30 €',
      period: '12 mois',
      detail: 'Un seul paiement, et tu es couvert pour les examens du 8 janvier et de juin 2027.',
      features: OFFRE_PASS_FEATURES,
      cta: 'Voir les tarifs',
      href: '/pricing',
      highlighted: true,
    },
  ];

  const countersBand = (
    <div className='mx-auto max-w-6xl px-4 sm:px-6'>
      <dl
        className='flex flex-wrap items-baseline gap-x-4 gap-y-1 border-y border-ij-border py-2 sm:gap-x-6 sm:py-3'
        aria-label='Le programme en chiffres'
      >
        {[
          { value: catalogTotal as number | null, label: 'infractions' },
          { value: 46 as number | null, label: 'fiches fondamentaux' },
          { value: quizTotal as number | null, label: 'questions' },
          { value: null, label: 'épreuves' },
        ].map((counter) => (
          <div key={counter.label} className='flex items-baseline gap-1.5'>
            <dd className='font-ij-serif text-xl font-bold tabular-nums tracking-tight sm:text-2xl'>
              {counter.value !== null ? <HomeCounter value={counter.value} /> : '3'}
            </dd>
            <dt className='text-[13px] leading-snug text-ij-text-muted'>{counter.label}</dt>
          </div>
        ))}
      </dl>
    </div>
  );

  const preuveSection = (
    <>
{/* ——— Écran 2 · Preuve de ce qu’on révise ——— */}
      <section aria-labelledby='home-preuve-title' className='mx-auto max-w-6xl px-4 py-1.5 sm:px-6 md:py-6'>
        <p className={`${monoLabel} text-ij-accent`}>Ce que tu révises</p>
        <h2 id='home-preuve-title' className='mt-1 font-ij-serif text-[1.65rem] font-semibold tracking-tight sm:mt-1.5 sm:text-4xl'>
          L’essentiel d’abord, le détail ensuite
        </h2>
        <ul className='mt-3 grid gap-2 sm:mt-4 sm:gap-3 md:grid-cols-3'>
          {proofs.map((proof) => (
            <li key={proof.title} data-home-reveal>
              <Link
                href={proof.href}
                className={`group flex h-full min-h-11 items-start gap-3 rounded-xl border border-ij-border bg-ij-surface p-3 motion-safe:transition motion-safe:hover:-translate-y-0.5 hover:border-ij-border-strong hover:shadow-ij-elevated sm:p-5 ${focusRing}`}
              >
                <span className='min-w-0 flex-1'>
                  <span className={`${monoLabel} block text-ij-accent`}>{proof.eyebrow}</span>
                  <span className='mt-1 block text-[15px] font-bold leading-snug tracking-normal [word-spacing:0.05em] sm:text-base'>{proof.title}</span>
                  <span className='mt-1 block text-sm leading-relaxed text-ij-text-muted'>{proof.detail}</span>
                  <span className='mt-1.5 hidden items-center gap-1.5 text-sm font-semibold text-ij-accent md:inline-flex'>
                    {proof.cta}
                    <ArrowRight className='size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5' aria-hidden />
                  </span>
                </span>
                <ArrowRight className='mt-1 size-4 shrink-0 text-ij-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 md:hidden' aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        {infractionPreview.length > 0 ? (
          <p className='mt-3 text-sm leading-relaxed text-ij-text-muted'>
            Au référentiel, par exemple :{' '}
            {infractionPreview.filter((item) => cleanInfractionLabel(item.infraction).length <= 28).slice(0, 2).map((item, index) => (
              <span key={item.id}>
                {index > 0 ? ' · ' : ''}
                <Link href='/infractions' className={`font-medium text-ij-text underline decoration-ij-border underline-offset-4 hover:decoration-ij-accent ${focusRing}`}>
                  {cleanInfractionLabel(item.infraction)}
                </Link>
              </span>
            ))}
            {' '}— élément légal, élément matériel, élément moral, et les pièges à éviter.
          </p>
        ) : null}
      </section>

          </>
  );

  const tarifsSection = (
    <>
{/* ——— Écran 3 · Prix + confiance ——— */}
      <section aria-labelledby='home-tarifs-title' className='mx-auto max-w-6xl px-4 py-1.5 sm:px-6 md:py-6'>
        <div className='flex flex-wrap items-end justify-between gap-2'>
          <div>
            <p className={`${monoLabel} text-ij-accent`}>Tarifs</p>
            <h2 id='home-tarifs-title' className='mt-1 font-ij-serif text-[1.65rem] font-semibold tracking-tight sm:mt-1.5 sm:text-4xl'>
              Gratuit d’abord, Premium ensuite
            </h2>
          </div>
          <Link
            href='/pricing'
            className={`hidden min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-ij-border bg-ij-surface px-3.5 py-2 text-sm font-semibold motion-safe:transition-colors hover:border-ij-border-strong sm:inline-flex ${focusRing}`}
          >
            Détail des tarifs
            <ArrowRight className='size-3.5' aria-hidden />
          </Link>
        </div>

        <div className='mt-3 grid gap-2.5 sm:mt-4 sm:gap-3 md:grid-cols-3'>
          {plans.map((plan) => (
            <article
              key={plan.name}
              data-home-reveal
              className={`rounded-xl border bg-ij-surface p-3.5 motion-safe:transition motion-safe:hover:-translate-y-0.5 hover:shadow-ij-elevated sm:p-5 ${
                plan.highlighted ? 'border-2 border-ij-accent' : 'border-ij-border'
              }`}
            >
              <div className='flex items-baseline justify-between gap-3'>
                <h3 className={`${monoLabel} ${plan.highlighted ? 'text-ij-accent' : 'text-ij-text-muted'}`}>{plan.name}</h3>
                {plan.highlighted ? <span className='stat-badge bg-ij-accent text-white'>Recommandé</span> : null}
              </div>
              <p className='mt-1 font-ij-serif text-2xl font-bold tabular-nums tracking-tight sm:mt-2 sm:text-3xl'>
                {plan.price}
                <span className='ml-2 align-middle font-ij-sans text-sm font-normal text-ij-text-muted'>{plan.period}</span>
              </p>
              <p className='mt-1 text-sm leading-relaxed text-ij-text-muted'>{plan.detail}</p>
              <div className='flex flex-wrap items-center justify-between gap-x-3'>
              <details className='group contents'>
                <summary className='inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-ij-accent [&::-webkit-details-marker]:hidden'>
                  <span className='group-open:hidden'>Tout le détail de l’offre</span>
                  <span className='hidden group-open:inline'>Replier le détail</span>
                  <span aria-hidden className='transition-transform group-open:rotate-180'>▾</span>
                </summary>
                <ul className='order-3 basis-full space-y-2 pb-1' aria-label={`Contenu de l’offre ${plan.name}`}>
                  {plan.features.map((feature) => (
                    <li key={feature} className='flex items-start gap-2.5 text-sm leading-relaxed text-ij-text-muted'>
                      <Check className='mt-0.5 size-4 shrink-0 text-ij-accent' aria-hidden />
                      {feature}
                    </li>
                  ))}
                </ul>
              </details>
              <Link
                href={plan.href}
                aria-label={`${plan.cta} — offre ${plan.name}`}
                className={`order-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}
              >
                {plan.cta}
                <ArrowRight className='size-4' aria-hidden />
              </Link>
              </div>
            </article>
          ))}
        </div>

        <div data-home-reveal className='h-card mt-2.5 px-4 py-3 sm:mt-4 sm:px-6 sm:py-5'>
          <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
            <p className='max-w-2xl text-sm leading-relaxed text-ij-text-muted sm:text-base'>
              <strong className='text-ij-text'>Plateforme indépendante</strong>, conçue par un gardien de la paix
              qui a suivi la formation OPJ en présentiel et réussi l’examen. Elle n’est affiliée à aucune administration et ne remplace ni ta formation ni
              Légifrance. Paiement par carte via Stripe.
            </p>
            <Link
              href='/inscription'
              className={`inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-ij-accent px-6 py-3 font-semibold text-white motion-safe:transition-opacity hover:opacity-90 ${focusRing}`}
            >
              Commencer gratuitement
              <ArrowRight className='size-4' aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );

  return (
    <div data-home-light className='bg-ij-bg font-ij-sans text-ij-text'>
      <HomeHeroSessionMark />
      <HomeScrollReveal />

      {/* ——— Écran 1 · Hero ———
          Anonyme : hero massif ~85svh, la section suivante dépasse en bas
          de l’écran (peek). Connecté : hero compact, le bloc « Reprendre »
          suit immédiatement. La révélation ligne par ligne ne joue qu’une
          fois par session (classe home-hero-static si cookie présent). */}
      <section
        aria-labelledby='home-hero-title'
        className={`mx-auto max-w-6xl px-4 sm:px-6 ${heroIntroPlayed ? 'home-hero-static' : ''} ${
          resume ? 'pt-3 sm:pt-6' : 'flex min-h-[85svh] flex-col justify-center pb-4 pt-3 sm:pt-8'
        }`}
      >
        <p className='home-hero-fade flex flex-wrap items-center gap-2'>
          <span className='stat-badge bg-ij-accent-soft text-ij-accent'>Session 2027</span>
          <span className='stat-badge border border-ij-border bg-ij-surface text-ij-text-muted'>
            Examens 8 janvier et juin 2027
          </span>
        </p>

        <h1
          id='home-hero-title'
          aria-label='L’examen OPJ, révisé dans l’ordre.'
          className={`font-ij-serif font-semibold ${
            resume
              ? 'mt-4 max-w-[16ch] text-[clamp(2.3rem,6.6vw,3.875rem)] leading-[1.07] tracking-[-0.012em] sm:mt-5'
              : 'mt-6 max-w-[13ch] text-[clamp(2.6rem,10.6vw,6.75rem)] leading-[1.03] tracking-[-0.015em] sm:mt-8'
          }`}
        >
          <span className='home-hero-line' aria-hidden='true'>
            <span>L’examen OPJ,</span>
          </span>
          <span className='home-hero-line home-hero-line--2' aria-hidden='true'>
            <span>révisé</span>
          </span>
          <span className='home-hero-line home-hero-line--3' aria-hidden='true'>
            <span className='italic text-ij-accent'>dans l’ordre.</span>
          </span>
        </h1>

        <p
          className={`home-hero-fade max-w-xl text-[15px] leading-relaxed text-ij-text-muted sm:text-lg ${
            resume ? 'mt-4' : 'mt-6 sm:mt-7'
          }`}
        >
          Tu sais quoi réviser, dans quel ordre, et comment le rendre le jour J — en sessions de
          12 minutes, entre deux vacations. <strong className='text-ij-text'>La méthode enseignée en
          formation</strong> est là aussi, pas seulement les fiches.
        </p>
        {!resume ? (
          <p className='home-hero-fade mt-2 text-sm leading-relaxed text-ij-text-muted'>
            <Link href='/methodologie' className={`font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}>Voir la méthodologie</Link>
            {' · '}
            <Link href='/a-propos' className={`font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}>Qui crée ce contenu ?</Link>
          </p>
        ) : null}
        <div className={`home-hero-fade home-hero-fade--late flex items-stretch gap-2 sm:items-center sm:gap-3 ${resume ? 'mt-3.5 sm:mt-6' : 'mt-6 sm:mt-9'}`}>
          <Link
            href={resume ? '/dashboard' : '/inscription'}
            className={`inline-flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-ij-primary px-3 py-3 text-[15px] font-semibold text-white sm:flex-none sm:px-7 sm:text-base motion-safe:transition-opacity hover:opacity-90 ${focusRing}`}
          >
            {resume ? 'Ouvrir mon tableau de bord' : 'Commencer gratuitement'}
            <ArrowRight className='size-4' aria-hidden />
          </Link>
          <Link
            href='/fondamentaux/perquisition'
            className={`inline-flex min-h-12 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-ij-border bg-ij-surface px-3 py-3 text-[15px] font-semibold text-ij-text sm:px-5 sm:text-base motion-safe:transition-colors hover:border-ij-border-strong ${focusRing}`}
          >
            Voir une fiche
          </Link>
        </div>
        <p className='home-hero-fade home-hero-fade--late mt-2.5 text-sm leading-relaxed text-ij-text-muted'>
          {OFFRE_ESSAI_LABEL} · puis gratuit, ou Premium 4,99 €/mois / Pass 30 €
        </p>
        <form action='/recherche' method='get' role='search' className='home-hero-fade home-hero-fade--late mt-3 max-w-xl sm:mt-5'>
          <label htmlFor='home-search' className='sr-only'>
            Rechercher une infraction ou une fiche fondamentaux
          </label>
          <div className='flex items-center gap-2 rounded-xl border border-ij-border bg-ij-surface p-1.5 shadow-ij-soft focus-within:border-ij-accent'>
            <Search className='ml-2 size-5 shrink-0 text-ij-text-subtle' aria-hidden />
            <input
              id='home-search'
              name='q'
              type='search'
              placeholder='Rechercher…'
              className='min-h-11 min-w-0 flex-1 bg-transparent text-base text-ij-text outline-none placeholder:text-ij-text-subtle'
            />
            <button
              type='submit'
              className={`inline-flex min-h-11 shrink-0 items-center rounded-lg bg-ij-accent px-4 py-2.5 text-sm font-semibold text-white motion-safe:transition-opacity hover:opacity-90 ${focusRing}`}
            >
              Rechercher
            </button>
          </div>
        </form>
      </section>

      {/* ——— Connecté · Reprendre en un tap ——— */}
      {resume ? (
        <section aria-labelledby='home-reprendre-title' className='mx-auto max-w-6xl px-4 pt-3 sm:px-6 sm:pt-6'>
          <div className='h-card p-4 sm:p-6'>
            <p className='h-eyebrow'>Reprendre</p>
            <h2 id='home-reprendre-title' className='mt-1.5 text-xl font-bold tracking-tight sm:text-2xl'>
              {resume.displayName ? `Bon retour, ${resume.displayName}` : 'Bon retour'}
            </h2>
            <p className='mt-1.5 text-[15px] leading-relaxed text-ij-text-muted'>
              Mission du jour : {resume.questsDone}/{resume.questsTotal} quête{resume.questsTotal > 1 ? 's' : ''} terminée{resume.questsDone > 1 ? 's' : ''}
              {resume.dueToday > 0
                ? ` · ${resume.dueToday} révision${resume.dueToday > 1 ? 's' : ''} due${resume.dueToday > 1 ? 's' : ''} aujourd’hui`
                : ' · aucune révision due aujourd’hui'}
              {resume.weakestTheme
                ? ` · point faible : ${resume.weakestTheme.titre} (${resume.weakestTheme.bestPercent} %)`
                : ''}
            </p>
            <div className='mt-3 flex flex-wrap items-center gap-2.5'>
              <Link
                href={resume.nextAction.href}
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ij-primary px-5 py-3 text-[15px] font-semibold text-white motion-safe:transition-opacity hover:opacity-90 ${focusRing}`}
              >
                {resume.nextAction.ctaLabel}
                <ArrowRight className='size-4' aria-hidden />
              </Link>
              <Link
                href='/dashboard'
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-ij-border bg-ij-surface px-5 py-3 text-[15px] font-semibold text-ij-text motion-safe:transition-colors hover:border-ij-border-strong ${focusRing}`}
              >
                Mon tableau de bord
              </Link>
            </div>
            <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>
              {resume.nextAction.label} — {resume.nextAction.detail}
            </p>
          </div>
        </section>
      ) : null}

      {/* ——— Anonyme · Aperçu d’une session type ———
          Présentée comme un aperçu, aucun état personnel affiché (pas de
          cartes « dues » ni de progression pour quelqu’un sans compte).
          C’est la section qui dépasse en bas du hero 85svh (peek).
          Masquée pour un visiteur connecté : le bloc « Reprendre »
          ci-dessus porte déjà sa session réelle. */}
      {!resume ? (
        <div className='mx-auto max-w-6xl px-4 pb-1.5 sm:px-6 md:pb-6'>
          <section data-home-reveal className='h-card p-3.5 sm:p-5' aria-labelledby='home-mission-title'>
            <p className='h-eyebrow'>Aperçu · Voici une session type · environ 12 min</p>
            <h2 id='home-mission-title' className='mt-1 text-lg font-bold tracking-tight sm:mt-1.5 sm:text-xl'>
              Trois étapes, et ta session est faite
            </h2>
            <ol className='mt-2 divide-y divide-ij-border'>
              {[
                { titre: 'Quiz', detail: '5 questions corrigées', href: '/entrainement/quiz' },
                { titre: 'Cartes', detail: 'revoir quelques définitions', href: '/entrainement/flashcards' },
                { titre: 'Par cœur', detail: 'une définition à apprendre mot pour mot', href: '/infractions' },
              ].map((item, i) => (
                <li key={item.titre}>
                  <Link href={item.href} className={`group flex min-h-11 items-center gap-3 rounded-lg py-1 ${focusRing}`}>
                    <span
                      className='flex size-7 shrink-0 items-center justify-center rounded-full border border-ij-border font-ij-serif text-sm font-bold text-ij-accent'
                      aria-hidden
                    >
                      {i + 1}
                    </span>
                    <span className='min-w-0 flex-1 leading-snug'>
                      <span className='font-semibold'>{item.titre}</span>
                      <span className='text-ij-text-muted'> — {item.detail}</span>
                    </span>
                    <ArrowRight
                      className='size-4 shrink-0 text-ij-text-subtle motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5'
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ol>
            <p className='mt-2 text-[13px] leading-relaxed text-ij-text-muted'>
              Tu peux l’essayer sans compte. Avec un compte, ça devient ta mission du jour, calée sur ce que tu dois revoir.
            </p>
          </section>
        </div>
      ) : null}

      {countersBand}

      {/* ——— Nouveau · Pour qui, la méthode en 3 gestes numérotés ——— */}
      {!resume ? (
        <section aria-labelledby='home-methode-title' className='mx-auto max-w-6xl px-4 py-1.5 sm:px-6 md:py-5'>
          <p className={`${monoLabel} text-ij-accent`}>Pour qui · la méthode</p>
          <h2 id='home-methode-title' className='mt-1 font-ij-serif text-[1.65rem] font-semibold tracking-tight sm:mt-1.5 sm:text-4xl'>
            La méthode de la formation, où que tu la suives
          </h2>
          <p className='mt-1.5 max-w-2xl text-[15px] leading-relaxed text-ij-text-muted'>
            Que tu prépares l’OPJ en présentiel, en distanciel ou tout seul, tu avances avec trois gestes, dans l’ordre :
          </p>
          <ol className='mt-3 border-t border-ij-border sm:mt-5'>
            {[
              { titre: 'Comprendre', detail: 'Tu commences par l’essentiel en 5 lignes, en haut de chaque fiche.' },
              { titre: 'Retenir', detail: 'Tu apprends par cœur, avec des rappels espacés.' },
              { titre: 'Rendre', detail: 'Tu t’entraînes à rédiger, avec des corrections.' },
            ].map((geste, i) => (
              <li
                key={geste.titre}
                data-home-reveal
                className='grid grid-cols-[3.25rem_1fr] items-baseline gap-x-3 border-b border-ij-border px-1.5 py-4 motion-safe:transition-colors hover:bg-ij-surface/60 sm:grid-cols-[6.875rem_1fr_1.2fr] sm:gap-x-7 sm:px-2.5 sm:py-7'
              >
                <span aria-hidden='true' className='font-ij-serif text-2xl font-semibold leading-none text-ij-accent sm:text-[1.9rem]'>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className='font-ij-serif text-xl font-semibold leading-tight sm:text-[1.7rem]'>{geste.titre}</span>
                <span className='col-start-2 mt-1 text-[15px] leading-relaxed text-ij-text-muted sm:col-start-auto sm:mt-0 sm:text-base'>
                  <strong className='font-semibold text-ij-text'>{geste.detail}</strong>
                </span>
              </li>
            ))}
          </ol>
          <p className='mt-1.5 text-sm leading-relaxed text-ij-text-muted'>
            <Link href='/methodologie' className={`font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}>
              Voir la méthodologie
            </Link>
            {' · '}
            <Link href='/a-propos' className={`font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}>
              Qui crée ce contenu ?
            </Link>
          </p>
        </section>
      ) : null}

      {resume ? (
        <details className='group mx-auto max-w-6xl px-4 sm:px-6'>
          <summary className='inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 py-2 text-sm font-semibold text-ij-accent [&::-webkit-details-marker]:hidden'>
            <span className='group-open:hidden'>Découvrir le programme et les tarifs</span>
            <span className='hidden group-open:inline'>Replier le programme et les tarifs</span>
            <span aria-hidden className='transition-transform group-open:rotate-180'>▾</span>
          </summary>
          {preuveSection}
          {tarifsSection}
        </details>
      ) : (
        <>
          {preuveSection}
          {tarifsSection}
        </>
      )}
    </div>
  );
}
