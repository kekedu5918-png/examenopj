import { describe, expect, it } from 'vitest';

import { CADRES_QUIZZES } from './cadres-quiz-bank';
import { type CadresQuizDeps,createCadresQuizSession, gradeCadresQuiz } from './cadres-quiz-server';

const deps: CadresQuizDeps = {
  secret: 'test-secret-cadres',
  now: new Date('2026-12-20T12:00:00Z'),
  // RNG déterministe : rotation simple, pas d'aléa dans les assertions.
  rng: () => 0,
  bank: CADRES_QUIZZES,
};

describe('parcours Cadres — distribution serveur du mini-QCM (P1-C)', () => {
  it('la session ne contient ni correctIndex ni explication', () => {
    const session = createCadresQuizSession('user:u1', 'flagrance', deps);
    const raw = JSON.stringify(session);
    expect(raw).not.toContain('correctIndex');
    expect(raw).not.toContain('explain');
    for (const q of CADRES_QUIZZES.flagrance) {
      expect(raw).not.toContain(q.explain);
    }
    expect(session.questions).toHaveLength(CADRES_QUIZZES.flagrance.length);
    for (const dto of session.questions) {
      const source = CADRES_QUIZZES.flagrance.find((q) => q.id === dto.id)!;
      expect([...dto.options].sort()).toEqual([...source.options].sort());
    }
  });

  it('la correction révèle réponse + explication seulement après réponse, et note juste', () => {
    const session = createCadresQuizSession('user:u1', 'flagrance', deps);
    // Répondre juste partout : retrouver, pour chaque DTO, l'index servi
    // de la bonne réponse de la banque.
    const answers = session.questions.map((dto) => {
      const source = CADRES_QUIZZES.flagrance.find((q) => q.id === dto.id)!;
      return dto.options.indexOf(source.options[source.correctIndex]!);
    });
    const graded = gradeCadresQuiz('user:u1', { sessionToken: session.sessionToken, step: 'flagrance', answers }, deps);
    expect(graded.scorePct).toBe(100);
    expect(graded.passed).toBe(true);
    expect(graded.feedback.every((f) => f.isCorrect)).toBe(true);
    expect(graded.feedback[0]!.explain).toBe(CADRES_QUIZZES.flagrance[0]!.explain);
  });

  it('un jeton d’un autre compte ou falsifié est rejeté', () => {
    const session = createCadresQuizSession('user:u1', 'flagrance', deps);
    expect(() =>
      gradeCadresQuiz('user:u2', { sessionToken: session.sessionToken, step: 'flagrance', answers: [0, 0, 0] }, deps)
    ).toThrow();
    expect(() =>
      gradeCadresQuiz(
        'user:u1',
        { sessionToken: `${session.sessionToken}x`, step: 'flagrance', answers: [0, 0, 0] },
        deps
      )
    ).toThrow();
  });

  it('chaque étape de leçon a exactement 3 questions', () => {
    for (const step of ['flagrance', 'garde-a-vue', 'enquete-preliminaire'] as const) {
      expect(CADRES_QUIZZES[step]).toHaveLength(3);
    }
  });
});
