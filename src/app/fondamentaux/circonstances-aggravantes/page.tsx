import type { Metadata } from 'next';

import { AggravantesGrille } from '@/components/fondamentaux/synthese/AggravantesGrille';
import { SyntheseThemePage } from '@/components/fondamentaux/synthese/SyntheseThemePage';
import { AGGRAVANTES_27, CIRCONSTANCES_AGGRAVANTES } from '@/data/synthese-circonstances-aggravantes';
import { exemplesFichesPourAggravante } from '@/utils/aggravantes-fiches';
import { openGraphForPage } from '@/utils/seo-metadata';

export const metadata: Metadata = {
  title: { absolute: `${CIRCONSTANCES_AGGRAVANTES.titre} — synthèse | Fondamentaux | ExamenOPJ` },
  description: CIRCONSTANCES_AGGRAVANTES.description,
  alternates: { canonical: '/fondamentaux/circonstances-aggravantes' },
  ...openGraphForPage(
    '/fondamentaux/circonstances-aggravantes',
    CIRCONSTANCES_AGGRAVANTES.titre,
    CIRCONSTANCES_AGGRAVANTES.description
  ),
};

export default function Page() {
  return (
    <SyntheseThemePage theme={CIRCONSTANCES_AGGRAVANTES} badge='Sanction'>
      <AggravantesGrille
        items={AGGRAVANTES_27.map((a) => ({ ...a, exemples: exemplesFichesPourAggravante(a.nom) }))}
      />
    </SyntheseThemePage>
  );
}
