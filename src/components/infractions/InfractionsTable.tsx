'use client';

import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronRight, List, X } from 'lucide-react';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { InfractionDetailContent } from '@/components/infractions/InfractionDetailContent';
import { RecapBulletCell } from '@/components/recapitulatif/RecapBulletCell';
import {
  type InfractionCatalogItem,
  PRIORITE_EXAMEN_BADGE,
  PRIORITE_ORDER,
  type RecapPriorite,
} from '@/data/recapitulatif-data';
import { cn } from '@/utils/cn';
import { condenseMaterielKeys, derivePeineFromLegal, peineTierTextClass, stripMdBold } from '@/utils/infraction-display-derive';

type SortKey = 'examen' | 'nom' | 'article' | 'peine';
type SortDir = 'asc' | 'desc';

function peineSortValue(legal: string): number {
  const { label, tier } = derivePeineFromLegal(legal);
  if (tier === 'crime') return 1000;
  if (tier === 'contravention') return -1;
  const m = label.match(/(\d+)\s*ans/);
  return m ? parseInt(m[1]!, 10) : 0;
}

type Props = {
  rows: InfractionCatalogItem[];
  onOpenInListe: (id: string) => void;
};

export function InfractionsTable({ rows, onOpenInListe }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>('examen');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [drawerItem, setDrawerItem] = useState<InfractionCatalogItem | null>(null);

  const toggleSort = (k: SortKey) => {
    if (sortKey === k) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortKey(k);
      setSortDir('asc');
    }
  };

  const sorted = useMemo(() => {
    const list = [...rows];
    const dir = sortDir === 'asc' ? 1 : -1;
    list.sort((a, b) => {
      if (sortKey === 'examen') {
        const pa = PRIORITE_ORDER[(a.priorite ?? 'secours') as RecapPriorite];
        const pb = PRIORITE_ORDER[(b.priorite ?? 'secours') as RecapPriorite];
        if (pa !== pb) return (pa - pb) * dir;
        const fasc = a.fascicule.localeCompare(b.fascicule, 'fr');
        if (fasc !== 0) return fasc * dir;
        return stripMdBold(a.infraction).localeCompare(stripMdBold(b.infraction), 'fr') * dir;
      }
      if (sortKey === 'nom') {
        const cmp = stripMdBold(a.infraction).localeCompare(stripMdBold(b.infraction), 'fr');
        return cmp * dir;
      }
      if (sortKey === 'article') {
        return a.legal.localeCompare(b.legal, 'fr') * dir;
      }
      return (peineSortValue(a.legal) - peineSortValue(b.legal)) * dir;
    });
    return list;
  }, [rows, sortDir, sortKey]);

  const exportCsv = useCallback(() => {
    const header = [
      'INFRACTION',
      'FASCICULE',
      'THEME',
      'ARTICLE',
      'ELEMENT_MATERIEL_CONDENSE',
      'ELEMENT_MORAL_TEXTE',
      'PEINE',
    ];
    const lines = sorted.map((r) => {
      const peine = derivePeineFromLegal(r.legal);
      const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
      return [
        esc(stripMdBold(r.infraction)),
        r.fascicule,
        esc(r.groupTitle),
        esc(r.legal),
        esc(condenseMaterielKeys(r.materiel)),
        esc(stripMdBold(r.moral)),
        esc(peine.label),
      ].join(';');
    });
    const bom = '\ufeff';
    const blob = new Blob([bom + header.join(';') + '\n' + lines.join('\n')], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `infractions-opj-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [sorted]);

  const SortInd = ({ k }: { k: SortKey }) =>
    sortKey === k ? (
      <span className='ml-1 text-[10px]' aria-hidden>
        {sortDir === 'asc' ? '↑' : '↓'}
      </span>
    ) : (
      <span className='ml-1 text-[10px] opacity-40' aria-hidden>
        ↕
      </span>
    );

  return (
    <div className='space-y-5'>
      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div className='min-w-0 space-y-2'>
          <p className='text-xs font-semibold uppercase tracking-[0.12em] text-ij-text-subtle'>Tri du référentiel</p>
          <div className='flex flex-wrap gap-2'>
            {(
              [
                ['examen', 'Probabilité examen', '↑ prioritaire d’abord'] as const,
                ['nom', 'Nom', 'A → Z'] as const,
                ['article', 'Article', ''] as const,
                ['peine', 'Peine', ''] as const,
              ] as const
            ).map(([k, label, hint]) => (
              <button
                key={k}
                type='button'
                onClick={() => toggleSort(k)}
                className={cn(
                  'rounded-full border px-3 py-1.5 text-xs font-medium transition',
                  sortKey === k
                    ? 'border-ij-accent/55 bg-ij-accent/15 text-ij-text shadow-[0_0_20px_-8px_rgba(18,26,43,0.10)]'
                    : 'border-ij-border bg-ij-text/[0.04] text-ij-text-muted hover:border-ij-border-strong',
                )}
              >
                {label}
                {sortKey === k ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ''}
                {hint && sortKey === k && k === 'examen' ? (
                  <span className='ml-1 text-[10px] opacity-80'>({hint})</span>
                ) : null}
              </button>
            ))}
          </div>
          <p className='hidden text-[11px] text-ij-text-subtle md:block'>
            Astuce : Ctrl+F pour chercher dans le tableau une fois affiché.
          </p>
        </div>
        <button
          type='button'
          onClick={exportCsv}
          className='inline-flex items-center justify-center rounded-xl border border-ij-border bg-ij-text/[0.06] px-4 py-2.5 font-ij-sans text-sm font-semibold text-ij-text transition hover:bg-ij-text/[0.1]'
        >
          Exporter CSV
        </button>
      </div>

      {/* Vue cartes — mobile : tout visible sans défilement horizontal */}
      <div className='space-y-3 md:hidden'>
        {sorted.map((item) => (
          <InfractionMobileCard
            key={item.id}
            item={item}
            onOpen={() => setDrawerItem(item)}
            onListe={() => onOpenInListe(item.id)}
          />
        ))}
      </div>

      <div className='relative hidden md:block'>
        <div className='overflow-hidden rounded-2xl border border-ij-border/90 bg-ij-bg/80 shadow-ij-elevated ring-1 ring-ij-border/40'>
          <div className='overflow-x-auto'>
            <table role='grid' className='w-full min-w-[1000px] border-collapse text-left'>
            <thead>
              <tr className='border-b border-ij-border/80 bg-gradient-to-b from-ij-surface to-ij-surface-2'>
                <th scope='col' className='w-[118px] min-w-[118px] px-2 py-3 text-xs font-semibold uppercase tracking-wider text-ij-text-subtle'>
                  <button
                    type='button'
                    onClick={() => toggleSort('examen')}
                    className='inline-flex flex-col items-start rounded text-left focus-visible:outline focus-visible:ring-2 focus-visible:ring-ij-accent/60'
                  >
                    <span className='inline-flex items-center'>
                      Examin.
                      <SortInd k='examen' />
                    </span>
                    <span className='mt-1 text-[9px] font-normal normal-case tracking-normal text-ij-text-subtle/85'>
                      + → − probable
                    </span>
                  </button>
                </th>
                <th scope='col' className='min-w-[200px] px-3 py-3 text-xs font-semibold uppercase tracking-wider text-ij-text-subtle'>
                  <button
                    type='button'
                    onClick={() => toggleSort('nom')}
                    className='inline-flex items-center rounded focus-visible:outline focus-visible:ring-2 focus-visible:ring-ij-accent/60'
                  >
                    Infraction
                    <SortInd k='nom' />
                  </button>
                </th>
                <th scope='col' className='w-[160px] px-3 py-3 text-xs font-semibold uppercase tracking-wider text-ij-text-subtle'>
                  <button
                    type='button'
                    onClick={() => toggleSort('article')}
                    className='inline-flex items-center rounded focus-visible:outline focus-visible:ring-2 focus-visible:ring-ij-accent/60'
                  >
                    Article
                    <SortInd k='article' />
                  </button>
                </th>
                <th
                  scope='col'
                  className='w-[220px] px-3 py-3 text-xs font-semibold uppercase tracking-wider text-ij-text-subtle'
                >
                  Élément matériel
                </th>
                <th
                  scope='col'
                  className='min-w-[260px] max-w-[380px] px-3 py-3 text-xs font-semibold uppercase tracking-wider text-ij-text-subtle'
                >
                  <span className='block'>Élément moral</span>
                  <span className='mt-1 block font-normal normal-case tracking-normal text-[10px] text-ij-text-subtle/90'>
                    Formulation à réciter (programme)
                  </span>
                </th>
                <th scope='col' className='w-[140px] px-3 py-3 text-xs font-semibold uppercase tracking-wider text-ij-text-subtle'>
                  <button
                    type='button'
                    onClick={() => toggleSort('peine')}
                    className='inline-flex items-center rounded focus-visible:outline focus-visible:ring-2 focus-visible:ring-ij-accent/60'
                  >
                    Peine princ.
                    <SortInd k='peine' />
                  </button>
                </th>
                <th scope='col' className='w-[48px] px-2 py-3 text-xs font-semibold uppercase tracking-wider text-ij-text-subtle'>
                  <span className='sr-only'>Ouvrir</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((item, ri) => (
                <TableRow
                  key={item.id}
                  rowIndex={ri}
                  item={item}
                  onRowClick={() => setDrawerItem(item)}
                  onArrowListe={() => onOpenInListe(item.id)}
                />
              ))}
            </tbody>
          </table>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {drawerItem ? (
          <>
            <motion.button
              type='button'
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className='fixed inset-0 z-[60] bg-ij-primary'
              aria-label='Fermer'
              onClick={() => setDrawerItem(null)}
            />
            <motion.aside
              role='dialog'
              aria-modal='true'
              aria-labelledby='infraction-drawer-title'
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className='fixed inset-y-0 right-0 z-[70] flex w-full max-w-[min(100vw,560px)] flex-col border-l border-ij-border/80 bg-gradient-to-b from-ij-surface to-ij-bg shadow-2xl'
            >
              <div className='flex items-center justify-between border-b border-ij-border/80 px-4 py-3'>
                <h2 id='infraction-drawer-title' className='sr-only'>
                  Détail de l’infraction
                </h2>
                <button
                  type='button'
                  onClick={() => setDrawerItem(null)}
                  className='ml-auto rounded-lg p-2 text-ij-text-muted hover:bg-ij-text/[0.06] hover:text-ij-text focus-visible:outline focus-visible:ring-2 focus-visible:ring-ij-accent/50'
                  aria-label='Fermer le panneau'
                >
                  <X className='h-5 w-5' />
                </button>
              </div>
              <div className='flex-1 overflow-y-auto px-4 py-4'>
                {drawerItem ? <InfractionDetailContent item={drawerItem} /> : null}
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function InfractionMobileCard({
  item,
  onOpen,
  onListe,
}: {
  item: InfractionCatalogItem;
  onOpen: () => void;
  onListe: () => void;
}) {
  const peine = derivePeineFromLegal(item.legal);
  const pTier = (item.priorite ?? 'secours') as RecapPriorite;
  const pBadge = PRIORITE_EXAMEN_BADGE[pTier];
  return (
    <article className='group rounded-2xl border border-ij-border/90 bg-gradient-to-br from-ij-surface via-ij-surface-2 to-ij-bg shadow-ij-card ring-1 ring-ij-border/40 transition hover:border-ij-accent/35 hover:shadow-[0_20px_50px_-18px_rgba(18,26,43,0.10)]'>
      <button
        type='button'
        onClick={onOpen}
        className='w-full rounded-2xl p-4 text-left transition hover:bg-ij-text/[0.02]'
      >
        <div className='flex items-start justify-between gap-3'>
          <span
            className={cn(
              'shrink-0 rounded-lg border px-2 py-1 text-[9px] font-bold uppercase tracking-wide',
              pBadge.className,
            )}
          >
            {pBadge.label}
          </span>
          <span className='rounded-md border border-ij-border bg-ij-text/[0.04] px-2 py-0.5 font-ij-sans text-[10px] font-semibold text-ij-text-subtle'>
            {item.fascicule}
          </span>
        </div>
        <p className='mt-3 font-ij-display text-base font-bold leading-snug text-ij-text'>
          <FlashcardRichText text={item.infraction} inline />
        </p>
        <p className='mt-2 font-ij-mono text-xs text-ij-accent/95'>
          {item.legal}
        </p>
        <div className='mt-3 grid grid-cols-2 gap-2 text-left'>
          <div className='rounded-xl border border-ij-border/60 bg-ij-text/[0.03] px-2.5 py-2'>
            <p className='text-[9px] font-bold uppercase tracking-wide text-ij-text-subtle'>Matériel</p>
            <p className='mt-1 line-clamp-3 text-[11px] leading-snug text-ij-text-muted'>{condenseMaterielKeys(item.materiel)}</p>
          </div>
          <div className='rounded-xl border border-ij-border/60 bg-ij-text/[0.03] px-2.5 py-2'>
            <p className='text-[9px] font-bold uppercase tracking-wide text-ij-text-subtle'>Peine</p>
            <p
              className={cn(
                'mt-1 font-[family-name:var(--font-jetbrains-mono),ui-monospace,monospace] text-[11px] font-semibold',
                peineTierTextClass(peine.tier),
              )}
            >
              {peine.label}
            </p>
          </div>
        </div>
        <div className='mt-3 rounded-xl border border-ij-success/15 bg-ij-success/[0.06] px-2.5 py-2'>
          <p className='text-[9px] font-bold uppercase tracking-wide text-ij-success/90'>Élément moral</p>
          <div className='mt-1 max-h-[4.5rem] overflow-hidden'>
            <RecapBulletCell text={item.moral} compact density='micro' />
          </div>
        </div>
      </button>
      <div className='border-t border-ij-border/60 px-3 pb-3'>
        <button
          type='button'
          onClick={onListe}
          className='flex w-full items-center justify-center gap-2 rounded-xl border border-ij-accent/25 bg-ij-accent/10 py-2.5 font-ij-sans text-xs font-semibold text-ij-accent transition hover:bg-ij-accent/18'
        >
          <List className='h-3.5 w-3.5' aria-hidden />
          Voir dans la liste
          <ChevronRight className='h-3.5 w-3.5' aria-hidden />
        </button>
      </div>
    </article>
  );
}

function TableRow({
  item,
  rowIndex,
  onRowClick,
  onArrowListe,
}: {
  item: InfractionCatalogItem;
  rowIndex: number;
  onRowClick: () => void;
  onArrowListe: () => void;
}) {
  const peine = derivePeineFromLegal(item.legal);
  const pTier = (item.priorite ?? 'secours') as RecapPriorite;
  const pBadge = PRIORITE_EXAMEN_BADGE[pTier];
  return (
    <tr
      className={cn(
        'cursor-pointer border-b border-ij-border/40 transition-colors',
        rowIndex % 2 === 0 ? 'bg-ij-text/[0.015]' : 'bg-transparent',
        'hover:bg-ij-accent/[0.06]',
      )}
      onClick={onRowClick}
    >
      <td className='w-[118px] min-w-[118px] px-2 py-3 align-top'>
        <span
          className={cn(
            'inline-flex max-w-[7.5rem] rounded-md border px-1.5 py-0.5 text-[9px] font-bold uppercase leading-tight tracking-wide',
            pBadge.className,
          )}
        >
          {pBadge.label}
        </span>
      </td>
      <td className='min-w-[200px] px-3 py-3 align-top'>
        <p className='font-medium text-ij-text'>
          <FlashcardRichText text={item.infraction} inline />
        </p>
        <div className='mt-2 flex flex-wrap gap-1.5'>
          <span className='rounded-md border border-ij-danger/35 bg-ij-danger/10 px-2 py-0.5 text-[9px] font-bold uppercase text-ij-danger'>
            Épreuve 1 — Qualif.
          </span>
          <span className='rounded-md border border-ij-border bg-ij-text/[0.04] px-2 py-0.5 font-ij-sans text-[10px] font-bold text-ij-text-subtle'>
            {item.fascicule}
          </span>
          <span className='max-w-full truncate rounded-md border border-ij-accent/30 bg-ij-accent/10 px-2 py-0.5 font-ij-sans text-[10px] font-semibold text-ij-accent'>
            {item.groupTitle}
          </span>
        </div>
      </td>
      <td className='w-[160px] px-3 py-3 align-top font-ij-mono text-sm text-ij-accent'>
        {item.legal}
      </td>
      <td className='w-[220px] px-3 py-3 align-top text-sm leading-snug text-ij-text'>
        <span className='line-clamp-2'>{condenseMaterielKeys(item.materiel)}</span>
      </td>
      <td className='min-w-[240px] max-w-[400px] px-3 py-3 align-top'>
        <RecapBulletCell text={item.moral} compact density='compact' />
      </td>
      <td
        className={cn(
          'w-[140px] px-3 py-3 align-top font-[family-name:var(--font-jetbrains-mono),ui-monospace,monospace] text-sm',
          peineTierTextClass(peine.tier),
        )}
      >
        {peine.label}
      </td>
      <td className='w-[48px] px-2 py-3 align-middle text-center'>
        <button
          type='button'
          onClick={(e) => {
            e.stopPropagation();
            onArrowListe();
          }}
          className='inline-flex rounded-lg p-2 text-ij-accent hover:bg-ij-accent/15 focus-visible:outline focus-visible:ring-2 focus-visible:ring-ij-accent/50'
          aria-label='Voir dans la liste détaillée'
        >
          <ArrowRight className='h-5 w-5' />
        </button>
      </td>
    </tr>
  );
}
