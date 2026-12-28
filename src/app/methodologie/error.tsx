'use client';

import { SegmentError } from '@/components/ui/segment-error';

export default function MethodologieError({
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
      logTag='methodologie'
      title='Impossible de charger la méthodologie'
      backHref='/methodologie'
      backLabel='Retour à la méthodologie'
    />
  );
}
