/**
 * Types des copies annotées et exercices intégrés aux méthodologies.
 * Aucune donnée ici : le contenu vit dans `copies-annotees-data.ts`
 * (serveur uniquement), transmis en props après le contrôle Premium.
 */

export type AnnotationType = 'point-fort' | 'erreur' | 'methode';

export type CopieAnnoteeExtrait = {
  /** Extrait de la copie fictive, tel qu'écrit par le candidat. */
  texte: string;
  annotation: {
    type: AnnotationType;
    titre: string;
    commentaire: string;
    /** Reformulation attendue, quand l'extrait doit être repris. */
    reformulation?: string;
  };
};

export type ExerciceMethodo = {
  id: string;
  question: string;
  choix: string[];
  /** Index de la bonne réponse dans `choix`. */
  bonneReponse: number;
  explication: string;
};

export type CopieAnnotee = {
  epreuve: 'epreuve-1' | 'epreuve-2' | 'epreuve-3';
  titre: string;
  contexte: string;
  noteIndicative: string;
  extraits: CopieAnnoteeExtrait[];
  exercices: ExerciceMethodo[];
  aRetravailler: string[];
};
