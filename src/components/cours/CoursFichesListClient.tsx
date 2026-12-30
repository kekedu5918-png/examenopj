'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';

import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import type { PublicCourseSummary } from '@/lib/content/courses';
import { cn } from '@/utils/cn';
import { normalizeForSearch } from '@/utils/search-normalize';

export type SyntheseSummary = {
  slug: string;
  titre: string;
  description: string;
  /** Sections de la synthèse (ancres de la page), pour la recherche par section. */
  sections?: Array<{ id: string; titre: string }>;
};

export type SectionResult = {
  href: string;
  parentTitre: string;
  sectionTitre: string;
};

export const SECTION_RESULTS_MAX = 12;

/**
 * Les titres de sections du corpus markdown utilisent l'apostrophe
 * droite (') quand les claviers mobiles saisissent l'apostrophe
 * typographique (’) : sans unification, « chambre de l'instruction »
 * tapé sur téléphone ne correspondrait à aucun titre. Unification
 * locale à cette recherche (normalizeForSearch, partagée, ne la fait pas).
 */
function normalizeSectionSearch(s: string): string {
  return normalizeForSearch(s).replace(/[’‘]/g, "'");
}

/**
 * Recherche par section (lot « Synthèses au gabarit chapitres ») : la
 * recherche du hub n'indexait que les titres de fiches — une section
 * précise (§3.6 « La chambre de l'instruction »…) était introuvable.
 * Même règle d'appariement que les fiches (la requête normalisée,
 * entière, contenue dans le titre normalisé). Les résultats portent
 * l'ancre profonde de la section : à l'arrivée, l'accordéon ciblé
 * s'ouvre (fiches chapitres comme synthèses).
 */
export function matchSections(
  query: string,
  fiches: PublicCourseSummary[],
  syntheses: SyntheseSummary[],
  basePath: string,
): { results: SectionResult[]; total: number } {
  const s = normalizeSectionSearch(query);
  if (!s) return { results: [], total: 0 };
  const all: SectionResult[] = [];
  for (const fiche of fiches) {
    for (const section of fiche.sections ?? []) {
      if (normalizeSectionSearch(section.title).includes(s)) {
        all.push({
          href: `${basePath}/${fiche.slug}#${section.id}`,
          parentTitre: fiche.title,
          sectionTitre: section.title,
        });
      }
    }
  }
  for (const synthese of syntheses) {
    for (const section of synthese.sections ?? []) {
      if (normalizeSectionSearch(section.titre).includes(s)) {
        all.push({
          href: `${basePath}/${synthese.slug}#${section.id}`,
          parentTitre: synthese.titre,
          sectionTitre: section.titre,
        });
      }
    }
  }
  return { results: all.slice(0, SECTION_RESULTS_MAX), total: all.length };
}

type Props = {
  items: PublicCourseSummary[];
  /** Base URL des fiches (ex. `/fondamentaux`) */
  basePath?: string;
  /** Recherche initiale (ex. arrivée depuis /recherche ou un lien partagé). */
  initialQuery?: string;
  /**
   * Lire `?q=` dans l'URL après montage plutôt qu'en prop serveur :
   * permet à la page parente d'être rendue en ISR (HTML identique pour
   * tous) sans perdre l'arrivée par lien de recherche partagé.
   */
  queryFromUrl?: boolean;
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

export const FONDAMENTAUX_PAGE_SIZE = 12;

export function CoursFichesListClient({ items, basePath = '/fondamentaux', initialQuery = '', queryFromUrl = false, syntheses = [] }: Props) {
  const [q, setQ] = useState(initialQuery);
  // `?q=` lu après montage (une seule fois) quand la page est en ISR :
  // le HTML servi reste la liste complète non filtrée, la recherche
  // partagée s'applique dès l'hydratation, sans flash de contenu filtré
  // différent entre visiteurs.
  const urlQueryApplied = useRef(false);
  useEffect(() => {
    if (!queryFromUrl || urlQueryApplied.current) return;
    urlQueryApplied.current = true;
    try {
      const fromUrl = new URLSearchParams(window.location.search).get('q');
      if (fromUrl) setQ(fromUrl);
    } catch {
      /* URL illisible : la recherche manuelle reste disponible */
    }
  }, [queryFromUrl]);
  const [partieFilter, setPartieFilter] = useState('');
  /** Liste bornée (lot A) : 12 fiches rendues, « Afficher plus » par paliers. */
  const [visibleCount, setVisibleCount] = useState(FONDAMENTAUX_PAGE_SIZE);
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

  // Liste dédupliquée (lot C) : un slug = une carte, même si la source
  // en contient deux entrées ; les synthèses ne répètent pas une fiche.
  const uniqueItems = useMemo(() => {
    const seen = new Set<string>();
    return items.filter((it) => (seen.has(it.slug) ? false : (seen.add(it.slug), true)));
  }, [items]);
  const uniqueSyntheses = useMemo(() => {
    const ficheSlugs = new Set(uniqueItems.map((it) => it.slug));
    const seen = new Set<string>();
    return syntheses.filter(
      (t) => !ficheSlugs.has(t.slug) && (seen.has(t.slug) ? false : (seen.add(t.slug), true)),
    );
  }, [syntheses, uniqueItems]);

  const filtered = useMemo(() => {
    let list = uniqueItems;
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
  }, [uniqueItems, debouncedQ, partieFilter]);

  /** Même recherche texte que les fiches (le filtre Partie ne concerne que les fiches). */
  const filteredSyntheses = useMemo(() => {
    const s = normalizeForSearch(debouncedQ);
    if (!s) return uniqueSyntheses;
    return uniqueSyntheses.filter((t) =>
      normalizeForSearch(`${t.titre} ${t.description}`).includes(s),
    );
  }, [uniqueSyntheses, debouncedQ]);

  /** Sections dont le titre contient la recherche : liens profonds vers l'accordéon ouvert. */
  const sectionSearch = useMemo(
    () => matchSections(debouncedQ, uniqueItems, uniqueSyntheses, basePath),
    [debouncedQ, uniqueItems, uniqueSyntheses, basePath],
  );

  useEffect(() => {
    setVisibleCount(FONDAMENTAUX_PAGE_SIZE);
  }, [debouncedQ, partieFilter]);

  const visibleFiltered = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount],
  );
  const remainingCount = filtered.length - visibleFiltered.length;

  useEffect(() => {
    if (shouldReduceMotion) {
      const next: Record<string, boolean> = {};
      for (const it of visibleFiltered) next[it.slug] = true;
      setRevealed(next);
      return;
    }

    setRevealed({});
    const root = listRef.current;
    if (!root || visibleFiltered.length === 0) return;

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
  }, [visibleFiltered, shouldReduceMotion]);

  const rm = shouldReduceMotion ? 'true' : 'false';

  const hasActiveFilters = Boolean(q.trim()) || Boolean(partieFilter);
  const resetFilters = () => {
    setQ('');
    setPartieFilter('');
  };

  return (
    <div className='space-y-3 sm:space-y-4'>
      {/* Ancres + filtre unique (lot C) : le select « Partie » et les chips
          faisaient doublon ; il ne reste que les chips (tactiles 44 px),
          précédées d'ancres vers les deux sections de la liste. */}
      <nav aria-label='Sections des fondamentaux' className='flex flex-wrap gap-2'>
        <a
          href='#fondamentaux-fiches'
          className='inline-flex min-h-11 items-center rounded-full border border-ij-border bg-ij-surface px-3.5 py-2 text-sm font-semibold text-ij-text transition-colors hover:border-ij-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
        >
          Fiches du programme ({uniqueItems.length})
        </a>
        {uniqueSyntheses.length > 0 ? (
          <a
            href='#fondamentaux-syntheses'
            className='inline-flex min-h-11 items-center rounded-full border border-ij-border bg-ij-surface px-3.5 py-2 text-sm font-semibold text-ij-text transition-colors hover:border-ij-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Synthèses ({uniqueSyntheses.length})
          </a>
        ) : null}
      </nav>
      <div className='h-card p-3 sm:p-4'>
        <div className='flex flex-col gap-3 sm:flex-row sm:items-end'>
          <div className='min-w-0 flex-1'>
            <label htmlFor='fondamentaux-filter' className='sr-only'>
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
              className='min-h-11 w-full rounded-xl border border-ij-border bg-ij-bg px-4 py-2.5 text-base text-ij-text outline-none placeholder:text-ij-text-subtle focus:border-ij-accent focus:ring-2 focus:ring-ij-accent/25'
            />
          </div>
          <div className='flex shrink-0 items-center gap-2'>
            <p
              className='flex min-h-11 items-center rounded-xl border border-ij-border/80 bg-ij-surface-2/50 px-3 py-2 text-center font-ij-sans text-sm text-ij-text-muted'
              aria-live='polite'
              data-testid='fondamentaux-filter-count'
            >
              <span className='tabular-nums'>
                <strong className='font-semibold text-ij-text'>{filtered.length}</strong>
                {' / '}
                {uniqueItems.length} fiches
                {uniqueSyntheses.length > 0
                  ? ` · ${filteredSyntheses.length} / ${uniqueSyntheses.length} synthèses`
                  : ''}
                {sectionSearch.total > 0 ? ` · ${sectionSearch.total} section${sectionSearch.total > 1 ? 's' : ''}` : ''}
                {q.trim() ? ` pour « ${q.trim()} »` : ''}
              </span>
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
        <div className='mt-2.5 flex gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch] sm:flex-wrap sm:overflow-visible' role='group' aria-label='Filtrer par partie du programme' data-testid='fondamentaux-filter-partie'>
          {PARTIE_OPTIONS.map((o) => (
            <button
              key={o.value || 'all'}
              type='button'
              aria-pressed={partieFilter === o.value}
              onClick={() => setPartieFilter(o.value)}
              className={cn(
                'inline-flex min-h-11 shrink-0 items-center rounded-full border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60',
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

      {/* Sections d'abord : une correspondance de section est la réponse la plus
          précise à une recherche (ancre profonde) ; la rendre après la liste
          des fiches, sous un compteur à zéro, la ferait manquer (évaluation
          du lot synthèses, 2026-12-30). */}
      {sectionSearch.total > 0 ? (
        <section aria-label='Sections correspondantes' data-testid='fondamentaux-sections' className='scroll-mt-32 lg:scroll-mt-24'>
          <h2 className='text-xl font-bold tracking-tight text-ij-text sm:text-2xl'>Sections</h2>
          <p className='mt-1 text-[15px] leading-relaxed text-ij-text-muted'>
            {sectionSearch.total} section{sectionSearch.total > 1 ? 's' : ''} pour « {q.trim()} » — lien
            direct : la section s’ouvre à l’arrivée sur la fiche.
            {sectionSearch.total > sectionSearch.results.length
              ? ` (${sectionSearch.results.length} premières affichées, affine ta recherche pour les autres.)`
              : ''}
          </p>
          <div className='mt-3 grid gap-3 sm:grid-cols-2'>
            {sectionSearch.results.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                data-testid='fondamentaux-section-result'
                className='h-card flex min-h-[44px] flex-col justify-center px-4 py-4 sm:px-5 transition-transform duration-200 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
              >
                <span className='h-eyebrow'>Section — {r.parentTitre}</span>
                <span className='mt-1.5 font-ij-serif text-lg font-bold leading-snug text-ij-text'>{r.sectionTitre}</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section id='fondamentaux-fiches' aria-labelledby='fondamentaux-fiches-title' className='scroll-mt-32 lg:scroll-mt-24'>
        <div className='flex flex-wrap items-baseline justify-between gap-2'>
          <h2 id='fondamentaux-fiches-title' className='text-xl font-bold tracking-tight text-ij-text sm:text-2xl'>
            Fiches du programme
          </h2>
          <p className='text-sm tabular-nums text-ij-text-muted' data-testid='fondamentaux-count-total' aria-live='polite'>
            {remainingCount > 0
              ? `${visibleFiltered.length} sur ${filtered.length} fiches affichées`
              : `${filtered.length} fiches`}
          </p>
        </div>
      </section>
      <ul
        ref={listRef}
        data-testid='fondamentaux-grid'
        data-reduced-motion={rm}
        className='grid gap-3 sm:grid-cols-2'
      >
        {visibleFiltered.map((it) => {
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
                  'h-card block p-4 transition-transform sm:p-5 duration-200 motion-safe:hover:-translate-y-0.5',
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
                    {it.themeLabel ? (
                      <span
                        className='rounded-md border border-ij-border/70 bg-ij-surface-2/60 px-2 py-0.5 font-ij-sans text-xs font-semibold uppercase tracking-wide text-ij-text-muted'
                        title='Thème du programme'
                      >
                        {it.themeLabel}
                      </span>
                    ) : null}
                  </div>
                </div>
                {it.dureeLectureMinutes != null ? (
                  <p className='mt-1 font-ij-sans text-xs text-ij-text-subtle'>
                    ~{it.dureeLectureMinutes} min de lecture
                  </p>
                ) : null}
                {it.description ? (
                  <p className='mt-2 line-clamp-2 font-ij-sans text-[15px] leading-snug text-ij-text-muted'>
                    {it.description}
                  </p>
                ) : null}
                {it.loi2025 ? (
                  <span
                    className='mt-2 inline-flex w-fit items-center rounded-md border border-ij-accent/35 bg-ij-accent/10 px-2 py-0.5 font-ij-sans text-xs font-semibold text-ij-accent'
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
                          !/^F\d{2}$/.test(t) &&
                          !/^Partie [IVX]+$/i.test(t) &&
                          // Pas de doublon avec le thème déjà affiché en haut de carte.
                          t.toLocaleLowerCase('fr-FR') !== (it.themeLabel ?? '').toLocaleLowerCase('fr-FR'),
                      )
                      // Tags max 2 (lot C) : au-delà, la carte devient illisible.
                      .slice(0, 2)
                      .map((t) => (
                        <span
                          key={t}
                          className='rounded-md border border-ij-border bg-ij-surface-2 px-2 py-0.5 font-ij-sans text-xs font-medium text-ij-text'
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

      {remainingCount > 0 ? (
        <div className='flex flex-wrap items-center justify-center gap-2'>
          <button
            type='button'
            onClick={() => setVisibleCount((c) => c + FONDAMENTAUX_PAGE_SIZE)}
            className='inline-flex min-h-11 items-center rounded-full bg-ij-accent px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Afficher plus ({Math.min(FONDAMENTAUX_PAGE_SIZE, remainingCount)} suivantes · {remainingCount} restantes)
          </button>
          <button
            type='button'
            onClick={() => setVisibleCount(filtered.length)}
            className='inline-flex min-h-11 items-center rounded-full border border-ij-border bg-ij-surface px-5 py-2.5 text-sm font-semibold text-ij-text-muted transition hover:text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Tout afficher ({filtered.length})
          </button>
        </div>
      ) : null}


      {filteredSyntheses.length > 0 ? (
        <section id='fondamentaux-syntheses' aria-label='Fiches synthèse' data-testid='fondamentaux-syntheses' className='scroll-mt-32 lg:scroll-mt-24'>
          <h2 className='text-xl font-bold sm:text-2xl tracking-tight text-ij-text'>Synthèses par thème</h2>
          <p className='mt-1 text-[15px] leading-relaxed text-ij-text-muted'>
            L’essentiel en modules courts, tableaux et auto-test : garde à vue, libertés publiques, juridictions,
            circonstances aggravantes, police judiciaire, classifications.
          </p>
          <div className='mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
            {filteredSyntheses.map((t) => (
              <Link
                key={t.slug}
                href={`${basePath}/${t.slug}`}
                className='h-card flex min-h-[44px] flex-col justify-center px-4 py-4 sm:px-5 transition-transform duration-200 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
              >
                <span className='h-eyebrow'>Synthèse</span>
                <span className='mt-1.5 font-ij-serif text-lg font-bold leading-snug text-ij-text'>{t.titre}</span>
                <span className='mt-1 line-clamp-2 text-[13px] leading-snug text-ij-text-muted'>{t.description}</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}


      {filtered.length === 0 && filteredSyntheses.length > 0 ? (
        <p className='rounded-2xl border border-dashed border-ij-border bg-ij-surface px-6 py-6 text-center font-ij-sans text-sm text-ij-text-muted' role='status'>
          Aucune fiche ne correspond{q.trim() ? ` à « ${q.trim()} »` : ' au filtre'} — les synthèses ci-dessous, si.
        </p>
      ) : null}
      {filtered.length === 0 && filteredSyntheses.length === 0 && sectionSearch.total === 0 ? (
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
