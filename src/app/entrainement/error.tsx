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
      message='L’écran d’entraînement n’a pas pu s’afficher. Réessaie, ou reviens au hub pour choisir un autre exercice.'
      backHref='/entrainement'
      backLabel='Retour au hub d’entraînement'
    />
  );
}
