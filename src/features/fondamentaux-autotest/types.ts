/**
 * DTO publics de l'auto-test des fiches fondamentaux procédure.
 * Aucun de ces types ne contient la bonne réponse ni l'explication avant
 * que le candidat ait répondu : la correction est livrée par le serveur,
 * question par question, comme pour le quiz d'entraînement.
 */

export type AutotestQuestionDTO = {
  /** Identifiant opaque stable, sans code interne. */
  id: string;
  question: string;
  /** Propositions mélangées côté serveur. */
  options: string[];
};

export type AutotestSessionResponse = {
  sessionToken: string;
  slug: string;
  questions: AutotestQuestionDTO[];
};

export type AutotestAnswerResponse = {
  isCorrect: boolean;
  /** Rang de la bonne réponse dans les propositions envoyées. */
  correctIndex: number;
  explanation: string;
  article: string;
};

export type AutotestErrorBody = {
  error: string;
  code: 'invalid_request' | 'invalid_session' | 'unknown_fiche' | 'server_error';
};
