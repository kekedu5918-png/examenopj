'use client';

import { SegmentError } from '@/components/ui/segment-error';

export default function FlashcardsError({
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
      logTag='flashcards'
      title='Les flashcards ne se sont pas chargées'
      message='Une erreur inattendue s’est produite. Ta progression locale est préservée — réessaie, ou retourne au hub pour choisir un autre entraînement.'
      backHref='/entrainement'
      backLabel='Retour à l’entraînement'
    />
  );
}
