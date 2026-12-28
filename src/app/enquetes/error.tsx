'use client';

import { SegmentError } from '@/components/ui/segment-error';

export default function EnquetesError({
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
      logTag='enquetes'
      title='Impossible de charger les enquêtes'
      backHref='/enquetes'
      backLabel='Retour aux enquêtes'
    />
  );
}
