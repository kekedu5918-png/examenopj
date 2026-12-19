'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { BarChart3, FileText, Timer } from 'lucide-react';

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

export function Epreuve1Header() {
  return (
    <motion.header
      className='mx-auto max-w-5xl px-6 py-16'
      variants={container}
      initial='hidden'
      animate='visible'
    >
      <motion.nav variants={item} className='mb-8 text-sm text-ij-text-muted' aria-label='Fil d&apos;Ariane'>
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
          Épreuve 1
        </span>
      </motion.nav>

      <motion.span
        variants={item}
        className='mb-4 inline-block rounded-full border border-ij-danger/20 bg-ij-danger/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-ij-danger'
      >
        ÉPREUVE 1
      </motion.span>

      <motion.h1 variants={item} className='font-display text-5xl font-bold text-ij-text md:text-6xl'>
        DPG / DPS
      </motion.h1>

      <motion.p variants={item} className='mt-3 text-xl text-ij-text-muted'>
        Droit Pénal Général & Droit Pénal Spécial
      </motion.p>

      <motion.div variants={item} className='mt-8'>
        <EpreuveTabs active='1' />
      </motion.div>

      <motion.div variants={item} className='mt-8 flex flex-wrap gap-3'>
        <span className='inline-flex items-center gap-2 rounded-lg border border-ij-border bg-ij-surface px-3 py-2 text-sm text-ij-text'>
          <Timer className='h-4 w-4 shrink-0 text-ij-text-muted' strokeWidth={1.75} aria-hidden />
          3 heures
        </span>
        <span className='inline-flex items-center gap-2 rounded-lg border border-ij-border bg-ij-surface px-3 py-2 text-sm text-ij-text'>
          <BarChart3 className='h-4 w-4 shrink-0 text-ij-text-muted' strokeWidth={1.75} aria-hidden />
          Coefficient 2
        </span>
        <span className='inline-flex items-center gap-2 rounded-lg border border-ij-border bg-ij-surface px-3 py-2 text-sm text-ij-text'>
          <FileText className='h-4 w-4 shrink-0 text-ij-text-muted' strokeWidth={1.75} aria-hidden />
          Note sur 20
        </span>
      </motion.div>
    </motion.header>
  );
}
