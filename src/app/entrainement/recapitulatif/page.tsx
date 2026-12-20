import { Suspense } from 'react';
import type { Metadata } from 'next';

import { RecapitulatifPageClient } from '@/components/recapitulatif/RecapitulatifPageClient';
import { toPublicRecapSections } from '@/utils/public-infractions-catalog';

export const metadata: Metadata = {
  title: 'Récapitulatif — Examen OPJ',
  description:
    'Tableau synthétique des infractions : éléments légal, matériel et moral.',
};

// Page statique (cache CDN) : ?f= et ?priorite= sont lus côté client.
export default function EntrainementRecapitulatifPage() {
  return (
    <Suspense fallback={null}>
      <RecapitulatifPageClient sections={toPublicRecapSections()} />
    </Suspense>
  );
}
