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
      message='Les dossiers d’enquête n’ont pas pu s’afficher. Réessaie, ou reviens aux épreuves : leur sommaire reste accessible, sans les dossiers.'
      backHref='/epreuves'
      backLabel='Retour aux épreuves'
    />
  );
}
