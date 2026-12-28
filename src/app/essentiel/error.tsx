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
      backHref='/essentiel'
      backLabel='Retour à l’essentiel'
    />
  );
}
