import Link from 'next/link';
import { ClipboardList, FileStack, FileText, Timer } from 'lucide-react';

import { MotionDiv, MotionH1, MotionHeader, MotionNav, MotionP, MotionSpan } from '@/components/epreuves/epreuve-interactive';
import { EpreuveTabs } from '@/components/epreuves/EpreuveTabs';
import { LANDING_EASE } from '@/components/home/motion';

const ease = [...LANDING_EASE] as [number, number, number, number];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

export function Epreuve2Header() {
  return (
    <MotionHeader
      className='mx-auto max-w-5xl px-6 py-16'
      variants={container}
      initial='hidden'
      animate='visible'
    >
      <MotionNav variants={item} className='mb-8 text-sm text-ij-text-muted' aria-label="Fil d'Ariane">
        <Link href='/' className='transition-colors hover:text-ij-text'>
          Accueil
        </Link>
        <span className='mx-2 text-ij-text-muted' aria-hidden>
          &gt;
        </span>
        <Link href='/epreuves' className='transition-colors hover:text-ij-text'>
          Épreuves
        </Link>
        <span className='mx-2 text-ij-text-muted' aria-hidden>
          &gt;
        </span>
        <span className='text-ij-text-muted' aria-current='page'>
          Épreuve 2
        </span>
      </MotionNav>

      <MotionSpan
        variants={item}
        className='mb-4 inline-block rounded-full border border-ij-warning/30 bg-ij-warning/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-ij-warning'
      >
        La plus technique · La plus décisive
      </MotionSpan>

      <MotionH1 variants={item} className='font-display text-4xl font-bold text-ij-text md:text-5xl'>
        Épreuve 2 — Procédure pénale (4 heures)
      </MotionH1>

      <MotionP variants={item} className='mt-3 text-xl text-ij-text-muted'>
        Rédaction de PV · Articulation de procédure · Rapport de synthèse
      </MotionP>

      <MotionDiv variants={item} className='mt-8'>
        <EpreuveTabs active='2' />
      </MotionDiv>

      <MotionDiv variants={item} className='mt-6 flex flex-wrap gap-3'>
        <Link
          href='/enquetes'
          className='inline-flex items-center gap-2 rounded-xl border border-ij-accent/35 bg-ij-accent/10 px-4 py-2.5 text-sm font-semibold text-ij-accent transition hover:border-ij-accent/50 hover:bg-ij-accent/15'
        >
          Enquêtes types (mise en situation) →
        </Link>
        <Link
          href='/entrainement/redaction-pv'
          className='inline-flex items-center gap-2 rounded-xl border border-ij-success/35 bg-ij-success/10 px-4 py-2.5 text-sm font-semibold text-ij-success transition hover:border-ij-success/50 hover:bg-ij-success/15'
        >
          Modèles de PV complets →
        </Link>
      </MotionDiv>

      <MotionDiv variants={item} className='mt-8 flex flex-wrap gap-3'>
        <span className='inline-flex items-center gap-2 rounded-lg border border-ij-accent/30 bg-ij-accent-soft px-3 py-2 text-sm font-medium text-ij-accent'>
          <Timer className='h-4 w-4 shrink-0 text-ij-accent/80' strokeWidth={1.75} aria-hidden />
          4 heures
        </span>
        <span className='inline-flex items-center gap-2 rounded-lg border border-ij-border bg-ij-surface px-3 py-2 text-sm text-ij-text'>
          <ClipboardList className='h-4 w-4 shrink-0 text-ij-text-muted' strokeWidth={1.75} aria-hidden />
          Articulation 12/20
        </span>
        <span className='inline-flex items-center gap-2 rounded-lg border border-ij-border bg-ij-surface px-3 py-2 text-sm text-ij-text'>
          <FileText className='h-4 w-4 shrink-0 text-ij-text-muted' strokeWidth={1.75} aria-hidden />
          Rédaction PV
        </span>
        <span className='inline-flex items-center gap-2 rounded-lg border border-ij-border bg-ij-surface px-3 py-2 text-sm text-ij-text'>
          <FileStack className='h-4 w-4 shrink-0 text-ij-text-muted' strokeWidth={1.75} aria-hidden />
          Rapport de synthèse
        </span>
      </MotionDiv>
    </MotionHeader>
  );
}
