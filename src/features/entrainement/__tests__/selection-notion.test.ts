import { describe, expect, it } from 'vitest';

import type { QuizQuestion } from '@/data/types';

import { dedupeByNotion } from '../selection';
import { type Actor, createQuizSession, type EntrainementDeps, gradeQuizAnswer } from '../server';
import { publicItemId } from '../token';

const SECRET = 'secret-de-test-notion';
const NOW = new Date('2026-12-30T10:00:00Z');
const DAY = '2026-12-30';

/** RNG déterministe (mulberry32), même recette que le test serveur principal. */
function seededRng(seed = 42) {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function question(id: string, notion: string | undefined, theme = 16): QuizQuestion {
  return {
    id,
    question: `Question de test ${id} suffisamment longue ?`,
    options: ['Réponse A', 'Réponse B', 'Réponse C', 'Réponse D'],
    correctIndex: 1,
    theme,
    domaine: 'Procédure pénale',
    explication: 'Explication de test.',
    article: 'Art. 1 CPP',
    ...(notion ? { notion } : {}),
  };
}

describe('dedupeByNotion — règle de distribution par notion', () => {
  it('conserve la première occurrence de chaque notion, dans l’ordre du pool', () => {
    const pool = [
      question('a', 'notion-1'),
      question('b', 'notion-2'),
      question('c', 'notion-1'),
      question('d', 'notion-1'),
      question('e', 'notion-3'),
      question('f', 'notion-2'),
    ];
    expect(dedupeByNotion(pool).map((q) => q.id)).toEqual(['a', 'b', 'e']);
  });

  it('ne bloque jamais les questions sans notion (banque historique)', () => {
    const pool = [question('a', undefined), question('b', undefined), question('c', 'n1'), question('d', 'n1')];
    expect(dedupeByNotion(pool).map((q) => q.id)).toEqual(['a', 'b', 'c']);
  });

  it('pool vide et pool sans doublon : inchangés', () => {
    expect(dedupeByNotion([])).toEqual([]);
    const pool = [question('a', 'n1'), question('b', 'n2')];
    expect(dedupeByNotion(pool).map((q) => q.id)).toEqual(['a', 'b']);
  });
});

describe('createQuizSession — aucune session avec doublon de notion', () => {
  // Pool volontairement saturé de notions dupliquées : 4 notions
  // seulement pour 12 questions notées, plus 3 questions sans notion.
  const bank: QuizQuestion[] = [
    ...Array.from({ length: 12 }, (_, i) => question(`notee-${i}`, `notion-${i % 4}`, 16 + (i % 3))),
    ...Array.from({ length: 3 }, (_, i) => question(`libre-${i}`, undefined, 9)),
  ];
  const notionByPublicId = new Map(
    bank.map((q) => [publicItemId('quiz', q.id), q.notion] as const),
  );

  const actor: Actor = {
    subject: 'user:user-premium',
    userId: 'user-premium',
    tier: 'full',
    visitor: { v: 1, id: 'visitor-1', day: DAY, quizUsed: 0, flashcardsUsed: 0 },
  };

  function deps(): EntrainementDeps {
    return {
      store: null,
      secret: SECRET,
      now: NOW,
      rng: seededRng(7),
      quizBank: bank,
      flashcardBank: [],
    };
  }

  it('session globale : notions toutes distinctes malgré le pool dupliqué', async () => {
    const session = await createQuizSession(
      actor,
      { mode: 'global', limit: 'all', answerMode: 'mcq' },
      deps(),
    );
    const notions = session.questions
      .map((q) => notionByPublicId.get(q.id))
      .filter((n): n is string => typeof n === 'string');
    expect(notions.length).toBe(4);
    expect(new Set(notions).size).toBe(notions.length);
    // Les questions sans notion restent servies.
    expect(session.questions).toHaveLength(7);
  });

  it('session par module (même thème) : la règle s’applique aussi', async () => {
    const moduleBank = Array.from({ length: 8 }, (_, i) =>
      question(`mod-${i}`, i < 6 ? 'notion-unique' : `notion-${i}`, 20),
    );
    const session = await createQuizSession(
      actor,
      { mode: 'module', theme: 20, limit: 'all', answerMode: 'mcq' },
      { ...deps(), quizBank: moduleBank },
    );
    // 1 question « notion-unique » + les 2 autres notions = 3 questions.
    expect(session.questions).toHaveLength(3);
  });
});

describe('gradeQuizAnswer — lien « Revoir la fiche » après réponse seulement', () => {
  it('transmet fondamentalSlug et ficheSection dans le DTO de correction', async () => {
    const bank: QuizQuestion[] = [
      {
        ...question('fd-1', 'notion-x', 16),
        fondamentalSlug: 'nullites-procedure',
        ficheSection: '16-1-finalite-et-distinction',
      },
      question('fd-2', 'notion-y', 16),
    ];
    const d: EntrainementDeps = {
      store: null,
      secret: SECRET,
      now: NOW,
      rng: seededRng(3),
      quizBank: bank,
      flashcardBank: [],
    };
    const actor: Actor = {
      subject: 'user:user-premium',
      userId: 'user-premium',
      tier: 'full',
      visitor: { v: 1, id: 'visitor-1', day: DAY, quizUsed: 0, flashcardsUsed: 0 },
    };
    const session = await createQuizSession(
      actor,
      { mode: 'global', limit: 'all', answerMode: 'mcq' },
      d,
    );
    // Le DTO de session ne contient ni le slug ni l'ancre (anti-fuite).
    for (const q of session.questions) {
      expect(Object.keys(q).sort()).toEqual(['domaine', 'id', 'options', 'question', 'theme']);
    }
    const target = session.questions.find((q) => q.id === publicItemId('quiz', 'fd-1'))!;
    const feedback = gradeQuizAnswer(
      actor,
      { sessionToken: session.sessionToken, questionId: target.id, selectedIndex: 0 },
      d,
    );
    expect(feedback.fondamentalSlug).toBe('nullites-procedure');
    expect(feedback.ficheSection).toBe('16-1-finalite-et-distinction');

    const other = session.questions.find((q) => q.id === publicItemId('quiz', 'fd-2'))!;
    const feedbackOther = gradeQuizAnswer(
      actor,
      { sessionToken: session.sessionToken, questionId: other.id, selectedIndex: 0 },
      d,
    );
    expect(feedbackOther.fondamentalSlug).toBeNull();
    expect(feedbackOther.ficheSection).toBeNull();
  });
});
