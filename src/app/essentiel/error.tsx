'use client';

import { SegmentError } from '@/components/ui/segment-error';

export default function EssentielError({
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
      logTag='essentiel'
      title='Impossible de charger l’essentiel'
      message='Les cartes de l’essentiel n’ont pas pu s’afficher. Réessaie, ou poursuis avec les fondamentaux : les cours restent lisibles, sans les cartes de synthèse.'
      backHref='/fondamentaux'
      backLabel='Continuer avec les fondamentaux'
    />
  );
}
