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
      message='L’écran d’entraînement n’a pas pu s’afficher. Réessaie, ou reviens à l’accueil : ta mission du jour et les rubriques t’y attendent.'
      backHref='/'
      backLabel='Retour à l’accueil'
    />
  );
}
