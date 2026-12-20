'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';

import { themeShortLabel } from '@/data/fascicules-list';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import type { CourseSummary } from '@/lib/content/courses';
import { cn } from '@/utils/cn';
import { normalizeForSearch } from '@/utils/search-normalize';

export type SyntheseSummary = { slug: string; titre: string; description: string };

type Props = {
  items: CourseSummary[];
  /** Base URL des fiches (ex. `/fondamentaux`) */
  basePath?: string;
  /** Recherche initiale (ex. arrivée depuis /recherche ou un lien partagé). */
  initialQuery?: string;
  /** Synthèses par thème : filtrées par la même recherche que les fiches. */
  syntheses?: SyntheseSummary[];
};

const PARTIE_OPTIONS: { value: string; label: string }[] = [
  { value: '', label: 'Toutes les parties' },
  { value: '1', label: 'Partie I' },
  { value: '2', label: 'Partie II' },
  { value: '3', label: 'Partie III' },
  { value: '4', label: 'Partie IV' },
  { value: '5', label: 'Partie V' },
  { value: '6', label: 'Partie VI' },
];

export function CoursFichesListClient({ items, basePath = '/fondamentaux', initialQuery = '', syntheses = [] }: Props) {
  const [q, setQ] = useState(initialQuery);
  const [partieFilter, setPartieFilter] = useState('');
  const listRef = useRef<HTMLUListElement>(null);
  const shouldReduceMotion = usePrefersReducedMotion();
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const debouncedQ = useDebouncedValue(q, 150);
  /** Avancement de lecture local (localStorage, voir ReadingProgress) par slug. */
  const [readingPct, setReadingPct] = useState<Record<string, number>>({});
  useEffect(() => {
    try {
      const raw = localStorage.getItem('opj-lecture-fondamentaux-v1');
      if (!raw) return;
      const parsed = JSON.parse(raw) as Record<string, { pct?: number }>;
      const next: Record<string, number> = {};
      for (const [slug, entry] of Object.entries(parsed)) {
        if (typeof entry?.pct === 'number' && entry.pct > 0) next[slug] = entry.pct;
      }
      setReadingPct(next);
    } catch {
      /* lecture locale indisponible */
    }
  }, []);

  const filtered = useMemo(() => {
    let list = items;
    const s = normalizeForSearch(debouncedQ);
    if (s) {
      list = list.filter((it) => {
        const hay = normalizeForSearch(`${it.title} ${it.description ?? ''} ${it.tags.join(' ')}`);
        return hay.includes(s);
      });
    }
    if (partieFilter) {
      const n = Number(partieFilter);
      if (n >= 1 && n <= 6) {
        list = list.filter((it) => it.partieIndex === n);
      }
    }
    return list;
  }, [items, debouncedQ, partieFilter]);

  /** Même recherche texte que les fiches (le filtre Partie ne concerne que les fiches). */
  const filteredSyntheses = useMemo(() => {
    const s = normalizeForSearch(debouncedQ);
    if (!s) return syntheses;
    return syntheses.filter((t) =>
      normalizeForSearch(`${t.titre} ${t.description}`).includes(s),
    );
  }, [syntheses, debouncedQ]);

  useEffect(() => {
    if (shouldReduceMotion) {
      const next: Record<string, boolean> = {};
      for (const it of filtered) next[it.slug] = true;
      setRevealed(next);
      return;
    }

    setRevealed({});
    const root = listRef.current;
    if (!root || filtered.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        setRevealed((prev) => {
          const n = { ...prev };
          for (const e of entries) {
            const id = (e.target as HTMLElement).dataset.ficheSlug;
            if (id && e.isIntersecting) n[id] = true;
          }
          return n;
        });
      },
      { root: null, rootMargin: '32px 0px 24px 0px', threshold: 0.06 },
    );

    const nodes = root.querySelectorAll<HTMLElement>('[data-fiche-slug]');
    nodes.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [filtered, shouldReduceMotion]);

  const rm = shouldReduceMotion ? 'true' : 'false';

  const hasActiveFilters = Boolean(q.trim()) || Boolean(partieFilter);
  const resetFilters = () => {
    setQ('');
    setPartieFilter('');
  };

  return (
    <div className='space-y-4 sm:space-y-6'>
      <p className='font-ij-sans text-sm text-ij-text-muted' data-testid='fondamentaux-count-total'>
        <span className='font-medium text-ij-text'>{items.length} fiches en accès libre</span> — ordre
        officiel du programme OPJ
      </p>
      <div className='h-card p-3 sm:p-5'>
        <div className='flex flex-col gap-3 sm:mb-4 sm:flex-row sm:items-end sm:justify-between sm:gap-4'>
          <div className='min-w-0 flex-1'>
            <label htmlFor='fondamentaux-filter' className='mb-2 block font-ij-sans text-sm font-medium text-ij-text'>
              Filtrer les fiches
            </label>
            <input
              id='fondamentaux-filter'
              data-testid='fondamentaux-search'
              type='search'
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder='Rechercher une fiche…'
              aria-label='Rechercher une fiche, un article, un délai'
              className='min-h-12 w-full rounded-xl border border-ij-border bg-ij-bg px-4 py-3 text-base text-ij-text outline-none placeholder:text-ij-text-subtle focus:border-ij-accent focus:ring-2 focus:ring-ij-accent/25'
            />
          </div>
          <div className='flex w-full items-end gap-2 sm:w-auto sm:gap-4'>
            <div className='min-w-0 flex-1 sm:w-56 sm:flex-none'>
              <label htmlFor='fondamentaux-partie' className='mb-2 block font-ij-sans text-sm font-medium text-ij-text'>
                Partie (programme)
              </label>
              <select
                id='fondamentaux-partie'
                data-testid='fondamentaux-filter-partie'
                value={partieFilter}
                onChange={(e) => setPartieFilter(e.target.value)}
                className='min-h-12 w-full rounded-xl border border-ij-border bg-ij-bg px-3 py-3 text-ij-text outline-none focus:border-ij-accent focus:ring-2 focus:ring-ij-accent/25'
              >
                {PARTIE_OPTIONS.map((o) => (
                  <option key={o.value || 'all'} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div className='flex shrink-0 items-center gap-2'>
              <p
                className='flex-1 rounded-xl border border-ij-border/80 bg-ij-surface-2/50 px-3 py-2 text-center font-ij-sans text-sm text-ij-text-muted sm:py-3'
                aria-live='polite'
                data-testid='fondamentaux-filter-count'
              >
                <span className='font-semibold tabular-nums text-ij-text'>{filtered.length}</span>
                <span className='text-ij-text-subtle'> / </span>
                <span className='tabular-nums text-ij-text'>{items.length}</span> fiche
                {filtered.length > 1 ? 's' : ''}
                {syntheses.length > 0 ? (
                  <>
                    <span className='text-ij-text-subtle'> · </span>
                    <span className='font-semibold tabular-nums text-ij-text'>{filteredSyntheses.length}</span>
                    <span className='text-ij-text-subtle'> / </span>
                    <span className='tabular-nums text-ij-text'>{syntheses.length}</span> synthèse
                    {filteredSyntheses.length > 1 ? 's' : ''}
                  </>
                ) : null}
                {q.trim() ? <span> pour « {q.trim()} »</span> : null}
              </p>
              {hasActiveFilters ? (
                <button
                  type='button'
                  onClick={resetFilters}
                  className='inline-flex min-h-11 shrink-0 items-center rounded-xl border border-ij-border bg-ij-surface px-3 py-2 font-ij-sans text-sm font-semibold text-ij-text-muted transition hover:text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
                >
                  Réinitialiser
                </button>
              ) : null}
            </div>
          </div>
        </div>
        <div className='mt-3 flex flex-wrap gap-2' role='group' aria-label='Filtrer par partie du programme'>
          {PARTIE_OPTIONS.map((o) => (
            <button
              key={o.value || 'all'}
              type='button'
              aria-pressed={partieFilter === o.value}
              onClick={() => setPartieFilter(o.value)}
              className={cn(
                'inline-flex min-h-10 items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60',
                partieFilter === o.value
                  ? 'border-ij-accent bg-ij-accent font-semibold text-white'
                  : 'border-ij-border bg-ij-surface text-ij-text-muted hover:border-ij-border-strong hover:text-ij-text',
              )}
            >
              {o.value === '' ? 'Tout' : o.label}
            </button>
          ))}
        </div>
      </div>

      {filteredSyntheses.length > 0 ? (
        <section aria-label='Fiches synthèse' data-testid='fondamentaux-syntheses'>
          <h2 className='text-2xl font-bold tracking-tight text-ij-text'>Synthèses par thème</h2>
          <p className='mt-1 text-sm text-ij-text-muted'>
            L’essentiel en modules courts, tableaux et auto-test : garde à vue, libertés publiques, juridictions,
            circonstances aggravantes, police judiciaire, classifications.
          </p>
          <div className='mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
            {filteredSyntheses.map((t) => (
              <Link
                key={t.slug}
                href={`${basePath}/${t.slug}`}
                className='h-card flex min-h-[44px] flex-col justify-center px-5 py-4 transition-transform duration-200 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
              >
                <span className='h-eyebrow'>Synthèse</span>
                <span className='mt-1.5 font-ij-serif text-lg font-bold leading-snug text-ij-text'>{t.titre}</span>
                <span className='mt-1 line-clamp-2 text-xs leading-snug text-ij-text-muted'>{t.description}</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <ul
        ref={listRef}
        data-testid='fondamentaux-grid'
        data-reduced-motion={rm}
        className='grid gap-3 sm:grid-cols-2'
      >
        {filtered.map((it) => {
          const show = revealed[it.slug] ?? false;
          return (
            <li
              key={it.slug}
              data-fiche-slug={it.slug}
              data-chapitre={it.chapitre != null ? String(it.chapitre) : ''}
              data-partie-index={it.partieIndex != null ? String(it.partieIndex) : ''}
              data-testid='fondamentaux-card'
              data-reduced-motion={rm}
              className={cn(
                'transition-[opacity,transform] duration-500 ease-out',
                show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2',
                shouldReduceMotion && 'duration-0',
              )}
            >
              <Link
                href={`${basePath}/${it.slug}`}
                className={cn(
                  'h-card block p-5 transition-transform duration-200 motion-safe:hover:-translate-y-0.5',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60',
                )}
              >
                <div className='flex items-start justify-between gap-2'>
                  <span className='min-w-0 font-ij-serif text-lg font-bold leading-snug text-ij-text'>{it.title}</span>
                  <div className='flex shrink-0 flex-col items-end gap-1'>
                    {it.chapitre != null ? (
                      <span
                        className='rounded-md border border-ij-border/90 bg-ij-surface-2/90 px-2 py-0.5 font-ij-sans text-xs font-semibold text-ij-text'
                        aria-label={`Chapitre ${it.chapitre}`}
                      >
                        Ch. {it.chapitre}
                      </span>
                    ) : null}
                    {it.fasciculeTag ? (
                      <span
                        className='rounded-md border border-ij-border/70 bg-ij-surface-2/60 px-2 py-0.5 font-ij-sans text-[10px] font-semibold uppercase tracking-wide text-ij-text-muted'
                        title='Thème du programme'
                      >
                        {themeShortLabel(Number(it.fasciculeTag.slice(1)))}
                      </span>
                    ) : null}
                  </div>
                </div>
                {it.dureeLectureMinutes != null ? (
                  <p className='mt-1 font-ij-sans text-xs text-ij-text-subtle'>
                    ~{it.dureeLectureMinutes} min de lecture (plan détaillé)
                  </p>
                ) : null}
                {it.description ? (
                  <p className='mt-2 line-clamp-2 font-ij-sans text-sm leading-snug text-ij-text-muted'>
                    {it.description}
                  </p>
                ) : null}
                {it.loi2025 ? (
                  <span
                    className='mt-2 inline-flex w-fit items-center rounded-md border border-ij-accent/35 bg-ij-accent/10 px-2 py-0.5 font-ij-sans text-[10px] font-semibold text-ij-accent'
                    data-testid='fondamentaux-badge-2025'
                  >
                    Mise à jour 2025
                  </span>
                ) : null}
                {readingPct[it.slug] ? (
                  <span className='mt-3 block'>
                    <span className='flex items-center justify-between text-xs text-ij-text-muted'>
                      <span>{readingPct[it.slug] >= 100 ? 'Lecture terminée' : 'Lecture en cours'}</span>
                      <span className='font-semibold tabular-nums text-ij-text'>{readingPct[it.slug]} %</span>
                    </span>
                    <span className='mt-1 block h-1.5 overflow-hidden rounded-full bg-ij-accent-soft' aria-hidden>
                      <span
                        className='block h-full origin-left rounded-full bg-ij-accent'
                        style={{ transform: `scaleX(${Math.min(100, readingPct[it.slug]) / 100})` }}
                      />
                    </span>
                  </span>
                ) : null}
                {it.tags.length > 0 ? (
                  <div className='mt-2 flex flex-wrap gap-1.5'>
                    {it.tags
                      .filter(
                        (t) =>
                          t !== 'fondamentaux' &&
                          t !== 'synthèse-46' &&
                          t !== '2F.1.b' &&
                          t !== it.fasciculeTag &&
                          !/^Partie [IVX]+$/i.test(t),
                      )
                      .slice(0, 5)
                      .map((t) => (
                        <span
                          key={t}
                          className='rounded-md border border-ij-border bg-ij-surface-2 px-2 py-0.5 font-ij-sans text-[11px] font-medium text-ij-text'
                        >
                          {t}
                        </span>
                      ))}
                  </div>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>

      {filtered.length === 0 && filteredSyntheses.length > 0 ? (
        <p className='rounded-2xl border border-dashed border-ij-border bg-ij-surface px-6 py-6 text-center font-ij-sans text-sm text-ij-text-muted' role='status'>
          Aucune fiche ne correspond{q.trim() ? ` à « ${q.trim()} »` : ' au filtre'} — les synthèses ci-dessus, si.
        </p>
      ) : null}
      {filtered.length === 0 && filteredSyntheses.length === 0 ? (
        <div className='rounded-2xl border border-dashed border-ij-border bg-ij-surface px-6 py-10 text-center' role='status'>
          <p className='font-ij-sans font-bold text-ij-text'>
            Aucune fiche ni synthèse ne correspond{q.trim() ? ` à « ${q.trim()} »` : ' au filtre'}
          </p>
          <p className='mt-1 font-ij-sans text-sm text-ij-text-muted'>
            Essayez un mot plus court, sans accent, ou réaffichez tout le programme.
          </p>
          <button
            type='button'
            onClick={resetFilters}
            className='mt-4 inline-flex min-h-11 items-center rounded-full bg-ij-accent px-5 py-2.5 font-ij-sans text-sm font-bold text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
          >
            Tout réafficher
          </button>
        </div>
      ) : null}
    </div>
  );
}
