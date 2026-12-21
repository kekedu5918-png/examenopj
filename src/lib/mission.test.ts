import { describe, expect, it } from 'vitest';

import { buildDailyMission, type DailyMissionInput, dedupeDueCards, type DueCard } from './mission';

const now = new Date('2026-12-19T10:00:00Z');
const due = (cardId: string, daysAgo: number, scope = 'all', intervalDays = 6): DueCard => ({
  cardId,
  scope,
  intervalDays,
  nextReviewAt: new Date(now.getTime() - daysAgo * 86_400_000).toISOString(),
});

const baseInput: DailyMissionInput = {
  parisDay: '2026-12-19',
  hasFullAccess: false,
  dueCards: [],
  now,
  mistakeCount: 0,
  weakestTheme: null,
  masteredDefinitions: 0,
  totalDefinitions: 164,
  nextLesson: { title: 'Garde à vue — placement', href: '/dashboard/parcours' },
  usedToday: { quizQuestions: 0, flashcards: 0 },
  doneToday: { flashcardsReviewed: 0, quizQuestions: 0, definitionsMastered: 0, lessonsCompleted: 0 },
};

describe('révisions dues dédupliquées', () => {
  it('une carte en plusieurs scopes ne compte qu’une fois, échéance la plus ancienne gardée', () => {
    const cards = [due('fc-1', 1, 'all'), due('fc-1', 3, 'f01'), due('fc-2', 0), due('fc-3', -2)];
    const result = dedupeDueCards(cards, now);
    expect(result.map((c) => c.cardId)).toEqual(['fc-1', 'fc-2']); // fc-3 pas encore due
    expect(result[0].scope).toBe('f01');
  });

  it('ignore les cartes sans échéance ou invalides', () => {
    expect(
      dedupeDueCards(
        [
          { cardId: 'a', nextReviewAt: null, intervalDays: 0 },
          { cardId: 'b', nextReviewAt: 'pas-une-date', intervalDays: 1 },
        ],
        now,
      ),
    ).toEqual([]);
  });
});

describe('mission du jour — quota gratuit 5 + 5', () => {
  it('3 quêtes, cibles plafonnées au quota gratuit', () => {
    const mission = buildDailyMission({
      ...baseInput,
      dueCards: Array.from({ length: 20 }, (_, i) => due(`fc-${i}`, 1)),
      mistakeCount: 12,
    });
    expect(mission.quests).toHaveLength(3);
    expect(mission.quests.map((q) => q.kind)).toEqual(['due_cards', 'quiz_mistakes', 'definitions']);
    expect(mission.quests[0]).toMatchObject({ target: 5, id: '2026-12-19:due_cards', xpReward: 5 });
    expect(mission.quests[0].detail).toContain('20 dues');
    expect(mission.quests[1].target).toBe(5);
    expect(mission.quests[2].target).toBe(3);
    expect(mission.totalXpReward).toBe(15);
    expect(mission.completionBonusXp).toBe(10);
  });

  it('quota partiellement consommé : cibles réduites au restant', () => {
    const mission = buildDailyMission({
      ...baseInput,
      dueCards: [due('a', 1), due('b', 1), due('c', 1), due('d', 1)],
      usedToday: { quizQuestions: 3, flashcards: 4 },
      weakestTheme: { numero: 4, titre: 'Perquisitions', bestPercent: 55 },
    });
    expect(mission.quests[0]).toMatchObject({ kind: 'due_cards', target: 1 });
    expect(mission.quests[1]).toMatchObject({ kind: 'quiz_weak_theme', target: 2 });
    expect(mission.quests[1].href).toContain('f=4');
  });

  it('quota épuisé : quêtes remplacées, jamais bloquées', () => {
    const mission = buildDailyMission({
      ...baseInput,
      dueCards: [due('a', 1)],
      mistakeCount: 3,
      usedToday: { quizQuestions: 5, flashcards: 5 },
    });
    expect(mission.quests.map((q) => q.kind)).toEqual(['definitions', 'lesson', 'reading']);
    expect(mission.quests.every((q) => q.target > 0)).toBe(true);
  });

  it('sans historique : démarrage honnête (quiz global + définitions + parcours)', () => {
    const mission = buildDailyMission(baseInput);
    expect(mission.quests.map((q) => q.kind)).toEqual(['quiz_global', 'definitions', 'lesson']);
  });

  it('progression réelle du jour et complétion', () => {
    const mission = buildDailyMission({
      ...baseInput,
      doneToday: { flashcardsReviewed: 0, quizQuestions: 5, definitionsMastered: 3, lessonsCompleted: 1 },
    });
    expect(mission.quests.every((q) => q.status === 'done')).toBe(true);
    expect(mission.isComplete).toBe(true);
    expect(mission.completedCount).toBe(3);
  });

  it('accès complet : cibles élargies mais bornées', () => {
    const mission = buildDailyMission({
      ...baseInput,
      hasFullAccess: true,
      dueCards: Array.from({ length: 30 }, (_, i) => due(`fc-${i}`, 1)),
      mistakeCount: 25,
    });
    expect(mission.quests[0].target).toBe(10);
    expect(mission.quests[1].target).toBe(10);
    expect(mission.quests[2].target).toBe(5);
  });

  it('définitions toutes maîtrisées : pas de quête définitions', () => {
    const mission = buildDailyMission({ ...baseInput, masteredDefinitions: 164 });
    expect(mission.quests.map((q) => q.kind)).not.toContain('definitions');
    expect(mission.quests).toHaveLength(3);
  });
});

describe('définitions Par cœur dues dans la quête définitions (lot 6)', () => {
  const parCoeurDue = (id: string, daysAgo: number): DueCard => ({
    cardId: `par-coeur:${id}`,
    scope: 'par-coeur',
    intervalDays: 6,
    nextReviewAt: new Date(now.getTime() - daysAgo * 86_400_000).toISOString(),
  });

  it('des dues Par cœur transforment la quête définitions (même kind, progression Par cœur du jour)', () => {
    const mission = buildDailyMission({
      ...baseInput,
      parCoeurDueCards: [parCoeurDue('a', 2), parCoeurDue('b', 1), parCoeurDue('c', 0), parCoeurDue('d', 0)],
      parCoeurReviewedToday: 2,
      doneToday: { ...baseInput.doneToday, definitionsMastered: 0 },
    });
    const q = mission.quests.find((quest) => quest.kind === 'definitions');
    expect(q).toMatchObject({ label: 'Par cœur : définitions dues', target: 3, progress: 2, id: '2026-12-19:definitions' });
    expect(q?.detail).toContain('4 définitions Par cœur dues');
  });

  it('aucun double comptage : une carte Par cœur dans dueCards ne crée pas de quête flashcards', () => {
    const mission = buildDailyMission({
      ...baseInput,
      dueCards: [parCoeurDue('a', 1)],
      parCoeurDueCards: [parCoeurDue('a', 1)],
    });
    expect(mission.quests.some((q) => q.kind === 'due_cards')).toBe(false);
    expect(mission.quests.find((q) => q.kind === 'definitions')?.label).toBe('Par cœur : définitions dues');
  });

  it('sans dues Par cœur, la quête définitions reste celle des nouvelles définitions', () => {
    const mission = buildDailyMission({ ...baseInput, parCoeurDueCards: [parCoeurDue('future', -3)] });
    expect(mission.quests.find((q) => q.kind === 'definitions')?.label).toBe('Par cœur : nouvelles définitions');
  });
});
