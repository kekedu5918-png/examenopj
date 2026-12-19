'use client';

import { Fingerprint } from 'lucide-react';

import { ConceptCard } from '@/components/lessons/ConceptCard';
import { KeyNumber } from '@/components/lessons/KeyNumber';
import { RuleCard } from '@/components/lessons/RuleCard';
import { TimelineStep, type TimelineStepItem } from '@/components/lessons/TimelineStep';

const CAS: TimelineStepItem[] = [
  {
    number: 1,
    title: 'Police judiciaire (al. 2 à 6)',
    description:
      'À l’initiative des policiers, raisons plausibles dans l’un des cinq cas : commis/tenté (al. 2), se prépare (al. 3), renseignements utiles (al. 4), violation d’obligations (al. 5), recherches judiciaires (al. 6).',
    article: 'Art. 78-2 al. 2 à 6',
  },
  {
    number: 2,
    title: 'Réquisitions PR (al. 7) / préventif (al. 8)',
    description:
      'Al. 7 : réquisitions écrites du PR, lieux, période et infractions précisés. Al. 8 : prévenir une atteinte à l’ordre public, toute personne quel que soit son comportement.',
    article: 'Art. 78-2 al. 7 et 8',
  },
  {
    number: 3,
    title: 'Zone frontière (al. 9 à 17)',
    description:
      'Bande des 20 km + abords des ports et aéroports désignés (al. 10) — ni permanent ni systématique.',
    article: 'Art. 78-2 al. 9 à 17',
  },
];

export function ControleIdentiteLessonBlocks() {
  return (
    <section aria-label='Repères visuels — contrôle d’identité' className='space-y-6'>
      <div className='flex flex-wrap items-center gap-2'>
        <span className='text-[10px] font-bold uppercase tracking-[0.22em] text-ij-accent/90'>
          Repères visuels
        </span>
        <span className='rounded-md border border-ij-border bg-ij-surface px-2 py-0.5 text-[10px] text-ij-text-muted'>
          Contrôle d’identité
        </span>
      </div>

      <div className='grid gap-6 lg:grid-cols-2 lg:items-stretch'>
        <KeyNumber
          number='4h'
          label='rétention max (art. 78-3)'
          sublabel='Si identité non établie : présentation à l’OPJ, PV, avis au parquet'
          color='amber'
        />
        <ConceptCard
          icon={Fingerprint}
          title='Invitation à justifier'
          description='Acte encadré : ni fouille générique ni perquisition déguisée.'
          article='Art. 78-2 CPP'
          color='amber'
        />
      </div>

      <TimelineStep steps={CAS} />

      <div className='grid gap-4 md:grid-cols-2'>
        <RuleCard
          type='forbidden'
          title='Interdictions formelles'
          description='Pas de prétexte à perquisition ; pas de fondement sur l’apparence, la couleur de peau ou l’origine.'
          article='Art. 78-2 & jurisprudence'
        />
        <RuleCard
          type='allowed'
          title='Vérification d’identité'
          description='Formalités strictes si la personne ne peut ou ne veut justifier : PV, avis au PR, durée plafonnée.'
          article='Art. 78-3 CPP'
        />
      </div>
    </section>
  );
}
