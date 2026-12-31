/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { QuizAnswerResponse } from '@/features/entrainement/types';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { QuizCard } from './QuizCard';

function mockMatchMedia(reduced: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: reduced && query.includes('prefers-reduced-motion'),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

const ANSWER: QuizAnswerResponse = {
  isCorrect: true,
  correctIndex: 0,
  expectedAnswer: 'Réponse A',
  explanation: 'Explication de la correction.',
  article: 'Art. 78-2 CPP',
  synthese: null,
  fondamentalSlug: null,
  ficheSection: null,
};

function renderCard(onAnswer = vi.fn()) {
  const onSubmit = vi.fn().mockResolvedValue(ANSWER);
  render(
    <QuizCard
      question="Question de test ?"
      options={['Réponse A', 'Réponse B']}
      onSubmit={onSubmit}
      onAnswer={onAnswer}
    />,
  );
  return { onSubmit, onAnswer };
}

describe('QuizCard — feedback fluide sans délai d’interaction', () => {
  beforeEach(() => mockMatchMedia(false));
  afterEach(() => cleanup());

  it('feedback monté dès la correction reçue, « Continuer » cliquable immédiatement (aucun timer à attendre)', async () => {
    const { onAnswer } = renderCard();
    fireEvent.click(screen.getByRole('button', { name: /Réponse A/ }));

    // Le feedback arrive (glissement + fondu 420 ms côté visuel) mais son
    // contenu et son bouton sont dans le DOM et actionnables sans attendre
    // la fin de l'animation ni aucun setTimeout.
    const feedback = await screen.findByTestId('quiz-feedback');
    expect(feedback.getAttribute('data-reduced-motion')).toBe('false');
    expect(feedback.textContent).toContain('Explication de la correction.');

    fireEvent.click(screen.getByRole('button', { name: /Continuer/ }));
    // Enchaînement synchrone : onAnswer est appelé dès le clic.
    expect(onAnswer).toHaveBeenCalledTimes(1);
    expect(onAnswer).toHaveBeenCalledWith(true, 0, { fondamentalSlug: null, ficheSection: null });
  });

  it('aria du feedback inchangé ; aucune barre dans la carte (barre unique dans SessionProgress)', async () => {
    renderCard();
    // Lot 2 : la progression ne s'affiche qu'une fois, dans l'en-tête de
    // session — QuizCard ne rend plus ni barre ni compteur.
    expect(screen.queryByRole('progressbar')).toBeNull();
    expect(screen.getByRole('group', { name: 'Choix de réponse' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Réponse B/ }));
    await waitFor(() => expect(screen.getByTestId('quiz-feedback')).toBeTruthy());
  });
});

describe('QuizCard — prefers-reduced-motion', () => {
  beforeEach(() => mockMatchMedia(true));
  afterEach(() => cleanup());

  it('feedback en état instantané (data-reduced-motion) et toujours immédiatement actionnable', async () => {
    const { onAnswer } = renderCard();
    fireEvent.click(screen.getByRole('button', { name: /Réponse A/ }));
    const feedback = await screen.findByTestId('quiz-feedback');
    expect(feedback.getAttribute('data-reduced-motion')).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: /Continuer/ }));
    expect(onAnswer).toHaveBeenCalledTimes(1);
  });
});
