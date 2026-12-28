'use client';

import { SegmentError } from '@/components/ui/segment-error';

export default function EssentielError({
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
      logTag='essentiel'
      title='Impossible de charger l’essentiel'
      message='Les cartes de l’essentiel n’ont pas pu s’afficher. Réessaie, ou reviens à la liste par thème.'
      backHref='/essentiel'
      backLabel='Retour à la liste par thème'
    />
  );
}
