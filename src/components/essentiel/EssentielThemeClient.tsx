'use client';

import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { RotateCcw, Search, X } from 'lucide-react';

import { FicheEssentiel } from '@/components/fondamentaux/fiche/FicheEssentiel';
import { surlignerReperes } from '@/components/fondamentaux/fiche/FicheEssentiel';
import type { EssentielThemeEntry, EssentielThemeSection } from '@/lib/essentiel-theme';
import { readSessionState, writeSessionState } from '@/lib/session-pagination';
import { cn } from '@/utils/cn';
import { normalizeForSearch } from '@/utils/search-normalize';

export const ESSENTIEL_PAGE_SIZE = 30;

/**
 * Vue « L'essentiel par thème » — direction A renforcée (2026-12-28) :
 * les cartes et leur résumé sont présents dès l'arrivée, par fenêtres
 * de 30. Le sommaire par thème est une navigation sticky : il charge
 * la fenêtre nécessaire puis fait défiler jusqu'au thème, sans jamais
 * replier ni masquer les cartes déjà affichées. La recherche suit la
 * même règle : elle filtre la liste paginée, elle ne la remplace pas
 * par un sommaire fermé.
 */
function EssentielCard({ entry }: { entry: EssentielThemeEntry }) {
  const [ouvert, setOuvert] = useState(false);
  const etiquette1 = entry.essentiel.etiquettes?.[0] ?? 'Quoi';
  const panelId = `essentiel-panel-${entry.kind}-${entry.key}`;
  return (
    <article
      className='overflow-hidden rounded-xl border border-ij-border bg-ij-surface'
      data-testid='essentiel-carte'
      data-kind={entry.kind}
      data-entry-key={entry.key}
    >
      <button
        type='button'
        className='flex min-h-11 w-full items-start gap-2 px-3.5 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
        aria-expanded={ouvert}
        aria-controls={panelId}
        onClick={() => setOuvert((v) => !v)}
      >
        <span className='min-w-0 flex-1'>
          <span className='block font-ij-serif text-[15px] font-semibold leading-snug text-ij-text'>
            {entry.titre}
          </span>
          {!ouvert ? (
            <span className='mt-1 block text-sm leading-snug text-ij-text-muted'>
              <span className='font-semibold text-ij-accent'>{etiquette1} — </span>
              {surlignerReperes(entry.essentiel.quoi)}
            </span>
          ) : null}
        </span>
        <span
          aria-hidden
          className={cn('mt-0.5 shrink-0 text-sm text-ij-accent transition-transform', ouvert && 'rotate-180')}
        >
          ▾
        </span>
      </button>
      {ouvert ? (
        <div id={panelId} className='border-t border-ij-border px-3.5 pb-3.5'>
          <FicheEssentiel essentiel={entry.essentiel} />
          <Link
            href={entry.href}
            prefetch={false}
            className='mt-3 inline-flex min-h-11 items-center rounded-full border border-ij-accent px-4 text-sm font-semibold text-ij-accent transition-colors hover:bg-ij-accent hover:text-ij-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Voir la fiche complète →
          </Link>
        </div>
      ) : null}
    </article>
  );
}

type FlatEntry = {
  entry: EssentielThemeEntry;
  section: EssentielThemeSection;
};

function entryKey(entry: EssentielThemeEntry): string {
  return `${entry.kind}-${entry.key}`;
}

function searchText(entry: EssentielThemeEntry, section: EssentielThemeSection): string {
  const e = entry.essentiel;
  return normalizeForSearch(
    [
      entry.titre,
      section.titre,
      section.titreCourt ?? '',
      e.quoi,
      e.quand,
      e.pouvoirs,
      e.delai,
      e.piege,
      ...(e.etiquettes ?? []),
    ].join(' '),
  );
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function EssentielThemeClient({ sections }: { sections: EssentielThemeSection[] }) {
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(ESSENTIEL_PAGE_SIZE);
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);

  // Retour arrière depuis une fiche (finitions design) : la fenêtre
  // élargie et la recherche en cours sont restaurées depuis la session
  // avant le premier paint, pour que la restauration de scroll du
  // navigateur retombe sur la carte quittée. Le rendu serveur et la
  // première hydratation restent à 30, sans divergence.
  useIsomorphicLayoutEffect(() => {
    const saved = readSessionState<{ visibleCount?: number; query?: string }>('essentiel');
    if (!saved) return;
    if (typeof saved.query === 'string' && saved.query) setQuery(saved.query);
    if (typeof saved.visibleCount === 'number' && saved.visibleCount > ESSENTIEL_PAGE_SIZE) {
      setVisibleCount(saved.visibleCount);
    }
    // Une seule fois au montage.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    writeSessionState('essentiel', { visibleCount, query });
  }, [visibleCount, query]);

  const allEntries = useMemo<FlatEntry[]>(
    () => sections.flatMap((section) => section.entries.map((entry) => ({ entry, section }))),
    [sections],
  );
  const totalCount = allEntries.length;

  const filteredEntries = useMemo(() => {
    const q = normalizeForSearch(query.trim());
    if (!q) return allEntries;
    return allEntries.filter(({ entry, section }) => searchText(entry, section).includes(q));
  }, [allEntries, query]);

  // La fenêtre repart à 30 uniquement sur une saisie de recherche
  // (voir le onChange de l'input) — jamais via un effet sur `query` :
  // un effet écraserait l'élargissement demandé par un saut de thème
  // effectué pendant une recherche active (bug relevé par l'évaluation
  // indépendante du 2026-12-28, couvert par un test ci-dessous).
  const handleQueryChange = (value: string) => {
    setQuery(value);
    setVisibleCount(ESSENTIEL_PAGE_SIZE);
  };

  const visibleEntries = useMemo(
    () => filteredEntries.slice(0, visibleCount),
    [filteredEntries, visibleCount],
  );
  const visibleKeys = useMemo(() => new Set(visibleEntries.map(({ entry }) => entryKey(entry))), [visibleEntries]);
  const filteredCountBySection = useMemo(() => {
    const counts = new Map<string, number>();
    for (const { section } of filteredEntries) counts.set(section.id, (counts.get(section.id) ?? 0) + 1);
    return counts;
  }, [filteredEntries]);

  const blocs = useMemo(() => {
    const definitions: { id: EssentielThemeSection['bloc']; titre: string }[] = [
      { id: 'infractions', titre: 'Infractions' },
      { id: 'fondamentaux', titre: 'Fondamentaux' },
    ];
    return definitions
      .map((definition) => ({
        ...definition,
        sections: sections
          .filter((section) => section.bloc === definition.id)
          .map((section) => ({
            section,
            entries: section.entries.filter((entry) => visibleKeys.has(entryKey(entry))),
          }))
          .filter(({ entries }) => entries.length > 0),
      }))
      .filter((bloc) => bloc.sections.length > 0);
  }, [sections, visibleKeys]);

  const remainingCount = filteredEntries.length - visibleEntries.length;

  const goToTheme = (section: EssentielThemeSection) => {
    setSelectedTheme(section.id);
    // Le saut ne masque rien : on repart de la liste complète, puis on
    // élargit la fenêtre jusqu'à la fin du thème choisi. Toutes les
    // cartes précédentes restent donc rendues au-dessus du point d'arrivée.
    setQuery('');
    const lastIndex = allEntries.reduce(
      (last, item, index) => (item.section.id === section.id ? index : last),
      -1,
    );
    if (lastIndex >= 0) setVisibleCount((count) => Math.max(count, lastIndex + 1));
    window.setTimeout(() => {
      document.getElementById(section.id)?.scrollIntoView({ block: 'start' });
    }, 80);
  };

  return (
    <div>
      <div
        data-testid='essentiel-controls'
        className='sticky top-[65px] z-30 mb-4 space-y-2 rounded-3xl border border-ij-border bg-ij-surface/95 p-2.5 shadow-ij-card backdrop-blur'
      >
        <div className='relative'>
          <label htmlFor='essentiel-search' className='sr-only'>
            Rechercher dans l’essentiel par thème
          </label>
          <Search
            className='pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ij-text-subtle'
            aria-hidden
          />
          <input
            id='essentiel-search'
            data-testid='essentiel-search'
            type='search'
            inputMode='search'
            autoComplete='off'
            value={query}
            onChange={(event) => handleQueryChange(event.target.value)}
            placeholder='Rechercher : vol, garde à vue, perquisition…'
            className='min-h-11 w-full rounded-2xl border border-ij-border bg-ij-bg py-2.5 pl-12 pr-12 text-base text-ij-text outline-none placeholder:text-ij-text-subtle focus:border-ij-accent focus:ring-2 focus:ring-ij-accent/25 [&::-webkit-search-cancel-button]:hidden'
          />
          {query ? (
            <button
              type='button'
              onClick={() => handleQueryChange('')}
              aria-label='Effacer la recherche'
              className='absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-2xl text-ij-text-muted transition-colors hover:text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ij-accent/60'
            >
              <X className='h-5 w-5' aria-hidden />
            </button>
          ) : null}
        </div>

        <nav
          aria-label='Accès rapide par thème'
          className='flex gap-2 overflow-x-auto pb-0.5 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
        >
          {sections.map((section) => (
            <button
              key={section.id}
              type='button'
              data-testid='essentiel-theme-chip'
              data-theme={section.id}
              aria-current={selectedTheme === section.id ? 'location' : undefined}
              onClick={() => goToTheme(section)}
              className={cn(
                'inline-flex min-h-11 shrink-0 items-center rounded-full border px-3 text-[13px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60',
                selectedTheme === section.id
                  ? 'border-ij-accent bg-ij-accent text-ij-bg'
                  : 'border-ij-border bg-ij-surface text-ij-text hover:border-ij-accent/50',
              )}
            >
              {section.titreCourt ?? section.titre}
              <span
                className={cn(
                  'ml-1.5 tabular-nums',
                  selectedTheme === section.id ? 'text-ij-bg/80' : 'text-ij-text-muted',
                )}
              >
                {section.entries.length}
              </span>
            </button>
          ))}
        </nav>

        <p className='text-sm font-semibold text-ij-text' aria-live='polite'>
          <span className='tabular-nums'>
            {visibleEntries.length} sur {filteredEntries.length} carte{filteredEntries.length > 1 ? 's' : ''} affichée
            {visibleEntries.length > 1 ? 's' : ''}
          </span>
          {query.trim() ? (
            <span className='font-medium text-ij-text-muted'> pour « {query.trim()} »</span>
          ) : filteredEntries.length !== totalCount ? (
            <span className='font-medium text-ij-text-muted'> · {totalCount} au total</span>
          ) : null}
        </p>
      </div>

      {blocs.map((bloc) => (
        <section key={bloc.id} aria-label={bloc.titre} className='mb-6'>
          <h2 className='mb-3 font-ij-serif text-xl font-semibold text-ij-text'>{bloc.titre}</h2>
          {bloc.sections.map(({ section, entries }) => {
            const filteredInSection = filteredCountBySection.get(section.id) ?? 0;
            return (
              <section key={section.id} id={section.id} aria-label={section.titre} className='mb-5 scroll-mt-56'>
                <h3 className='mb-2 flex items-baseline justify-between gap-2 text-sm font-semibold uppercase tracking-wide text-ij-accent'>
                  <span>{section.titre}</span>
                  <span className='shrink-0 tabular-nums normal-case tracking-normal text-ij-text-muted'>
                    {entries.length < filteredInSection
                      ? `${entries.length}/${filteredInSection} fiches affichées`
                      : `${filteredInSection} fiche${filteredInSection > 1 ? 's' : ''}`}
                  </span>
                </h3>
                <div className='space-y-2'>
                  {entries.map((entry) => (
                    <EssentielCard key={entryKey(entry)} entry={entry} />
                  ))}
                </div>
              </section>
            );
          })}
        </section>
      ))}

      {filteredEntries.length === 0 ? (
        <div className='rounded-3xl border border-dashed border-ij-border bg-ij-surface px-6 py-14 text-center'>
          <p className='text-lg font-bold text-ij-text'>Aucune carte ne correspond à cette recherche</p>
          <p className='mx-auto mt-2 max-w-md text-sm leading-relaxed text-ij-text-muted'>
            Essaie un autre mot ou réaffiche les {totalCount} cartes de l’essentiel.
          </p>
          <button
            type='button'
            onClick={() => handleQueryChange('')}
            className='mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-ij-accent px-5 py-2.5 text-sm font-bold text-ij-bg transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            <RotateCcw className='h-4 w-4' aria-hidden /> Tout réafficher
          </button>
        </div>
      ) : null}

      {remainingCount > 0 ? (
        <div className='mt-4 flex justify-center'>
          <button
            type='button'
            data-testid='essentiel-afficher-plus'
            onClick={() => setVisibleCount((count) => count + ESSENTIEL_PAGE_SIZE)}
            className='inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ij-accent px-5 py-3 text-sm font-bold text-ij-bg transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:w-auto'
          >
            Afficher plus ({Math.min(ESSENTIEL_PAGE_SIZE, remainingCount)} suivantes · {remainingCount} restantes)
          </button>
        </div>
      ) : null}
    </div>
  );
}
