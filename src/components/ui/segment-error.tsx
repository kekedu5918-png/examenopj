'use client';

import { useEffect } from 'react';
import Link from 'next/link';

import { ErrorFallbackLayout } from '@/components/ui/error-fallback-layout';

/**
 * Error boundary de segment partagée (lot design 10/10, 2026-12-28 —
 * audit design C5 : boundaries sur 4 routes seulement, les autres
 * retombaient sur l'écran générique global).
 *
 * Lot « finitions » (2026-12-28) : la copie n'est plus générique.
 * L'évaluation indépendante du lot seuils avait relevé que la phrase
 * « Ta progression précédente est sauvegardée » s'affichait jusque sur
 * /pricing et /methodologie, où il n'y a aucune progression à
 * sauvegarder, et que le bouton de retour bouclait sur le segment en
 * erreur. Le `message` est donc désormais **obligatoire** : chaque
 * segment décrit ce qui n'a pas pu s'afficher et ce que le retour
 * proposé permet de faire — aucune promesse que la page ne tient pas.
 *
 * Lot « design — système complet » (2026-12-28) : les retours ne
 * bouclent plus sur le segment en erreur — chacun mène à une destination
 * indépendante des données en échec (hub voisin, accueil, rubrique
 * sœur) — et les boundaries historiques quiz / flashcards /
 * fondamentaux, qui avaient leur propre copie, utilisent désormais ce
 * même composant. L'invariant est verrouillé par segment-error.test.tsx.
 */
export function SegmentError({
  error,
  reset,
  logTag,
  title,
  message,
  backHref,
  backLabel,
}: {
  error: Error & { digest?: string };
  reset: () => void;
  logTag: string;
  title: string;
  /** Ce qui n'a pas pu s'afficher, et ce que le retour permet — par segment. */
  message: string;
  backHref: string;
  backLabel: string;
}) {
  useEffect(() => {
    console.error(`[${logTag}] error:`, error);
  }, [error, logTag]);

  return (
    <ErrorFallbackLayout>
      <p className='text-sm font-semibold uppercase tracking-wide text-ij-warning'>Erreur</p>
      <h2 className='mt-3 font-ij-sans text-xl font-bold text-ij-text'>{title}</h2>
      <p className='mt-2 max-w-sm font-ij-sans text-sm text-ij-text-muted'>{message}</p>
      <div className='mt-6 flex flex-wrap items-center justify-center gap-3'>
        <button
          type='button'
          onClick={() => reset()}
          className='inline-flex min-h-11 items-center rounded-xl bg-ij-accent px-5 font-ij-sans text-sm font-semibold text-ij-bg transition hover:opacity-90'
        >
          Réessayer
        </button>
        <Link
          href={backHref}
          className='inline-flex min-h-11 items-center rounded-xl border border-ij-border bg-ij-surface px-5 font-ij-sans text-sm font-semibold text-ij-text transition hover:bg-ij-surface-2'
        >
          {backLabel}
        </Link>
      </div>
    </ErrorFallbackLayout>
  );
}
