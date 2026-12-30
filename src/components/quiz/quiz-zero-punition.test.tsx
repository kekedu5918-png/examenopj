/** @vitest-environment jsdom */

/**
 * Lot 2 — zéro punition, source unique.
 *
 * Critère mesurable du plan : 3 erreurs dans un quiz ne terminent pas la
 * session, ne bloquent aucune question et n'affichent aucun cœur, aucune
 * vie, aucun message de perte ; une seule barre de progression ; aucun
 * compteur « pts » local (l'XP réel est serveur).
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { QuizInterface } from './quiz-interface';

vi.mock('@/features/entrainement/client', () => ({
  submitQuizAnswer: vi.fn(async () => ({
    isCorrect: false,
    correctIndex: 1,
    expectedAnswer: 'Bonne réponse',
    explanation: 'Explication de la correction.',
    article: 'Art. 1 CPP',
    synthese: null,
    fondamentalSlug: null,
    ficheSection: null,
  })),
}));

function mockMatchMedia() {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

const QUESTIONS = Array.from({ length: 5 }, (_, i) => ({
  id: `q${i + 1}`,
  question: `Question ${i + 1} ?`,
  options: ['Mauvaise réponse', 'Bonne réponse'],
  theme: 1,
  domaine: 'DPS' as const,
}));

describe('QuizInterface — zéro punition', () => {
  beforeEach(() => mockMatchMedia());
  afterEach(() => cleanup());

  it('3 erreurs : la session continue, aucun cœur, aucune vie, aucun pts, une seule barre', async () => {
    const onComplete = vi.fn();
    const { container } = render(
      <QuizInterface
        questions={QUESTIONS}
        sessionToken="jeton"
        onComplete={onComplete}
        onQuit={vi.fn()}
        streak={0}
      />,
    );

    for (let round = 0; round < 3; round++) {
      // Réponse fausse (premier choix), feedback, puis « Continuer ».
      fireEvent.click(screen.getByRole('button', { name: /Mauvaise réponse/ }));
      await waitFor(() =>
        expect(screen.getByTestId('quiz-feedback')).toBeTruthy(),
      );
      fireEvent.click(screen.getByRole('button', { name: /Continuer/ }));
      await waitFor(() =>
        expect(screen.getByText(`Question ${round + 2} ?`)).toBeTruthy(),
      );
    }

    // La session n'est ni terminée ni bloquée : question 4 affichée.
    expect(onComplete).not.toHaveBeenCalled();
    expect(screen.getByText('Question 4 ?')).toBeTruthy();

    // Aucun symbole de vie : pas de cœur, pas de libellé « vie(s) ».
    expect(container.querySelectorAll('svg.lucide-heart')).toHaveLength(0);
    expect(screen.queryByText(/vie/i)).toBeNull();
    expect(container.innerHTML).not.toMatch(/vies? sur 3/i);

    // Aucun compteur de points local.
    expect(screen.queryByText(/pts/)).toBeNull();

    // Une seule barre de progression dans toute la session.
    expect(screen.getAllByRole('progressbar')).toHaveLength(1);
  });

  it('le score de session compte les bonnes réponses, pas des points', async () => {
    render(
      <QuizInterface
        questions={QUESTIONS}
        sessionToken="jeton"
        onComplete={vi.fn()}
        onQuit={vi.fn()}
        streak={0}
      />,
    );
    expect(
      screen.getByLabelText(/0 bonne réponse dans cette session/),
    ).toBeTruthy();
  });
});
