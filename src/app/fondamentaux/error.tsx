'use client';

import { SegmentError } from '@/components/ui/segment-error';

export default function FondamentauxError({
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
      logTag='fondamentaux'
      title='Impossible de charger cette fiche'
      message='La fiche des fondamentaux n’a pas pu s’afficher. Réessaie, ou poursuis avec le référentiel des infractions : il reste consultable, sans les cours.'
      backHref='/infractions'
      backLabel='Consulter le référentiel des infractions'
    />
  );
}
