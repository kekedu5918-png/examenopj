'use client';

import { comparatifFromRows, ComparatifTable } from '@/components/content/ComparatifTable';

export type FicheSchemaTableauProps = {
  titre: string;
  rows: Array<Record<string, string>>;
};

/** Rendu unifié lot B : cartes mobile, colonne critère figée en tableau. */
export function FicheSchemaTableau({ titre, rows }: FicheSchemaTableauProps) {
  const { colonnes, lignes } = comparatifFromRows(rows);
  return <ComparatifTable titre={titre} colonnes={colonnes} lignes={lignes} />;
}
