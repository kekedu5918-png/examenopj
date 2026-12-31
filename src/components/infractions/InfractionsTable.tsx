'use client';

import { useCallback, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUp, ArrowUpDown, Check, ChevronRight, Download } from 'lucide-react';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { INFRACTION_FAMILY_OPTIONS } from '@/data/infractions-family-filter';
import { PRIORITE_EXAMEN_BADGE, type PublicInfractionSummaryItem } from '@/data/infractions-public';
import { cn } from '@/utils/cn';
import { condenseMaterielKeys, derivePeineFromLegal, stripMdBold } from '@/utils/infraction-display-derive';
import {
  getInfractionNature,
  getPriorite,
  type InfractionSortKey,
  NATURE_META,
  PRIORITE_META,
  shortLegalRef,
  type SortDirection,
  sortInfractions,
} from '@/utils/infractions-table';

const SORT_OPTIONS: { key: InfractionSortKey; label: string; hint: string }[] = [
  { key: 'priorite', label: 'Chances à l’épreuve', hint: 'incontournables d’abord' },
  { key: 'classification', label: 'Classification', hint: 'familles puis thèmes' },
  { key: 'nom', label: 'Nom', hint: 'A → Z' },
  { key: 'article', label: 'Article', hint: 'ordre des textes' },
  { key: 'nature', label: 'Nature', hint: 'crime → contravention' },
];

type Props = {
  rows: PublicInfractionSummaryItem[];
  onOpenInListe: (id: string) => void;
  maitriseReady: boolean;
  hasMaitrise: (id: string) => boolean;
  toggleMaitrise: (id: string) => void;
};

function familyLabel(item: PublicInfractionSummaryItem): string {
  const family = item.family;
  return INFRACTION_FAMILY_OPTIONS.find((o) => o.id === family)?.label ?? 'Thème du programme';
}

export function PriorityDots({ item, className }: { item: Pick<PublicInfractionSummaryItem, 'priorite'>; className?: string }) {
  const meta = PRIORITE_META[getPriorite(item)];
  return (
    <span className={cn('inline-flex items-center gap-1', className)} role='img' aria-label={`Priorité : ${meta.label}`}>
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          aria-hidden
          className={cn(
            'h-2 w-2 rounded-full border',
            n <= meta.dots
              ? meta.dots === 3
                ? 'border-ij-danger bg-ij-danger'
                : meta.dots === 2
                  ? 'border-ij-warning bg-ij-warning'
                  : 'border-ij-accent bg-ij-accent'
              : 'border-ij-border bg-transparent',
          )}
        />
      ))}
    </span>
  );
}

export function PriorityBadge({ item, compact = false }: { item: Pick<PublicInfractionSummaryItem, 'priorite'>; compact?: boolean }) {
  const tier = getPriorite(item);
  const badge = PRIORITE_EXAMEN_BADGE[tier];
  return (
    <span
      title={PRIORITE_META[tier].description}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-bold uppercase tracking-wide',
        compact ? 'px-2 py-1 text-[10px]' : 'px-2.5 py-1 text-[11px]',
        tier === 'core'
          ? 'border-ij-danger/45 bg-ij-surface text-ij-text'
          : tier === 'freq'
            ? 'border-ij-warning/45 bg-ij-surface text-ij-text'
            : 'border-ij-border bg-ij-bg text-ij-text-subtle',
      )}
    >
      <PriorityDots item={item} />
      {badge.label}
    </span>
  );
}

export function InfractionsTable({ rows, onOpenInListe, maitriseReady, hasMaitrise, toggleMaitrise }: Props) {
  const [sortKey, setSortKey] = useState<InfractionSortKey>('priorite');
  const [sortDir, setSortDir] = useState<SortDirection>('asc');
  const toggleSort = (key: InfractionSortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sorted = useMemo(() => sortInfractions(rows, sortKey, sortDir), [rows, sortDir, sortKey]);

  const exportCsv = useCallback(() => {
    const header = ['INFRACTION', 'CLASSIFICATION', 'THEME', 'ARTICLE', 'NATURE', 'PRIORITE_REVISION', 'ELEMENT_MATERIEL_CONDENSE', 'ELEMENT_MORAL_TEXTE', 'PEINE'];
    const lines = sorted.map((r) => {
      const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
      return [
        esc(stripMdBold(r.infraction)),
        esc(familyLabel(r)),
        esc(r.groupTitle),
        esc(r.legal),
        esc(NATURE_META[getInfractionNature(r)].label),
        esc(PRIORITE_META[getPriorite(r)].label),
        esc(condenseMaterielKeys(r.motPourMot.materiel.join(' · ') || r.materielExtrait || '')),
        esc(stripMdBold(r.motPourMot.moral.join(' · ') || r.moralExtrait || '')),
        esc(r.peineSimple ?? derivePeineFromLegal(r.legal).label),
      ].join(';');
    });
    const blob = new Blob(['\ufeff' + header.join(';') + '\n' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `infractions-opj-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [sorted]);

  const SortIcon = ({ k }: { k: InfractionSortKey }) =>
    sortKey !== k ? <ArrowUpDown className='h-3.5 w-3.5 opacity-45' aria-hidden /> : sortDir === 'asc' ? <ArrowUp className='h-3.5 w-3.5' aria-hidden /> : <ArrowDown className='h-3.5 w-3.5' aria-hidden />;

  return (
    <div className='space-y-2'>
      <div className='flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between'>
        <div className='min-w-0'>
          <p className='sr-only'>Classer le tableau</p>
          <div className='flex gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch] sm:flex-wrap sm:overflow-visible'>
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type='button'
                onClick={() => toggleSort(opt.key)}
                aria-pressed={sortKey === opt.key}
                className={cn(
                  'inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60',
                  sortKey === opt.key
                    ? 'border-ij-accent bg-ij-accent text-ij-bg shadow-sm'
                    : 'border-ij-border bg-ij-surface text-ij-text-subtle hover:border-ij-accent/40 hover:text-ij-text',
                )}
              >
                {opt.label}
                <SortIcon k={opt.key} />
                {sortKey === opt.key ? <span className='hidden text-[11px] font-medium opacity-85 lg:inline'>· {opt.hint}</span> : null}
              </button>
            ))}
          </div>
        </div>
        <button
          type='button'
          onClick={exportCsv}
          className='hidden min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border sm:inline-flex border-ij-border bg-ij-surface px-4 py-2.5 text-sm font-semibold text-ij-text transition hover:border-ij-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
        >
          <Download className='h-4 w-4' aria-hidden />
          Exporter CSV
        </button>
      </div>

      {/* Mobile : lignes-cartes compactes, aucune colonne écrasée */}
      <div className='overflow-hidden rounded-2xl border border-ij-border bg-ij-surface shadow-ij-card md:hidden' data-testid='infractions-mobile-table'>
        <div className='grid grid-cols-[1fr_auto] gap-3 border-b border-ij-border bg-ij-surface-3 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide text-ij-text-muted'>
          <span>Infraction · article</span>
          <span>Maîtrise</span>
        </div>
        <ul className='divide-y divide-ij-border/70'>
          {sorted.map((item) => {
            const mastered = hasMaitrise(item.id);
            const tier = getPriorite(item);
            const meta = PRIORITE_META[tier];
            return (
              <li key={item.id} className={cn('relative transition-colors', mastered && 'bg-ij-bg')}>
                <span aria-hidden className={cn('absolute inset-y-0 left-0 w-1', tier === 'core' ? 'bg-ij-danger' : tier === 'freq' ? 'bg-ij-warning' : 'bg-ij-border')} />
                <div className='flex items-center gap-1 py-1 pl-3 pr-2'>
                  <Link
                    href={`/infractions/${encodeURIComponent(item.slug)}`}
                    prefetch={false}
                    aria-label={`Fiche complète : ${stripMdBold(item.infraction)}`}
                    className='min-h-11 min-w-0 flex-1 rounded-xl px-1 py-1.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
                  >
                    <span className='[font-family:Georgia,serif] block text-[16px] font-bold leading-snug text-ij-text [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden'>
                      <FlashcardRichText text={item.infraction} inline />
                    </span>
                    <span className='mt-1 flex min-w-0 items-center gap-1.5 text-xs'>
                      <PriorityDots item={item} className='shrink-0' />
                      <span className={cn('shrink-0 font-bold', tier === 'core' ? 'text-ij-danger' : tier === 'freq' ? 'text-ij-warning' : 'text-ij-text-subtle')}>{meta.label}</span>
                      <span aria-hidden className='text-ij-border'>·</span>
                      <span className='truncate font-ij-mono font-semibold text-ij-accent'>{shortLegalRef(item.legal)}</span>
                    </span>
                    <span className='mt-0.5 block truncate text-xs text-ij-text-subtle'>{familyLabel(item)}</span>
                  </Link>
                  <button
                    type='button'
                    disabled={!maitriseReady}
                    aria-pressed={mastered}
                    aria-label={mastered ? `Retirer ${stripMdBold(item.infraction)} des maîtrisées` : `Marquer ${stripMdBold(item.infraction)} comme maîtrisée`}
                    onClick={() => toggleMaitrise(item.id)}
                    className={cn(
                      'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition active:scale-95 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60',
                      mastered ? 'border-ij-success bg-ij-success text-ij-bg' : 'border-ij-border bg-ij-bg text-ij-text-muted hover:border-ij-accent/50 hover:text-ij-accent',
                      !maitriseReady && 'opacity-50',
                    )}
                  >
                    <Check className='h-5 w-5' aria-hidden />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Desktop : vrai tableau dense et scannable */}
      <div className='hidden overflow-hidden rounded-2xl border border-ij-border bg-ij-surface shadow-ij-card md:block'>
        <div className='max-h-[72vh] overflow-auto'>
          <table className='w-full min-w-[980px] border-collapse text-left' data-testid='infractions-table'>
            <thead className='sticky top-0 z-10 bg-ij-surface-3 shadow-[0_1px_0_#e6e6e1]'>
              <tr className='text-[11px] font-bold uppercase tracking-wider text-ij-text-muted'>
                <th scope='col' className='w-[178px] px-4 py-3'>
                  <button type='button' onClick={() => toggleSort('priorite')} className='inline-flex items-center gap-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'>Chances <SortIcon k='priorite' /></button>
                </th>
                <th scope='col' className='min-w-[260px] px-4 py-3'>
                  <button type='button' onClick={() => toggleSort('nom')} className='inline-flex items-center gap-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'>Infraction <SortIcon k='nom' /></button>
                </th>
                <th scope='col' className='w-[230px] px-4 py-3'>
                  <button type='button' onClick={() => toggleSort('classification')} className='inline-flex items-center gap-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'>Classification <SortIcon k='classification' /></button>
                </th>
                <th scope='col' className='w-[210px] px-4 py-3'>
                  <button type='button' onClick={() => toggleSort('article')} className='inline-flex items-center gap-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'>Article <SortIcon k='article' /></button>
                </th>
                <th scope='col' className='w-[150px] px-4 py-3'>
                  <button type='button' onClick={() => toggleSort('nature')} className='inline-flex items-center gap-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'>Nature <SortIcon k='nature' /></button>
                </th>
                <th scope='col' className='w-[92px] px-3 py-3 text-center'>Maîtrise</th>
                <th scope='col' className='w-[52px] px-2 py-3'><span className='sr-only'>Ouvrir la fiche</span></th>
              </tr>
            </thead>
            <tbody className='divide-y divide-ij-border/70'>
              {sorted.map((item, index) => {
                const mastered = hasMaitrise(item.id);
                return (
                  <tr
                    key={item.id}
                    className={cn(
                      'transition-colors hover:bg-ij-bg',
                      index % 2 === 1 && 'bg-ij-surface',
                      mastered && 'bg-ij-bg',
                    )}
                  >
                    <td className='px-4 py-3 align-middle'><PriorityBadge item={item} compact /></td>
                    <td className='px-4 py-3 align-middle'>
                      <Link
                        href={`/infractions/${encodeURIComponent(item.slug)}`}
                        prefetch={false}
                        aria-label={`Fiche complète : ${stripMdBold(item.infraction)}`}
                        className='[font-family:Georgia,serif] text-[15px] font-bold leading-snug text-ij-text underline-offset-2 hover:text-ij-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
                      >
                        <FlashcardRichText text={item.infraction} inline />
                      </Link>
                    </td>
                    <td className='px-4 py-3 align-middle'>
                      <span className='block text-sm font-semibold text-ij-text'>{familyLabel(item)}</span>
                      <span className='mt-0.5 block text-xs leading-snug text-ij-text-subtle'>{item.groupTitle}</span>
                    </td>
                    <td className='px-4 py-3 align-middle font-ij-mono text-[13px] font-semibold leading-snug text-ij-accent'>{item.legal}</td>
                    <td className='px-4 py-3 align-middle'>
                      <span className='block text-sm font-bold text-ij-text'>{getInfractionNature(item) === 'a-verifier' ? '—' : NATURE_META[getInfractionNature(item)].label}</span>
                    </td>
                    <td className='px-3 py-3 text-center align-middle'>
                      <button
                        type='button'
                        disabled={!maitriseReady}
                        aria-pressed={mastered}
                        aria-label={mastered ? `Retirer ${stripMdBold(item.infraction)} des maîtrisées` : `Marquer ${stripMdBold(item.infraction)} comme maîtrisée`}
                        onClick={(e) => { e.stopPropagation(); toggleMaitrise(item.id); }}
                        className={cn(
                          'inline-flex h-10 w-10 items-center justify-center rounded-full border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60',
                          mastered ? 'border-ij-success bg-ij-success text-ij-bg' : 'border-ij-border bg-ij-bg text-ij-text-muted hover:border-ij-accent/50 hover:text-ij-accent',
                          !maitriseReady && 'opacity-50',
                        )}
                      >
                        <Check className='h-5 w-5' aria-hidden />
                      </button>
                    </td>
                    <td className='px-2 py-3 text-center align-middle'>
                      <button
                        type='button'
                        onClick={(e) => { e.stopPropagation(); onOpenInListe(item.id); }}
                        aria-label={`Voir ${stripMdBold(item.infraction)} dans la liste détaillée`}
                        className='inline-flex h-10 w-10 items-center justify-center rounded-full text-ij-accent transition hover:bg-ij-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
                      >
                        <ChevronRight className='h-5 w-5' aria-hidden />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
