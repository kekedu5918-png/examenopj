'use client';

import { comparatifFromRows, ComparatifTable } from '@/components/content/ComparatifTable';

export type FicheSchemaComparatifProps = {
  titre: string;
  rows: Array<Record<string, string>>;
};

/** Rendu unifié lot B : cartes mobile, colonne critère figée en tableau. */
export function FicheSchemaComparatif({ titre, rows }: FicheSchemaComparatifProps) {
  const { colonnes, lignes } = comparatifFromRows(rows);
  return <ComparatifTable titre={titre} colonnes={colonnes} lignes={lignes} />;
}
