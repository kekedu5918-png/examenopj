/**
 * Types de l'examen blanc, sans aucune donnée : ce module peut être
 * importé (en `import type`) par les composants clients sans tirer les
 * sujets, grilles et corrigés, qui restent dans des modules serveur
 * uniquement (`examen-blanc.ts`, `examen-blanc-jeu2.ts`).
 */

export type JuryQuestion = {
  id: string;
  membre: 'Magistrat' | 'Commissaire';
  question: string;
  /** Relances révélées une à une pendant la simulation, après réponse. */
  relances: string[];
  /** Attendu de correction : serveur uniquement, après soumission. */
  attendu: string;
};

export type ExamenBlancSujet = {
  id: string;
  jeu: 'jeu-1' | 'jeu-2';
  epreuve: string;
  titre: string;
  dureeMinutes: number;
  coefficient: number;
  consignes: string[];
  sujet: { titre: string; paragraphes: string[] }[];
  grille: { critere: string; points: number; attendu: string }[];
  corrige: { titre: string; paragraphes: string[] }[];
  autoEvaluation: string[];
  /** Simulation jury de l'oral : questions, relances, attendus. */
  jury?: JuryQuestion[];
};

/** Sujet tel que transmis au candidat Premium avant soumission. */
export type ExamenBlancSujetPublic = Omit<
  ExamenBlancSujet,
  'grille' | 'corrige' | 'autoEvaluation' | 'jury'
> & {
  juryQuestions?: Omit<JuryQuestion, 'attendu'>[];
};

/** Ce qui n'est livré qu'après soumission de la copie. */
export type ExamenBlancCorrection = Pick<ExamenBlancSujet, 'grille' | 'corrige' | 'autoEvaluation'> & {
  juryAttendus: { id: string; attendu: string }[];
};
