'use client';

import { SegmentError } from '@/components/ui/segment-error';

export default function QuizError({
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
      logTag='quiz'
      title='Le quiz n’a pas pu démarrer'
      message='Une erreur s’est produite lors du chargement du quiz. Ta progression précédente est sauvegardée — réessaie, ou retourne au hub pour choisir un autre entraînement.'
      backHref='/entrainement'
      backLabel='Retour à l’entraînement'
    />
  );
}
