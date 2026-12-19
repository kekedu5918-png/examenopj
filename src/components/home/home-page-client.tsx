import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Search } from 'lucide-react';

/**
 * Page d'accueil — DA v2 « Produit de données » : modules denses et alignés,
 * recherche centrale réelle (GET /infractions?q=…), cartes blanches à bordure
 * fine, badges de statut, chiffres tabulaires, sans-serif compacte.
 * Composant serveur. Tous les compteurs et statuts sont réels ; aucun avis inventé.
 */

export type InfractionPreviewItem = {
  id: string;
  infraction: string;
  familleLabel: string;
};

export type HomePageClientProps = {
  catalogTotal: number;
  quizTotal: number;
  infractionPreview: InfractionPreviewItem[];
};

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ij-bg';
const focusRingDark =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-bg focus-visible:ring-offset-2 focus-visible:ring-offset-ij-primary';
const monoLabel = 'text-[11px] font-semibold uppercase tracking-[0.08em]';

function formatCount(value: number): string {
  return value.toLocaleString('fr-FR');
}

/** Les libellés du référentiel contiennent du gras markdown (**…**) : on l'affiche en texte net. */
function cleanInfractionLabel(label: string): string {
  return label.replace(/\*\*/g, '').trim();
}

function SectionHeader({
  eyebrow,
  title,
  intro,
  headingId,
  href,
  hrefLabel,
}: {
  number?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  headingId: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className='flex flex-wrap items-end justify-between gap-3'>
      <div className='min-w-0'>
        <p className={`${monoLabel} text-ij-accent`}>{eyebrow}</p>
        <h2 id={headingId} className='mt-1.5 text-2xl font-bold tracking-tight text-ij-text sm:text-3xl'>
          {title}
        </h2>
        {intro ? <p className='mt-1.5 max-w-2xl text-sm leading-relaxed text-ij-text-muted'>{intro}</p> : null}
      </div>
      {href ? (
        <Link
          href={href}
          className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-ij-border bg-ij-surface px-3.5 py-2 text-sm font-semibold text-ij-text motion-safe:transition-colors hover:border-ij-border-strong ${focusRing}`}
        >
          {hrefLabel ?? 'Tout voir'}
          <ArrowRight className='size-3.5' aria-hidden />
        </Link>
      ) : null}
    </div>
  );
}

export function HomePageClient({ catalogTotal, quizTotal, infractionPreview }: HomePageClientProps) {
  const counters = [
    { value: formatCount(catalogTotal), label: 'infractions au référentiel' },
    { value: formatCount(quizTotal), label: 'questions de quiz corrigées' },
    { value: '15', label: 'fascicules officiels SDCP' },
    { value: '3', label: 'épreuves détaillées' },
  ];

  const tools = [
    {
      name: 'Fiches infractions',
      detail: `Élément légal, matériel et moral, pièges de l’épreuve 1 — ${formatCount(catalogTotal)} infractions au référentiel.`,
      status: 'Disponible',
      href: '/infractions',
    },
    {
      name: 'Fondamentaux & procédure',
      detail:
        'Cadres d’enquête, contrôle d’identité, garde à vue, nullités : le socle de procédure pénale, fiche par fiche. 46 fiches en accès libre.',
      status: 'Disponible',
      href: '/fondamentaux',
    },
    {
      name: 'Quiz d’entraînement',
      detail: `${formatCount(quizTotal)} questions avec correction détaillée, pour vérifier ce qui est réellement acquis.`,
      status: 'Disponible',
      href: '/entrainement/quiz',
    },
    {
      name: 'Flashcards',
      detail: 'Répétition espacée sur les définitions, délais et qualifications à ne pas confondre le jour J.',
      status: 'Disponible',
      href: '/entrainement/flashcards',
    },
    {
      name: 'Atelier rédaction de PV',
      detail: 'Modèles de procès-verbaux et articulation de procédure, comme travaillés en formation présentielle.',
      status: 'Disponible',
      href: '/entrainement/redaction-pv',
    },
    {
      name: 'Enquêtes & cas pratiques',
      detail: '2 enquêtes complètes, de la saisine au rapport de synthèse, et 8 fiches thématiques associées.',
      status: '2 complètes + 8 fiches',
      href: '/enquetes',
    },
    {
      name: 'Examen blanc chronométré',
      detail: 'Sujets complets en conditions d’épreuve, avec grille de correction. En cours de préparation.',
      status: 'En préparation',
      href: '/entrainement',
    },
  ];

  const epreuves = [
    {
      number: 'Épreuve 1',
      title: 'DPG / DPS — qualification',
      meta: '3 h · coefficient 2',
      detail: 'Qualifier les infractions d’un cas pratique : élément légal, matériel, moral, causes d’irresponsabilité.',
      href: '/epreuves/epreuve-1',
    },
    {
      number: 'Épreuve 2',
      title: 'Procédure pénale & rédaction de PV',
      meta: '4 h · la plus technique',
      detail: 'Articulation de procédure, rédaction des procès-verbaux et rapport de synthèse, dans les formes.',
      href: '/epreuves/epreuve-2',
    },
    {
      number: 'Épreuve 3',
      title: 'Oral — mise en situation',
      meta: '40 min de préparation',
      detail: 'Devant un jury composé d’un magistrat et d’un commissaire : décider, justifier, tenir la posture d’OPJ.',
      href: '/epreuves/epreuve-3',
    },
  ];

  const steps = [
    {
      title: 'Comprendre le cadre',
      detail: 'Les 3 épreuves, leurs coefficients et le déroulé du jour J, avant d’ouvrir la première fiche.',
      href: '/epreuves',
      cta: 'Voir les épreuves',
    },
    {
      title: 'Apprendre le fond',
      detail: 'Fondamentaux et infractions alignés sur le programme officiel, dans un ordre qui suit la formation.',
      href: '/fondamentaux',
      cta: 'Ouvrir les fondamentaux',
    },
    {
      title: 'S’entraîner chaque jour',
      detail: 'Quiz corrigés et flashcards à répétition espacée, en sessions courtes compatibles avec les vacations.',
      href: '/entrainement/quiz',
      cta: 'Lancer un quiz',
    },
    {
      title: 'Rendre le jour J',
      detail: 'Enquêtes complètes, atelier PV et articulation : passer du savoir à la copie, puis à l’oral.',
      href: '/enquetes',
      cta: 'Lancer une enquête',
    },
  ];

  const plans = [
    {
      name: 'Gratuit',
      price: '0 €',
      period: 'pour démarrer',
      detail: 'Tester le rythme et la méthode, sans carte bancaire.',
      features: [
        '46 fiches fondamentaux en accès libre',
        '5 questions de quiz par jour',
        'Parcours guidé étape par étape',
        'Sans carte bancaire',
      ],
      cta: 'Créer mon accès gratuit',
      href: '/inscription',
      highlighted: false,
    },
    {
      name: 'Premium mensuel',
      price: '9,90 €',
      period: '/ mois',
      detail: 'Tout le programme, sans engagement de durée.',
      features: [
        'Tout le contenu — 15 thèmes du programme',
        '2 enquêtes complètes + 8 fiches thématiques',
        'Modèles de PV et articulation',
        'Quiz illimités + répétition espacée',
      ],
      cta: 'Voir les tarifs',
      href: '/pricing',
      highlighted: false,
    },
    {
      name: 'Pass session 2027',
      price: '49 €',
      period: 'accès jusqu’à l’examen',
      detail: 'Un seul paiement pour préparer la session 2027 jusqu’au jour J.',
      features: [
        'Tout le contenu Premium',
        'Quiz illimités + répétition espacée',
        'Accès maintenu jusqu’à l’examen 2027',
        'Mises à jour du programme incluses',
      ],
      cta: 'Voir les tarifs',
      href: '/pricing',
      highlighted: true,
    },
  ];

  return (
    <div className='bg-ij-bg font-ij-sans text-ij-text'>
      {/* ——— Hero ——— */}
      <section aria-labelledby='home-hero-title' className='mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6 md:pb-12 md:pt-10'>
        <div className='flex flex-wrap items-center gap-2'>
          <span className='stat-badge bg-ij-accent-soft text-ij-accent'>Session 2027</span>
          <span className='stat-badge border border-ij-border bg-ij-surface text-ij-text-muted'>Date officielle à paraître</span>
          <span className='stat-badge border border-ij-border bg-ij-surface text-ij-text-muted'>Programme SDCP</span>
        </div>

        <div className='mt-6 grid gap-6 lg:grid-cols-12'>
          <div className='lg:col-span-7'>
            <h1
              id='home-hero-title'
              className='text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]'
            >
              Préparer l’examen OPJ, <span className='text-ij-accent'>dans l’ordre.</span>
            </h1>
            <p className='mt-4 max-w-xl leading-relaxed text-ij-text-muted sm:text-lg'>
              Une méthode structurée, alignée sur le programme officiel SDCP, pour les candidats de la session 2027 :
              savoir quoi réviser, dans quel ordre, et comment le rendre le jour J — infractions, procédure, PV, oral.
            </p>
            <form action='/infractions' method='get' role='search' className='mt-6'>
              <label htmlFor='home-search' className='sr-only'>
                Rechercher une infraction dans le référentiel
              </label>
              <div className='flex items-center gap-2 rounded-xl border border-ij-border bg-ij-surface p-1.5 shadow-ij-soft focus-within:border-ij-accent'>
                <Search className='ml-2 size-5 shrink-0 text-ij-text-subtle' aria-hidden />
                <input
                  id='home-search'
                  name='q'
                  type='search'
                  placeholder={`Rechercher parmi ${formatCount(catalogTotal)} infractions…`}
                  className='min-h-11 min-w-0 flex-1 bg-transparent text-base text-ij-text outline-none placeholder:text-ij-text-subtle'
                />
                <button
                  type='submit'
                  className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg bg-ij-accent px-4 py-2.5 text-sm font-semibold text-white motion-safe:transition-opacity hover:opacity-90 ${focusRing}`}
                >
                  Rechercher
                </button>
              </div>
              <p className='mt-2 text-xs text-ij-text-subtle'>Ex. : escroquerie, garde à vue, vol avec violence…</p>
            </form>
            <div className='mt-5 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4'>
              <Link
                href='/inscription'
                className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-ij-primary px-7 py-3 text-base font-semibold text-white motion-safe:transition-opacity hover:opacity-90 sm:w-auto ${focusRing}`}
              >
                Commencer gratuitement
                <ArrowRight className='size-4' aria-hidden />
              </Link>
              <Link
                href='/pricing'
                className={`inline-flex min-h-12 items-center gap-1.5 rounded-xl border border-ij-border bg-ij-surface px-5 py-3 font-semibold text-ij-text motion-safe:transition-colors hover:border-ij-border-strong ${focusRing}`}
              >
                Voir les tarifs
                <ArrowRight className='size-3.5' aria-hidden />
              </Link>
            </div>
            <p className='mt-3 text-sm text-ij-text-muted'>Sans carte bancaire · Accès immédiat · puis 9,90 €/mois si vous passez Premium</p>
          </div>

          <div className='lg:col-span-5'>
            {/* Aperçu fidèle d'une fiche du référentiel — contenu réel vérifié dans
                src/data/recapitulatif-f01-p1.ts (« Le meurtre », art. 221-1 C.P.). */}
            <figure aria-labelledby='home-preview-label'>
              <figcaption id='home-preview-label' className={`${monoLabel} text-ij-text-muted`}>
                Aperçu d’une fiche — référentiel des infractions
              </figcaption>
              <div className='module-card mt-2 overflow-hidden'>
                <div className='module-head'>
                  <p className={`${monoLabel} text-ij-accent`}>Contre les personnes</p>
                  <p className='font-ij-mono text-xs tabular-nums text-ij-text-muted'>Art. 221-1 C.P.</p>
                </div>
                <div className='px-5 py-5'>
                  <p className='text-xl font-bold tracking-tight'>Le meurtre</p>
                  <dl className='mt-5 space-y-4'>
                    <div>
                      <dt className={`${monoLabel} text-ij-text-muted`}>Élément légal</dt>
                      <dd className='mt-1.5 leading-relaxed'>Art. 221-1 C.P.</dd>
                    </div>
                    <div>
                      <dt className={`${monoLabel} text-ij-text-muted`}>Élément matériel</dt>
                      <dd className='mt-1.5'>
                        <ul className='space-y-1.5 leading-relaxed'>
                          <li className='flex gap-2.5'><Check className='mt-1 size-4 shrink-0 text-ij-accent' aria-hidden />Un acte positif de violence</li>
                          <li className='flex gap-2.5'><Check className='mt-1 size-4 shrink-0 text-ij-accent' aria-hidden />Sur la personne d’autrui</li>
                          <li className='flex gap-2.5'><Check className='mt-1 size-4 shrink-0 text-ij-accent' aria-hidden />Un lien de causalité entre l’acte et le décès de la victime</li>
                        </ul>
                      </dd>
                    </div>
                    <div>
                      <dt className={`${monoLabel} text-ij-text-muted`}>Élément moral</dt>
                      <dd className='mt-1.5 leading-relaxed'>Une intention homicide</dd>
                    </div>
                  </dl>
                </div>
                <div className='border-t border-ij-border bg-ij-surface-2/60 px-5 py-1.5'>
                  <Link
                    href='/infractions'
                    className={`inline-flex min-h-11 items-center gap-2 font-semibold text-ij-text underline decoration-ij-border underline-offset-4 motion-safe:transition-colors hover:decoration-ij-accent ${focusRing}`}
                  >
                    Ouvrir le référentiel
                    <ArrowRight className='size-4' aria-hidden />
                  </Link>
                </div>
              </div>
            </figure>
            <aside className='module-card mt-4 px-5 py-4' aria-label='À propos de la plateforme'>
              <p className={`${monoLabel} text-ij-text-muted`}>Rédaction</p>
              <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>
                Rédigé par un gardien de la paix à Paris, en formation OPJ en présentiel : enquêtes, modèles de PV et
                fiches issus de la formation réelle. Plateforme indépendante, non affiliée à l’administration.
              </p>
            </aside>
          </div>
        </div>

        <dl className='mt-6 grid grid-cols-2 gap-3 md:grid-cols-4'>
          {counters.map((counter) => (
            <div key={counter.label} className='module-card px-4 py-4'>
              <dd className='text-3xl font-extrabold tabular-nums tracking-tight'>{counter.value}</dd>
              <dt className='mt-1 text-[13px] leading-snug text-ij-text-muted'>{counter.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ——— 01 · Programme & outils ——— */}
      <section aria-labelledby='home-outils-title' className='mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-10'>
        <SectionHeader
          number='01'
          eyebrow='Programme & outils'
          title='Tout le programme, outil par outil'
          intro='Chaque outil correspond à un geste de la préparation. Les statuts indiquent honnêtement ce qui est disponible aujourd’hui et ce qui arrive.'
          headingId='home-outils-title'
          href='/entrainement'
          hrefLabel='Tous les outils'
        />
        <ul className='mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
          {tools.map((tool, index) => (
            <li key={tool.name}>
              <Link
                href={tool.href}
                className={`group flex h-full min-h-11 flex-col rounded-xl border border-ij-border bg-ij-surface p-4 motion-safe:transition-colors hover:border-ij-border-strong ${focusRing}`}
              >
                <span className='flex items-center justify-between gap-3'>
                  <span className='font-mono text-xs font-semibold tabular-nums text-ij-text-subtle'>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`stat-badge ${
                      tool.status === 'En préparation'
                        ? 'bg-ij-surface-2 text-ij-text-muted'
                        : 'bg-ij-accent-soft text-ij-accent'
                    }`}
                  >
                    {tool.status}
                  </span>
                </span>
                <span className='mt-3 flex items-start justify-between gap-2 text-[15px] font-bold tracking-tight'>
                  {tool.name}
                  <ArrowUpRight className='size-4 shrink-0 text-ij-text-subtle motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5' aria-hidden />
                </span>
                <span className='mt-1.5 text-sm leading-relaxed text-ij-text-muted'>{tool.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ——— 02 · Les trois épreuves (bloc encre) ——— */}
      <section aria-labelledby='home-epreuves-title' className='mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-10'>
        <SectionHeader
          eyebrow='Les épreuves'
          title='Trois épreuves, trois gestes différents'
          headingId='home-epreuves-title'
          href='/epreuves'
          hrefLabel='Vue d’ensemble'
        />
          <div className='mt-5 grid gap-3 md:grid-cols-3'>
            {epreuves.map((epreuve) => (
              <article key={epreuve.number} className='module-card flex flex-col p-5'>
                <p><span className='stat-badge bg-ij-primary text-white'>{epreuve.number}</span></p>
                <h3 className='mt-3 text-lg font-bold leading-snug tracking-tight'>{epreuve.title}</h3>
                <p className='mt-1.5 font-mono text-[13px] font-semibold tabular-nums text-ij-accent'>{epreuve.meta}</p>
                <p className='mt-2 flex-1 text-sm leading-relaxed text-ij-text-muted'>{epreuve.detail}</p>
                <Link
                  href={epreuve.href}
                  aria-label={`Voir la méthode — ${epreuve.number} : ${epreuve.title}`}
                  className={`mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}
                >
                  Voir la méthode
                  <ArrowRight className='size-4' aria-hidden />
                </Link>
              </article>
            ))}
          </div>
      </section>

      {/* ——— 03 · Méthode ——— */}
      <section aria-labelledby='home-methode-title' className='mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-10'>
        <SectionHeader
          number='03'
          eyebrow='Méthode'
          title='Quatre étapes, une ligne claire'
          intro='Du cadre officiel à la copie du jour J, sans réviser au hasard entre les vacations.'
          headingId='home-methode-title'
        />
        <ol className='mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
          {steps.map((step, index) => (
            <li key={step.title} className='module-card flex flex-col p-4'>
              <p className='text-2xl font-extrabold tabular-nums text-ij-accent'>
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className='mt-2 text-[15px] font-bold tracking-tight'>{step.title}</h3>
              <p className='mt-1.5 flex-1 text-sm leading-relaxed text-ij-text-muted'>{step.detail}</p>
              <Link
                href={step.href}
                className={`mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}
              >
                {step.cta}
                <ArrowRight className='size-4' aria-hidden />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* ——— 04 · Aperçu du référentiel ——— */}
      <section aria-labelledby='home-referentiel-title' className='mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-10'>
        <SectionHeader
          number='04'
          eyebrow='Référentiel'
          title={`${formatCount(catalogTotal)} infractions à maîtriser pour l’épreuve 1`}
          intro='Chaque infraction : élément légal, matériel et moral, et les pièges de l’examen. Aperçu du référentiel complet.'
          headingId='home-referentiel-title'
          href='/infractions'
          hrefLabel='Tout le référentiel'
        />
        {infractionPreview.length > 0 ? (
          <ul className='module-card mt-5 grid overflow-hidden lg:grid-cols-2'>
            {infractionPreview.map((item) => (
              <li key={item.id} className='border-b border-ij-border lg:odd:border-r'>
                <Link
                  href='/infractions'
                  aria-label={`${cleanInfractionLabel(item.infraction)} — ouvrir le référentiel des infractions`}
                  className={`group flex min-h-11 items-center justify-between gap-4 px-4 py-3 motion-safe:transition-colors hover:bg-ij-surface-2/60 ${focusRing}`}
                >
                  <span className='min-w-0'>
                    <span className='block text-sm font-semibold leading-snug'>{cleanInfractionLabel(item.infraction)}</span>
                    <span className={`${monoLabel} mt-1 block text-ij-text-muted`}>{item.familleLabel}</span>
                  </span>
                  <ArrowUpRight
                    className='size-4 shrink-0 self-center text-ij-text-muted motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5'
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
        <div className='mt-4'>
          <Link
            href='/infractions'
            className={`inline-flex min-h-12 items-center gap-2 rounded-xl border border-ij-border bg-ij-surface px-6 py-3 font-semibold motion-safe:transition-colors hover:border-ij-border-strong ${focusRing}`}
          >
            Voir les {formatCount(catalogTotal)} infractions
            <ArrowRight className='size-4' aria-hidden />
          </Link>
        </div>
      </section>

      {/* ——— 05 · Tarifs ——— */}
      <section aria-labelledby='home-tarifs-title' className='mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-10'>
        <SectionHeader
          number='05'
          eyebrow='Tarifs'
          title='Commencer gratuitement, passer Premium quand c’est utile'
          intro='Accès gratuit pour démarrer. Premium pour aller au bout, au mois ou en pass session 2027.'
          headingId='home-tarifs-title'
          href='/pricing'
          hrefLabel='Détail des tarifs'
        />
        <div className='mt-5 grid gap-3 md:grid-cols-3'>
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-xl border bg-ij-surface p-5 ${
                plan.highlighted ? 'border-2 border-ij-accent' : 'border-ij-border'
              }`}
            >
              <div className='flex items-baseline justify-between gap-3'>
                <h3 className={`${monoLabel} ${plan.highlighted ? 'text-ij-accent' : 'text-ij-text-muted'}`}>{plan.name}</h3>
                {plan.highlighted ? <span className='stat-badge bg-ij-accent text-white'>Recommandé</span> : null}
              </div>
              <p className='mt-4 text-4xl font-extrabold tabular-nums tracking-tight'>
                {plan.price}
                <span className='ml-2 align-middle font-ij-sans text-sm font-normal text-ij-text-muted'>{plan.period}</span>
              </p>
              <p className='mt-3 leading-relaxed text-ij-text-muted'>{plan.detail}</p>
              <ul className='mt-6 flex-1 space-y-3 border-t border-ij-border pt-6' aria-label={`Contenu de l’offre ${plan.name}`}>
                {plan.features.map((feature) => (
                  <li key={feature} className='flex items-start gap-2.5 leading-relaxed text-ij-text-muted'>
                    <Check className='mt-1 size-4 shrink-0 text-ij-accent' aria-hidden />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.href}
                aria-label={`${plan.cta} — offre ${plan.name}`}
                className={`mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold ${
                  plan.highlighted
                    ? 'bg-ij-accent text-white motion-safe:transition-opacity hover:opacity-90'
                    : 'border border-ij-border bg-ij-surface text-ij-text motion-safe:transition-colors hover:border-ij-border-strong'
                } ${focusRing}`}
              >
                {plan.cta}
                <ArrowRight className='size-4' aria-hidden />
              </Link>
            </article>
          ))}
        </div>
        <p className='mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ij-text-muted'>
          <span>Paiement par carte bancaire via Stripe (PCI DSS).</span>
          <Link
            href='/cgv'
            className={`inline-flex min-h-11 items-center font-medium text-ij-accent underline underline-offset-4 ${focusRing}`}
          >
            Modalités de rétractation — CGV
          </Link>
        </p>
      </section>

      {/* ——— Appel final + mention d’indépendance ——— */}
      <section aria-labelledby='home-final-title' className='mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-10'>
        <div className='mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-10'>
          <p><span className='stat-badge bg-white/10 text-white'>Session 2027 — date officielle à paraître</span></p>
          <h2
            id='home-final-title'
            className='mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl'
          >
            Le temps de préparation commence avant l’annonce officielle.
          </h2>
          <p className='mt-3 max-w-2xl leading-relaxed text-white/80 sm:text-lg'>
            Créez un accès gratuit, parcourez les fondamentaux et lancez un premier quiz : la méthode se juge en la
            pratiquant.
          </p>
          <div className='mt-9 flex flex-col gap-3 sm:flex-row sm:items-center'>
            <Link
              href='/inscription'
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ij-accent px-7 py-3 text-base font-semibold text-white motion-safe:transition-opacity hover:opacity-90 ${focusRingDark}`}
            >
              Commencer gratuitement
              <ArrowRight className='size-4' aria-hidden />
            </Link>
            <Link
              href='/pricing'
              className={`inline-flex min-h-12 items-center gap-1.5 rounded-xl border border-white/25 px-5 py-3 font-semibold text-white motion-safe:transition-colors hover:bg-white/10 ${focusRingDark}`}
            >
              Voir les tarifs
              <ArrowRight className='size-3.5' aria-hidden />
            </Link>
          </div>
          <p className='mt-10 border-t border-white/20 pt-5 text-sm leading-relaxed text-white/70'>
            ExamenOPJ est une plateforme indépendante, rédigée par un gardien de la paix en formation OPJ à Paris. Elle
            n’est affiliée ni à la Police nationale, ni à l’administration, et ne remplace ni la formation officielle ni
            les textes de référence publiés sur Légifrance.
          </p>
        </div>
      </section>

      {/* Espace réservé à la barre CTA mobile fixe (FAQ et pied de page suivent ce composant). */}
      <div aria-hidden className='h-[4.75rem] md:hidden' />
      {/* Barre CTA mobile — page publique uniquement ; z-40, sous l’en-tête (z-[1000])
          et sa navigation mobile (z-[1001]/[1002]). La nav basse du compte connecté
          (NEXT_PUBLIC_ACCOUNT_BOTTOM_NAV) ne concerne que /dashboard. */}
      <div
        role='region'
        aria-label='Commencer gratuitement'
        className='fixed inset-x-0 bottom-0 z-40 border-t border-ij-border bg-ij-bg/95 px-4 pt-3 backdrop-blur md:hidden'
        style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      >
        <div className='mx-auto flex max-w-xl items-center gap-4'>
          <p className='shrink-0 text-sm leading-tight text-ij-text-muted'>
            Gratuit
            <span className='block tabular-nums'>puis 9,90 €/mois</span>
          </p>
          <Link
            href='/inscription'
            aria-label='Commencer gratuitement, puis 9,90 € par mois en Premium'
            className={`inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-ij-accent px-5 py-3 font-semibold text-white motion-safe:transition-opacity hover:opacity-90 ${focusRing}`}
          >
            Commencer gratuitement
            <ArrowRight className='size-4' aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
