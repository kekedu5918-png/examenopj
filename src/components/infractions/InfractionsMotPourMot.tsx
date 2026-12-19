'use client';

import { useMemo, useState } from 'react';
import { Check, Eye, EyeOff } from 'lucide-react';

import { PriorityDots } from '@/components/infractions/InfractionsTable';
import { fasciculeToFamily, INFRACTION_FAMILY_OPTIONS } from '@/data/infractions-family-filter';
import { getInfractionsCatalog, type InfractionCatalogItem } from '@/data/recapitulatif-data';
import { cn } from '@/utils/cn';
import { stripMdBold } from '@/utils/infraction-display-derive';
import { shortLegalRef } from '@/utils/infractions-table';
import { getMotPourMot, motPourMotCoverage } from '@/utils/mot-pour-mot';

type Props = {
  rows: InfractionCatalogItem[];
  maitriseReady: boolean;
  hasMaitrise: (id: string) => boolean;
  toggleMaitrise: (id: string) => void;
};

function familyLabel(item: InfractionCatalogItem): string {
  const family = fasciculeToFamily(item.fascicule);
  return INFRACTION_FAMILY_OPTIONS.find((o) => o.id === family)?.label ?? 'Thème du programme';
}

function Segments({ title, segments, hidden }: { title: string; segments: string[]; hidden: boolean }) {
  return (
    <div className='min-w-0'>
      <p className='mb-1.5 text-[11px] font-black uppercase tracking-wider text-ij-accent'>{title}</p>
      {segments.length === 0 ? (
        <p className='text-sm italic text-ij-text-subtle'>Pas de formulation mot pour mot dans le tableau pour cet élément.</p>
      ) : hidden ? (
        <div aria-hidden className='space-y-2 py-1'>
          {segments.map((s, i) => (
            <div key={i} className='h-4 rounded bg-ij-text/15' style={{ width: `${Math.min(92, 34 + s.length)}%` }} />
          ))}
        </div>
      ) : (
        <ul className='space-y-1.5'>
          {segments.map((s, i) => (
            <li key={i} className='flex gap-2 text-[15px] font-bold leading-snug text-ij-text'>
              <span aria-hidden className='mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-ij-accent' />
              <span className='min-w-0 break-words'>{s}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * Mode « Par cœur / mot pour mot » : le tableau de synthèse DPG/DPS,
 * uniquement les formulations en gras / capitales à réciter.
 * Téléphone d'abord : cartes pleine largeur, aucun défilement horizontal,
 * masquer/révéler au pouce pour s'auto-tester.
 */
export function InfractionsMotPourMot({ rows, maitriseReady, hasMaitrise, toggleMaitrise }: Props) {
  const [hideAll, setHideAll] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());

  // Source mot pour mot : les tableaux de synthèse bruts (format des PDF),
  // plus riches que les éléments enrichis par l'audit fascicule.
  const rawById = useMemo(() => new Map(getInfractionsCatalog().map((i) => [i.id, i])), []);
  const coverage = useMemo(() => motPourMotCoverage([...rawById.values()]), [rawById]);
  const masteredHere = rows.filter((r) => hasMaitrise(r.id)).length;

  const toggleReveal = (id: string) => {
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section aria-label='Révision mot pour mot' data-testid='infractions-mot-pour-mot'>
      <div className='mb-3 rounded-3xl border border-ij-accent/30 bg-ij-accent-soft/40 p-4'>
        <h2 className='text-lg font-black text-ij-text'>Par cœur, mot pour mot</h2>
        <p className='mt-1 text-sm leading-relaxed text-ij-text-muted'>
          Uniquement les formulations en gras des tableaux de synthèse : élément matériel et élément moral,
          rien d’autre. {coverage.complete}/{coverage.total} fiches complètes
          {coverage.partial > 0 ? `, ${coverage.partial} partielles signalées` : ''}.
        </p>
        <div className='mt-3 flex flex-wrap items-center gap-2'>
          <button
            type='button'
            aria-pressed={hideAll}
            onClick={() => { setHideAll((v) => !v); setRevealed(new Set()); }}
            className={cn(
              'inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60',
              hideAll ? 'bg-ij-accent text-white' : 'border border-ij-accent/40 bg-ij-surface text-ij-text',
            )}
          >
            {hideAll ? <Eye className='h-4 w-4' aria-hidden /> : <EyeOff className='h-4 w-4' aria-hidden />}
            {hideAll ? 'Tout révéler' : 'Masquer pour m’auto-tester'}
          </button>
          <span className='text-sm font-semibold tabular-nums text-ij-text-muted'>
            {masteredHere}/{rows.length} maîtrisées ici
          </span>
        </div>
        {hideAll ? (
          <p className='mt-2 text-sm text-ij-text-muted'>Récite de tête, puis touche « Révéler » sur chaque fiche pour vérifier.</p>
        ) : null}
      </div>

      <div className='space-y-3'>
        {rows.map((item) => {
          const raw = rawById.get(item.id) ?? item;
          const m = getMotPourMot(raw);
          const mastered = hasMaitrise(item.id);
          const hidden = hideAll && !revealed.has(item.id);
          return (
            <article
              key={item.id}
              data-testid='mot-pour-mot-card'
              className={cn(
                'rounded-3xl border bg-ij-surface p-4 shadow-ij-card',
                mastered ? 'border-ij-success/45' : 'border-ij-border',
              )}
            >
              <div className='flex items-start gap-3'>
                <div className='min-w-0 flex-1'>
                  <div className='flex flex-wrap items-center gap-x-2 gap-y-1'>
                    <PriorityDots item={item} />
                    <span className='font-ij-mono text-xs font-bold text-ij-accent'>{shortLegalRef(item.legal)}</span>
                    <span className='text-[11px] font-semibold uppercase tracking-wide text-ij-text-subtle'>{familyLabel(item)}</span>
                  </div>
                  <h3 className='mt-1 text-[17px] font-black leading-snug text-ij-text'>{stripMdBold(item.infraction)}</h3>
                </div>
                <button
                  type='button'
                  disabled={!maitriseReady}
                  aria-pressed={mastered}
                  aria-label={mastered ? `Retirer ${stripMdBold(item.infraction)} des maîtrisées` : `Marquer ${stripMdBold(item.infraction)} comme maîtrisée`}
                  onClick={() => toggleMaitrise(item.id)}
                  className={cn(
                    'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60',
                    mastered
                      ? 'border-ij-success bg-ij-success text-white'
                      : 'border-ij-border bg-ij-bg text-ij-text-subtle hover:border-ij-success/50 hover:text-ij-success',
                    !maitriseReady && 'opacity-60',
                  )}
                >
                  <Check className='h-5 w-5' aria-hidden />
                </button>
              </div>

              <div className='mt-3 grid gap-4 border-t border-ij-border/70 pt-3 md:grid-cols-2 md:gap-6'>
                <Segments title='Élément matériel' segments={m.materiel} hidden={hidden} />
                <Segments title='Élément moral' segments={m.moral} hidden={hidden} />
              </div>

              {hideAll ? (
                <button
                  type='button'
                  aria-expanded={!hidden}
                  onClick={() => toggleReveal(item.id)}
                  className='mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border border-ij-accent/40 bg-ij-bg px-4 py-2 text-sm font-bold text-ij-text transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:w-auto'
                >
                  {hidden ? <Eye className='h-4 w-4' aria-hidden /> : <EyeOff className='h-4 w-4' aria-hidden />}
                  {hidden ? 'Révéler' : 'Masquer'}
                </button>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
