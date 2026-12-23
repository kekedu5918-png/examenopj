import type { Metadata } from 'next';

import { SyntheseThemePage } from '@/components/fondamentaux/synthese/SyntheseThemePage';
import { CLASSIFICATIONS } from '@/data/synthese-classifications';
import { openGraphForPage } from '@/utils/seo-metadata';

export const metadata: Metadata = {
  title: { absolute: `${CLASSIFICATIONS.titre} — synthèse | Fondamentaux | ExamenOPJ` },
  description: CLASSIFICATIONS.description,
  alternates: { canonical: '/fondamentaux/classifications-armes-stupefiants' },
  ...openGraphForPage(
    '/fondamentaux/classifications-armes-stupefiants',
    CLASSIFICATIONS.titre,
    CLASSIFICATIONS.description
  ),
};

export default function Page() {
  return <SyntheseThemePage theme={CLASSIFICATIONS} badge='Classifications' />;
}
