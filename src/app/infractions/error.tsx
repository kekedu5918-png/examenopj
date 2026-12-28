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
      backHref='/infractions'
      backLabel='Retour aux infractions'
    />
  );
}
