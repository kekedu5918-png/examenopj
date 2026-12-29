'use client';

import { type ReactNode,useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';

import {
  INFRACTION_FAMILY_OPTIONS,
  type InfractionFamily,
} from '@/data/infractions-family-filter';
import type { RecapPriorite } from '@/data/infractions-public';
import { cn } from '@/utils/cn';
import {
  type InfractionNature,
  NATURE_META,
  PRIORITE_META,
} from '@/utils/infractions-table';

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
  familyFilter: InfractionFamily;
  onSelectFamily: (family: InfractionFamily) => void;
  familyCounts: Map<InfractionFamily, number>;
  total: number;
  prioriteTier: RecapPriorite | 'all';
  onPrioriteChange: (tier: RecapPriorite | 'all') => void;
  prioriteCounts: Record<RecapPriorite, number>;
  natureFilter: InfractionNature | 'all';
  onNatureChange: (nature: InfractionNature | 'all') => void;
  natureCounts: Record<InfractionNature, number>;
  /** Le mode Par cœur / Tableau / Cartes, rendu dans la même zone. */
  viewToggle?: ReactNode;
  /** Compteur unique de la liste : fiches visibles / fiches filtrées. */
  visibleCount: number;
  filteredCount: number;
  hasActiveFilters: boolean;
  onReset: () => void;
};

/** Libellés courts des puces familles (les libellés longs restent au hub). */
const FAMILY_CHIP_LABELS: Record<InfractionFamily, string> = {
  all: 'Toutes',
  personnes: 'Personnes',
  biens: 'Biens',
  circulation: 'Circulation',
  'ordre-public': 'Ordre public',
  stupefiants: 'Stupéfiants',
  'mineurs-famille': 'Mineurs & famille',
  armes: 'Armes',
};

const chipBase =
  'inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 motion-reduce:transition-none';

/**
 * Rangée de puces défilante AVEC indice visible (chantier mobile D2,
 * audit 2026-12-24) : la scrollbar est masquée, donc un fondu + une
 * flèche en pastille verte signalent qu'il reste des puces à droite ;
 * l'indice disparaît quand la fin de la rangée est atteinte. Le retour
 * à la ligne a été écarté : 891 px de puces familles feraient 3 à 4
 * rangées dans une barre déjà épinglée (~340 px), ce qui repousserait
 * la première fiche hors du premier écran.
 */
function HintedScrollRow({
  children,
  ariaLabel,
  className,
}: {
  children: ReactNode;
  ariaLabel?: string;
  className?: string;
}) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const update = () =>
      setCanScrollRight(el.scrollWidth - el.clientWidth - el.scrollLeft > 4);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <div className='relative'>
      <div
        ref={rowRef}
        onScroll={() => {
          const el = rowRef.current;
          if (el) setCanScrollRight(el.scrollWidth - el.clientWidth - el.scrollLeft > 4);
        }}
        role={ariaLabel ? 'group' : undefined}
        aria-label={ariaLabel}
        className={cn(
          'flex gap-1.5 overflow-x-auto pb-0.5 pr-8 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          className,
        )}
      >
        {children}
      </div>
      {canScrollRight ? (
        <div
          aria-hidden
          data-testid='chip-row-scroll-hint'
          className='pointer-events-none absolute inset-y-0 right-0 flex items-center bg-gradient-to-l from-ij-surface via-ij-surface/90 to-transparent pl-8'
        >
          <span className='flex h-6 w-6 items-center justify-center rounded-full bg-ij-accent text-white shadow'>
            <ChevronRight className='h-4 w-4' />
          </span>
        </div>
      ) : null}
    </div>
  );
}
const chipIdle = 'border-ij-border bg-ij-bg text-ij-text-subtle hover:text-ij-text';
const chipActive = 'border-ij-accent bg-ij-accent text-white';

/**
 * Zone de contrôles UNIQUE de /infractions (revue générale, chantier 1 — R3) :
 * recherche, familles, l'unique système de priorité (points + libellé,
 * PRIORITE_META), la nature, le choix de vue (Cartes / Tableau / Par cœur)
 * et le seul compteur de la page, le tout épinglé en tête de liste.
 * Le second système de priorité (boutons « ●●● 15 incontournables » /
 * « ●●○ 69 forte chance ») a été supprimé : ces puces-ci sont les seules.
 */
export function InfractionsControlBar({
  query,
  onQueryChange,
  familyFilter,
  onSelectFamily,
  familyCounts,
  total,
  prioriteTier,
  onPrioriteChange,
  prioriteCounts,
  natureFilter,
  onNatureChange,
  natureCounts,
  viewToggle,
  visibleCount,
  filteredCount,
  hasActiveFilters,
  onReset,
}: Props) {
  const showNature = natureCounts['a-verifier'] < total / 2;
  // Lot design « finitions » (2026-12-28) : sur mobile, les rangées de
  // filtres et le choix de vue vivent dans un panneau replié par défaut
  // — la barre épinglée ne garde que la recherche et la rangée méta
  // (bouton Filtres, compteur, réinitialisation), ce qui rend ~110 px
  // de hauteur utile pendant le défilement (la barre occupait
  // ~34–36 % du viewport à 390 px). Sur desktop (sm+), le panneau est
  // toujours déplié. Aucun filtre n'est supprimé : le bouton annonce
  // le nombre de filtres actifs quand le panneau est fermé.
  const [filtersOpen, setFiltersOpen] = useState(false);
  const activeFilterCount =
    (familyFilter !== 'all' ? 1 : 0) +
    (prioriteTier !== 'all' ? 1 : 0) +
    (natureFilter !== 'all' ? 1 : 0);

  return (
    <div
      data-testid='infractions-control-bar'
      className='sticky top-[65px] z-30 mb-3 space-y-1.5 rounded-3xl border border-ij-border bg-ij-surface/95 p-2 shadow-ij-card backdrop-blur sm:space-y-2 sm:p-2.5'
    >
      <div className='relative'>
        <label htmlFor='inf-search' className='sr-only'>
          Rechercher une infraction, un article ou un thème
        </label>
        <Search
          className='pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ij-text-muted'
          aria-hidden
        />
        <input
          id='inf-search'
          data-testid='infractions-search'
          type='search'
          inputMode='search'
          autoComplete='off'
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder='Rechercher : vol, 223-1…'
          className='min-h-11 w-full rounded-2xl border border-ij-border bg-ij-bg py-2.5 pl-12 pr-12 text-base text-ij-text outline-none placeholder:text-ij-text-muted focus:border-ij-accent focus:ring-2 focus:ring-ij-accent/25 [&::-webkit-search-cancel-button]:hidden'
        />
        {query ? (
          <button
            type='button'
            onClick={() => onQueryChange('')}
            aria-label='Effacer la recherche'
            className='absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-2xl text-ij-text-subtle transition-colors hover:text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ij-accent/60'
          >
            <X className='h-5 w-5' aria-hidden />
          </button>
        ) : null}
      </div>

      <div
        id='infractions-filtres-panel'
        data-testid='infractions-filters-panel'
        className={cn('space-y-2', filtersOpen ? 'block' : 'hidden', 'sm:block')}
      >
      <HintedScrollRow ariaLabel='Filtrer par famille'>
        {INFRACTION_FAMILY_OPTIONS.map((opt) => {
          const active = familyFilter === opt.id;
          return (
            <button
              key={opt.id}
              type='button'
              data-testid='infraction-family-chip'
              data-family={opt.id}
              aria-pressed={active}
              onClick={() => onSelectFamily(opt.id)}
              className={cn(chipBase, active ? chipActive : chipIdle)}
            >
              {FAMILY_CHIP_LABELS[opt.id]}
              <span className='tabular-nums'>{familyCounts.get(opt.id) ?? 0}</span>
            </button>
          );
        })}
      </HintedScrollRow>

      {/* D1 (audit 2026-12-24) : les deux groupes portent shrink-0 — sans
          quoi ils se comprimaient à la largeur du conteneur et leurs puces
          recouvraient le groupe suivant au lieu de faire défiler la rangée. */}
      <HintedScrollRow className='items-center gap-3'>
        <div
          className='flex shrink-0 items-center gap-1.5'
          role='group'
          aria-label='Filtrer par priorité de révision'
        >
          <button
            type='button'
            aria-pressed={prioriteTier === 'all'}
            onClick={() => onPrioriteChange('all')}
            className={cn(chipBase, prioriteTier === 'all' ? chipActive : chipIdle)}
          >
            Toutes · {total}
          </button>
          {(['core', 'freq', 'secours'] as RecapPriorite[]).map((tier) => {
            const meta = PRIORITE_META[tier];
            const active = prioriteTier === tier;
            return (
              <button
                key={tier}
                type='button'
                aria-pressed={active}
                title={meta.description}
                onClick={() => onPrioriteChange(tier)}
                className={cn(chipBase, active ? chipActive : chipIdle)}
              >
                <span aria-hidden className='tracking-[0.18em]'>
                  {'●'.repeat(meta.dots)}
                  {'○'.repeat(3 - meta.dots)}
                </span>
                {meta.label} · {prioriteCounts[tier]}
              </button>
            );
          })}
        </div>
        {showNature ? (
          <div
            className='flex shrink-0 items-center gap-1.5'
            role='group'
            aria-label='Filtrer par nature'
          >
            <button
              type='button'
              aria-pressed={natureFilter === 'all'}
              onClick={() => onNatureChange('all')}
              className={cn(chipBase, natureFilter === 'all' ? chipActive : chipIdle)}
            >
              Toute nature
            </button>
            {(['crime', 'delit', 'contravention', 'a-verifier'] as InfractionNature[])
              .filter((n) => natureCounts[n] > 0)
              .map((nature) => (
                <button
                  key={nature}
                  type='button'
                  aria-pressed={natureFilter === nature}
                  onClick={() => onNatureChange(nature)}
                  className={cn(chipBase, natureFilter === nature ? chipActive : chipIdle)}
                >
                  {NATURE_META[nature].label} · {natureCounts[nature]}
                </button>
              ))}
          </div>
        ) : null}
      </HintedScrollRow>

      {viewToggle ? <div className='flex'>{viewToggle}</div> : null}
      </div>

      <div className='flex flex-wrap items-center gap-2 border-t border-ij-border pt-2'>
        <button
          type='button'
          data-testid='infractions-filters-toggle'
          aria-expanded={filtersOpen}
          aria-controls='infractions-filtres-panel'
          onClick={() => setFiltersOpen((open) => !open)}
          className='inline-flex min-h-11 items-center gap-1.5 rounded-full border border-ij-border bg-ij-surface px-3 py-1.5 text-[13px] font-semibold text-ij-text transition hover:text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:hidden'
        >
          <SlidersHorizontal className='h-4 w-4' aria-hidden />
          Filtres
          {activeFilterCount > 0 ? (
            <span className='inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-ij-accent px-1 text-[11px] font-bold text-white'>
              {activeFilterCount}
            </span>
          ) : null}
          <ChevronDown
            className={cn('h-4 w-4 transition-transform', filtersOpen && 'rotate-180')}
            aria-hidden
          />
        </button>
        <p className='ml-auto flex items-center gap-2 text-sm font-semibold text-ij-text' aria-live='polite'>
          <span className='tabular-nums'>
            {visibleCount < filteredCount
              ? `${visibleCount}/${filteredCount} affichées`
              : `${filteredCount} affichée${filteredCount > 1 ? 's' : ''}`}
          </span>
          {query.trim() ? (
            <span className='font-medium text-ij-text-subtle'>pour « {query.trim()} »</span>
          ) : null}
        </p>
        {hasActiveFilters ? (
          <button
            type='button'
            onClick={onReset}
            className='inline-flex min-h-11 items-center gap-1.5 rounded-full border border-ij-border bg-ij-surface px-3 py-1.5 text-[13px] font-semibold text-ij-text-subtle transition hover:text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            <RotateCcw className='h-3.5 w-3.5' aria-hidden /> Réinitialiser
          </button>
        ) : null}
      </div>
    </div>
  );
}
