import type { Metadata } from 'next';

import { CopieModeleE1Section, CopiesCalibrationSection } from '@/components/methodo/MethodoSections';
import { MethodoPage } from '@/components/methodologie/MethodoUi';
import { getContentAccess } from '@/features/access/get-content-access';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Copies annotées OPJ — calibrer son niveau sur 3 copies du même sujet | Examen OPJ';
const description =
  'Un modèle de copie épreuve 1 complet annoté sur le barème de formation (ouverture et première démonstration en lecture libre, suite en Premium), le même sujet d’épreuve 1 et d’épreuve 2 traité à trois niveaux (faible, moyen, bon), plus une copie complète d’épreuve 2. Sujets en lecture libre, copies annotées en Premium.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/methodologie/copies-annotees' },
  ...openGraphForPage('/methodologie/copies-annotees', title, description),
};

export default async function MethodoCopiesPage() {
  const access = await getContentAccess();
  return (
    <MethodoPage
      current='/methodologie/copies-annotees'
      badge='Méthodologie — Calibration'
      title='Copies de calibration : voir ce que vaut une note'
      subtitle='Le même sujet, traité trois fois : copie faible, copie moyenne, bonne copie — avec, à chaque fois, les annotations qui expliquent l’écart. Sujets en lecture libre, copies annotées en Premium.'
    >
      <CopieModeleE1Section fullAccess={access.tier === 'full'} />
      <CopiesCalibrationSection fullAccess={access.tier === 'full'} />
    </MethodoPage>
  );
}
