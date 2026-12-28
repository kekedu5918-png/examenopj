'use client';

import { useEffect } from 'react';
import Link from 'next/link';

import { ErrorFallbackLayout } from '@/components/ui/error-fallback-layout';

/**
 * Error boundary de segment partagée (lot design 10/10, 2026-12-28 —
 * audit design C5 : boundaries sur 4 routes seulement, les autres
 * retombaient sur l'écran générique global). Même grammaire que
 * l'écran quiz historique : ce qui s'est passé, la progression est
 * sauvegardée, réessayer (zone tactile ≥ 44 px) ou revenir à la rubrique.
 */
export function SegmentError({
  error,
  reset,
  logTag,
  title,
  backHref,
  backLabel,
}: {
  error: Error & { digest?: string };
  reset: () => void;
  logTag: string;
  title: string;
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
      <p className='mt-2 max-w-sm font-ij-sans text-sm text-ij-text-muted'>
        Une erreur s&apos;est produite lors du chargement de cette page. Ta progression précédente
        est sauvegardée.
      </p>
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
