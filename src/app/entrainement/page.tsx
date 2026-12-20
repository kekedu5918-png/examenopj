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

type CardExamFocus = ExamNumber | 'transversal';

const entTitle = 'Entraînement — Examen OPJ';
const entDescription =
  'Outils classés par épreuve : DPS (écrit 1), procédure et dossier (écrit 2), oral — plus le transversal (parcours, sujets blancs).';

export const metadata: Metadata = {
  title: entTitle,
  description: entDescription,
  // Atterrissage indexable malgré le layout noindex des outils d'entraînement.
  robots: { index: true, follow: true },
  alternates: { canonical: '/entrainement' },
  ...openGraphForPage('/entrainement', entTitle, entDescription),
};

const iconClass = 'size-8 shrink-0 text-[#1b4d3e]';
const stroke = 1.75;

type HubCard = {
  href: string;
  Icon: LucideIcon;
  title: string;
  desc: string;
  badge: string | null;
  badgeClass?: string;
  exam: CardExamFocus;
};

function ExamTag({ n }: { n: CardExamFocus }) {
  if (n === 'transversal') {
    return (
      <span className='rounded-full border border-[#1b4d3e]/35 bg-[#e8efe9] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#1b4d3e]'>
        E1–E3
      </span>
    );
  }
  const cls =
    n === 1 ? 'border-[#c0392b]/35 bg-white text-[#c0392b]' : n === 2 ? 'border-[#9a6b12]/35 bg-white text-[#9a6b12]' : 'border-[#1b4d3e]/35 bg-[#e8efe9] text-[#1b4d3e]';
  return (
    <span className={cn('rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide', cls)}>E{n}</span>
  );
}

const cardsE1: HubCard[] = [
  {
    href: '/entrainement/quiz',
    Icon: Target,
    title: 'Quiz',
    desc: 'QCM par thème du programme, domaine DPS/DPG/procédure ou mode global — socle Épreuve 1.',
    badge: 'Banque de questions',
    badgeClass: 'bg-white text-[#c0392b]',
    exam: 1,
  },
  {
    href: '/entrainement/flashcards',
    Icon: Layers2,
    title: 'Flashcards',
    desc: 'Éléments constitutifs et titres du programme : mémorisation active pour l’écrit.',
    badge: '164 infractions',
    badgeClass: 'bg-white text-[#c0392b]',
    exam: 1,
  },
  {
    href: '/entrainement/recapitulatif',
    Icon: BarChart3,
    title: 'Tableau récapitulatif',
    desc: 'Vue synthétique légal / matériel / moral — utile dissertation et cas pratiques.',
    badge: null,
    exam: 1,
  },
];

const cardsE2: HubCard[] = [
  {
    href: '/entrainement/articulation',
    Icon: ClipboardList,
    title: 'Articulation de procédure',
    desc: 'Cartouches qualification / actes — cœur de l’épreuve dossier.',
    badge: 'Cartouches',
    badgeClass: 'bg-white text-[#9a6b12]',
    exam: 2,
  },
  {
    href: '/entrainement/redaction-pv',
    Icon: PenLine,
    title: 'Atelier rédaction PV',
    desc: 'Gabarit officiel, mentions légales et correction IA (Premium).',
    badge: 'IA',
    badgeClass: 'bg-[#e8efe9] text-[#1b4d3e]',
    exam: 2,
  },
  {
    href: '/enquetes',
    Icon: FileText,
    title: 'Enquêtes type examen OPJ',
    desc: 'Planches complètes : sujet, PV, articulation — pont vers épreuve 2.',
    badge: null,
    exam: 2,
  },
  {
    href: '/entrainement/rapport-synthese',
    Icon: FileText,
    title: 'Rapport de synthèse',
    desc: 'Dossiers type parquet, onglets et chronologie pour la rédaction sous contrainte.',
    badge: 'IA',
    badgeClass: 'bg-[#e8efe9] text-[#1b4d3e]',
    exam: 2,
  },
];

const cardsE3: HubCard[] = [
  {
    href: '/epreuves/epreuve-3',
    Icon: Mic,
    title: 'Méthode Épreuve 3',
    desc: 'Structure du compte-rendu, axes et pièges fréquents devant le jury.',
    badge: null,
    exam: 3,
  },
  {
    href: '/infractions',
    Icon: BookOpen,
    title: 'Référentiel infractions',
    desc: 'Répondre avec précision sur qualification et éléments — utile aux questions orales.',
    badge: null,
    exam: 3,
  },
];

const cardsTransversal: HubCard[] = [
  {
    href: '/entrainement/examen-blanc',
    Icon: Timer,
    title: 'Examen blanc chronométré',
    desc: 'Trois sujets fictifs au format des épreuves, minuteur, grille sur 20 et corrigé type (Premium).',
    badge: 'Premium',
    badgeClass: 'bg-white text-[#9a6b12]',
    exam: 'transversal',
  },
  {
    href: '/entrainement/parcours/cadres-enquetes',
    Icon: Route,
    title: 'Parcours cadres d’enquête',
    desc: 'Flagrance, GAV, enquête préliminaire — leçons courtes, QCM et synthèse débloquée (compte).',
    badge: 'Parcours',
    badgeClass: 'bg-white text-[#9a6b12]',
    exam: 'transversal',
  },
  {
    href: '/epreuves',
    Icon: Sparkles,
    title: 'Les 3 épreuves',
    desc: 'Vue d’ensemble des attendus et accès direct à chaque épreuve.',
    badge: null,
    exam: 'transversal',
  },
  {
    href: '/fondamentaux',
    Icon: BookOpen,
    title: 'Fondamentaux',
    desc: 'Synthèses procédure et thématiques : cadres, GAV, perquisitions, fiches filtrables.',
    badge: null,
    exam: 'transversal',
  },
];

function CardGrid({ items }: { items: HubCard[] }) {
  return (
    <div className='grid gap-6 md:grid-cols-2'>
      {items.map((c) => {
        const { Icon } = c;
        return (
          <Link
            key={c.href}
            href={c.href}
            className='group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/50'
          >
            <GlassCard padding='p-6' radius='3xl' topGlow className='h-full transition hover:border-[#1b4d3e]/25'>
              <div className='flex items-start justify-between gap-3'>
                <Icon className={iconClass} strokeWidth={stroke} aria-hidden />
                <div className='flex shrink-0 flex-wrap items-center justify-end gap-1'>
                  <ExamTag n={c.exam} />
                  {c.badge ? (
                    <span className={cn('rounded-full px-2.5 py-0.5 text-[10px] font-semibold', c.badgeClass)}>{c.badge}</span>
                  ) : null}
                </div>
              </div>
              <h3 className='mt-4 font-sans text-xl font-extrabold tracking-tight text-[#111113]'>{c.title}</h3>
              <p className='mt-2 text-sm leading-relaxed text-[#5f5f64]'>{c.desc}</p>
              <p className='mt-4 text-sm font-semibold text-[#1b4d3e]'>Ouvrir →</p>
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
      <div className='mb-6 flex flex-wrap items-baseline gap-3'>
        <ExamTag n={examNum} />
        <h2 id={`ent-${examNum}`} className='[font-family:Georgia,serif] text-xl font-extrabold tracking-tight text-[#111113] md:text-2xl'>
          {title}
        </h2>
      </div>
      <p className='mb-6 max-w-3xl text-sm text-[#5f5f64]'>{subtitle}</p>
      {children}
    </section>
  );
}

export default function EntrainementHubPage() {
  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.entrainement} pad='default'>
      <SectionTitle
        badge='RÉVISION'
        badgeClassName='text-[#1b4d3e]'
        title='Entraînement'
        titleAs='h1'
        titleGradient
        size='display'
        subtitle='Chaque outil est étiqueté E1 / E2 / E3 selon l’épreuve qu’il sert le plus. Enchaînez d’abord les fondamentaux, puis le mode d’entraînement correspondant.'
        className='mb-12'
      />

      <div className='space-y-16'>
        <SectionBlock
          examNum={1}
          title={EXAM_SHORT_LABEL[1]}
          subtitle='Dissertation ou cas pratique sans documents : qualifications du programme, structure PRQC, peines et compétence lorsque le sujet l’exige.'
        >
          <CardGrid items={cardsE1} />
        </SectionBlock>

        <SectionBlock
          examNum={2}
          title={EXAM_SHORT_LABEL[2]}
          subtitle='Dossier avec codes : articulation, PV, questions ciblées — calé sur la même logique que les sujets blancs et les enquêtes type examen OPJ.'
        >
          <CardGrid items={cardsE2} />
        </SectionBlock>

        <SectionBlock
          examNum={3}
          title={EXAM_SHORT_LABEL[3]}
          subtitle='Synthèse orale et réponses jury : précision technique + posture professionnelle.'
        >
          <CardGrid items={cardsE3} />
        </SectionBlock>

        <section className='border-t border-[#e6e6e1] pt-12' aria-labelledby='ent-transversal'>
          <h2 id='ent-transversal' className='[font-family:Georgia,serif] text-xl font-extrabold tracking-tight text-[#111113] md:text-2xl'>
            Transversal
          </h2>
          <p className='mt-2 mb-6 max-w-3xl text-sm text-[#5f5f64]'>
            Parcours complet, simulations trois épreuves et guide : à combiner avec les sections ci-dessus.
          </p>
          <CardGrid items={cardsTransversal} />
        </section>

        <p className='text-center text-sm text-[#5f5f64]'>
          <Link href='/fondamentaux' className='inline-flex min-h-10 items-center px-1 font-medium text-[#1b4d3e]/90 underline-offset-2 hover:text-[#1b4d3e] hover:underline'>
            Fiches fondamentaux
          </Link>
          {' · '}
          <Link href='/epreuves' className='inline-flex min-h-10 items-center px-1 font-medium text-[#1b4d3e]/90 underline-offset-2 hover:text-[#1b4d3e] hover:underline'>
            Détail des trois épreuves
          </Link>
        </p>
      </div>
    </InteriorPageShell>
  );
}
