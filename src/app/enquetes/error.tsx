'use client';

import { SegmentError } from '@/components/ui/segment-error';

export default function EnquetesError({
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
      logTag='enquetes'
      title='Impossible de charger les enquêtes'
      message='Le contenu des enquêtes n’a pas pu s’afficher. Réessaie : si l’erreur vient d’un dossier, la liste complète des enquêtes reste accessible.'
      backHref='/enquetes'
      backLabel='Retour à la liste des enquêtes'
    />
  );
}
