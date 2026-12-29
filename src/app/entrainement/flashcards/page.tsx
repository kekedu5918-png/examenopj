import { Suspense } from 'react';
import type { Metadata } from 'next';

import { TrackOnMount } from '@/components/analytics/TrackOnMount';
import { FlashcardsPageClient } from '@/components/flashcards/FlashcardsPageClient';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { getContentAccess } from '@/features/access/get-content-access';
import { getFlashcardExemple } from '@/features/entrainement/exemple';
import { AnalyticsEvents } from '@/lib/analytics/events';
import { openGraphForPage } from '@/utils/seo-metadata';

export const metadata: Metadata = {
  title: 'Flashcards — Examen OPJ',
  description:
    'Des cartes pour retenir les éléments constitutifs et la procédure : tu choisis ton thème, tu récites ta réponse de tête, puis tu retournes la carte pour vérifier.',
  alternates: { canonical: '/entrainement/flashcards' },
  ...openGraphForPage(
    '/entrainement/flashcards',
    'Flashcards — Examen OPJ',
    'Révise avec des flashcards : tu choisis ton thème, tu réponds de tête, tu retournes la carte — et tu suis ce que tu retiens.',
  ),
};

export default async function EntrainementFlashcardsPage() {
  const access = await getContentAccess();
  const exemple = getFlashcardExemple();

  return (
    <Suspense
      fallback={
        <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.flashcards} pad='default' innerClassName='flex min-h-[40vh] items-center justify-center text-ij-text-subtle'>
          Chargement des flashcards…
        </InteriorPageShell>
      }
    >
      <TrackOnMount event={AnalyticsEvents.flashcardSessionStart} />
      <FlashcardsPageClient initialAccess={access} exempleCarte={exemple} />
    </Suspense>
  );
}
