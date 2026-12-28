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
      backHref='/epreuves'
      backLabel='Retour aux épreuves'
    />
  );
}
