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
      message='Le contenu des épreuves n’a pas pu s’afficher. Réessaie, ou reviens au sommaire des épreuves.'
      backHref='/epreuves'
      backLabel='Retour au sommaire des épreuves'
    />
  );
}
