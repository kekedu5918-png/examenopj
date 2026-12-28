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
      message='Les tarifs n’ont pas pu s’afficher. Réessaie, ou reviens à l’accueil.'
      backHref='/'
      backLabel='Retour à l’accueil'
    />
  );
}
