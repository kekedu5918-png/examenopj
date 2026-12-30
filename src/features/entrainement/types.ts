/**
 * DTO publics de l'entraînement servi par le serveur (quiz + flashcards).
 *
 * Règle d'or : aucun de ces types ne contient la réponse avant que le
 * candidat ait répondu (quiz) ou retourné la carte (flashcards).
 * - Quiz QCM : question + propositions mélangées, sans indice de bonne
 *   réponse, sans explication, sans article de référence.
 * - Quiz réponse libre : question seule, les propositions ne sont même
 *   pas envoyées.
 * - Flashcards : recto seul (nom, cadre légal affiché au recto, facette) ;
 *   le verso est livré par l'endpoint de révélation, carte par carte.
 * Les identifiants sont opaques (hash stable côté serveur) : aucun code
 * interne de support ne transite dans le payload.
 */

export type QuizMode = 'global' | 'module' | 'domain';
export type QuizAnswerMode = 'mcq' | 'hardcore';
export type QuizDomaine = 'DPS' | 'DPG' | 'Procédure pénale';

export type QuotaKind = 'quiz' | 'flashcards';

export type QuotaState = {
  /** Unités déjà réservées aujourd'hui (jour Europe/Paris). */
  used: number;
  /** Plafond gratuit du jour ; `null` = illimité (Premium, Pass, essai). */
  limit: number | null;
  /** Restant du jour ; `null` = illimité. */
  remaining: number | null;
};

export type EntrainementQuotaSnapshot = {
  tier: 'full' | 'freemium';
  /** Jour de référence Europe/Paris (`YYYY-MM-DD`), calculé serveur. */
  parisDay: string;
  quiz: QuotaState;
  flashcards: QuotaState;
  /** Couverture réelle de la banque par thème (compteurs, pas la banque). */
  quizThemes: Array<{ numero: number; count: number }>;
  quizDomains: Array<{ domaine: QuizDomaine; count: number }>;
  flashcardThemes: Array<{ numero: number; count: number }>;
  quizTotal: number;
  flashcardTotal: number;
};

export type QuizQuestionDTO = {
  /** Identifiant opaque stable (file d'erreurs), sans code interne. */
  id: string;
  question: string;
  /** Propositions mélangées (QCM) ; tableau vide en réponse libre. */
  options: string[];
  theme: number;
  domaine: QuizDomaine;
};

export type QuizSessionResponse = {
  sessionToken: string;
  answerMode: QuizAnswerMode;
  questions: QuizQuestionDTO[];
  quota: QuotaState;
  parisDay: string;
};

export type QuizAnswerResponse = {
  isCorrect: boolean;
  /** Rang de la bonne réponse dans les propositions envoyées (QCM). */
  correctIndex: number | null;
  /** Réponse attendue, révélée seulement après la réponse du candidat. */
  expectedAnswer: string;
  explanation: string;
  article: string | null;
  /** Tableau de synthèse du cluster comparatif, le cas échéant (révélé après réponse). */
  synthese: import('@/data/types').QuizSynthese | null;
  /**
   * Fiche fondamentaux à revoir (`/fondamentaux/{fondamentalSlug}`),
   * révélée uniquement après réponse, comme l'explication ; `null`
   * quand la question n'est rattachée à aucune fiche.
   */
  fondamentalSlug: string | null;
  /** Ancre de section dans la fiche liée, le cas échéant (révélée après réponse). */
  ficheSection: string | null;
};

/**
 * Facettes d'une carte. `legal` (lot corrections entraînements,
 * 2026-12-23) : définition et cadre légal de l'infraction — la facette
 * des cartes `-legal`, qui n'ont ni élément matériel ni élément moral
 * propres et n'étaient jouables dans aucun mode avant ce lot.
 */
export type FlashcardFacet = 'materiel' | 'moral' | 'materielMoral' | 'legal';
export type ContentStudyMode = 'materiel' | 'moral' | 'mixed';

export type FlashcardRectoDTO = {
  /** Identifiant opaque stable (planning SM-2 local), sans code interne. */
  id: string;
  theme: number;
  domaine: QuizDomaine;
  categorieSlug: string | null;
  nom: string;
  /** Cadre légal affiché au recto (comme avant), pas la réponse du verso. */
  legal: string;
  facet: FlashcardFacet;
  /** Carte due aujourd'hui dans la file de répétition espacée. */
  due: boolean;
};

export type FlashcardsSessionResponse = {
  sessionToken: string;
  cards: FlashcardRectoDTO[];
  quota: QuotaState;
  parisDay: string;
  /** Cartes dues dans la sélection demandée (avant plafond de session/quota). */
  dueCount: number;
  /** Nouvelles cartes dans la sélection demandée. */
  freshCount: number;
  /** Taille de la sélection jouable demandée (avant plafond). */
  playableCount: number;
  /** Taille de la sélection avant filtre de facette. */
  sourceCount: number;
};

/** Aperçu de sélection flashcards, sans émission ni réservation de quota. */
export type FlashcardsPreviewResponse = {
  dueCount: number;
  freshCount: number;
  playableCount: number;
  sourceCount: number;
  quota: QuotaState;
  parisDay: string;
};

export type FlashcardVersoResponse = {
  facet: FlashcardFacet;
  /** Lignes du verso pour la facette demandée, et elle seule. */
  lines: string[];
  /** Texte long (facette matériel + moral complet), sinon `null`. */
  richText: string | null;
  versoFooter: string | null;
};

export type EntrainementErrorBody = {
  error: string;
  code: 'quota_exhausted' | 'invalid_request' | 'invalid_session' | 'server_error';
  quota?: QuotaState;
  parisDay?: string;
};
