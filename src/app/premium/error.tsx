'use client';

import { SegmentError } from '@/components/ui/segment-error';

export default function PremiumError({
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
      logTag='premium'
      title='Impossible de charger l’espace Premium'
      backHref='/premium'
      backLabel='Retour à l’espace Premium'
    />
  );
}
