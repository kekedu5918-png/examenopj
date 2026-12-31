'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

import {
  type RechercheFondamental,
  type RechercheInfraction,
  searchPublicContent,
} from '@/lib/recherche-publique';

/**
 * Barre de commande de l'accueil FRÉQUENCE (Lot 3 de la refonte) :
 * le moteur de recherche réel du site (`searchPublicContent`, celui
 * de `/recherche`) tourné côté client sur un index léger passé par le
 * serveur. Résultats réels : infractions → leur fiche
 * `/infractions/<slug>`, fondamentaux → `/fondamentaux/<slug>`.
 * Navigation clavier : ↑/↓ pour parcourir, Entrée pour ouvrir, Échap
 * pour fermer ; ⌘K / Ctrl+K focalise le champ depuis toute la page.
 * Sa généralisation en palette globale est le Lot 6 ; ici, elle vit
 * sur l'accueil (et annonce la couleur du chrome).
 */
export function FrequenceCommandBar({
  infractions,
  fondamentaux,
  slugById,
}: {
  infractions: RechercheInfraction[];
  fondamentaux: RechercheFondamental[];
  slugById: Record<string, string>;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const results = useMemo(() => {
    if (query.trim().length < 2) return [];
    const found = searchPublicContent(query, infractions, fondamentaux, 6);
    const infr = found.infractions.map((r) => {
      const id = decodeURIComponent(r.href.split('inf=').at(-1) ?? '');
      const slug = slugById[id];
      return slug ? { ...r, href: `/infractions/${slug}` } : r;
    });
    return [...found.fondamentaux, ...infr].slice(0, 8);
  }, [query, infractions, fondamentaux, slugById]);

  useEffect(() => {
    setActive(0);
  }, [results]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <div className='relative'>
      <label htmlFor='fq-commande' className='sr-only'>
        Rechercher une infraction, une fiche fondamentaux
      </label>
      <div className='flex items-center gap-3 rounded-2xl border border-fq-line/10 bg-fq-n2 px-4'>
        <Search className='size-5 shrink-0 text-fq-gyro' aria-hidden />
        <input
          ref={inputRef}
          id='fq-commande'
          type='search'
          value={query}
          autoComplete='off'
          placeholder='Rechercher une infraction, une fiche…'
          className='min-h-[52px] min-w-0 flex-1 bg-transparent text-base text-fq-text outline-none placeholder:text-fq-text-3'
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 120)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, Math.max(0, results.length - 1)));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === 'Enter' && results[active]) {
              e.preventDefault();
              go(results[active].href);
            } else if (e.key === 'Escape') {
              setOpen(false);
            }
          }}
          role='combobox'
          aria-expanded={open && results.length > 0}
          aria-controls='fq-commande-resultats'
          aria-activedescendant={results[active] ? `fq-res-${active}` : undefined}
        />
        <kbd
          className='fq-mono hidden shrink-0 rounded-md bg-fq-n3 px-2 py-1 text-[10px] text-fq-text-2 sm:block'
          aria-hidden
        >
          ⌘K
        </kbd>
      </div>

      {open && query.trim().length >= 2 ? (
        <div className='absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-fq-line/10 bg-fq-n2'>
          {results.length === 0 ? (
            <p className='px-4 py-3 text-sm text-fq-text-2' role='status'>
              Aucun résultat pour « {query.trim()} » — essaie « vol », « garde à vue », « 311-1 »…
            </p>
          ) : (
            <ul id='fq-commande-resultats' role='listbox' aria-label='Résultats de recherche'>
              {results.map((r, i) => (
                <li key={r.href} role='option' id={`fq-res-${i}`} aria-selected={i === active}>
                  <button
                    type='button'
                    className={`flex min-h-11 w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-fq-text ${
                      i === active ? 'bg-fq-n3' : ''
                    }`}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(r.href)}
                  >
                    <span className='min-w-0'>
                      <span className='block truncate text-[15px] font-semibold'>{r.title}</span>
                      <span className='block truncate text-[13px] text-fq-text-2'>{r.detail}</span>
                    </span>
                    <span className='fq-mono shrink-0 text-[9px] text-fq-gyro'>
                      {r.kind === 'infractions' ? 'Infraction' : 'Fondamentaux'}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
