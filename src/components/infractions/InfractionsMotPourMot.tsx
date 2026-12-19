'use client';

import { useMemo, useState } from 'react';
import { Check, ChevronRight, Eye, EyeOff, List, RotateCcw } from 'lucide-react';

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
      <p className='mb-1.5 text-[11px] font-black uppercase tracking-wider text-[#1b4d3e]'>{title}</p>
      {segments.length === 0 ? (
        <p className='text-sm italic text-[#6b6b70]'>Pas de formulation mot pour mot dans le tableau pour cet élément.</p>
      ) : hidden ? (
        <div aria-hidden className='space-y-2 py-1'>
          {segments.map((s, i) => (
            <div key={i} className='h-4 rounded bg-[#111113]/15' style={{ width: `${Math.min(92, 34 + s.length)}%` }} />
          ))}
        </div>
      ) : (
        <ul className='space-y-1.5'>
          {segments.map((s, i) => (
            <li key={i} className='flex gap-2 text-[15px] font-bold leading-snug text-[#111113]'>
              <span aria-hidden className='mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#1b4d3e]' />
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
  const PACK = 10;
  const [hideAll, setHideAll] = useState(true);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [graded, setGraded] = useState<Map<string, 'know' | 'review'>>(new Map());
  const [packCount, setPackCount] = useState(1);
  const [fullList, setFullList] = useState(false);
  const visibleRows = fullList ? rows : rows.slice(0, packCount * PACK);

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
      <div className='mb-3 rounded-3xl border border-[#e6e6e1] bg-white p-4 shadow-ij-card'>
        <h2 className='[font-family:Georgia,serif] text-lg font-black text-[#111113]'>Par cœur, mot pour mot</h2>
        <p className='mt-1 text-sm leading-relaxed text-[#5f5f64]'>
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
              'inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60',
              hideAll ? 'bg-[#1b4d3e] text-white' : 'border border-[#1b4d3e]/40 bg-[#ffffff] text-[#111113]',
            )}
          >
            {hideAll ? <Eye className='h-4 w-4' aria-hidden /> : <EyeOff className='h-4 w-4' aria-hidden />}
            {hideAll ? 'Tout révéler' : 'Masquer pour s’auto-tester'}
          </button>
          <span className='text-sm font-semibold tabular-nums text-[#5f5f64]'>
            {masteredHere}/{rows.length} maîtrisées ici
          </span>
        </div>
        <div className='mt-3 flex flex-wrap items-center gap-2'>
          <span className='text-sm font-semibold tabular-nums text-[#5f5f64]'>
            {fullList ? `Liste complète · ${rows.length} fiches` : `Paquet ${Math.min(packCount, Math.max(1, Math.ceil(rows.length / PACK)))}/${Math.max(1, Math.ceil(rows.length / PACK))} · ${visibleRows.length}/${rows.length} fiches`}
          </span>
          <button type='button' aria-pressed={fullList} onClick={() => setFullList((v) => !v)}
            className='inline-flex min-h-11 items-center gap-2 rounded-full border border-[#e6e6e1] bg-[#ffffff] px-4 py-2 text-sm font-bold text-[#111113]'>
            <List className='h-4 w-4' aria-hidden /> {fullList ? 'Revenir aux paquets' : 'Liste complète'}
          </button>
        </div>
        {hideAll ? (
          <p className='mt-2 text-sm text-[#5f5f64]'>Récitez de tête, touchez « Révéler », puis auto-évaluez-vous : « Je savais » marque la fiche maîtrisée, « À revoir » la garde en file.</p>
        ) : null}
      </div>

      <div className='space-y-3'>
        {visibleRows.map((item) => {
          const raw = rawById.get(item.id) ?? item;
          const m = getMotPourMot(raw);
          const mastered = hasMaitrise(item.id);
          const hidden = hideAll && !revealed.has(item.id);
          return (
            <article
              key={item.id}
              data-testid='mot-pour-mot-card'
              className={cn(
                'rounded-3xl border bg-[#ffffff] p-4 shadow-ij-card',
                mastered ? 'border-[#1a7f4b]/45' : 'border-[#e6e6e1]',
              )}
            >
              <div className='flex items-start gap-3'>
                <div className='min-w-0 flex-1'>
                  <div className='flex flex-wrap items-center gap-x-2 gap-y-1'>
                    <PriorityDots item={item} />
                    <span className='font-ij-mono text-xs font-bold text-[#1b4d3e]'>{shortLegalRef(item.legal)}</span>
                    <span className='text-[11px] font-semibold uppercase tracking-wide text-[#6b6b70]'>{familyLabel(item)}</span>
                  </div>
                  <h3 className='[font-family:Georgia,serif] mt-1 text-[18px] font-bold leading-snug text-[#111113]'>{stripMdBold(item.infraction)}</h3>
                </div>
                <button
                  type='button'
                  disabled={!maitriseReady}
                  aria-pressed={mastered}
                  aria-label={mastered ? `Retirer ${stripMdBold(item.infraction)} des maîtrisées` : `Marquer ${stripMdBold(item.infraction)} comme maîtrisée`}
                  onClick={() => toggleMaitrise(item.id)}
                  className={cn(
                    'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60',
                    mastered
                      ? 'border-[#1a7f4b] bg-[#1a7f4b] text-white'
                      : 'border-[#e6e6e1] bg-[#f7f7f5] text-[#6b6b70] hover:border-[#1a7f4b]/50 hover:text-[#1a7f4b]',
                    !maitriseReady && 'opacity-60',
                  )}
                >
                  <Check className='h-5 w-5' aria-hidden />
                </button>
              </div>

              <div className='mt-3 grid gap-4 border-t border-[#e6e6e1]/70 pt-3 md:grid-cols-2 md:gap-6'>
                <Segments title='Élément matériel' segments={m.materiel} hidden={hidden} />
                <Segments title='Élément moral' segments={m.moral} hidden={hidden} />
              </div>

              {hideAll && !hidden ? (
                <div className='mt-3 flex flex-wrap gap-2' role='group' aria-label='Auto-évaluation'>
                  <button type='button' aria-pressed={graded.get(item.id) === 'know'}
                    onClick={() => { setGraded((g) => new Map(g).set(item.id, 'know')); if (!mastered && maitriseReady) toggleMaitrise(item.id); }}
                    className={cn('inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-bold sm:flex-none', graded.get(item.id) === 'know' ? 'bg-[#1a7f4b] text-white' : 'border border-[#1a7f4b]/50 bg-white text-[#1a7f4b]')}>
                    <Check className='h-4 w-4' aria-hidden /> Je savais
                  </button>
                  <button type='button' aria-pressed={graded.get(item.id) === 'review'}
                    onClick={() => { setGraded((g) => new Map(g).set(item.id, 'review')); if (mastered && maitriseReady) toggleMaitrise(item.id); }}
                    className={cn('inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-bold sm:flex-none', graded.get(item.id) === 'review' ? 'bg-[#c0392b] text-white' : 'border border-[#c0392b]/50 bg-white text-[#c0392b]')}>
                    <RotateCcw className='h-4 w-4' aria-hidden /> À revoir
                  </button>
                </div>
              ) : null}
              {hideAll ? (
                <button
                  type='button'
                  aria-expanded={!hidden}
                  onClick={() => toggleReveal(item.id)}
                  className='mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border border-[#1b4d3e]/40 bg-[#f7f7f5] px-4 py-2 text-sm font-bold text-[#111113] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60 sm:w-auto'
                >
                  {hidden ? <Eye className='h-4 w-4' aria-hidden /> : <EyeOff className='h-4 w-4' aria-hidden />}
                  {hidden ? 'Révéler' : 'Masquer'}
                </button>
              ) : null}
            </article>
          );
        })}
      </div>
      {!fullList && visibleRows.length < rows.length ? (
        <button type='button' onClick={() => setPackCount((n) => n + 1)}
          className='mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#1b4d3e] px-6 py-3.5 text-base font-bold text-white hover:opacity-95'>
          Paquet suivant · {Math.min(PACK, rows.length - visibleRows.length)} fiches <ChevronRight className='h-5 w-5' aria-hidden />
        </button>
      ) : !fullList && rows.length > PACK ? (
        <p className='mt-4 rounded-2xl border border-[#1a7f4b]/40 bg-white px-4 py-3 text-center text-sm font-semibold text-[#1a7f4b]'>
          Paquet terminé : {rows.length}/{rows.length} fiches vues · {masteredHere} maîtrisées.
        </p>
      ) : null}
    </section>
  );
}
