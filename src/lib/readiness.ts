/**
 * Indice de préparation décomposé — jamais une probabilité de réussite.
 *
 * Formule (poids fixes, affichables tels quels dans l'UI) :
 *   0,40 × quiz par thème   (moyenne, sur les 15 thèmes, du meilleur score
 *                            par thème ; thème jamais tenté = 0)
 * + 0,25 × cartes ancrées   (cartes SM-2 avec intervalle ≥ 6 jours / 406)
 * + 0,20 × définitions      (définitions maîtrisées / 165)
 * + 0,15 × parcours         (leçons validées à ≥ 80 % / 35)
 *
 * Tant que l'historique est trop mince (< 3 sessions de quiz ou < 20 cartes
 * révisées), l'indice est « en calibration » : la décomposition reste
 * affichable, mais aucune valeur unique ne doit être présentée comme un
 * niveau. Fonctions pures : l'appelant fournit les lignes réelles
 * (`quiz_attempts`, `flashcard_reviews`, `user_infraction_mastery`,
 * `learning_path.user_progress`).
 */

import type { ParisDayId } from './habit';

/** Dénominateurs réels du contenu actuel (vérifiés dans le dépôt). */
export const READINESS_TOTALS = {
  /** Thèmes/fascicules (`src/data/fascicules-list.ts`). */
  themes: 15,
  /** Cartes du deck (`src/data/flashcards-data.ts`, ids uniques). */
  flashcards: 406,
  /** Fiches infractions (`user_infraction_mastery`). */
  definitions: 165,
  /** Leçons du parcours (`learning_path.lessons`, 7 modules × 5). */
  lessons: 35,
} as const;

export const READINESS_WEIGHTS = {
  quizThemes: 0.4,
  anchoredCards: 0.25,
  definitions: 0.2,
  lessons: 0.15,
} as const;

/** Une carte est « ancrée » quand son intervalle SM-2 atteint 6 jours. */
export const ANCHORED_CARD_MIN_INTERVAL_DAYS = 6;
/** Une leçon du parcours est validée à partir de 80 % (seuil existant). */
export const LESSON_VALIDATED_MIN_SCORE = 80;

export const CALIBRATION_THRESHOLDS = { minQuizSessions: 3, minCardsReviewed: 20 } as const;

export const READINESS_DISCLAIMER =
  'Indice de préparation calculé depuis votre activité réelle (quiz, cartes, définitions, parcours). Ce n’est pas une probabilité de réussite à l’examen.';

export type ReadinessComponentKey = keyof typeof READINESS_WEIGHTS;

export type ReadinessComponent = {
  key: ReadinessComponentKey;
  label: string;
  weight: number;
  /** Ratio 0–1 de la composante. */
  ratio: number;
  /** Points apportés à l'indice (sur 100) : weight × ratio × 100. */
  points: number;
  numerator: number;
  denominator: number;
  detail: string;
};

export type ReadinessCalibration = {
  isCalibrating: boolean;
  reasons: Array<'quiz_sessions' | 'cards_reviewed'>;
  quizSessions: number;
  cardsReviewed: number;
  thresholds: typeof CALIBRATION_THRESHOLDS;
};

export type ReadinessIndex = {
  /** Indice 0–100 (1 décimale). À n'afficher comme niveau que hors calibration. */
  index: number;
  components: ReadinessComponent[];
  calibration: ReadinessCalibration;
  disclaimer: string;
};

export type QuizAttemptLike = {
  /** `quiz_attempts.fascicule_num` ; `null` pour les sessions globales. */
  fasciculeNum: number | null;
  /** `quiz_attempts.percent` (0–100). */
  percent: number;
};

export type FlashcardReviewLike = {
  cardId: string;
  /** `flashcard_reviews.interval_days` (SM-2). */
  intervalDays: number;
};

export type LessonProgressLike = {
  lessonId: string;
  /** `learning_path.user_progress.score` (0–100). */
  score: number;
};

export type ReadinessInput = {
  quizAttempts: readonly QuizAttemptLike[];
  flashcardReviews: readonly FlashcardReviewLike[];
  /** Ids des définitions maîtrisées (`user_infraction_mastery.mastered = true`). */
  masteredDefinitionIds: readonly string[];
  lessonProgress: readonly LessonProgressLike[];
  /** Surcharges de dénominateurs si le contenu évolue (défaut : totaux réels). */
  totals?: Partial<typeof READINESS_TOTALS>;
};

const clamp01 = (n: number) => Math.min(1, Math.max(0, Number.isFinite(n) ? n : 0));
const round1 = (n: number) => Math.round(n * 10) / 10;

/** Meilleur score par thème (1..themes), thèmes non tentés comptés à 0. */
export function quizThemeBestScores(
  attempts: readonly QuizAttemptLike[],
  themes: number = READINESS_TOTALS.themes,
): Map<number, number> {
  const best = new Map<number, number>();
  for (const attempt of attempts) {
    const theme = attempt.fasciculeNum;
    if (theme === null || !Number.isInteger(theme) || theme < 1 || theme > themes) continue;
    if (!Number.isFinite(attempt.percent)) continue;
    const percent = Math.min(100, Math.max(0, attempt.percent));
    if (percent > (best.get(theme) ?? -1)) best.set(theme, percent);
  }
  return best;
}

/**
 * Cartes ancrées dédupliquées par carte (plusieurs scopes possibles dans
 * `flashcard_reviews` : on retient l'intervalle maximal par carte).
 */
export function countAnchoredCards(reviews: readonly FlashcardReviewLike[]): {
  anchored: number;
  reviewed: number;
} {
  const maxIntervalByCard = new Map<string, number>();
  for (const review of reviews) {
    const cardId = review.cardId?.trim();
    if (!cardId || !Number.isFinite(review.intervalDays)) continue;
    const interval = Math.max(0, review.intervalDays);
    if (interval > (maxIntervalByCard.get(cardId) ?? -1)) maxIntervalByCard.set(cardId, interval);
  }
  let anchored = 0;
  for (const interval of maxIntervalByCard.values()) {
    if (interval >= ANCHORED_CARD_MIN_INTERVAL_DAYS) anchored += 1;
  }
  return { anchored, reviewed: maxIntervalByCard.size };
}

/** Leçons validées (score ≥ 80), dédupliquées par leçon au meilleur score. */
export function countValidatedLessons(progress: readonly LessonProgressLike[]): number {
  const bestByLesson = new Map<string, number>();
  for (const row of progress) {
    const lessonId = row.lessonId?.trim();
    if (!lessonId || !Number.isFinite(row.score)) continue;
    const score = Math.min(100, Math.max(0, row.score));
    if (score > (bestByLesson.get(lessonId) ?? -1)) bestByLesson.set(lessonId, score);
  }
  return [...bestByLesson.values()].filter((s) => s >= LESSON_VALIDATED_MIN_SCORE).length;
}

export function computeReadinessIndex(input: ReadinessInput): ReadinessIndex {
  const totals = { ...READINESS_TOTALS, ...input.totals };

  const bestByTheme = quizThemeBestScores(input.quizAttempts, totals.themes);
  const themeScoreSum = [...bestByTheme.values()].reduce((sum, p) => sum + p, 0);
  const quizRatio = totals.themes > 0 ? clamp01(themeScoreSum / (totals.themes * 100)) : 0;

  const { anchored, reviewed } = countAnchoredCards(input.flashcardReviews);
  const cardsRatio = totals.flashcards > 0 ? clamp01(anchored / totals.flashcards) : 0;

  const mastered = new Set(input.masteredDefinitionIds.map((id) => id.trim()).filter(Boolean)).size;
  const definitionsRatio = totals.definitions > 0 ? clamp01(mastered / totals.definitions) : 0;

  const validated = countValidatedLessons(input.lessonProgress);
  const lessonsRatio = totals.lessons > 0 ? clamp01(validated / totals.lessons) : 0;

  const components: ReadinessComponent[] = [
    {
      key: 'quizThemes',
      label: 'Quiz par thème',
      weight: READINESS_WEIGHTS.quizThemes,
      ratio: quizRatio,
      points: round1(READINESS_WEIGHTS.quizThemes * quizRatio * 100),
      numerator: bestByTheme.size,
      denominator: totals.themes,
      detail: `${bestByTheme.size}/${totals.themes} thèmes tentés, moyenne des meilleurs scores ${Math.round(quizRatio * 100)} %`,
    },
    {
      key: 'anchoredCards',
      label: 'Cartes ancrées',
      weight: READINESS_WEIGHTS.anchoredCards,
      ratio: cardsRatio,
      points: round1(READINESS_WEIGHTS.anchoredCards * cardsRatio * 100),
      numerator: anchored,
      denominator: totals.flashcards,
      detail: `${anchored}/${totals.flashcards} cartes avec un intervalle de révision ≥ ${ANCHORED_CARD_MIN_INTERVAL_DAYS} jours`,
    },
    {
      key: 'definitions',
      label: 'Définitions maîtrisées',
      weight: READINESS_WEIGHTS.definitions,
      ratio: definitionsRatio,
      points: round1(READINESS_WEIGHTS.definitions * definitionsRatio * 100),
      numerator: mastered,
      denominator: totals.definitions,
      detail: `${mastered}/${totals.definitions} définitions maîtrisées`,
    },
    {
      key: 'lessons',
      label: 'Parcours validé',
      weight: READINESS_WEIGHTS.lessons,
      ratio: lessonsRatio,
      points: round1(READINESS_WEIGHTS.lessons * lessonsRatio * 100),
      numerator: validated,
      denominator: totals.lessons,
      detail: `${validated}/${totals.lessons} leçons validées à ${LESSON_VALIDATED_MIN_SCORE} % ou plus`,
    },
  ];

  const quizSessions = input.quizAttempts.length;
  const reasons: ReadinessCalibration['reasons'] = [];
  if (quizSessions < CALIBRATION_THRESHOLDS.minQuizSessions) reasons.push('quiz_sessions');
  if (reviewed < CALIBRATION_THRESHOLDS.minCardsReviewed) reasons.push('cards_reviewed');

  return {
    index: round1(components.reduce((sum, c) => sum + c.weight * c.ratio * 100, 0)),
    components,
    calibration: {
      isCalibrating: reasons.length > 0,
      reasons,
      quizSessions,
      cardsReviewed: reviewed,
      thresholds: CALIBRATION_THRESHOLDS,
    },
    disclaimer: READINESS_DISCLAIMER,
  };
}

/** Ligne sérialisable pour `public.readiness_snapshots` (un snapshot par jour Paris). */
export type ReadinessSnapshot = {
  parisDay: ParisDayId;
  index: number;
  isCalibrating: boolean;
  quizSessions: number;
  cardsReviewed: number;
  components: ReadinessComponent[];
};

export function buildReadinessSnapshot(input: ReadinessInput, parisDay: ParisDayId): ReadinessSnapshot {
  const readiness = computeReadinessIndex(input);
  return {
    parisDay,
    index: readiness.index,
    isCalibrating: readiness.calibration.isCalibrating,
    quizSessions: readiness.calibration.quizSessions,
    cardsReviewed: readiness.calibration.cardsReviewed,
    components: readiness.components,
  };
}
