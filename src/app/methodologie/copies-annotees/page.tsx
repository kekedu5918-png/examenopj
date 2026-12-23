import type { Metadata } from 'next';

import { CopieModeleE1Section, CopiesCalibrationSection } from '@/components/methodo/MethodoSections';
import { MethodoPage } from '@/components/methodologie/MethodoUi';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Copies annotées OPJ — calibrer son niveau sur 3 copies du même sujet | ExamenOPJ';
const description =
  'Un modèle de copie épreuve 1 complet annoté sur le barème de formation (ouverture et première démonstration en lecture libre, suite en Premium), le même sujet d’épreuve 1 et d’épreuve 2 traité à trois niveaux (faible, moyen, bon), plus une copie complète d’épreuve 2. Sujets en lecture libre, copies annotées en Premium.';

export const metadata: Metadata = {
  // Titre absolu (lot cap-9, A-S3) : la marque figure déjà dans `title`,
  // le template du layout ne doit pas l'ajouter une seconde fois.
  title: { absolute: title },
  description,
  alternates: { canonical: '/methodologie/copies-annotees' },
  ...openGraphForPage('/methodologie/copies-annotees', title, description),
};

/**
 * Copies annotées en ISR (lot cap-9-2) : le contrôle d'accès contenu
 * ne force plus le rendu dynamique. Le HTML public contient les sujets,
 * l'aperçu gratuit et les verrous Premium — identique pour tous. Les
 * visiteurs autorisés débloquent les copies côté client via
 * `/api/premium/copies-annotees` (accès revérifié côté serveur,
 * réponse `private, no-store`) ; aucun contenu Premium dans le HTML
 * cacheable ni dans un bundle client.
 */
export const revalidate = 3600;

export default function MethodoCopiesPage() {
  return (
    <MethodoPage
      current='/methodologie/copies-annotees'
      badge='Méthodologie — Calibration'
      title='Copies de calibration : voir ce que vaut une note'
      subtitle='Le même sujet, traité trois fois : copie faible, copie moyenne, bonne copie — avec, à chaque fois, les annotations qui expliquent l’écart. Sujets en lecture libre, copies annotées en Premium.'
    >
      <CopieModeleE1Section clientUnlock />
      <CopiesCalibrationSection clientUnlock />
    </MethodoPage>
  );
}
