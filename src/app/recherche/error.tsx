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
      backHref='/recherche'
      backLabel='Retour à la recherche'
    />
  );
}
