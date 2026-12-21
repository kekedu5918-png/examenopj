import { createHash } from 'node:crypto';

import {
  decodeSigned,
  encodeSigned,
  resolveEntrainementSecret,
} from '@/features/entrainement/token';

import { AUTOTEST_BANQUE, type AutotestQuestionServeur } from './banque-serveur';
import type { AutotestAnswerResponse, AutotestSessionResponse } from './types';

import 'server-only';

/**
 * Auto-test des fiches fondamentaux procédure, servi par le serveur.
 *
 * Même règle que le quiz d'entraînement : la banque (bonnes réponses,
 * explications) ne quitte le serveur qu'après la réponse du candidat,
 * question par question. La session est un jeton signé (HMAC) qui lie
 * les questions distribuées et l'ordre des propositions ; impossible de
 * demander la correction d'une question non distribuée.
 *
 * Pas de quota : les fondamentaux sont en accès libre, l'auto-test de
 * fin de fiche aussi. Le jeton expire au bout de deux heures.
 */

export class AutotestError extends Error {
  constructor(
    public code: 'invalid_request' | 'invalid_session' | 'unknown_fiche',
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

type SessionPayload = {
  v: 1;
  kind: 'fondamentaux-autotest';
  slug: string;
  exp: number;
  /** id public opaque + ordre des propositions envoyées (indices d'origine). */
  items: Array<{ id: string; o: number[] }>;
};

const SESSION_TTL_MS = 2 * 60 * 60 * 1000;

function publicId(internalId: string): string {
  return createHash('sha256')
    .update(`examenopj:fondamentaux-autotest:${internalId}`)
    .digest('hex')
    .slice(0, 16);
}

function shuffleOrder(length: number, rng: () => number): number[] {
  const order = Array.from({ length }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export type AutotestDeps = {
  secret: string;
  now: Date;
  rng: () => number;
  banque: ReadonlyMap<string, AutotestQuestionServeur[]>;
};

export function defaultAutotestDeps(now: Date = new Date()): AutotestDeps {
  return { secret: resolveEntrainementSecret(), now, rng: Math.random, banque: AUTOTEST_BANQUE };
}

export function createAutotestSession(
  slug: string,
  deps: AutotestDeps = defaultAutotestDeps(),
): AutotestSessionResponse {
  const questions = deps.banque.get(slug);
  if (!questions?.length) {
    throw new AutotestError('unknown_fiche', 404, "Pas d'auto-test pour cette fiche.");
  }
  const items = questions.map((q) => ({ id: publicId(q.id), o: shuffleOrder(q.options.length, deps.rng) }));
  const payload: SessionPayload = {
    v: 1,
    kind: 'fondamentaux-autotest',
    slug,
    exp: deps.now.getTime() + SESSION_TTL_MS,
    items,
  };
  return {
    sessionToken: encodeSigned(payload, deps.secret),
    slug,
    questions: questions.map((q, i) => ({
      id: items[i].id,
      question: q.question,
      options: items[i].o.map((idx) => q.options[idx]),
    })),
  };
}

export function gradeAutotestAnswer(
  input: { sessionToken: string; questionId: string; selectedIndex: number },
  deps: AutotestDeps = defaultAutotestDeps(),
): AutotestAnswerResponse {
  const payload = decodeSigned<SessionPayload>(input.sessionToken, deps.secret);
  if (
    !payload ||
    payload.v !== 1 ||
    payload.kind !== 'fondamentaux-autotest' ||
    typeof payload.exp !== 'number' ||
    payload.exp <= deps.now.getTime() ||
    !Array.isArray(payload.items)
  ) {
    throw new AutotestError('invalid_session', 401, 'Session expirée ou invalide, relancez l’auto-test.');
  }
  const item = payload.items.find((i) => i.id === input.questionId);
  const questions = deps.banque.get(payload.slug) ?? [];
  const question = questions.find((q) => publicId(q.id) === input.questionId);
  if (!item || !question) {
    throw new AutotestError('invalid_request', 400, 'Question absente de cette session.');
  }
  if (!Number.isInteger(input.selectedIndex) || input.selectedIndex < 0 || input.selectedIndex >= item.o.length) {
    throw new AutotestError('invalid_request', 400, 'Réponse invalide.');
  }
  const correctIndex = item.o.indexOf(question.correctIndex);
  return {
    isCorrect: input.selectedIndex === correctIndex,
    correctIndex,
    explanation: question.explication,
    article: question.article,
  };
}
