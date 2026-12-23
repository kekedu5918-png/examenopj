import type { Metadata } from 'next';

import { SyntheseThemePage } from '@/components/fondamentaux/synthese/SyntheseThemePage';
import { POLICE_JUDICIAIRE_ACTES } from '@/data/synthese-police-judiciaire';
import { openGraphForPage } from '@/utils/seo-metadata';

export const metadata: Metadata = {
  title: { absolute: `${POLICE_JUDICIAIRE_ACTES.titre} — synthèse | Fondamentaux | ExamenOPJ` },
  description: POLICE_JUDICIAIRE_ACTES.description,
  alternates: { canonical: '/fondamentaux/police-judiciaire-actes' },
  ...openGraphForPage(
    '/fondamentaux/police-judiciaire-actes',
    POLICE_JUDICIAIRE_ACTES.titre,
    POLICE_JUDICIAIRE_ACTES.description
  ),
};

export default function Page() {
  return <SyntheseThemePage theme={POLICE_JUDICIAIRE_ACTES} badge='Police judiciaire' />;
}
