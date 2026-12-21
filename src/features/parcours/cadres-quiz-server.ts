import { CADRES_QUIZ_PASS_PCT, type CadresStepSlug } from '@/data/parcours-cadres-enquetes';
import { type Rng,shuffleWith } from '@/features/entrainement/selection';
import { decodeSigned, encodeSigned, resolveEntrainementSecret } from '@/features/entrainement/token';

import { CADRES_QUIZZES, type CadresQuizQuestion } from './cadres-quiz-bank';

import 'server-only';

/**
 * Distribution serveur du mini-QCM du parcours Cadres d'enquête,
 * sur le même modèle que le quiz/flashcards d'entraînement :
 *
 * - Session : prompt + propositions mélangées, aucun `correctIndex`,
 *   aucune explication dans le payload.
 * - Correction : bonne réponse + explication livrées seulement après
 *   la réponse du candidat, pour les questions de la session signée
 *   qui lui a été distribuée (jeton HMAC lié au compte et à l'étape).
 * - Accès : compte connecté + étape débloquée (vérifiés par la route,
 *   comme l'ancienne action serveur). Pas de quota : le parcours est
 *   une progression de compte à essais libres, comme avant ce chantier ;
 *   on ne lui applique pas le quota gratuit quiz/flashcards (5/jour),
 *   qui vise la banque d'entraînement libre.
 */

export type CadresQuizStep = Exclude<CadresStepSlug, 'intro' | 'synthese'>;

export function isCadresQuizStep(slug: string): slug is CadresQuizStep {
  return slug === 'flagrance' || slug === 'garde-a-vue' || slug === 'enquete-preliminaire';
}

export type CadresQuizQuestionDTO = {
  id: string;
  prompt: string;
  options: string[];
};

export type CadresQuizSessionResponse = {
  sessionToken: string;
  step: CadresQuizStep;
  passPct: number;
  questions: CadresQuizQuestionDTO[];
};

export type CadresQuizFeedback = {
  id: string;
  isCorrect: boolean;
  /** Rang de la bonne réponse dans les propositions envoyées. */
  correctIndex: number;
  explain: string;
};

export type CadresQuizAnswerResponse = {
  scorePct: number;
  passed: boolean;
  correct: number;
  total: number;
  feedback: CadresQuizFeedback[];
};

type CadresSessionPayload = {
  v: 1;
  kind: 'cadres';
  subject: string;
  step: CadresQuizStep;
  exp: number;
  items: Array<{ id: string; o: number[] }>;
};

export type CadresQuizDeps = {
  secret: string;
  now: Date;
  rng: Rng;
  bank: Record<CadresQuizStep, CadresQuizQuestion[]>;
};

export function defaultCadresDeps(now: Date = new Date()): CadresQuizDeps {
  return {
    secret: resolveEntrainementSecret(),
    now,
    rng: Math.random,
    bank: CADRES_QUIZZES,
  };
}

export class CadresQuizError extends Error {
  constructor(public code: 'invalid_request' | 'invalid_session', public status: number, message: string) {
    super(message);
  }
}

export function createCadresQuizSession(
  subject: string,
  step: CadresQuizStep,
  deps: CadresQuizDeps
): CadresQuizSessionResponse {
  const quiz = deps.bank[step];
  if (!quiz || quiz.length === 0) {
    throw new CadresQuizError('invalid_request', 400, 'Pas de quiz pour cette étape.');
  }
  const items = quiz.map((q) => ({
    q,
    order: shuffleWith(
      q.options.map((_, i) => i),
      deps.rng
    ),
  }));
  const sessionToken = encodeSigned(
    {
      v: 1,
      kind: 'cadres',
      subject,
      step,
      exp: deps.now.getTime() + 24 * 60 * 60 * 1000,
      items: items.map(({ q, order }) => ({ id: q.id, o: order })),
    } satisfies CadresSessionPayload,
    deps.secret
  );
  return {
    sessionToken,
    step,
    passPct: CADRES_QUIZ_PASS_PCT,
    questions: items.map(({ q, order }) => ({
      id: q.id,
      prompt: q.prompt,
      options: order.map((i) => q.options[i]!),
    })),
  };
}

export function gradeCadresQuiz(
  subject: string,
  input: { sessionToken: string; step: CadresQuizStep; answers: number[] },
  deps: CadresQuizDeps
): CadresQuizAnswerResponse {
  const token = decodeSigned<CadresSessionPayload>(input.sessionToken, deps.secret);
  if (
    !token ||
    token.v !== 1 ||
    token.kind !== 'cadres' ||
    token.subject !== subject ||
    token.step !== input.step ||
    typeof token.exp !== 'number' ||
    token.exp <= deps.now.getTime() ||
    !Array.isArray(token.items) ||
    token.items.length === 0
  ) {
    throw new CadresQuizError('invalid_session', 401, 'Session de quiz invalide ou expirée.');
  }
  const quiz = deps.bank[input.step];
  if (!quiz || input.answers.length !== token.items.length) {
    throw new CadresQuizError('invalid_request', 400, 'Réponses incomplètes.');
  }
  let correct = 0;
  const feedback: CadresQuizFeedback[] = token.items.map((item, idx) => {
    const q = quiz.find((entry) => entry.id === item.id);
    if (!q) {
      throw new CadresQuizError('invalid_session', 401, 'Session de quiz invalide ou expirée.');
    }
    const correctIndex = item.o.indexOf(q.correctIndex);
    const isCorrect = item.o[input.answers[idx]!] === q.correctIndex;
    if (isCorrect) correct += 1;
    return { id: q.id, isCorrect, correctIndex, explain: q.explain };
  });
  const scorePct = Math.round((correct / token.items.length) * 100);
  return {
    scorePct,
    passed: scorePct >= CADRES_QUIZ_PASS_PCT,
    correct,
    total: token.items.length,
    feedback,
  };
}
