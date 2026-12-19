'use client';

import { type RefObject, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Check, ChevronDown, Gavel, Info, MessageCircle, RotateCcw, Search, Trophy, X } from 'lucide-react';

import { ContentReviewStrip } from '@/components/content/ContentReviewStrip';
import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { InfractionDetailBubble } from '@/components/infractions/InfractionDetailBubble';
import { getCardVariants, getGridContainerVariants } from '@/components/infractions/infractions-motion';
import { InfractionsMotPourMot } from '@/components/infractions/InfractionsMotPourMot';
import { InfractionsTable, PriorityBadge } from '@/components/infractions/InfractionsTable';
import { useInfractionMaitrise } from '@/components/infractions/use-infraction-maitrise';
import { type InfractionsViewMode, parseInfractionsVue, ViewToggle } from '@/components/infractions/ViewToggle';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import {
  INFRACTION_FAMILY_OPTIONS,
  type InfractionFamily,
  matchesInfractionFamily,
} from '@/data/infractions-family-filter';
import { peinesSearchText } from '@/data/infractions-peines';
import {
  type InfractionCatalogItem,
  infractionToRecapFilter,
  PRIORITE_ORDER,
  recapFilterUrlParam,
  type RecapPriorite,
} from '@/data/recapitulatif-data';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import { cn } from '@/utils/cn';
import { derivePeineFromLegal, peineTierTextClass } from '@/utils/infraction-display-derive';
import { buildInfractionSlugMap, resolveInfractionSlug } from '@/utils/infraction-slug';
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

/** Séparateur de clé groupe (peu probable dans les titres catalogue). */
const LIST_GROUP_SEP = '\u{001e}';

function listGroupValue(item: InfractionCatalogItem): string {
  return [item.fascicule, item.fasciculePart ?? '', item.groupTitle].join(LIST_GROUP_SEP);
}

/** Regroupe par thème et trie comme le référentiel officiel, pas par priorité examen. */
function groupFilteredForListAccordion(
  items: InfractionCatalogItem[],
  catalogOrder: Map<string, number>,
) {
  const map = new Map<string, InfractionCatalogItem[]>();
  for (const item of items) {
    const v = listGroupValue(item);
    const arr = map.get(v) ?? [];
    arr.push(item);
    map.set(v, arr);
  }
  const entries = [...map.entries()].sort(([, groupA], [, groupB]) => {
    const idxA = Math.min(...groupA.map((i) => catalogOrder.get(i.id) ?? 99999));
    const idxB = Math.min(...groupB.map((i) => catalogOrder.get(i.id) ?? 99999));
    return idxA - idxB;
  });
  return entries.map(([value, groupItems]) => {
    const sortedItems = [...groupItems].sort(
      (a, b) => (catalogOrder.get(a.id) ?? 0) - (catalogOrder.get(b.id) ?? 0),
    );
    const [, , theme] = value.split(LIST_GROUP_SEP);
    return {
      value,
      items: sortedItems,
      triggerTitle: theme ?? '',
    };
  });
}

type InfractionsPageClientProps = {
  initialQuery?: string;
  /** Catalogue enrichi (SSR) pour HTML initial indexable et éviter divergence client/serveur. */
  catalog: InfractionCatalogItem[];
};

export function InfractionsPageClient({ initialQuery = '', catalog }: InfractionsPageClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(initialQuery);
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
  const [selected, setSelected] = useState<InfractionCatalogItem | null>(null);
  /** Filtres chances/nature repliés sur mobile pour montrer le contenu dès l'arrivée. */
  const [advancedFiltersOpen, setAdvancedFiltersOpen] = useState(false);
  const [deepLinkReady, setDeepLinkReady] = useState(false);

  const debouncedQuery = useDebouncedValue(query, 150);
  const shouldReduceMotion = usePrefersReducedMotion();
  const maitrise = useInfractionMaitrise();

  const vue = useMemo(() => parseInfractionsVue(searchParams.get('vue')) ?? 'tableau', [searchParams]);
  // URL publique : slug lisible (?inf=meurtre) ; les anciens identifiants codés restent acceptés en lecture.
  const slugMap = useMemo(() => buildInfractionSlugMap(catalog), [catalog]);
  const focusParam = searchParams.get('focus');
  const focusId = useMemo(
    () => (focusParam ? (resolveInfractionSlug(catalog, focusParam)?.item.id ?? null) : null),
    [catalog, focusParam],
  );

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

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
      const resolved = resolveInfractionSlug(catalog, infParam);
      if (resolved) setSelected(resolved.item);
    }
    setDeepLinkReady(true);
  }, [catalog]);

  useEffect(() => {
    if (typeof window === 'undefined' || !deepLinkReady) return;
    const u = new URL(window.location.href);
    if (selected) u.searchParams.set('inf', slugMap.get(selected.id) ?? selected.id);
    else u.searchParams.delete('inf');
    const nextPath = `${u.pathname}${u.search}${u.hash}`;
    if (nextPath !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(null, '', nextPath);
    }
  }, [selected, deepLinkReady, slugMap]);

  const filtered = useMemo(() => {
    const q = stripForSearch(debouncedQuery.trim());
    const list = catalog.filter((item) => {
      if (!matchesInfractionFamily(item, familyFilter)) return false;
      if (prioriteTier !== 'all' && (item.priorite ?? 'secours') !== prioriteTier) return false;
      if (natureFilter !== 'all' && getInfractionNature(item) !== natureFilter) return false;
      if (!q) return true;
      const hay = `${stripForSearch(item.infraction)} ${stripForSearch(item.legal)} ${stripForSearch(item.groupTitle)} ${stripForSearch(item.materiel)} ${stripForSearch(item.moral)} ${stripForSearch(peinesSearchText(item.peines))}`;
      return hay.includes(q);
    });
    const byCatalogOrder = (a: InfractionCatalogItem, b: InfractionCatalogItem) =>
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

  const listRef = useRef<HTMLDivElement>(null);

  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.infractions} pad='tight'>
      <SectionTitle
        badge='RÉFÉRENTIEL'
        badgeClassName='text-ij-danger'
        title='Infractions'
        titleAs='h1'
        titleGradient
        size='default'
        subtitle={`${catalog.length} infractions : cherche sans accents, classe par classification, repère les incontournables, coche ce que tu maîtrises.`}
        className='mb-4'
      />

      <div className='mb-4 hidden grid-cols-3 gap-2 sm:grid sm:gap-3'>
        <button type='button' onClick={() => { setPrioriteTier('core'); document.getElementById('infractions-filtres')?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' }); }} className='rounded-2xl border border-ij-danger/25 bg-ij-surface p-3 text-left shadow-ij-card transition hover:border-ij-danger/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:p-4' aria-label={`Voir les ${prioriteCounts.core} infractions incontournables`}>
          <p className='text-[10px] font-bold uppercase leading-tight tracking-wide text-ij-danger sm:text-xs'>●●● Par cœur</p>
          <p className='mt-1 text-2xl font-black tabular-nums text-ij-text sm:text-3xl'>{prioriteCounts.core}</p>
          <p className='text-xs text-ij-text-muted sm:text-sm'>incontournables</p>
        </button>
        <button type='button' onClick={() => { setPrioriteTier('freq'); document.getElementById('infractions-filtres')?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' }); }} className='rounded-2xl border border-ij-warning/30 bg-ij-surface p-3 text-left shadow-ij-card transition hover:border-ij-warning/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:p-4' aria-label={`Voir les ${prioriteCounts.freq} infractions à forte chance`}>
          <p className='text-[10px] font-bold uppercase leading-tight tracking-wide text-ij-warning sm:text-xs'>●●○ Forte chance</p>
          <p className='mt-1 text-2xl font-black tabular-nums text-ij-text sm:text-3xl'>{prioriteCounts.freq}</p>
          <p className='text-xs text-ij-text-muted sm:text-sm'>juste après</p>
        </button>
        <div className='rounded-2xl border border-ij-border bg-ij-surface p-3 shadow-ij-card sm:p-4'>
          <div className='flex items-center justify-between gap-2'>
            <p className='text-[10px] font-bold uppercase leading-tight tracking-wide text-ij-text-subtle sm:text-xs'>Maîtrise</p>
            <Trophy className='hidden h-4 w-4 shrink-0 text-ij-success sm:block' aria-hidden />
          </div>
          <p className='mt-1 text-2xl font-black tabular-nums text-ij-text sm:text-3xl'>
            {masteredCount}<span className='text-sm font-bold text-ij-text-muted'>/{catalog.length}</span>
          </p>
          <div className='mt-1.5 h-2 overflow-hidden rounded-full bg-ij-bg' role='progressbar' aria-valuenow={masteredPct} aria-valuemin={0} aria-valuemax={100} aria-label='Infractions maîtrisées'>
            <div className='h-full rounded-full bg-ij-success transition-[width] duration-500 motion-reduce:transition-none' style={{ width: `${masteredPct}%` }} />
          </div>
          <p className='mt-1 text-xs text-ij-text-muted'>{masteredCount === 0 ? 'Coche ta 1re fiche ↓' : `${masteredPct} % maîtrisées`}</p>
          {maitrise.syncError ? (
            <p role='status' className='mt-1 text-xs font-semibold text-ij-danger'>
              Synchronisation compte impossible : progression gardée sur cet appareil.
            </p>
          ) : null}
        </div>
      </div>

      <div className='mb-4 flex flex-wrap items-center justify-between gap-3'>
        <ViewToggle />
        <details className='group hidden max-w-xl text-sm text-ij-text-muted sm:block'>
          <summary className='inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-ij-border bg-ij-surface px-4 py-2 font-semibold text-ij-text transition hover:border-ij-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 [&::-webkit-details-marker]:hidden'>
            <Info className='h-4 w-4 text-ij-accent' aria-hidden />
            Comment lire les chances ?
          </summary>
          <div className='mt-3 space-y-2 rounded-2xl border border-ij-border bg-ij-surface p-4 leading-relaxed shadow-ij-card'>
            <p><strong className='text-ij-text'>Ce n’est pas une prédiction du sujet.</strong> Aucune statistique d’annales n’est inventée : c’est une priorité de révision éditoriale, issue du champ « priorité examen » déjà présent dans les fiches et des listes DPG/DPS à savoir par cœur.</p>
            <p><strong className='text-ij-text'>●●● Incontournable</strong> : {PRIORITE_META.core.description}</p>
            <p><strong className='text-ij-text'>●●○ Forte chance</strong> : {PRIORITE_META.freq.description}</p>
            <p><strong className='text-ij-text'>●○○ À connaître</strong> : {PRIORITE_META.secours.description} Elle peut donc quand même tomber : on la révise après les deux premiers niveaux.</p>
          </div>
        </details>
      </div>

      <ContentReviewStrip className='mb-5 hidden md:block' />

      <div id='infractions-filtres' className='scroll-mt-[68px]' />
      <GlassCard radius='3xl' className='sticky top-[60px] z-30 mb-3 scroll-mt-[68px] space-y-3 border-ij-border bg-ij-surface/95 p-3 shadow-ij-card backdrop-blur sm:p-4' padding=''>
        <div className='relative'>
          <label htmlFor='inf-search' className='sr-only'>Rechercher une infraction, un article ou un thème</label>
          <Search className='pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ij-text-subtle' aria-hidden />
          <input
            id='inf-search'
            data-testid='infractions-search'
            type='search'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Rechercher : vol, 223-1…'
            className='min-h-12 w-full rounded-2xl border border-ij-border bg-ij-bg py-3 pl-12 pr-12 text-base text-ij-text outline-none placeholder:text-ij-text-subtle focus:border-ij-accent focus:ring-2 focus:ring-ij-accent/25'
          />
          {query ? (
            <button
              type='button'
              onClick={() => setQuery('')}
              aria-label='Effacer la recherche'
              className='absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-2xl text-ij-text-muted transition-colors hover:text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ij-accent/60'
            >
              <X className='h-5 w-5' aria-hidden />
            </button>
          ) : null}
        </div>

        <div>
          <p className='mb-1.5 text-[11px] font-bold uppercase tracking-wide text-ij-text-subtle'>Classification</p>
          <div className='flex gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch] lg:flex-wrap lg:overflow-visible' aria-label='Filtrer par classification'>
            {INFRACTION_FAMILY_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type='button'
                title={opt.hint}
                aria-pressed={familyFilter === opt.id}
                onClick={() => setFamilyFilter(opt.id)}
                className={cn(
                  'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60',
                  familyFilter === opt.id
                    ? 'border-ij-accent bg-ij-accent text-white'
                    : 'border-ij-border bg-ij-bg text-ij-text-muted hover:border-ij-accent/40 hover:text-ij-text',
                )}
              >
                {opt.id === 'all' ? 'Toutes' : opt.label}
                <span className={cn('rounded-full px-1.5 py-0.5 text-[11px] font-black tabular-nums', familyFilter === opt.id ? 'bg-white/20 text-white' : 'bg-ij-surface text-ij-text-subtle')}>
                  {familyCounts.get(opt.id) ?? 0}
                </span>
              </button>
            ))}
          </div>
        </div>

      </GlassCard>

      <div className='mb-3 flex flex-wrap items-center justify-between gap-2'>
        <p className='flex items-center gap-2 text-sm font-semibold text-ij-text' aria-live='polite'>
          <BookOpen className='h-4 w-4 shrink-0 text-ij-accent' aria-hidden />
          {filtered.length} infraction{filtered.length > 1 ? 's' : ''} affichée
          {filtered.length > 1 ? 's' : ''}
          {query.trim() ? (
            <span className='font-medium text-ij-text-muted'>pour « {query.trim()} »</span>
          ) : null}
          {hasActiveFilters && !query.trim() ? (
            <span className='font-medium text-ij-text-muted'>(filtres actifs)</span>
          ) : null}
        </p>
        <div className='flex items-center gap-2'>
          {hasActiveFilters ? (
            <button type='button' onClick={resetFilters} className='inline-flex min-h-11 items-center gap-2 rounded-full border border-ij-border bg-ij-surface px-4 py-2 text-sm font-semibold text-ij-text-muted transition hover:text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'>
              <RotateCcw className='h-4 w-4' aria-hidden /> Réinitialiser
            </button>
          ) : null}
          <button
            type='button'
            onClick={() => setAdvancedFiltersOpen((o) => !o)}
            aria-expanded={advancedFiltersOpen}
            className='inline-flex min-h-11 items-center gap-2 rounded-full border border-ij-border bg-ij-surface px-4 py-2 text-sm font-semibold text-ij-text transition hover:border-ij-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:hidden'
          >
            Filtres
            {activeAdvancedCount > 0 ? (
              <span className='rounded-full bg-ij-accent px-1.5 py-0.5 text-[11px] font-black tabular-nums text-white'>
                {activeAdvancedCount}
              </span>
            ) : null}
            <ChevronDown className={cn('h-4 w-4 transition-transform', advancedFiltersOpen && 'rotate-180')} aria-hidden />
          </button>
        </div>
      </div>

      <GlassCard
        radius='3xl'
        className={cn(
          'mb-4 space-y-3 border-ij-border bg-ij-surface p-3 shadow-ij-card sm:block sm:p-4',
          !advancedFiltersOpen && 'hidden',
        )}
        padding=''
      >
        <div className='grid gap-3 lg:grid-cols-2'>
          <div>
            <p className='mb-2 text-xs font-bold uppercase tracking-wide text-ij-text-subtle'>Chances à l’épreuve</p>
            <div className='flex gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch] lg:flex-wrap lg:overflow-visible' aria-label='Filtrer par priorité de révision'>
              <button type='button' aria-pressed={prioriteTier === 'all'} onClick={() => setPrioriteTier('all')} className={cn('min-h-11 shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60', prioriteTier === 'all' ? 'border-ij-text bg-ij-text text-ij-bg' : 'border-ij-border bg-ij-bg text-ij-text-muted hover:text-ij-text')}>
                Toutes · {catalog.length}
              </button>
              {(['core', 'freq', 'secours'] as RecapPriorite[]).map((tier) => (
                <button
                  key={tier}
                  type='button'
                  aria-pressed={prioriteTier === tier}
                  onClick={() => setPrioriteTier(tier)}
                  className={cn('min-h-11 shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60', prioriteTier === tier ? 'border-ij-accent bg-ij-accent-soft text-ij-text ring-1 ring-ij-accent/40' : 'border-ij-border bg-ij-bg text-ij-text-muted hover:text-ij-text')}
                >
                  {'●'.repeat(PRIORITE_META[tier].dots)}{'○'.repeat(3 - PRIORITE_META[tier].dots)} {PRIORITE_META[tier].label} · {prioriteCounts[tier]}
                </button>
              ))}
            </div>
          </div>
          {natureCounts['a-verifier'] < catalog.length / 2 ? (
          <div>
            <p className='mb-2 text-xs font-bold uppercase tracking-wide text-ij-text-subtle'>Nature</p>
            <div className='flex gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch] lg:flex-wrap lg:overflow-visible' aria-label='Filtrer par nature'>
              <button type='button' aria-pressed={natureFilter === 'all'} onClick={() => setNatureFilter('all')} className={cn('min-h-11 shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60', natureFilter === 'all' ? 'border-ij-text bg-ij-text text-ij-bg' : 'border-ij-border bg-ij-bg text-ij-text-muted hover:text-ij-text')}>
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
                    className={cn('min-h-11 shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60', natureFilter === nature ? 'border-ij-accent bg-ij-accent-soft text-ij-text ring-1 ring-ij-accent/40' : 'border-ij-border bg-ij-bg text-ij-text-muted hover:text-ij-text')}
                  >
                    {NATURE_META[nature].label} · {natureCounts[nature]}
                  </button>
                ))}
            </div>
          </div>
          ) : null}
        </div>

      </GlassCard>

      <InfractionsViewBody
        vue={vue}
        filtered={filtered}
        catalogIndex={catalogIndex}
        focusId={focusId}
        listRef={listRef}
        openInListe={openInListe}
        selected={selected}
        setSelected={setSelected}
        shouldReduceMotion={shouldReduceMotion}
        maitriseReady={maitrise.ready}
        hasMaitrise={maitrise.has}
        toggleMaitrise={maitrise.toggle}
      />

      {filtered.length === 0 ? (
        <div className='rounded-3xl border border-dashed border-ij-border bg-ij-surface px-6 py-14 text-center'>
          <p className='text-lg font-bold text-ij-text'>Rien ne correspond à ces filtres</p>
          <p className='mx-auto mt-2 max-w-md text-sm leading-relaxed text-ij-text-muted'>Essaie un autre mot, un numéro d’article, ou réinitialise pour revoir les {catalog.length} infractions.</p>
          <button type='button' onClick={resetFilters} className='mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-ij-accent px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'>
            <RotateCcw className='h-4 w-4' aria-hidden /> Tout réafficher
          </button>
        </div>
      ) : null}
    </InteriorPageShell>
  );
}

function InfractionsListView({
  filtered,
  catalogIndex,
  focusId,
  listRef,
  selected,
  setSelected,
  shouldReduceMotion,
  maitriseReady,
  hasMaitrise,
  toggleMaitrise,
}: {
  filtered: InfractionCatalogItem[];
  catalogIndex: Map<string, number>;
  focusId: string | null;
  listRef: RefObject<HTMLDivElement>;
  selected: InfractionCatalogItem | null;
  setSelected: (v: InfractionCatalogItem | null) => void;
  shouldReduceMotion: boolean;
  maitriseReady: boolean;
  hasMaitrise: (id: string) => boolean;
  toggleMaitrise: (id: string) => void;
}) {
  const groups = useMemo(
    () => groupFilteredForListAccordion(filtered, catalogIndex),
    [filtered, catalogIndex],
  );
  const [openValues, setOpenValues] = useState<string[]>([]);

  const gridContainerVariants = useMemo(() => getGridContainerVariants(shouldReduceMotion), [shouldReduceMotion]);
  const cardVariants = useMemo(() => getCardVariants(shouldReduceMotion), [shouldReduceMotion]);

  useEffect(() => {
    if (!focusId) return;
    const item = filtered.find((i) => i.id === focusId);
    if (!item) return;
    const v = listGroupValue(item);
    setOpenValues((prev) => (prev.includes(v) ? prev : [...prev, v]));
  }, [focusId, filtered]);

  useEffect(() => {
    if (!focusId) return;
    const id = `infraction-row-${focusId}`;
    const scroll = () => document.getElementById(id)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    scroll();
    const t = window.setTimeout(scroll, 220);
    return () => clearTimeout(t);
  }, [focusId, openValues, filtered]);

  const rmAttr = shouldReduceMotion ? 'true' : 'false';

  return (
    <>
      <InfractionDetailBubble
        item={selected}
        open={selected !== null}
        onOpenChange={(o) => {
          if (!o) setSelected(null);
        }}
      />

      <div
        ref={listRef}
        data-testid='infractions-grid'
        data-reduced-motion={rmAttr}
        className='min-h-[min(60vh,32rem)] space-y-4'
      >
        <Accordion type='multiple' value={openValues} onValueChange={setOpenValues} className='space-y-3'>
          {groups.map((g) => (
            <AccordionItem
              key={g.value}
              value={g.value}
              className='overflow-hidden rounded-2xl border border-ij-border border-b-0 bg-ij-surface-2/70'
            >
              <AccordionTrigger className='px-4 py-3 text-left text-base hover:no-underline'>
                <span className='font-ij-sans font-semibold text-ij-text'>{g.triggerTitle}</span>
                <span className='ml-2 shrink-0 text-xs font-normal text-ij-text-muted'>({g.items.length})</span>
              </AccordionTrigger>
              <AccordionContent className='px-3 pb-4 pt-0'>
                <motion.div
                  className='space-y-3'
                  variants={gridContainerVariants}
                  initial='hidden'
                  animate='visible'
                >
                  <AnimatePresence initial={false} mode='popLayout'>
                    {g.items.map((item) => {
                      const isFocused = focusId === item.id;
                      const mastered = hasMaitrise(item.id);
                      return (
                        <motion.div
                          id={`infraction-row-${item.id}`}
                          key={item.id}
                          layout={false}
                          variants={cardVariants}
                          initial='initial'
                          animate='animate'
                          exit='exit'
                          data-testid='infraction-card'
                          data-reduced-motion={rmAttr}
                        >
                          <article
                            className={cn(
                              'overflow-hidden rounded-2xl border bg-gradient-to-br from-ij-surface via-ij-surface-2 to-ij-bg shadow-ij-card ring-1 ring-ij-border/40',
                              'transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-ij-accent/20 hover:shadow-[0_22px_50px_-20px_rgba(18,26,43,0.10)]',
                              isFocused
                                ? 'border-ij-accent ring-2 ring-ij-accent/45'
                                : 'border-ij-border/90',
                            )}
                          >
                            <div className='flex flex-col gap-4 p-4 sm:flex-row sm:items-stretch sm:justify-between sm:p-5'>
                              <div className='min-w-0 flex-1'>
                                <button
                                  type='button'
                                  onClick={() => setSelected(item)}
                                  className='group w-full rounded-xl text-left transition-colors hover:bg-ij-text/[0.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
                                >
                                  <div className='flex gap-3'>
                                    <span
                                      className='mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ij-accent/35 bg-gradient-to-br from-ij-accent/15 to-ij-accent-soft/20 text-ij-accent shadow-inner shadow-ij-card'
                                      aria-hidden
                                    >
                                      <MessageCircle className='h-[18px] w-[18px]' />
                                    </span>
                                    <div className='min-w-0 flex-1 space-y-2.5'>
                                      <p className='text-[11px] font-medium uppercase tracking-[0.14em] text-ij-text-subtle'>
                                        {item.groupTitle}
                                      </p>
                                      <div className='flex flex-wrap items-center gap-2'>
                                        <h2 className='font-ij-display text-lg font-bold leading-snug text-ij-text md:text-xl'>
                                          <FlashcardRichText text={item.infraction} inline />
                                        </h2>
                                        <PriorityBadge item={item} compact />
                                      </div>
                                      <p className='font-[family-name:var(--font-jetbrains-mono),ui-monospace,monospace] text-xs text-ij-accent/90'>
                                        {item.legal}
                                      </p>
                                      <div className='flex flex-wrap items-center gap-2 pt-0.5'>
                                        <span
                                          className={cn(
                                            'inline-flex items-center gap-1.5 rounded-lg border border-ij-border bg-ij-text/[0.04] px-2.5 py-1 font-ij-mono text-[11px] font-semibold',
                                            peineTierTextClass(derivePeineFromLegal(item.legal).tier),
                                          )}
                                        >
                                          <Gavel className='h-3 w-3 opacity-80' aria-hidden />
                                          {derivePeineFromLegal(item.legal).label}
                                        </span>
                                        <span className='text-[11px] text-ij-text-subtle'>Fiche express · oral & écrit</span>
                                      </div>
                                    </div>
                                  </div>
                                </button>
                              </div>

                              <div className='flex shrink-0 flex-col justify-center gap-2 border-t border-ij-border/60 pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0'>
                                <button
                                  type='button'
                                  disabled={!maitriseReady}
                                  aria-pressed={mastered}
                                  aria-label={mastered ? 'Retirer de mes infractions maîtrisées' : 'Marquer comme maîtrisée'}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleMaitrise(item.id);
                                  }}
                                  className={cn(
                                    'inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-center text-sm font-semibold transition',
                                    mastered
                                      ? 'border-ij-success/40 bg-ij-success/12 text-ij-text'
                                      : 'border-ij-border bg-ij-text/[0.04] text-ij-text-muted hover:border-ij-accent/35 hover:text-ij-text',
                                    !maitriseReady && 'opacity-60',
                                  )}
                                >
                                  <Check className={cn('h-4 w-4 shrink-0', mastered ? 'opacity-100' : 'opacity-40')} aria-hidden />
                                  Je maîtrise
                                </button>
                                <Link
                                  href={`/entrainement/recapitulatif?f=${recapFilterUrlParam(infractionToRecapFilter(item))}`}
                                  onClick={(e) => e.stopPropagation()}
                                  className='inline-flex items-center justify-center gap-2 rounded-xl border border-ij-success/30 bg-ij-success/10 px-4 py-2.5 text-center text-sm font-semibold text-ij-success transition hover:bg-ij-success/18'
                                >
                                  <BookOpen className='h-4 w-4 shrink-0 opacity-90' aria-hidden />
                                  Récap synthèse
                                  <ArrowUpRight className='h-3.5 w-3.5 opacity-80' aria-hidden />
                                </Link>
                              </div>
                            </div>
                          </article>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </>
  );
}

function InfractionsViewBody({
  vue,
  filtered,
  catalogIndex,
  focusId,
  listRef,
  openInListe,
  selected,
  setSelected,
  shouldReduceMotion,
  maitriseReady,
  hasMaitrise,
  toggleMaitrise,
}: {
  vue: InfractionsViewMode;
  filtered: InfractionCatalogItem[];
  catalogIndex: Map<string, number>;
  focusId: string | null;
  listRef: RefObject<HTMLDivElement>;
  openInListe: (id: string) => void;
  selected: InfractionCatalogItem | null;
  setSelected: (v: InfractionCatalogItem | null) => void;
  shouldReduceMotion: boolean;
  maitriseReady: boolean;
  hasMaitrise: (id: string) => boolean;
  toggleMaitrise: (id: string) => void;
}) {
  return (
    <>
      {vue === 'tableau' ? <InfractionsTable rows={filtered} onOpenInListe={openInListe} maitriseReady={maitriseReady} hasMaitrise={hasMaitrise} toggleMaitrise={toggleMaitrise} /> : null}

      {vue === 'mot-pour-mot' ? (
        <InfractionsMotPourMot rows={filtered} maitriseReady={maitriseReady} hasMaitrise={hasMaitrise} toggleMaitrise={toggleMaitrise} />
      ) : null}

      {vue === 'liste' ? (
        <InfractionsListView
          filtered={filtered}
          catalogIndex={catalogIndex}
          focusId={focusId}
          listRef={listRef}
          selected={selected}
          setSelected={setSelected}
          shouldReduceMotion={shouldReduceMotion}
          maitriseReady={maitriseReady}
          hasMaitrise={hasMaitrise}
          toggleMaitrise={toggleMaitrise}
        />
      ) : null}

    </>
  );
}
