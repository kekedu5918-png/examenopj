import type { Metadata } from 'next';

import { SyntheseThemePage } from '@/components/fondamentaux/synthese/SyntheseThemePage';
import { JURIDICTIONS_EXECUTION } from '@/data/synthese-juridictions-execution';
import { openGraphForPage } from '@/utils/seo-metadata';

export const metadata: Metadata = {
  title: { absolute: `${JURIDICTIONS_EXECUTION.titre} — synthèse | Fondamentaux | ExamenOPJ` },
  description: JURIDICTIONS_EXECUTION.description,
  alternates: { canonical: '/fondamentaux/juridictions-execution' },
  ...openGraphForPage(
    '/fondamentaux/juridictions-execution',
    JURIDICTIONS_EXECUTION.titre,
    JURIDICTIONS_EXECUTION.description
  ),
};

export default function Page() {
  return <SyntheseThemePage theme={JURIDICTIONS_EXECUTION} badge='Juridictions et exécution' />;
}
