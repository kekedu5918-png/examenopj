import type { Metadata } from 'next';

import { SyntheseThemePage } from '@/components/fondamentaux/synthese/SyntheseThemePage';
import { LIBERTES_PUBLIQUES } from '@/data/synthese-libertes-publiques';
import { openGraphForPage } from '@/utils/seo-metadata';

export const metadata: Metadata = {
  title: `${LIBERTES_PUBLIQUES.titre} — synthèse | Fondamentaux | Examen OPJ`,
  description: LIBERTES_PUBLIQUES.description,
  alternates: { canonical: '/fondamentaux/libertes-publiques' },
  ...openGraphForPage('/fondamentaux/libertes-publiques', LIBERTES_PUBLIQUES.titre, LIBERTES_PUBLIQUES.description),
};

export default function Page() {
  return <SyntheseThemePage theme={LIBERTES_PUBLIQUES} badge='Libertés publiques' />;
}
