'use client';

import { type RefObject, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { BookOpen, ChevronDown, Info, RotateCcw, Search, X } from 'lucide-react';

import { ContentReviewStrip } from '@/components/content/ContentReviewStrip';
import { InfractionCard } from '@/components/infractions/InfractionCard';
import { InfractionDetailSheet } from '@/components/infractions/InfractionDetailSheet';
import { InfractionsFamilyHub } from '@/components/infractions/InfractionsFamilyHub';
import { InfractionsMotPourMot } from '@/components/infractions/InfractionsMotPourMot';
import { InfractionsTable } from '@/components/infractions/InfractionsTable';
import { useInfractionMaitrise } from '@/components/infractions/use-infraction-maitrise';
import { type InfractionsViewMode, parseInfractionsVue, ViewToggle } from '@/components/infractions/ViewToggle';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import {
  INFRACTION_FAMILY_OPTIONS,
  type InfractionFamily,
  matchesInfractionFamily,
} from '@/data/infractions-family-filter';
import {
  type InfractionFamilyId,
  PRIORITE_ORDER,
  type PublicInfractionSummaryItem,
  type RecapPriorite,
} from '@/data/infractions-public';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import { cn } from '@/utils/cn';
import {
  countByNature,
  countByPriorite,
  getInfractionNature,
  type InfractionNature,
  NATURE_META,
  PRIORITE_META,
} from '@/utils/infractions-table';
import { normalizeForSearch } from '@/utils/search-normalize';

function stripForSearch(s: string): string {
  return normalizeForSearch(s.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1'));
}

export const INFRACTIONS_PAGE_SIZE = 30;

type InfractionsPageClientProps = {
  initialQuery?: string;
  /** Catalogue enrichi (SSR) pour HTML initial indexable et éviter divergence client/serveur. */
  catalog: PublicInfractionSummaryItem[];
};

export function InfractionsPageClient({ initialQuery = '', catalog }: InfractionsPageClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(() => initialQuery || searchParams.get('q') || '');
  const [familyFilter, setFamilyFilter] = useState<InfractionFamily>(() => {
    const f = searchParams.get('famille');
    return INFRACTION_FAMILY_OPTIONS.some((o) => o.id === f) ? (f as InfractionFamily) : 'all';
  });
  const [prioriteTier, setPrioriteTier] = useState<RecapPriorite | 'all'>(() => {
    const v = searchParams.get('priorite');
    return v === 'core' || v === 'freq' || v === 'secours' ? v : 'all';
  });
  const [natureFilter, setNatureFilter] = useState<InfractionNature | 'all'>(() => {
    const v = searchParams.get('nature');
    return v === 'crime' || v === 'delit' || v === 'contravention' || v === 'a-verifier' ? v : 'all';
  });
  const [selected, setSelected] = useState<PublicInfractionSummaryItem | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const panelTriggerRef = useRef<HTMLElement | null>(null);
  /** Filtres chances/nature repliés (mobile + desktop) : le contenu d'abord.
   *  Ouverts d'emblée si l'URL porte déjà un de ces filtres. */
  const [advancedFiltersOpen, setAdvancedFiltersOpen] = useState(
    () => searchParams.get('priorite') !== null || searchParams.get('nature') !== null,
  );
  /** Liste bornée (lot B) : 30 fiches rendues, « Afficher plus » par paliers de 30. */
  const [visibleCount, setVisibleCount] = useState(INFRACTIONS_PAGE_SIZE);
  const [deepLinkReady, setDeepLinkReady] = useState(false);

  const debouncedQuery = useDebouncedValue(query, 150);
  const shouldReduceMotion = usePrefersReducedMotion();
  const maitrise = useInfractionMaitrise();

  const vue = useMemo(() => parseInfractionsVue(searchParams.get('vue')) ?? 'liste', [searchParams]);
  // URL publique : slug lisible (?inf=meurtre), précalculé côté serveur dans
  // la carte résumée ; les anciens identifiants codés restent acceptés.
  const slugMap = useMemo(() => new Map(catalog.map((i) => [i.id, i.slug])), [catalog]);
  const focusParam = searchParams.get('focus');
  const focusId = useMemo(
    () =>
      focusParam
        ? (catalog.find((i) => i.slug === focusParam || i.id === focusParam)?.id ?? null)
        : null,
    [catalog, focusParam],
  );


  useEffect(() => {
    if (typeof window === 'undefined') return;
    const trimmed = debouncedQuery.trim();
    const next = new URL(window.location.href);
    if (trimmed) next.searchParams.set('q', trimmed);
    else next.searchParams.delete('q');
    const path = `${next.pathname}${next.search}`;
    if (path !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, '', path);
    }
  }, [debouncedQuery]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const next = new URL(window.location.href);
    const setOrDelete = (key: string, value: string) => {
      if (value === 'all') next.searchParams.delete(key);
      else next.searchParams.set(key, value);
    };
    setOrDelete('famille', familyFilter);
    setOrDelete('priorite', prioriteTier);
    setOrDelete('nature', natureFilter);
    const path = `${next.pathname}${next.search}${next.hash}`;
    if (path !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(null, '', path);
    }
  }, [familyFilter, natureFilter, prioriteTier]);

  const catalogIndex = useMemo(() => {
    const m = new Map<string, number>();
    catalog.forEach((item, i) => m.set(item.id, i));
    return m;
  }, [catalog]);

  useEffect(() => {
    if (typeof window === 'undefined' || catalog.length === 0) return;
    const infParam = new URLSearchParams(window.location.search).get('inf');
    if (infParam) {
      const resolved = catalog.find((i) => i.slug === infParam || i.id === infParam);
      if (resolved) {
        setSelected(resolved);
        setPanelOpen(true);
      }
    }
    setDeepLinkReady(true);
  }, [catalog]);

  useEffect(() => {
    if (typeof window === 'undefined' || !deepLinkReady) return;
    const u = new URL(window.location.href);
    if (panelOpen && selected) u.searchParams.set('inf', slugMap.get(selected.id) ?? selected.id);
    else u.searchParams.delete('inf');
    const nextPath = `${u.pathname}${u.search}${u.hash}`;
    if (nextPath !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(null, '', nextPath);
    }
  }, [selected, panelOpen, deepLinkReady, slugMap]);

  const filtered = useMemo(() => {
    const q = stripForSearch(debouncedQuery.trim());
    const list = catalog.filter((item) => {
      if (!matchesInfractionFamily(item, familyFilter)) return false;
      if (prioriteTier !== 'all' && (item.priorite ?? 'secours') !== prioriteTier) return false;
      if (natureFilter !== 'all' && getInfractionNature(item) !== natureFilter) return false;
      if (!q) return true;
      // Recherche sur les champs de la carte résumée : nom, article,
      // classification, segments « mot pour mot » affichés sur les cartes,
      // repère examen et peine simple. Le texte de détail complet n'est
      // pas embarqué dans cette page (il est sur la fiche).
      const hay = `${stripForSearch(item.infraction)} ${stripForSearch(item.legal)} ${stripForSearch(item.groupTitle)} ${stripForSearch(item.motPourMot.materiel.join(' '))} ${stripForSearch(item.motPourMot.moral.join(' '))} ${stripForSearch(item.noteExamen ?? '')} ${stripForSearch(item.peineSimple ?? '')} ${stripForSearch(item.materielExtrait ?? '')} ${stripForSearch(item.moralExtrait ?? '')}`;
      return hay.includes(q);
    });
    const byCatalogOrder = (a: PublicInfractionSummaryItem, b: PublicInfractionSummaryItem) =>
      (catalogIndex.get(a.id) ?? 0) - (catalogIndex.get(b.id) ?? 0);
    if (prioriteTier === 'all') {
      return list.sort(byCatalogOrder);
    }
    return list.sort((a, b) => {
      const pa = PRIORITE_ORDER[(a.priorite ?? 'secours') as RecapPriorite];
      const pb = PRIORITE_ORDER[(b.priorite ?? 'secours') as RecapPriorite];
      if (pa !== pb) return pa - pb;
      return byCatalogOrder(a, b);
    });
  }, [catalog, catalogIndex, debouncedQuery, familyFilter, natureFilter, prioriteTier]);

  useEffect(() => {
    setVisibleCount(INFRACTIONS_PAGE_SIZE);
  }, [debouncedQuery, familyFilter, prioriteTier, natureFilter, vue]);

  // Deep-link ?focus= : élargir la fenêtre bornée jusqu'à la fiche ciblée.
  useEffect(() => {
    if (!focusId) return;
    const idx = filtered.findIndex((i) => i.id === focusId);
    if (idx >= 0) {
      setVisibleCount((c) =>
        idx < c ? c : Math.ceil((idx + 1) / INFRACTIONS_PAGE_SIZE) * INFRACTIONS_PAGE_SIZE,
      );
    }
  }, [focusId, filtered]);

  const visibleFiltered = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount],
  );
  const remainingCount = filtered.length - visibleFiltered.length;

  const familyCounts = useMemo(() => {
    const counts = new Map<InfractionFamily, number>();
    for (const opt of INFRACTION_FAMILY_OPTIONS) {
      counts.set(opt.id, opt.id === 'all' ? catalog.length : catalog.filter((i) => matchesInfractionFamily(i, opt.id)).length);
    }
    return counts;
  }, [catalog]);
  const prioriteCounts = useMemo(() => countByPriorite(catalog), [catalog]);
  const natureCounts = useMemo(() => countByNature(catalog), [catalog]);
  const masteredCount = useMemo(
    () => (maitrise.ready ? catalog.filter((i) => maitrise.has(i.id)).length : 0),
    [catalog, maitrise],
  );
  const masteredPct = catalog.length ? Math.round((masteredCount / catalog.length) * 100) : 0;
  const hasActiveFilters = Boolean(query.trim()) || familyFilter !== 'all' || prioriteTier !== 'all' || natureFilter !== 'all';
  const activeAdvancedCount =
    (prioriteTier !== 'all' ? 1 : 0) + (natureFilter !== 'all' ? 1 : 0);
  const resetFilters = () => {
    setQuery('');
    setFamilyFilter('all');
    setPrioriteTier('all');
    setNatureFilter('all');
  };

  const openInListe = (id: string) => {
    const p = new URLSearchParams(searchParams.toString());
    p.set('vue', 'liste');
    p.set('focus', slugMap.get(id) ?? id);
    router.replace(`${pathname}?${p.toString()}`, { scroll: false });
  };

  const openItem = useCallback((item: PublicInfractionSummaryItem, trigger: HTMLButtonElement) => {
    panelTriggerRef.current = trigger;
    setSelected(item);
    setPanelOpen(true);
  }, []);

  const selectFamily = useCallback(
    (family: InfractionFamilyId) => {
      setFamilyFilter((current) => (current === family ? 'all' : family));
      window.requestAnimationFrame(() => {
        document
          .getElementById('infractions-resultats')
          ?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
      });
    },
    [shouldReduceMotion],
  );

  const listRef = useRef<HTMLDivElement>(null);

  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.infractions} pad='tight'>
      {/* Premier écran utile (lot A) : titre + maîtrise en une rangée,
          stats en ligne, aucun hero avant les infractions. */}
      <div className='mb-2 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 sm:mb-3'>
        <div className='min-w-0'>
          <p className='text-xs font-bold uppercase tracking-[0.14em] text-[#c0392b]'>Référentiel</p>
          <h1 className='font-ij-serif text-3xl font-bold leading-tight tracking-tight text-[#1b4d3e] sm:text-4xl'>
            Infractions
          </h1>
          <p className='mt-0.5 hidden max-w-2xl text-sm leading-snug text-[#5f5f64] sm:block'>
            {catalog.length} infractions : cherche sans taper les accents, repère les incontournables
            et coche celles que tu maîtrises.
          </p>
        </div>
        {/* Progression personnelle seulement si elle existe : un visiteur
            qui n’a encore rien coché ne doit pas voir un faux état
            « Maîtrisées 0/168 » — on affiche le référentiel, neutre. */}
        {masteredCount > 0 ? (
          <div className='flex min-w-[11rem] flex-1 items-center gap-2 sm:max-w-xs' aria-label='Maîtrise'>
            <span className='shrink-0 text-sm font-bold text-[#111113]'>Maîtrisées</span>
            <div className='h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-[#f1f1ee]' role='progressbar' aria-valuenow={masteredPct} aria-valuemin={0} aria-valuemax={100} aria-label='Infractions maîtrisées'>
              <div className='h-full rounded-full bg-[#1a7f4b] transition-[width] duration-500 motion-reduce:transition-none' style={{ width: `${masteredPct}%` }} />
            </div>
            <span className='shrink-0 text-sm font-black tabular-nums text-[#111113]'>
              {masteredCount}<span className='text-[#5f5f64]'>/{catalog.length}</span> · {masteredPct}%
            </span>
          </div>
        ) : (
          <p className='shrink-0 text-sm text-[#5f5f64]'>
            <strong className='tabular-nums text-[#111113]'>{catalog.length}</strong> infractions au référentiel
          </p>
        )}
      </div>
      {maitrise.syncError ? (
        <p role='status' className='mb-2 text-xs font-semibold text-[#c0392b]'>
          Impossible de synchroniser ton compte : ta progression reste enregistrée sur cet appareil.
        </p>
      ) : null}

      <InfractionsFamilyHub
        counts={familyCounts}
        activeFamily={familyFilter}
        total={catalog.length}
        onSelect={selectFamily}
      />

      <div id='infractions-resultats' className='scroll-mt-[76px]' />
      <div className='mb-2 flex flex-wrap items-center gap-2 sm:mb-3'>
        <ViewToggle />
        <button
          type='button'
          onClick={() => { setPrioriteTier('core'); document.getElementById('infractions-filtres')?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' }); }}
          className='hidden min-h-11 items-center gap-1.5 rounded-full border border-[#c0392b]/30 sm:inline-flex bg-[#ffffff] px-3.5 py-2 text-sm font-semibold text-[#111113] transition hover:border-[#c0392b]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60'
          aria-label={`Voir les ${prioriteCounts.core} infractions incontournables`}
          aria-pressed={prioriteTier === 'core'}
        >
          <span aria-hidden className='text-[#c0392b]'>●●●</span>
          <strong className='tabular-nums'>{prioriteCounts.core}</strong> incontournables
        </button>
        <button
          type='button'
          onClick={() => { setPrioriteTier('freq'); document.getElementById('infractions-filtres')?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' }); }}
          className='hidden min-h-11 items-center gap-1.5 rounded-full border border-[#9a6b12]/35 sm:inline-flex bg-[#ffffff] px-3.5 py-2 text-sm font-semibold text-[#111113] transition hover:border-[#9a6b12]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60'
          aria-label={`Voir les ${prioriteCounts.freq} infractions à forte chance`}
          aria-pressed={prioriteTier === 'freq'}
        >
          <span aria-hidden className='text-[#9a6b12]'>●●○</span>
          <strong className='tabular-nums'>{prioriteCounts.freq}</strong> forte chance
        </button>
        <details className='group relative hidden text-sm text-[#5f5f64] md:block'>
          <summary className='inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-[#e6e6e1] bg-[#ffffff] px-4 py-2 font-semibold text-[#111113] transition hover:border-[#1b4d3e]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60 [&::-webkit-details-marker]:hidden'>
            <Info className='h-4 w-4 text-[#1b4d3e]' aria-hidden />
            Comment lire les chances ?
          </summary>
          <div className='absolute right-0 z-40 mt-2 w-[min(28rem,90vw)] space-y-2 rounded-2xl border border-[#e6e6e1] bg-[#ffffff] p-4 leading-relaxed shadow-ij-elevated'>
            <p><strong className='text-[#111113]'>Ce n’est pas une prédiction du sujet.</strong> Aucune statistique d’annales n’est inventée : c’est une priorité de révision éditoriale, issue du champ « priorité examen » déjà présent dans les fiches et des listes à savoir par cœur.</p>
            <p><strong className='text-[#111113]'>●●● Incontournable</strong> : {PRIORITE_META.core.description}</p>
            <p><strong className='text-[#111113]'>●●○ Forte chance</strong> : {PRIORITE_META.freq.description}</p>
            <p><strong className='text-[#111113]'>●○○ À connaître</strong> : {PRIORITE_META.secours.description} Elle peut donc quand même tomber : on la révise après les deux premiers niveaux.</p>
          </div>
        </details>
      </div>

      <div id='infractions-filtres' className='scroll-mt-[76px]' />
      <GlassCard
        radius='3xl'
        className={cn(
          'z-30 mb-2 scroll-mt-32 space-y-2 border-[#e6e6e1] bg-[#ffffff]/95 p-2.5 shadow-ij-card backdrop-blur lg:static',
          advancedFiltersOpen ? 'static' : 'sticky top-[65px]',
        )}
        padding=''
      >
        <div className='relative'>
          <label htmlFor='inf-search' className='sr-only'>Rechercher une infraction, un article ou un thème</label>
          <Search className='pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6b6b70]' aria-hidden />
          <input
            id='inf-search'
            data-testid='infractions-search'
            type='search' inputMode='search' autoComplete='off'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Rechercher : vol, 223-1…'
            className='min-h-11 w-full rounded-2xl border border-[#e6e6e1] bg-[#f7f7f5] py-2.5 pl-12 pr-12 text-base text-[#111113] outline-none placeholder:text-[#6b6b70] focus:border-[#1b4d3e] focus:ring-2 focus:ring-[#1b4d3e]/25 [&::-webkit-search-cancel-button]:hidden'
          />
          {query ? (
            <button
              type='button'
              onClick={() => setQuery('')}
              aria-label='Effacer la recherche'
              className='absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-2xl text-[#5f5f64] transition-colors hover:text-[#111113] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1b4d3e]/60'
            >
              <X className='h-5 w-5' aria-hidden />
            </button>
          ) : null}
        </div>

        <div
          className={cn(
            'border-t border-[#e6e6e1] pt-2.5',
            !advancedFiltersOpen && 'hidden',
          )}
        >
        <div className='grid gap-3 lg:grid-cols-2'>
          <div>
            <p className='mb-2 text-xs font-bold uppercase tracking-wide text-[#6b6b70]'>Chances à l’épreuve</p>
            <div className='flex gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch] lg:flex-wrap lg:overflow-visible' role='group' aria-label='Filtrer par priorité de révision'>
              <button type='button' aria-pressed={prioriteTier === 'all'} onClick={() => setPrioriteTier('all')} className={cn('min-h-11 shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60', prioriteTier === 'all' ? 'border-[#111113] bg-[#111113] text-[#f7f7f5]' : 'border-[#e6e6e1] bg-[#f7f7f5] text-[#5f5f64] hover:text-[#111113]')}>
                Toutes · {catalog.length}
              </button>
              {(['core', 'freq', 'secours'] as RecapPriorite[]).map((tier) => (
                <button
                  key={tier}
                  type='button'
                  aria-pressed={prioriteTier === tier}
                  onClick={() => setPrioriteTier(tier)}
                  className={cn('min-h-11 shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60', prioriteTier === tier ? 'border-[#1b4d3e] bg-[#e8efe9] text-[#111113] ring-1 ring-[#1b4d3e]/40' : 'border-[#e6e6e1] bg-[#f7f7f5] text-[#5f5f64] hover:text-[#111113]')}
                >
                  {'●'.repeat(PRIORITE_META[tier].dots)}{'○'.repeat(3 - PRIORITE_META[tier].dots)} {PRIORITE_META[tier].label} · {prioriteCounts[tier]}
                </button>
              ))}
            </div>
          </div>
          {natureCounts['a-verifier'] < catalog.length / 2 ? (
          <div>
            <p className='mb-2 text-xs font-bold uppercase tracking-wide text-[#6b6b70]'>Nature</p>
            <div className='flex gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch] lg:flex-wrap lg:overflow-visible' role='group' aria-label='Filtrer par nature'>
              <button type='button' aria-pressed={natureFilter === 'all'} onClick={() => setNatureFilter('all')} className={cn('min-h-11 shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60', natureFilter === 'all' ? 'border-[#111113] bg-[#111113] text-[#f7f7f5]' : 'border-[#e6e6e1] bg-[#f7f7f5] text-[#5f5f64] hover:text-[#111113]')}>
                Toutes
              </button>
              {(['crime', 'delit', 'contravention', 'a-verifier'] as InfractionNature[])
                .filter((n) => natureCounts[n] > 0)
                .map((nature) => (
                  <button
                    key={nature}
                    type='button'
                    aria-pressed={natureFilter === nature}
                    onClick={() => setNatureFilter(nature)}
                    className={cn('min-h-11 shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60', natureFilter === nature ? 'border-[#1b4d3e] bg-[#e8efe9] text-[#111113] ring-1 ring-[#1b4d3e]/40' : 'border-[#e6e6e1] bg-[#f7f7f5] text-[#5f5f64] hover:text-[#111113]')}
                  >
                    {NATURE_META[nature].label} · {natureCounts[nature]}
                  </button>
                ))}
            </div>
          </div>
          ) : null}
        </div>
        </div>
      </GlassCard>

      <div className='mb-2 flex flex-wrap items-center justify-between gap-2'>
        <p className='flex items-center gap-2 text-sm font-semibold text-[#111113]' aria-live='polite'>
          <BookOpen className='h-4 w-4 shrink-0 text-[#1b4d3e]' aria-hidden />
          <span className='tabular-nums'>
            {remainingCount > 0
              ? `${visibleFiltered.length}/${filtered.length} affichées`
              : `${filtered.length} affichée${filtered.length > 1 ? 's' : ''}`}
          </span>
          {query.trim() ? (
            <span className='font-medium text-[#5f5f64]'>pour « {query.trim()} »</span>
          ) : null}
          {hasActiveFilters && !query.trim() ? (
            <span className='font-medium text-[#5f5f64]'>(filtres actifs)</span>
          ) : null}
        </p>
        <div className='flex items-center gap-2'>
          {hasActiveFilters ? (
            <button type='button' onClick={resetFilters} className='inline-flex min-h-11 items-center gap-2 rounded-full border border-[#e6e6e1] bg-[#ffffff] px-4 py-2 text-sm font-semibold text-[#5f5f64] transition hover:text-[#111113] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60'>
              <RotateCcw className='h-4 w-4' aria-hidden /> Réinitialiser
            </button>
          ) : null}
          <button
            type='button'
            onClick={() => setAdvancedFiltersOpen((o) => !o)}
            aria-expanded={advancedFiltersOpen}
            className='inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[#e6e6e1] bg-[#ffffff] px-3.5 py-2 text-sm font-semibold text-[#111113] transition hover:border-[#1b4d3e]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60'
          >
            Chances et nature
            {activeAdvancedCount > 0 ? (
              <span className='rounded-full bg-[#1b4d3e] px-1.5 py-0.5 text-[11px] font-black tabular-nums text-white'>
                {activeAdvancedCount}
              </span>
            ) : null}
            <ChevronDown className={cn('h-4 w-4 transition-transform', advancedFiltersOpen && 'rotate-180')} aria-hidden />
          </button>
        </div>
      </div>

      <InfractionsViewBody
        vue={vue}
        filtered={visibleFiltered}
        catalog={catalog}
        catalogIndex={catalogIndex}
        focusId={focusId}
        listRef={listRef}
        openInListe={openInListe}
        selected={panelOpen ? selected : null}
        openItem={openItem}
        slugMap={slugMap}
        shouldReduceMotion={shouldReduceMotion}
        maitriseReady={maitrise.ready}
        hasMaitrise={maitrise.has}
        toggleMaitrise={maitrise.toggle}
      />

      <ContentReviewStrip className='mt-6 hidden md:block' />

      {remainingCount > 0 ? (
        <div className='mt-4 flex flex-wrap items-center justify-center gap-2'>
          <button
            type='button'
            onClick={() => setVisibleCount((c) => c + INFRACTIONS_PAGE_SIZE)}
            className='inline-flex min-h-11 items-center rounded-full bg-[#1b4d3e] px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60'
          >
            Afficher plus ({Math.min(INFRACTIONS_PAGE_SIZE, remainingCount)} suivantes · {remainingCount} restantes)
          </button>
          <button
            type='button'
            onClick={() => setVisibleCount(filtered.length)}
            className='inline-flex min-h-11 items-center rounded-full border border-[#e6e6e1] bg-[#ffffff] px-5 py-2.5 text-sm font-semibold text-[#5f5f64] transition hover:text-[#111113] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60'
          >
            Tout afficher ({filtered.length})
          </button>
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <div className='rounded-3xl border border-dashed border-[#e6e6e1] bg-[#ffffff] px-6 py-14 text-center'>
          <p className='text-lg font-bold text-[#111113]'>Rien ne correspond à ces filtres</p>
          <p className='mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5f5f64]'>Essaie un autre mot, un numéro d’article, ou réinitialise les filtres pour revoir les {catalog.length} infractions.</p>
          <button type='button' onClick={resetFilters} className='mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1b4d3e] px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60'>
            <RotateCcw className='h-4 w-4' aria-hidden /> Tout réafficher
          </button>
        </div>
      ) : null}

      <InfractionDetailSheet
        item={selected}
        open={panelOpen}
        onOpenChange={setPanelOpen}
        ficheHref={
          selected ? `/infractions/${encodeURIComponent(slugMap.get(selected.id) ?? selected.id)}` : null
        }
        returnFocusRef={panelTriggerRef}
        reducedMotion={shouldReduceMotion}
      />
    </InteriorPageShell>
  );
}

function InfractionsListView({
  filtered,
  focusId,
  listRef,
  selected,
  openItem,
  slugMap,
  shouldReduceMotion,
  maitriseReady,
  hasMaitrise,
  toggleMaitrise,
}: {
  filtered: PublicInfractionSummaryItem[];
  focusId: string | null;
  listRef: RefObject<HTMLDivElement>;
  selected: PublicInfractionSummaryItem | null;
  openItem: (item: PublicInfractionSummaryItem, trigger: HTMLButtonElement) => void;
  slugMap: Map<string, string>;
  shouldReduceMotion: boolean;
  maitriseReady: boolean;
  hasMaitrise: (id: string) => boolean;
  toggleMaitrise: (id: string) => void;
}) {
  useEffect(() => {
    if (!focusId) return;
    const id = `infraction-row-${focusId}`;
    const scroll = () =>
      document
        .getElementById(id)
        ?.scrollIntoView({ block: 'center', behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    scroll();
    const t = window.setTimeout(scroll, 220);
    return () => clearTimeout(t);
  }, [focusId, filtered, shouldReduceMotion]);

  const rmAttr = shouldReduceMotion ? 'true' : 'false';

  return (
    <div
      ref={listRef}
      data-testid='infractions-grid'
      data-reduced-motion={rmAttr}
      className='grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3'
    >
      {filtered.map((item) => (
        <InfractionCard
          key={item.id}
          item={item}
          ficheHref={`/infractions/${encodeURIComponent(slugMap.get(item.id) ?? item.id)}`}
          expanded={selected?.id === item.id}
          focused={focusId === item.id}
          reducedMotion={shouldReduceMotion}
          mastered={hasMaitrise(item.id)}
          maitriseReady={maitriseReady}
          onOpen={openItem}
          onToggleMaitrise={toggleMaitrise}
        />
      ))}
    </div>
  );
}

function InfractionsViewBody({
  vue,
  filtered,
  catalog,
  focusId,
  listRef,
  openInListe,
  selected,
  openItem,
  slugMap,
  shouldReduceMotion,
  maitriseReady,
  hasMaitrise,
  toggleMaitrise,
}: {
  vue: InfractionsViewMode;
  filtered: PublicInfractionSummaryItem[];
  catalog: PublicInfractionSummaryItem[];
  catalogIndex: Map<string, number>;
  focusId: string | null;
  listRef: RefObject<HTMLDivElement>;
  openInListe: (id: string) => void;
  selected: PublicInfractionSummaryItem | null;
  openItem: (item: PublicInfractionSummaryItem, trigger: HTMLButtonElement) => void;
  slugMap: Map<string, string>;
  shouldReduceMotion: boolean;
  maitriseReady: boolean;
  hasMaitrise: (id: string) => boolean;
  toggleMaitrise: (id: string) => void;
}) {
  return (
    <>
      {vue === 'tableau' ? <InfractionsTable rows={filtered} onOpenInListe={openInListe} maitriseReady={maitriseReady} hasMaitrise={hasMaitrise} toggleMaitrise={toggleMaitrise} /> : null}

      {vue === 'mot-pour-mot' ? (
        <InfractionsMotPourMot rows={filtered} coverageRows={catalog} maitriseReady={maitriseReady} hasMaitrise={hasMaitrise} toggleMaitrise={toggleMaitrise} />
      ) : null}

      {vue === 'liste' ? (
        <InfractionsListView
          filtered={filtered}
          focusId={focusId}
          listRef={listRef}
          selected={selected}
          openItem={openItem}
          slugMap={slugMap}
          shouldReduceMotion={shouldReduceMotion}
          maitriseReady={maitriseReady}
          hasMaitrise={hasMaitrise}
          toggleMaitrise={toggleMaitrise}
        />
      ) : null}
    </>
  );
}
