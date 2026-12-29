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
      message='Le contenu de méthodologie n’a pas pu s’afficher. Réessaie, ou passe aux sujets : les épreuves restent consultables pour travailler directement dessus.'
      backHref='/epreuves'
      backLabel='Voir les sujets des épreuves'
    />
  );
}
