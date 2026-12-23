import type { Metadata } from 'next';

import { ExercicesGraduesSection } from '@/components/methodo/MethodoSections';
import { MethodoPage } from '@/components/methodologie/MethodoUi';
import { getContentAccess } from '@/features/access/get-content-access';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Exercices gradués OPJ — micro-exercices et partiels corrigés | ExamenOPJ';
const description =
  'S’entraîner à produire, pas seulement à lire : micro-exercices de 5 à 15 minutes au format des vacations et exercices partiels de 30 à 60 minutes. Consignes en lecture libre, corrigés et grilles d’auto-notation en Premium.';

export const metadata: Metadata = {
  // Titre absolu (lot cap-9, A-S3) : la marque figure déjà dans `title`,
  // le template du layout ne doit pas l'ajouter une seconde fois.
  title: { absolute: title },
  description,
  alternates: { canonical: '/methodologie/exercices' },
  ...openGraphForPage('/methodologie/exercices', title, description),
};

export default async function MethodoExercicesPage() {
  const access = await getContentAccess();
  return (
    <MethodoPage
      current='/methodologie/exercices'
      badge='Méthodologie — Pratique'
      title='Exercices gradués : produire, puis se corriger'
      subtitle='Deux formats calés sur tes vacations : le micro-exercice entre deux services, le partiel au premier repos. Consignes en lecture libre ; corrigés et auto-notation en Premium.'
    >
      <ExercicesGraduesSection fullAccess={access.tier === 'full'} />
    </MethodoPage>
  );
}
