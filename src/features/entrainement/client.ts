'use client';

import type {
  DiagnosticAnswerFeedback,
  DiagnosticQuestionDTO,
} from '@/features/onboarding/types';

import type {
  ContentStudyMode,
  EntrainementErrorBody,
  EntrainementQuotaSnapshot,
  FlashcardsPreviewResponse,
  FlashcardsSessionResponse,
  FlashcardVersoResponse,
  QuizAnswerMode,
  QuizAnswerResponse,
  QuizDomaine,
  QuizMode,
  QuizSessionResponse,
  QuotaState,
} from './types';

/**
 * Client des routes d'entraînement serveur. Aucune décision de quota ou
 * de correction ici : le client affiche ce que le serveur distribue et
 * renvoie les réponses pour correction.
 */

export class EntrainementClientError extends Error {
  constructor(
    public code: EntrainementErrorBody['code'],
    public status: number,
    message: string,
    public quota?: QuotaState,
    public parisDay?: string,
  ) {
    super(message);
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    cache: 'no-store',
  });
  const body = (await response.json().catch(() => null)) as T | EntrainementErrorBody | null;
  if (!response.ok) {
    const error = body as EntrainementErrorBody | null;
    throw new EntrainementClientError(
      error?.code ?? 'server_error',
      response.status,
      error?.error ?? 'Erreur serveur, réessayez dans un instant.',
      error?.quota,
      error?.parisDay,
    );
  }
  return body as T;
}

export function fetchEntrainementQuota(): Promise<EntrainementQuotaSnapshot> {
  return request<EntrainementQuotaSnapshot>('/api/entrainement/quota');
}

export function startQuizSession(input: {
  mode: QuizMode;
  theme?: number;
  domain?: QuizDomaine;
  limit: 10 | 20 | 30 | 'all';
  answerMode: QuizAnswerMode;
  mistakeIds?: string[];
}): Promise<QuizSessionResponse> {
  return request<QuizSessionResponse>('/api/entrainement/quiz/session', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function submitQuizAnswer(input: {
  sessionToken: string;
  questionId: string;
  selectedIndex?: number;
  hardcoreText?: string;
}): Promise<QuizAnswerResponse> {
  return request<QuizAnswerResponse>('/api/entrainement/quiz/answer', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function startFlashcardsSession(input: {
  category: 'all' | 'atteintes-aux-biens' | 'atteintes-aux-personnes' | 'procedure-penale';
  theme: number | 'all';
  contentMode: ContentStudyMode;
  dueOnly?: boolean;
  cardIds?: string[];
  schedule: Record<string, { nextReviewAt: string }>;
}): Promise<FlashcardsSessionResponse> {
  return request<FlashcardsSessionResponse>('/api/entrainement/flashcards/session', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function previewFlashcardsSession(input: {
  category: 'all' | 'atteintes-aux-biens' | 'atteintes-aux-personnes' | 'procedure-penale';
  theme: number | 'all';
  contentMode: ContentStudyMode;
  schedule: Record<string, { nextReviewAt: string }>;
}): Promise<FlashcardsPreviewResponse> {
  return request<FlashcardsPreviewResponse>('/api/entrainement/flashcards/session', {
    method: 'POST',
    body: JSON.stringify({ ...input, preview: true }),
  });
}

export function revealFlashcardVerso(input: {
  sessionToken: string;
  cardId: string;
}): Promise<FlashcardVersoResponse> {
  return request<FlashcardVersoResponse>('/api/entrainement/flashcards/reveal', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function fetchDiagnosticQuestions(): Promise<DiagnosticQuestionDTO[]> {
  const body = await request<{ questions: DiagnosticQuestionDTO[] }>(
    '/api/entrainement/diagnostic',
  );
  return body.questions;
}

export function submitDiagnosticAnswer(input: {
  questionId: string;
  answerId: string;
}): Promise<DiagnosticAnswerFeedback> {
  return request<DiagnosticAnswerFeedback>('/api/entrainement/diagnostic', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}
