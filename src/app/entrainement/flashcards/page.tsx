import { Suspense } from 'react';
import type { Metadata } from 'next';

import { TrackOnMount } from '@/components/analytics/TrackOnMount';
import { FlashcardsPageClient } from '@/components/flashcards/FlashcardsPageClient';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { getContentAccess } from '@/features/access/get-content-access';
import { AnalyticsEvents } from '@/lib/analytics/events';
import { openGraphForPage } from '@/utils/seo-metadata';

export const metadata: Metadata = {
  title: 'Flashcards — Examen OPJ',
  description:
    'Cartes mémoire pour ancrer éléments constitutifs et procédure : filtrage par thème, révision active pour l’examen OPJ.',
  alternates: { canonical: '/entrainement/flashcards' },
  ...openGraphForPage(
    '/entrainement/flashcards',
    'Flashcards — Examen OPJ',
    'Révision active par flashcards : thèmes OPJ, recto/verso et suivi de mémorisation.',
  ),
};

export default async function EntrainementFlashcardsPage() {
  const access = await getContentAccess();

  return (
    <Suspense
      fallback={
        <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.flashcards} pad='default' innerClassName='flex min-h-[40vh] items-center justify-center text-ij-text-muted'>
          Chargement des flashcards…
        </InteriorPageShell>
      }
    >
      <TrackOnMount event={AnalyticsEvents.flashcardSessionStart} />
      <FlashcardsPageClient initialAccess={access} />
    </Suspense>
  );
}
