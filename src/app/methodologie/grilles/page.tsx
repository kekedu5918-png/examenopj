import type { Metadata } from 'next';

import { GrillesClient } from '@/components/methodologie/GrillesClient';
import { MethodoPage } from '@/components/methodologie/MethodoUi';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Grilles d’auto-évaluation OPJ /20 — épreuve 1, épreuve 2, oral | Examen OPJ';
const description =
  'La grille est ton correcteur : trois grilles d’auto-évaluation /20 (épreuve 1, épreuve 2, oral), interactives et imprimables, avec plafonds et règles d’auto-notation honnête. Seuils étiquetés reconstruction.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/methodologie/grilles' },
  ...openGraphForPage('/methodologie/grilles', title, description),
};

export default function GrillesPage() {
  return (
    <MethodoPage
      current='/methodologie/grilles'
      badge='Grilles /20'
      title='Les grilles d’auto-évaluation /20'
      subtitle='Utilisables sur n’importe quel sujet, après chaque exercice. Interactives ici, imprimables pour la correction papier à J+1.'
    >
      <GrillesClient />
    </MethodoPage>
  );
}
