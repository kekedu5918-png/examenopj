/**
 * Types du lot Méthodologie 3+4+5 (exercices gradués, copies de
 * calibration, plan vacations, oral) — aucun contenu ici.
 *
 * Ce module est importable côté client (types uniquement). Toutes les
 * données (consignes détaillées, corrigés, copies) vivent dans des
 * modules `server-only` voisins et ne sont transmises en props que
 * depuis un composant serveur, après le contrôle d'accès existant
 * (`getContentAccess`, option A : lecture gratuite, exercices corrigés
 * et suivi en Premium).
 */

/** Familles d'erreurs du catalogue transversal (conception §5.5). */
export const FAMILLES_ERREURS = [
  'cadre',
  'statuts',
  'delais',
  'droits',
  'fouilles',
  'qualifications-voisines',
  'aggravantes',
  'participation',
  'avis',
  'scelles',
  'competence-territoriale',
  'forme',
  'temps',
  'oral',
] as const;

export type FamilleErreur = (typeof FAMILLES_ERREURS)[number];

export const FAMILLE_LABELS: Record<FamilleErreur, string> = {
  cadre: 'Cadre d’enquête',
  statuts: 'Statut des personnes',
  delais: 'Délais et points de départ',
  droits: 'Droits et notifications',
  fouilles: 'Fouilles et perquisitions',
  'qualifications-voisines': 'Qualifications voisines',
  aggravantes: 'Aggravantes non démontrées',
  participation: 'Participation et tentative',
  avis: 'Avis et horodatages',
  scelles: 'Scellés et pièces jointes',
  'competence-territoriale': 'Compétence territoriale',
  forme: 'Forme des écrits',
  temps: 'Gestion du temps',
  oral: 'Posture orale',
};

export type CritereGrille = { critere: string; points: number; attendu: string };

export type ExerciceGradue = {
  id: string;
  niveau: 'micro' | 'partiel';
  titre: string;
  familles: FamilleErreur[];
  epreuve: 'epreuve-1' | 'epreuve-2' | 'epreuve-3' | 'transversal';
  dureeMinutes: number;
  /** Consigne affichée au candidat (accès libre, option A). */
  consigne: string;
  /** Ce qu'il doit concrètement produire. */
  productionAttendue: string;
  /** Corrigé complet — Premium uniquement, servi après garde serveur. */
  corrige: string[];
  /** Grille courte d'auto-notation — Premium, somme des points = 20. */
  grille: CritereGrille[];
  /** Origine : création originale ou re-découpage d'une matière existante. */
  origine: string;
};

export type AnnotationCopie = {
  extrait: string;
  type: 'point-fort' | 'erreur' | 'methode';
  famille: FamilleErreur;
  commentaire: string;
  reformulation?: string;
  /** Exercice de remédiation recommandé (id d'un ExerciceGradue). */
  exerciceId?: string;
};

export type CopieCalibration = {
  id: string;
  epreuve: 'epreuve-1' | 'epreuve-2';
  sujetId: string;
  niveau: 'faible' | 'moyenne' | 'bonne';
  noteIndicative: number;
  /** Justification critère par critère (barème reconstruit, étiqueté). */
  notation: CritereGrille[];
  annotations: AnnotationCopie[];
  synthese: string;
};

export type SujetCalibration = {
  id: string;
  epreuve: 'epreuve-1' | 'epreuve-2';
  titre: string;
  dureeMinutes: number;
  coefficient: number;
  enonce: string[];
  consignes: string[];
};

export type CopieCompleteE2 = {
  id: string;
  titre: string;
  noteIndicative: number;
  dureeReelle: string;
  articulation: { numero: number; titre: string; lignes: string[] }[];
  pvRedige: { titre: string; paragraphes: string[] };
  rapport: { titre: string; paragraphes: string[] };
  annotations: AnnotationCopie[];
  notation: CritereGrille[];
  volume: string;
};
