import { Suspense } from 'react';
import type { Metadata } from 'next';

import { RecapitulatifPageClient } from '@/components/recapitulatif/RecapitulatifPageClient';
import { toPublicRecapSections } from '@/utils/public-infractions-catalog';

export const metadata: Metadata = {
  title: 'Récapitulatif — Examen OPJ',
  description:
    'Tableau synthétique des infractions : éléments légal, matériel et moral.',
  // Lot cap-9 SEO (A-S2) : cette page duplique le rôle du sommaire
  // /infractions (même catalogue, ancien tableau complet). Elle reste
  // noindex via le layout entraînement, hors sitemap, et déclare
  // désormais /infractions comme canonical pour transférer le signal
  // au hub au lieu de le disperser, le temps que le noindex la sorte
  // de l'index.
  alternates: { canonical: '/infractions' },
};

// Page statique (cache CDN) : ?f= et ?priorite= sont lus côté client.
export default function EntrainementRecapitulatifPage() {
  return (
    <Suspense fallback={null}>
      <RecapitulatifPageClient sections={toPublicRecapSections()} />
    </Suspense>
  );
}
