'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Lock } from 'lucide-react';

import { GlassCard } from '@/components/ui/GlassCard';
import type { EnqueteMeta } from '@/data/enquetes-types';
import { cn } from '@/utils/cn';

export type EnqueteCadreFiltre = 'tous' | 'flagrance' | 'preliminaire' | 'changement' | 'transversal';

function inferCadreFiltre(cadre: string): Exclude<EnqueteCadreFiltre, 'tous'> {
  const c = cadre.toLowerCase();
  if (c.includes('transversal')) return 'transversal';
  if (c.includes('changement')) return 'changement';
  const hasFlag = c.includes('flagrant') || c.includes('flagrance');
  const hasPrelim = c.includes('préliminaire') || c.includes('preliminaire');
  if (hasFlag && hasPrelim) return 'changement';
  if (hasPrelim) return 'preliminaire';
  if (hasFlag) return 'flagrance';
  return 'preliminaire';
}

function CadreBadge({ cadre }: { cadre: string }) {
  const prelim = cadre.toLowerCase().includes('préliminaire') || cadre.toLowerCase().includes('preliminaire');
  const flag = cadre.toLowerCase().includes('flagrant');
  if (flag && !prelim) {
    return (
      <span className='inline-flex rounded-full border border-ij-accent/35 bg-ij-surface px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ij-accent'>
        Flagrant délit
      </span>
    );
  }
  if (prelim && flag) {
    return (
      <span className='inline-flex rounded-full border border-ij-accent/35 bg-ij-accent-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ij-accent'>
        Flagrance → préliminaire
      </span>
    );
  }
  if (prelim) {
    return (
      <span className='inline-flex rounded-full border border-ij-accent/35 bg-ij-accent-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ij-accent'>
        Préliminaire
      </span>
    );
  }
  return (
    <span className='inline-flex rounded-full border border-ij-border bg-ij-surface px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ij-text'>
      {cadre}
    </span>
  );
}

const FILTRES: { id: EnqueteCadreFiltre; label: string }[] = [
  { id: 'tous', label: 'Tous les cadres' },
  { id: 'flagrance', label: 'Flagrance' },
  { id: 'preliminaire', label: 'Préliminaire' },
  { id: 'changement', label: 'Changement de cadre' },
  { id: 'transversal', label: 'Transversal' },
];

export function EnqueteHub({ enquetes }: { enquetes: EnqueteMeta[] }) {
  const [filtre, setFiltre] = useState<EnqueteCadreFiltre>('tous');

  const list = useMemo(() => {
    if (filtre === 'tous') return enquetes;
    return enquetes.filter((e) => inferCadreFiltre(e.cadre) === filtre);
  }, [enquetes, filtre]);

  return (
    <div className='space-y-8'>
      <div className='flex flex-wrap gap-2'>
        {FILTRES.map((f) => (
          <button
            key={f.id}
            type='button'
            onClick={() => setFiltre(f.id)}
            className={cn(
              'rounded-xl border px-3 py-2 text-xs font-semibold transition md:text-sm',
              filtre === f.id
                ? 'border-ij-accent/50 bg-ij-accent-soft text-ij-accent'
                : 'border-ij-border bg-ij-surface text-ij-text hover:border-ij-border-medium',
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <p className='text-sm text-ij-text-subtle'>Aucune enquête ne correspond à ce filtre.</p>
      ) : (
        <ul className='grid gap-6 md:grid-cols-2'>
          {list.map((e) => {
            const refQ = encodeURIComponent(e.id);
            const isPedago = e.contenuMode === 'pedago';
            return (
              <li key={e.id}>
                <GlassCard hover padding='p-6' className={cn('h-full transition hover:border-ij-accent/20')}>
                  <div className='flex flex-wrap items-center gap-2'>
                    <CadreBadge cadre={e.cadre} />
                    {e.premium ? (
                      <span className='inline-flex items-center gap-1 rounded-full border border-ij-warning/40 bg-ij-surface px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ij-warning'>
                        <Lock className='size-3' aria-hidden />
                        Premium
                      </span>
                    ) : (
                      <span className='inline-flex rounded-full border border-ij-border-medium/30 bg-ij-border-medium/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ij-text'>
                        Exemple gratuit
                      </span>
                    )}
                    {isPedago ? (
                      <span className='inline-flex rounded-full border border-ij-accent/35 bg-ij-accent-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ij-accent'>
                        Péda
                      </span>
                    ) : null}
                  </div>
                  {e.themeCourt ? (
                    <p className='mt-2 text-xs font-medium uppercase tracking-wide text-ij-text-subtle'>{e.themeCourt}</p>
                  ) : null}
                  <h2 className='[font-family:Georgia,serif] mt-3 text-lg font-bold text-ij-text'>
                    <Link
                      href={`/enquetes/${e.id}`}
                      className='text-ij-text hover:text-ij-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
                    >
                      {e.titre}
                    </Link>
                  </h2>
                  <p className='mt-2 line-clamp-3 text-sm text-ij-text'>{e.resume}</p>
                  {!isPedago ? (
                    <p className='mt-4 text-xs text-ij-text-subtle'>
                      {e.documents.length} document{e.documents.length > 1 ? 's' : ''} (PDF + fac-similé)
                    </p>
                  ) : (
                    <p className='mt-4 text-xs text-ij-text-subtle'>Fiche thématique + liens modules — planches PDF à compléter</p>
                  )}
                  <div className='mt-4 flex flex-wrap gap-2'>
                    <Link
                      href={`/enquetes/${e.id}`}
                      className='rounded-lg border border-ij-accent/40 bg-ij-accent-soft px-2.5 py-1 text-[11px] font-semibold text-ij-accent hover:bg-ij-accent-soft'
                    >
                      Fiche
                    </Link>
                    <Link
                      href='/epreuves/epreuve-2'
                      className='rounded-lg border border-ij-border bg-ij-surface px-2.5 py-1 text-[11px] text-ij-text hover:bg-ij-surface-3'
                    >
                      Épreuve 2
                    </Link>
                    <Link
                      href={`/entrainement/articulation?ref=${refQ}`}
                      className='rounded-lg border border-ij-border bg-ij-surface px-2.5 py-1 text-[11px] text-ij-text hover:bg-ij-surface-3'
                    >
                      Articulation
                    </Link>
                  </div>
                </GlassCard>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
