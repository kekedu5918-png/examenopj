import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Search } from 'lucide-react';

import {
  OFFRE_ESSAI_LABEL,
  OFFRE_GRATUIT_FEATURES,
  OFFRE_PASS_FEATURES,
  OFFRE_PREMIUM_FEATURES,
} from '@/constants/offre';

/**
 * Page d'accueil — direction H : fond #f7f7f5, cartes blanches, serif Georgia
 * pour les titres, vert bouteille discret. Mission / indice / chemin /
 * révisions dues sont présentés en aperçu honnête : aucun chiffre personnel
 * inventé, les compteurs affichés sont ceux du catalogue réel.
 * Composant serveur.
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
    { value: '15', label: 'thèmes du programme officiel' },
    { value: '3', label: 'épreuves détaillées' },
  ];

  const tools = [
    {
      name: 'Fiches infractions',
      detail: `Élément légal, matériel et moral, pièges de l’épreuve 1 — ${formatCount(catalogTotal)} infractions au référentiel, mode Par cœur mot pour mot inclus.`,
      status: 'Accès libre',
      href: '/infractions',
    },
    {
      name: 'Fondamentaux & procédure',
      detail:
        'Cadres d’enquête, contrôle d’identité, garde à vue, nullités : le socle de procédure pénale, fiche par fiche. 46 fiches en accès libre.',
      status: 'Accès libre',
      href: '/fondamentaux',
    },
    {
      name: 'Quiz d’entraînement',
      detail: `${formatCount(quizTotal)} questions avec correction détaillée, pour vérifier ce qui est réellement acquis. 5 questions par jour en gratuit, illimité en Premium.`,
      status: '5 / jour gratuit',
      href: '/entrainement/quiz',
    },
    {
      name: 'Flashcards',
      detail: 'Répétition espacée sur les définitions, délais et qualifications à ne pas confondre le jour J. 5 cartes par jour en gratuit, illimité en Premium.',
      status: '5 / jour gratuit',
      href: '/entrainement/flashcards',
    },
    {
      name: 'Atelier rédaction de PV',
      detail: 'Modèles de procès-verbaux, articulation de procédure et correction, comme travaillés en formation présentielle.',
      status: 'Premium',
      href: '/entrainement/redaction-pv',
    },
    {
      name: 'Enquêtes & cas pratiques',
      detail: 'Alpha gratuite avec documents corrigés ; en Premium, Bravo corrigée et 8 scénarios d’entraînement guidés acte par acte (PV attendus, pièges, corrigé).',
      status: 'Alpha gratuit · Premium',
      href: '/enquetes',
    },
    {
      name: 'Examen blanc chronométré',
      detail: 'Trois sujets fictifs au format des épreuves, minuteur, grille sur 20 et corrigé type.',
      status: 'Premium',
      href: '/entrainement/examen-blanc',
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
      detail: 'Le socle complet en accès libre, sans carte bancaire.',
      features: [...OFFRE_GRATUIT_FEATURES],
      cta: 'Créer mon accès gratuit',
      href: '/inscription',
      highlighted: false,
    },
    {
      name: 'Premium mensuel',
      price: '4,99 €',
      period: '/ mois',
      detail: 'Les ateliers et l’illimité, sans engagement de durée.',
      features: [...OFFRE_PREMIUM_FEATURES],
      cta: 'Voir les tarifs',
      href: '/pricing',
      highlighted: false,
    },
    {
      name: 'Pass annuel',
      price: '30 €',
      period: '12 mois d’accès',
      detail: 'Un seul paiement, 12 mois pour préparer les examens du 8 janvier et de juin 2027.',
      features: [...OFFRE_PASS_FEATURES],
      cta: 'Voir les tarifs',
      href: '/pricing',
      highlighted: true,
    },
  ];

  return (
    <div className='bg-ij-bg font-ij-sans text-ij-text'>
      {/* ——— Hero ——— */}
      <section aria-labelledby='home-hero-title' className='mx-auto max-w-6xl px-4 pb-10 pt-4 sm:px-6 sm:pt-6 md:pb-12 md:pt-10'>
        <div className='flex flex-nowrap items-center gap-2 overflow-hidden sm:flex-wrap'>
          <span className='stat-badge hidden bg-ij-accent-soft text-ij-accent sm:inline-flex'>Session 2027</span>
          <span className='stat-badge border border-ij-border bg-ij-surface text-ij-text-muted'>Examens 8 janvier et juin 2027</span>
          <span className='stat-badge hidden border border-ij-border bg-ij-surface text-ij-text-muted sm:inline-flex'>Programme</span>
        </div>

        <div className='mt-4 grid gap-6 sm:mt-6 lg:grid-cols-12'>
          <div className='lg:col-span-7'>
            <h1
              id='home-hero-title'
              className='text-[1.85rem] font-bold leading-[1.05] tracking-tight sm:text-5xl sm:leading-[1.08] lg:text-[3.4rem]'
            >
              Préparer l’examen OPJ, dans l’ordre.
              <span className='mt-1 block sm:mt-2'>Douze minutes suffisent, entre deux vacations.</span>
            </h1>
            <p className='mt-3 max-w-xl text-sm leading-[1.45] text-ij-text-muted sm:mt-4 sm:text-lg sm:leading-relaxed'>
              Une méthode structurée, alignée sur le programme officiel, pour les candidats de la session 2027 :
              savoir quoi réviser, dans quel ordre, et comment le rendre le jour J — infractions, procédure, PV, oral.
            </p>
            {/* CTA avant la recherche (ordre DOM = ordre visuel) : en première
                visite mobile, « Commencer gratuitement » doit rester visible
                au-dessus de la bannière cookies + barre flottante. */}
            <div className='mt-3.5 flex items-stretch gap-2 sm:mt-5 sm:items-center sm:gap-4'>
              <Link
                href='/inscription'
                className={`inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-ij-primary px-4 py-3 text-base sm:flex-none sm:px-7 font-semibold text-white motion-safe:transition-opacity hover:opacity-90 sm:w-auto ${focusRing}`}
              >
                Commencer gratuitement
                <ArrowRight className='size-4' aria-hidden />
              </Link>
              <Link
                href='/pricing'
                className={`inline-flex min-h-12 shrink-0 items-center gap-1.5 rounded-xl border border-ij-border bg-ij-surface px-4 py-3 sm:px-5 font-semibold text-ij-text motion-safe:transition-colors hover:border-ij-border-strong ${focusRing}`}
              >
                Voir les tarifs
                <ArrowRight className='size-3.5' aria-hidden />
              </Link>
            </div>
            <p className='mt-2.5 text-sm text-ij-text-muted sm:mt-3'>
              {OFFRE_ESSAI_LABEL} · puis gratuit, ou Premium à 4,99 €/mois
            </p>
            <form action='/recherche' method='get' role='search' className='mt-5 sm:mt-6'>
              <label htmlFor='home-search' className='sr-only'>
                Rechercher une infraction ou une fiche fondamentaux
              </label>
              <div className='flex items-center gap-2 rounded-xl border border-ij-border bg-ij-surface p-1.5 shadow-ij-soft focus-within:border-ij-accent'>
                <Search className='ml-2 size-5 shrink-0 text-ij-text-subtle' aria-hidden />
                <input
                  id='home-search'
                  name='q'
                  type='search'
                  placeholder={`Rechercher : ${formatCount(catalogTotal)} infractions, 46 fiches…`}
                  className='min-h-11 min-w-0 flex-1 bg-transparent text-base text-ij-text outline-none placeholder:text-ij-text-subtle'
                />
                <button
                  type='submit'
                  className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg bg-ij-accent px-4 py-2.5 text-sm font-semibold text-white motion-safe:transition-opacity hover:opacity-90 ${focusRing}`}
                >
                  Rechercher
                </button>
              </div>
              <p className='mt-2 text-xs text-ij-text-subtle'>
                Ex. :{' '}
                <Link href='/recherche?q=escroquerie' className='inline-block px-0.5 py-1.5 underline underline-offset-2 hover:text-ij-text'>
                  escroquerie
                </Link>
                ,{' '}
                <Link
                  href='/recherche?q=garde%20%C3%A0%20vue'
                  className='inline-block px-0.5 py-1.5 underline underline-offset-2 hover:text-ij-text'
                >
                  garde à vue
                </Link>
                ,{' '}
                <Link
                  href='/recherche?q=vol%20avec%20violence'
                  className='inline-block px-0.5 py-1.5 underline underline-offset-2 hover:text-ij-text'
                >
                  vol avec violence
                </Link>
                …
              </p>
            </form>
          </div>

          <div className='lg:col-span-5'>
            <section className='h-card h-rise p-5 sm:p-6' aria-labelledby='home-mission-title'>
              <p className='h-eyebrow'>Mission du jour · environ 12 min</p>
              <h2 id='home-mission-title' className='mt-2 text-2xl font-bold tracking-tight'>
                Trois gestes, puis c’est terminé
              </h2>
              <ol className='mt-4 divide-y divide-ij-border'>
                {[
                  { titre: 'Quiz du thème', detail: '5 questions corrigées, ciblées sur votre point faible du moment.', href: '/entrainement/quiz' },
                  { titre: 'Cartes à échéance', detail: 'Les définitions et délais que la répétition espacée fait revenir aujourd’hui.', href: '/entrainement/flashcards' },
                  { titre: 'Par cœur : une définition', detail: 'Rappel actif mot pour mot, comme l’exige l’épreuve 1.', href: '/infractions' },
                ].map((item, i) => (
                  <li key={item.titre}>
                    <Link href={item.href} className={`group flex min-h-11 items-center gap-3.5 py-3.5 ${focusRing} rounded-lg`}>
                      <span className='flex size-8 shrink-0 items-center justify-center rounded-full border border-ij-border font-ij-serif text-sm font-bold text-ij-accent' aria-hidden>
                        {i + 1}
                      </span>
                      <span className='min-w-0 flex-1'>
                        <span className='block font-semibold leading-snug'>{item.titre}</span>
                        <span className='mt-0.5 block text-sm leading-snug text-ij-text-muted'>{item.detail}</span>
                      </span>
                      <ArrowRight className='size-4 shrink-0 text-ij-text-subtle transition-transform motion-safe:group-hover:translate-x-0.5' aria-hidden />
                    </Link>
                  </li>
                ))}
              </ol>
              <Link
                href='/inscription'
                className={`mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ij-accent px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90 ${focusRing}`}
              >
                Commencer ma mission
                <ArrowRight className='size-4' aria-hidden />
              </Link>
              <p className='mt-3 text-center text-[13px] text-ij-text-muted'>
                Aperçu : votre mission réelle se compose après inscription, depuis vos résultats.
              </p>
            </section>
            {/* Aperçu fidèle d'une fiche du référentiel — contenu réel vérifié dans
                src/data/recapitulatif-f01-p1.ts (« Le meurtre », art. 221-1 C.P.). */}
            <figure aria-labelledby='home-preview-label' className='mt-4'>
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
              <dd className='font-ij-serif text-3xl font-bold tabular-nums tracking-tight'>{counter.value}</dd>
              <dt className='mt-1 text-[13px] leading-snug text-ij-text-muted'>{counter.label}</dt>
            </div>
          ))}
        </dl>

        <div className='mt-4 grid gap-4 lg:grid-cols-3'>
          <section className='h-card p-5 sm:p-6' aria-labelledby='home-indice-title'>
            <p className='h-eyebrow'>Indice de préparation</p>
            <h2 id='home-indice-title' className='mt-2 text-xl font-bold tracking-tight'>Où vous en êtes, sans flou</h2>
            <ul className='mt-4 space-y-3 text-sm leading-relaxed text-ij-text-muted'>
              <li><strong className='text-ij-text'>Quiz par thème</strong> — vos scores réels sur {formatCount(quizTotal)} questions corrigées.</li>
              <li><strong className='text-ij-text'>Cartes ancrées</strong> — ce que la répétition espacée a consolidé.</li>
              <li><strong className='text-ij-text'>Définitions maîtrisées</strong> — sur les {formatCount(catalogTotal)} infractions du référentiel.</li>
            </ul>
            <p className='mt-4 border-t border-ij-border pt-3 text-[13px] leading-relaxed text-ij-text-muted'>
              Calculé depuis vos résultats réels après inscription. Ce n’est pas une probabilité de réussite :
              la rédaction n’est pas mesurée.
            </p>
          </section>

          <section className='h-card p-5 sm:p-6' aria-labelledby='home-revisions-title'>
            <p className='h-eyebrow'>Révisions dues</p>
            <h2 id='home-revisions-title' className='mt-2 text-xl font-bold tracking-tight'>Ce qui arrive à échéance, chaque jour</h2>
            <p className='mt-3 text-sm leading-relaxed text-ij-text-muted'>
              Les flashcards reviennent au moment où vous alliez les oublier. Les traiter à temps, c’est ce qui
              ancre la mémoire entre les vacations — 5 cartes par jour en gratuit, illimité en Premium.
            </p>
            <Link href='/entrainement/flashcards' className={`mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-ij-border bg-ij-surface px-4 py-2.5 text-sm font-semibold transition-colors hover:border-ij-border-strong ${focusRing}`}>
              Réviser mes cartes
              <ArrowRight className='size-4' aria-hidden />
            </Link>
          </section>

          <section className='h-card p-5 sm:p-6' aria-labelledby='home-chemin-title'>
            <p className='h-eyebrow'>Votre chemin vers le jour J</p>
            <h2 id='home-chemin-title' className='mt-2 text-xl font-bold tracking-tight'>Quatre étapes, une ligne claire</h2>
            <ol className='mt-4 space-y-1'>
              {steps.map((step, index) => (
                <li key={step.title}>
                  <Link href={step.href} className={`group flex min-h-11 items-center gap-3 rounded-lg py-2 ${focusRing}`}>
                    <span className='flex size-7 shrink-0 items-center justify-center rounded-full bg-ij-accent-soft font-ij-serif text-[13px] font-bold text-ij-accent' aria-hidden>
                      {index + 1}
                    </span>
                    <span className='min-w-0 flex-1'>
                      <span className='block text-sm font-semibold leading-snug'>{step.title}</span>
                      <span className='block text-[13px] leading-snug text-ij-text-muted'>{step.detail}</span>
                    </span>
                    <ArrowRight className='size-4 shrink-0 text-ij-text-subtle transition-transform motion-safe:group-hover:translate-x-0.5' aria-hidden />
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        </div>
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
          intro={`Fondamentaux, infractions et mode Par cœur sont en accès libre. ${OFFRE_ESSAI_LABEL}. Premium ajoute les ateliers PV et rapport, les enquêtes d’entraînement et l’illimité.`}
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
              <p className='mt-4 font-ij-serif text-4xl font-bold tabular-nums tracking-tight'>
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
        <div className='h-card px-6 py-8 sm:px-10 md:py-12'>
          <p><span className='stat-badge bg-ij-accent-soft text-ij-accent'>Examens 2027 — 8 janvier et juin</span></p>
          <h2
            id='home-final-title'
            className='mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl'
          >
            Le temps de préparation commence avant l’annonce officielle.
          </h2>
          <p className='mt-3 max-w-2xl leading-relaxed text-ij-text-muted sm:text-lg'>
            Créez un accès gratuit : {OFFRE_ESSAI_LABEL.charAt(0).toLowerCase() + OFFRE_ESSAI_LABEL.slice(1)}, puis
            fondamentaux, infractions et mode Par cœur restent en accès libre. La méthode se juge en la pratiquant.
          </p>
          <div className='mt-9 flex flex-col gap-3 sm:flex-row sm:items-center'>
            <Link
              href='/inscription'
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ij-accent px-7 py-3 text-base font-semibold text-white motion-safe:transition-opacity hover:opacity-90 ${focusRing}`}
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
          <p className='mt-10 border-t border-ij-border pt-5 text-sm leading-relaxed text-ij-text-muted'>
            ExamenOPJ est une plateforme indépendante, rédigée par un gardien de la paix en formation OPJ à Paris. Elle
            n’est affiliée ni à la Police nationale, ni à l’administration, et ne remplace ni la formation officielle ni
            les textes de référence publiés sur Légifrance.
          </p>
        </div>
      </section>

    </div>
  );
}
