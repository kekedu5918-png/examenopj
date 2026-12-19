/**
 * Contrat des fiches synthèse thématiques (hors catalogue des 46 fiches),
 * sur le modèle de la synthèse garde à vue : essentiel d'abord, modules
 * courts, tableaux scannables sur mobile, auto-test délais/seuils.
 * Contenu résumé et sourcé des cours officiels, jamais copié en bloc,
 * aucun code de fascicule dans les chaînes affichées.
 */

export type SyntheseStat = { valeur: string; label: string };

export type SyntheseTableau = {
  colonnes: string[];
  lignes: string[][];
};

export type SyntheseSection = {
  id: string;
  titre: string;
  /** L'essentiel en une ou deux phrases, visible directement. */
  essentiel: string;
  points: string[];
  tableau?: SyntheseTableau;
  pieges?: string[];
};

export type SyntheseAutoTestItem = {
  id: string;
  question: string;
  reponse: string;
  source: string;
};

export type SyntheseTheme = {
  slug: string;
  titre: string;
  description: string;
  /** Source candidat propre, sans code de fascicule. */
  source: string;
  stats: SyntheseStat[];
  sections: SyntheseSection[];
  autotest: SyntheseAutoTestItem[];
  /** Lacunes du cours signalées honnêtement, rien d'inventé. */
  limites?: string[];
};
