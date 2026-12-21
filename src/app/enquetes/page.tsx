import type { Metadata } from 'next';
import Link from 'next/link';

import { EnquetesHubTabs } from '@/components/enquetes/EnquetesHubTabs';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { ENQUETES } from '@/data/enquetes-data';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Les enquêtes — Examen OPJ';
const description =
  'Les enquêtes types de la formation OPJ, travaillées pas à pas : Alpha, Bravo, Charly et les suivantes, avec procès-verbaux, articulation des infractions et points de vigilance.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/enquetes' },
  ...openGraphForPage('/enquetes', title, description),
};

export default function EnquetesHubPage() {
  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.coursHub} pad='default'>
      <nav className='mb-4 flex items-center text-sm text-[#111113] sm:mb-6' aria-label='Fil d’Ariane'>
        <Link href='/entrainement' className='inline-flex min-h-10 items-center px-1 text-[#111113] hover:opacity-90'>
          Entraînement
        </Link>
        <span className='mx-2'>/</span>
        <span className='text-[#111113]'>Enquêtes</span>
      </nav>
      <SectionTitle
        badge='FORMATION'
        badgeClassName='bg-[#e8efe9] text-[#1b4d3e]'
        title='Les enquêtes'
        subtitle='Mises en situation alignées sur l’examen : sujet, enchaînement procédural, restitution écrite. Filtre le catalogue et ouvre chaque dossier.'
        size='display'
        titleGradient
        titleAs='h1'
        className='mb-6'
      />

      <GlassCard className='mb-10 space-y-3 p-6' padding=''>
        <p className='font-sans text-sm font-bold text-[#111113]'>Pourquoi cette rubrique</p>
        <p className='text-sm leading-relaxed text-[#111113]'>
          Les enquêtes fictives condensent la formation : <strong className='text-[#111113]'>sujet</strong>,{' '}
          <strong className='text-[#111113]'>procédure</strong> et{' '}
          <strong className='text-[#111113]'>rédaction</strong> sous contrainte — le même geste que le jour J.
        </p>
        <div className='flex flex-wrap gap-3 pt-1 text-sm'>
          <Link href='/epreuves' className='inline-flex min-h-10 items-center px-1 text-[#111113] underline-offset-4 hover:underline'>
            Détail des 3 épreuves
          </Link>
          <span className='text-[#5f5f64]'>·</span>
          <Link href='/entrainement/articulation' className='inline-flex min-h-10 items-center px-1 text-[#111113] underline-offset-4 hover:underline'>
            Articulation interactive
          </Link>
        </div>
      </GlassCard>

      <EnquetesHubTabs enquetes={ENQUETES} />
    </InteriorPageShell>
  );
}
