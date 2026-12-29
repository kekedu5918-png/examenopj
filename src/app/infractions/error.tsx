'use client';

import { SegmentError } from '@/components/ui/segment-error';

export default function InfractionsError({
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
      logTag='infractions'
      title='Impossible de charger les infractions'
      message='Le référentiel des infractions n’a pas pu s’afficher. Réessaie, ou poursuis avec les fondamentaux : les cours restent lisibles, sans le référentiel.'
      backHref='/fondamentaux'
      backLabel='Lire les fondamentaux'
    />
  );
}
