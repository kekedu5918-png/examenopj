'use client';

import { useMemo, useState } from 'react';

import { normalizeForSearch } from '@/utils/search-normalize';

export type Aggravante = {
  nom: string;
  article: string;
  categorie: string;
  effet: string;
  /** Fiches exemples liées, avec leur peine aggravée de référence. */
  exemples?: { infraction: string; slug: string; peineAggravee: string }[];
};

/**
 * Grille des circonstances aggravantes : référence consultable, pas par cœur.
 * Filtre par catégorie et recherche sans accents, mobile d'abord.
 */
export function AggravantesGrille({ items }: { items: Aggravante[] }) {
  const categories = useMemo(() => ['Toutes', ...Array.from(new Set(items.map((i) => i.categorie)))], [items]);
  const [categorie, setCategorie] = useState('Toutes');
  const [query, setQuery] = useState('');

  const visibles = items.filter((i) => {
    if (categorie !== 'Toutes' && i.categorie !== categorie) return false;
    if (!query.trim()) return true;
    return normalizeForSearch(`${i.nom} ${i.article} ${i.effet}`).includes(normalizeForSearch(query));
  });

  return (
    <section id='grille' className='scroll-mt-24 space-y-4'>
      <h2 className='font-ij-display text-2xl font-semibold tracking-tight text-ij-text'>
        La grille des {items.length} circonstances
      </h2>
      <p className='text-sm leading-relaxed text-ij-text-muted'>
        Référence à consulter, pas à apprendre par cœur : repère la catégorie, puis l’article.
      </p>
      <div className='flex gap-2 overflow-x-auto pb-1'>
        {categories.map((c) => (
          <button
            key={c}
            type='button'
            onClick={() => setCategorie(c)}
            aria-pressed={categorie === c}
            className={`min-h-[44px] shrink-0 rounded-full border px-4 text-sm font-semibold ${
              categorie === c
                ? 'border-ij-accent bg-ij-accent-soft text-ij-accent'
                : 'border-ij-border bg-ij-surface text-ij-text'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <input
        type='search'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder='Rechercher sans accents : arme, mineur, 132-…'
        aria-label='Rechercher une circonstance aggravante'
        className='min-h-[44px] w-full rounded-xl border border-ij-border bg-ij-surface px-4 text-sm text-ij-text'
      />
      <p className='text-sm text-ij-text-muted'>
        {visibles.length} circonstance{visibles.length > 1 ? 's' : ''}
      </p>
      <ul className='space-y-2'>
        {visibles.map((i) => (
          <li key={`${i.nom}-${i.article}`} className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
            <div className='flex flex-wrap items-center gap-2'>
              <p className='font-semibold text-ij-text'>{i.nom}</p>
              <span className='inline-flex rounded-full bg-ij-accent-soft px-3 py-1 text-xs font-semibold text-ij-accent'>
                {i.article}
              </span>
              <span className='inline-flex rounded-full border border-ij-border px-3 py-1 text-xs font-semibold text-ij-text-muted'>
                {i.categorie}
              </span>
            </div>
            <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>{i.effet}</p>
            {i.exemples && i.exemples.length > 0 ? (
              <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>
                Dans les fiches :{' '}
                {i.exemples.map((ex, index) => (
                  <span key={ex.slug}>
                    {index > 0 ? ' · ' : ''}
                    <a
                      href={`/infractions/${ex.slug}`}
                      className='font-semibold text-ij-accent underline-offset-2 hover:underline'
                    >
                      {ex.infraction}
                    </a>{' '}
                    — peine aggravée de référence : {ex.peineAggravee}
                  </span>
                ))}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
      {visibles.length === 0 ? (
        <p className='rounded-xl border border-ij-border/50 bg-ij-surface p-4 text-sm text-ij-text-muted'>
          Aucune circonstance ne correspond. Essaie un autre mot ou la catégorie « Toutes ».
        </p>
      ) : null}
    </section>
  );
}
