'use client';

import { SegmentError } from '@/components/ui/segment-error';

export default function EpreuvesError({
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
      logTag='epreuves'
      title='Impossible de charger les épreuves'
      message='Les sujets des épreuves n’ont pas pu s’afficher. Réessaie, ou ouvre la méthodologie : la méthode de chaque épreuve y est expliquée, sans les sujets.'
      backHref='/methodologie'
      backLabel='Lire la méthodologie des épreuves'
    />
  );
}
