import type { Metadata } from 'next';

import { DiagnosticClient } from '@/components/methodologie/DiagnosticClient';
import { MethodoPage } from '@/components/methodologie/MethodoUi';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Diagnostic d’entrée méthodologie OPJ — 30 minutes | ExamenOPJ';
const description =
  'Étape 0 du parcours méthodologie : mini-sujet épreuve 1 (15 min), mini-articulation en 5 cartouches (15 min) et QCM méthode corrigé côté serveur. Profil connaissances / méthode / temps et étape d’entrée recommandée.';

export const metadata: Metadata = {
  // Titre absolu (lot cap-9, A-S3) : la marque figure déjà dans `title`,
  // le template du layout ne doit pas l'ajouter une seconde fois.
  title: { absolute: title },
  description,
  alternates: { canonical: '/methodologie/diagnostic' },
  ...openGraphForPage('/methodologie/diagnostic', title, description),
};

export default function DiagnosticPage() {
  return (
    <MethodoPage
      current='/methodologie/diagnostic'
      badge='Diagnostic'
      title='Diagnostic d’entrée : l’étape 0'
      subtitle='Avant de réviser, il faut savoir d’où tu pars. Trois parties, une auto-notation guidée, un profil en trois axes.'
    >
      <DiagnosticClient />
    </MethodoPage>
  );
}
