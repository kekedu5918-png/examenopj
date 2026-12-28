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
      message='Le contenu de méthodologie n’a pas pu s’afficher. Réessaie, ou reviens au sommaire de la méthodologie.'
      backHref='/methodologie'
      backLabel='Retour au sommaire de la méthodologie'
    />
  );
}
