'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { ArticulationExercice } from '@/components/entrainement/ArticulationExercice';
import type { ArticulationReferenceModel } from '@/data/articulation-reference-models';
import { cn } from '@/utils/cn';

const TABS = [
  { id: 'temps' as const, label: 'Flèche du temps', hint: 'Cartouches + timeline' },
  { id: 'bravo' as const, label: 'Modèle BRAVO', hint: 'Structure type flagrance' },
  { id: 'incidente' as const, label: 'Enquête incidente', hint: 'Changement de cadre' },
];

type Props = {
  referenceEnqueteId?: string;
  suggestedTitre?: string;
  /** Corrigé-type passé par le serveur uniquement si le droit le permet (Alpha libre, Bravo Premium). */
  referenceModel?: ArticulationReferenceModel | null;
  /** Modèles Premium rendus côté serveur ; null = verrouillé, teaser affiché. */
  bravoContent?: ReactNode;
  incidenteContent?: ReactNode;
};

/** 3 modes articulation — // TODO: timeline couleurs + alertes avis parquet / mineur (modèles B0) */
export function ArticulationModesShell({ referenceEnqueteId, suggestedTitre, referenceModel, bravoContent, incidenteContent }: Props) {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('temps');

  return (
    <div className='space-y-8'>
      <nav
        className='flex flex-wrap gap-2 border-b border-ij-border pb-4'
        data-print-hide
        aria-label='Modes d’articulation'
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            type='button'
            onClick={() => setTab(t.id)}
            className={cn(
              'rounded-lg border px-4 py-2 text-left text-sm transition',
              tab === t.id
                ? 'border-ij-accent bg-ij-accent/15 text-ij-text'
                : 'border-transparent text-ij-text-muted hover:bg-ij-surface-2 hover:text-ij-text',
            )}
          >
            <span className='block font-semibold'>{t.label}</span>
            <span className='block text-[11px] opacity-80'>{t.hint}</span>
          </button>
        ))}
      </nav>

      {tab === 'temps' ? (
        <ArticulationExercice referenceEnqueteId={referenceEnqueteId} suggestedTitre={suggestedTitre} referenceModel={referenceModel} />
      ) : null}

      {tab === 'bravo' ? (bravoContent ?? <PremiumTeaser label='Le modèle d’articulation Bravo' />) : null}

      {tab === 'incidente' ? (incidenteContent ?? <PremiumTeaser label='Le modèle d’enquête incidente' />) : null}
    </div>
  );
}

function PremiumTeaser({ label }: { label: string }) {
  return (
    <div className='rounded-2xl border border-ij-warning/35 bg-ij-surface p-8 text-center'>
      <p className='text-xs font-semibold uppercase tracking-widest text-ij-warning/90'>Premium</p>
      <p className='mt-3 text-sm leading-relaxed text-ij-text-muted'>
        {label} est réservé à l’offre Premium. L’exercice d’articulation reste en accès libre.
      </p>
      <Link
        href='/pricing'
        className='mt-6 inline-flex items-center justify-center rounded-xl bg-ij-warning px-5 py-3 text-sm font-semibold text-ij-bg transition hover:opacity-95'
      >
        Voir les offres et l’essai gratuit
      </Link>
    </div>
  );
}
