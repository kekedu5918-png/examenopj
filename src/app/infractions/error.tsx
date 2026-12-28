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
      message='La liste des infractions n’a pas pu s’afficher. Réessaie, ou reviens au référentiel complet.'
      backHref='/infractions'
      backLabel='Retour au référentiel'
    />
  );
}
