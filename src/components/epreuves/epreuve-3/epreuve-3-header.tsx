import Link from 'next/link';
import { ClipboardList, MessageCircleQuestion, Mic } from 'lucide-react';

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

export function Epreuve3Header() {
  return (
    <MotionHeader
      className='mx-auto max-w-5xl px-6 py-16'
      variants={container}
      initial='hidden'
      animate='visible'
    >
      <MotionNav variants={item} className='mb-8 text-sm text-ij-text-muted' aria-label='Fil d&apos;Ariane'>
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
          Épreuve 3
        </span>
      </MotionNav>

      <MotionSpan
        variants={item}
        className='mb-4 inline-block rounded-full border border-ij-success/20 bg-ij-success/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-ij-success'
      >
        ÉPREUVE 3
      </MotionSpan>

      <MotionH1 variants={item} className='font-display text-5xl font-bold text-ij-text md:text-6xl'>
        ORAL
      </MotionH1>

      <MotionP variants={item} className='mt-3 text-xl text-ij-text-muted'>
        40 min de préparation sur un sujet tiré au sort — oral devant magistrat et commissaire
      </MotionP>

      <MotionDiv variants={item} className='mt-8'>
        <EpreuveTabs active='3' />
      </MotionDiv>

      <MotionDiv variants={item} className='mt-8 flex flex-wrap gap-3'>
        <span className='inline-flex items-center gap-2 rounded-lg border border-ij-border bg-ij-surface px-3 py-2 text-sm text-ij-text'>
          <Mic className='h-4 w-4 shrink-0 text-ij-success/90' strokeWidth={1.75} aria-hidden />
          Oral
        </span>
        <span className='inline-flex items-center gap-2 rounded-lg border border-ij-border bg-ij-surface px-3 py-2 text-sm text-ij-text'>
          <ClipboardList className='h-4 w-4 shrink-0 text-ij-text-muted' strokeWidth={1.75} aria-hidden />
          Sujet tiré au sort
        </span>
        <span className='inline-flex items-center gap-2 rounded-lg border border-ij-border bg-ij-surface px-3 py-2 text-sm text-ij-text'>
          <MessageCircleQuestion className='h-4 w-4 shrink-0 text-ij-text-muted' strokeWidth={1.75} aria-hidden />
          Suivi de questions
        </span>
      </MotionDiv>
    </MotionHeader>
  );
}
