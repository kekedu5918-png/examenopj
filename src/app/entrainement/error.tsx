'use client';

import { SegmentError } from '@/components/ui/segment-error';

export default function EntrainementError({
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
      logTag='entrainement'
      title='L’entraînement n’a pas pu démarrer'
      backHref='/entrainement'
      backLabel='Retour à l’entraînement'
    />
  );
}
