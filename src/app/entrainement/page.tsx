import type { Metadata } from 'next';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import {
  BarChart3,
  BookOpen,
  ClipboardList,
  FileText,
  Layers2,
  Mic,
  PenLine,
  Route,
  Sparkles,
  Target,
  Timer,
} from 'lucide-react';
import type { ReactNode } from 'react';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { EXAM_SHORT_LABEL, type ExamNumber } from '@/data/exam-competency-map';
import { cn } from '@/utils/cn';
import { openGraphForPage } from '@/utils/seo-metadata';

// Contenu public identique pour tous les visiteurs (aucune lecture de
// session ni de droit d'accès côté serveur sur cette page ; le chrome
// personnalisé est isolé derrière Suspense dans le layout) : ISR 1 h.
export const revalidate = 3600;
type CardExamFocus = ExamNumber | 'transversal';

const entTitle = 'Entraînement — Examen OPJ';
const entDescription =
  'Tous tes outils d’entraînement, classés par épreuve : l’écrit 1 (droit pénal), l’écrit 2 (procédure), l’oral — plus ce qui sert aux trois, comme le parcours et l’examen blanc.';

export const metadata: Metadata = {
  title: entTitle,
  description: entDescription,
  // Atterrissage indexable malgré le layout noindex des outils d'entraînement.
  robots: { index: true, follow: true },
  alternates: { canonical: '/entrainement' },
  ...openGraphForPage('/entrainement', entTitle, entDescription),
};

const iconClass = 'size-6 shrink-0 text-ij-accent';
const stroke = 1.75;

type HubCard = {
  href: string;
  Icon: LucideIcon;
  title: string;
  desc: string;
  badge: string | null;
  badgeClass?: string;
  exam: CardExamFocus;
  /** Durée indicative d’une session, affichée sur la carte. */
  duration: string;
};

function ExamTag({ n }: { n: CardExamFocus }) {
  if (n === 'transversal') {
    return (
      <span className='rounded-full border border-ij-accent/35 bg-ij-accent-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ij-accent'>
        E1–E3
      </span>
    );
  }
  const cls =
    n === 1 ? 'border-ij-danger/35 bg-white text-ij-danger' : n === 2 ? 'border-ij-warning/35 bg-white text-ij-warning' : 'border-ij-accent/35 bg-ij-accent-soft text-ij-accent';
  return (
    <span className={cn('rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide', cls)}>E{n}</span>
  );
}

const cardsE1: HubCard[] = [
  {
    href: '/entrainement/quiz',
    Icon: Target,
    title: 'Quiz',
    desc: 'QCM par thème : droit pénal, procédure, ou tout mélangé. Corrigés aussitôt.',
    badge: 'Banque de questions',
    badgeClass: 'bg-white text-ij-danger',
    exam: 1,
    duration: '≈ 5 min',
  },
  {
    href: '/entrainement/flashcards',
    Icon: Layers2,
    title: 'Flashcards',
    desc: 'Les éléments constitutifs des infractions : tu les récites de mémoire, au lieu de les relire.',
    badge: '168 infractions',
    badgeClass: 'bg-white text-ij-danger',
    exam: 1,
    duration: '≈ 5 min',
  },
  {
    href: '/entrainement/recapitulatif',
    Icon: BarChart3,
    title: 'Tableau récapitulatif',
    desc: 'Toutes les infractions côte à côte : élément légal, matériel, moral. Pratique pour comparer deux infractions voisines avant de te lancer sur un sujet.',
    badge: null,
    exam: 1,
    duration: '≈ 10 min',
  },
];

const cardsE2: HubCard[] = [
  {
    href: '/entrainement/articulation',
    Icon: ClipboardList,
    title: 'Articulation de procédure',
    desc: 'Tu enchaînes les cartouches d’une enquête, dans l’ordre, sans en oublier une.',
    badge: 'Cartouches',
    badgeClass: 'bg-white text-ij-warning',
    exam: 2,
    duration: '≈ 15 min',
  },
  {
    href: '/entrainement/redaction-pv',
    Icon: PenLine,
    title: 'Atelier rédaction PV',
    desc: 'Tu rédiges un PV dans les formes, mentions obligatoires comprises. La correction IA est en Premium.',
    badge: 'IA',
    badgeClass: 'bg-ij-accent-soft text-ij-accent',
    exam: 2,
    duration: '≈ 20 min',
  },
  {
    href: '/enquetes',
    Icon: FileText,
    title: 'Enquêtes type examen OPJ',
    desc: 'Des dossiers complets : sujet, articulation, PV. C’est le format de l’épreuve 2.',
    badge: null,
    exam: 2,
    duration: '≈ 30 min',
  },
  {
    href: '/entrainement/rapport-synthese',
    Icon: FileText,
    title: 'Rapport de synthèse',
    desc: 'Tu synthétises un dossier pour le parquet : les faits, l’enquête, ta conclusion — le tout au minuteur.',
    badge: 'IA',
    badgeClass: 'bg-ij-accent-soft text-ij-accent',
    exam: 2,
    duration: '≈ 25 min',
  },
];

const cardsE3: HubCard[] = [
  {
    href: '/epreuves/epreuve-3',
    Icon: Mic,
    title: 'Méthode Épreuve 3',
    desc: 'Le compte rendu au magistrat : la trame en 3 temps, l’aide-mémoire en 5 blocs, et les questions qui reviennent.',
    badge: null,
    exam: 3,
    duration: '≈ 10 min',
  },
  {
    href: '/infractions',
    Icon: BookOpen,
    title: 'Référentiel infractions',
    desc: 'La qualification exacte, avec l’article à l’appui : c’est ce que le jury te demandera après ton exposé.',
    badge: null,
    exam: 3,
    duration: '≈ 10 min',
  },
];

const cardsTransversal: HubCard[] = [
  {
    href: '/entrainement/examen-blanc',
    Icon: Timer,
    title: 'Examen blanc chronométré',
    desc: 'Deux jeux de sujets fictifs, au minuteur, copie sauvegardée. Corrigé seulement après soumission (Premium).',
    badge: 'Premium',
    badgeClass: 'bg-white text-ij-warning',
    exam: 'transversal',
    duration: '3 h + 4 h + oral',
  },
  {
    href: '/entrainement/parcours/cadres-enquetes',
    Icon: Route,
    title: 'Parcours cadres d’enquête',
    desc: 'Flagrance, garde à vue, préliminaire : des leçons courtes, des QCM, et une synthèse à débloquer avec ton compte.',
    badge: 'Parcours',
    badgeClass: 'bg-white text-ij-warning',
    exam: 'transversal',
    duration: '≈ 10 min par leçon',
  },
  {
    href: '/epreuves',
    Icon: Sparkles,
    title: 'Les 3 épreuves',
    desc: 'Pour chaque épreuve : la durée, le coefficient et ce qui est noté.',
    badge: null,
    exam: 'transversal',
    duration: '≈ 5 min',
  },
  {
    href: '/fondamentaux',
    Icon: BookOpen,
    title: 'Fondamentaux',
    desc: '46 fiches de procédure : cadres, garde à vue, perquisitions — l’essentiel en 5 lignes, le détail dessous.',
    badge: null,
    exam: 'transversal',
    duration: '≈ 10 min par fiche',
  },
];

function CardGrid({ items }: { items: HubCard[] }) {
  return (
    <div className='grid gap-3 sm:gap-4 md:grid-cols-2'>
      {items.map((c) => {
        const { Icon } = c;
        return (
          <Link
            key={c.href}
            href={c.href}
            className='group block focus:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
          >
            <GlassCard padding='p-4' radius='3xl' topGlow className='h-full transition hover:border-ij-accent/25'>
              <div className='flex items-start justify-between gap-3'>
                <Icon className={iconClass} strokeWidth={stroke} aria-hidden />
                <div className='flex shrink-0 flex-wrap items-center justify-end gap-1'>
                  <ExamTag n={c.exam} />
                  {c.badge ? (
                    <span className={cn('rounded-full px-2.5 py-0.5 text-[10px] font-semibold', c.badgeClass)}>{c.badge}</span>
                  ) : null}
                </div>
              </div>
              <h3 className='mt-2 font-sans text-lg font-extrabold tracking-tight text-ij-text'>{c.title}</h3>
              <p className='mt-1 text-sm leading-snug text-ij-text-subtle'>{c.desc}</p>
              <p className='mt-2.5 flex items-baseline justify-between gap-3'>
                <span className='text-sm font-semibold text-ij-accent'>Ouvrir →</span>
                <span className='text-xs font-medium tabular-nums text-ij-text-subtle'>{c.duration}</span>
              </p>
            </GlassCard>
          </Link>
        );
      })}
    </div>
  );
}

function SectionBlock({
  examNum,
  title,
  subtitle,
  children,
}: {
  examNum: ExamNumber;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <section className='scroll-mt-24' aria-labelledby={`ent-${examNum}`}>
      <div className='mb-3 flex flex-wrap items-baseline gap-3'>
        <ExamTag n={examNum} />
        <h2 id={`ent-${examNum}`} className='[font-family:Georgia,serif] text-xl font-extrabold tracking-tight text-ij-text md:text-2xl'>
          {title}
        </h2>
      </div>
      <p className='mb-4 max-w-3xl text-sm text-ij-text-subtle'>{subtitle}</p>
      {children}
    </section>
  );
}

export default function EntrainementHubPage() {
  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.entrainement} pad='default'>
      <SectionTitle
        badge='RÉVISION'
        badgeClassName='text-ij-accent'
        title='Entraînement'
        titleAs='h1'
        titleGradient
        size='display'
        subtitle='Classés par épreuve. Tu débutes ? Fais la session « Commence ici », puis choisis ton épreuve.'
        className='mb-8'
      />

      <section className='mb-10 rounded-2xl border border-ij-accent/30 bg-ij-surface p-4 shadow-ij-card sm:p-5' aria-labelledby='ent-commence-ici'>
        <h2 id='ent-commence-ici' className='[font-family:Georgia,serif] text-xl font-extrabold tracking-tight text-ij-text'>
          Commence ici
        </h2>
        <p className='mt-1 text-sm text-ij-text-subtle'>
          Une première session complète, une vingtaine de minutes, dans cet ordre :
        </p>
        <ol className='mt-3 grid gap-2 md:grid-cols-3'>
          {[
            { href: '/entrainement/quiz', label: '1. Quiz du jour', detail: '5 questions corrigées, pour voir où tu en es.', duration: '≈ 5 min' },
            { href: '/fondamentaux', label: '2. Une fiche', detail: 'L’essentiel en 5 lignes, puis le détail si besoin.', duration: '≈ 10 min' },
            { href: '/entrainement/flashcards', label: '3. Cartes', detail: 'Quelques définitions, à restituer de mémoire.', duration: '≈ 5 min' },
          ].map((step) => (
            <li key={step.href}>
              <Link
                href={step.href}
                className='block h-full rounded-xl border border-ij-border bg-ij-bg px-3 py-2.5 transition hover:border-ij-accent/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
              >
                <span className='flex items-baseline justify-between gap-2'>
                  <span className='font-semibold text-ij-text'>{step.label}</span>
                  <span className='text-xs font-medium tabular-nums text-ij-text-subtle'>{step.duration}</span>
                </span>
                <span className='mt-0.5 block text-[13px] leading-snug text-ij-text-subtle'>{step.detail}</span>
              </Link>
            </li>
          ))}
        </ol>
        <p className='mt-3 border-t border-ij-border pt-2.5 text-[13px] leading-snug text-ij-text-subtle'>
          <strong className='text-ij-text'>Légende :</strong>{' '}
          <strong className='text-ij-text'>E1</strong> = écrit 1, droit pénal (un thème à qualifier) ·{' '}
          <strong className='text-ij-text'>E2</strong> = écrit 2, procédure (un dossier à traiter) ·{' '}
          <strong className='text-ij-text'>E3</strong> = l’oral. Le jour J, seuls les codes sont autorisés, aux trois épreuves.
        </p>
      </section>

      <div className='space-y-10'>
        <SectionBlock
          examNum={1}
          title={EXAM_SHORT_LABEL[1]}
          subtitle='Un thème, des infractions à démontrer : matériel, moral, légal. Les peines se vérifient dans le code, pas de mémoire.'
        >
          <CardGrid items={cardsE1} />
        </SectionBlock>

        <SectionBlock
          examNum={2}
          title={EXAM_SHORT_LABEL[2]}
          subtitle='Un dossier, des actes à enchaîner : articulation, PV demandés, rapport. Codes ouverts, comme le jour J.'
        >
          <CardGrid items={cardsE2} />
        </SectionBlock>

        <SectionBlock
          examNum={3}
          title={EXAM_SHORT_LABEL[3]}
          subtitle='Rendre compte à un magistrat en 20 minutes : chapeau, faits, qualifications, demandes. Puis répondre à ses questions.'
        >
          <CardGrid items={cardsE3} />
        </SectionBlock>

        <section className='border-t border-ij-border pt-8' aria-labelledby='ent-transversal'>
          <h2 id='ent-transversal' className='[font-family:Georgia,serif] text-xl font-extrabold tracking-tight text-ij-text md:text-2xl'>
            Transversal
          </h2>
          <p className='mt-2 mb-4 max-w-3xl text-sm text-ij-text-subtle'>
            Ce qui sert aux trois épreuves : sujets entiers, parcours, fiches.
          </p>
          <CardGrid items={cardsTransversal} />
        </section>

        <p className='text-center text-sm text-ij-text-subtle'>
          <Link href='/fondamentaux' className='inline-flex min-h-10 items-center px-1 font-medium text-ij-accent/90 underline-offset-2 hover:text-ij-accent hover:underline'>
            Fiches fondamentaux
          </Link>
          {' · '}
          <Link href='/epreuves' className='inline-flex min-h-10 items-center px-1 font-medium text-ij-accent/90 underline-offset-2 hover:text-ij-accent hover:underline'>
            Détail des trois épreuves
          </Link>
        </p>
      </div>
    </InteriorPageShell>
  );
}
