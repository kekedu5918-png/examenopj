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
      message='L’espace Premium n’a pas pu s’afficher. Réessaie, ou consulte les offres depuis la page des tarifs.'
      backHref='/pricing'
      backLabel='Voir les tarifs'
    />
  );
}
