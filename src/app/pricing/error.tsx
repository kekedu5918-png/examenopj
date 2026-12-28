'use client';

import { SegmentError } from '@/components/ui/segment-error';

export default function PricingError({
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
      logTag='pricing'
      title='Impossible de charger les tarifs'
      backHref='/pricing'
      backLabel='Retour aux tarifs'
    />
  );
}
