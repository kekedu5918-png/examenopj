/**
 * DTO publics du bloc « Vérifie que tu sais » (lot apprentissage actif,
 * 2026-12-22). Aucun de ces types ne contient de réponse QCM : la
 * correction des questions de quiz se fait côté serveur, après réponse
 * (même règle que l'entraînement). Les révélations (flashcard, piège)
 * reprennent le contenu déjà affiché sur la fiche elle-même.
 */

export type RestitutionQuizItem = {
  kind: 'quiz';
  /** Identifiant public opaque de la question dans la banque. */
  id: string;
  question: string;
  /** Propositions mélangées côté serveur, ordre stable par fiche. */
  options: string[];
  /**
   * Vrai quand la question n'est rattachée que par une proposition
   * (distracteur) citant l'article de la fiche, sans le citer dans
   * l'énoncé : elle confronte la fiche à une infraction voisine et doit
   * être présentée comme « Question de distinction » (lot corrections
   * entraînements, 2026-12-23).
   */
  distinction: boolean;
};

export type RestitutionFlashcardItem = {
  kind: 'flashcard';
  /** Identifiant public opaque de la carte (planning SM-2 flashcards). */
  id: string;
  /** Portée de progression flashcards (`c:<catégorie>` ou thème). */
  scope: string;
  /** Intitulé de la carte, ex. « Le vol ». */
  nom: string;
  /** Texte du verso, révélé après l'effort de rappel. */
  reveal: string;
};

export type RestitutionPiegeItem = {
  kind: 'piege';
  /** Étiquette de la fiche : « Piège » ou « Repère ». */
  etiquette: 'Piège' | 'Repère';
  /** Texte du piège/repère documenté dans l'essentiel de la fiche. */
  reveal: string;
};

export type RestitutionItem =
  | RestitutionQuizItem
  | RestitutionFlashcardItem
  | RestitutionPiegeItem;
