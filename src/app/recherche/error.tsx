'use client';

import { SegmentError } from '@/components/ui/segment-error';

export default function RechercheError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <SegmentError
      error={error}
      reset={reset}
      logTag='recherche'
      title='Impossible de charger la recherche'
      message='La recherche n’a pas pu s’afficher. Réessaie, ou reviens à l’accueil pour repartir des rubriques.'
      backHref='/'
      backLabel='Retour à l’accueil'
    />
  );
}
