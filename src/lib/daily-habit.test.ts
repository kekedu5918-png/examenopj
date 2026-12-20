import { describe, expect, it } from 'vitest';

import { assembleDailyHabit, type DailyHabitRows } from '@/lib/daily-habit';

const emptyRows: DailyHabitRows = {
  journal: [],
  quizAttempts: [],
  flashcardReviews: [],
  mastery: [],
  lessonProgress: [],
  xpTotal: 0,
};

describe('assembleDailyHabit — mission, indice, série réels', () => {
  it('compte neuf : 3 quêtes, indice en calibration sans valeur présentée, série à 0', () => {
    const habit = assembleDailyHabit({
      rows: emptyRows,
      parisDay: '2026-12-20',
      hasFullAccess: false,
      nextLesson: { title: 'Garde à vue', href: '/dashboard/parcours' },
      now: new Date('2026-12-20T10:00:00Z'),
    });
    expect(habit.mission.quests).toHaveLength(3);
    expect(habit.mission.quests.every((q) => q.status === 'todo')).toBe(true);
    expect(habit.readiness.calibration.isCalibrating).toBe(true);
    expect(habit.readiness.calibration.reasons).toEqual(['quiz_sessions', 'cards_reviewed']);
    expect(habit.readiness.disclaimer).toContain('pas une probabilité');
    expect(habit.streak.currentStreak).toBe(0);
    expect(habit.streak.status).toBe('none');
  });

  it('série source unique journal, repos protégé toléré', () => {
    const habit = assembleDailyHabit({
      rows: {
        ...emptyRows,
        journal: [
          { kind: 'quiz_session', paris_day: '2026-12-16', source_ref: 'a' },
          { kind: 'flashcard_review', paris_day: '2026-12-18', source_ref: 'c1' },
          { kind: 'lesson_completed', paris_day: '2026-12-20', source_ref: 'l1' },
        ],
      },
      parisDay: '2026-12-20',
      hasFullAccess: true,
      nextLesson: null,
      now: new Date('2026-12-20T10:00:00Z'),
    });
    expect(habit.streak.currentStreak).toBe(3);
    expect(habit.streak.status).toBe('done_today');
  });

  it('progression du jour réelle : quiz et cartes du jour valident leurs quêtes', () => {
    const habit = assembleDailyHabit({
      rows: {
        journal: [
          { kind: 'quiz_session', paris_day: '2026-12-20', source_ref: 's1' },
          ...[1, 2, 3, 4, 5].map((i) => ({
            kind: 'flashcard_review',
            paris_day: '2026-12-20',
            source_ref: `c${i}`,
          })),
        ],
        quizAttempts: [
          { fascicule_num: 11, percent: 40, total: 5, created_at: '2026-12-20T09:00:00Z' },
          { fascicule_num: 11, percent: 60, total: 5, created_at: '2026-12-18T09:00:00Z' },
          { fascicule_num: 2, percent: 90, total: 5, created_at: '2026-12-17T09:00:00Z' },
        ],
        flashcardReviews: [1, 2, 3, 4, 5].map((i) => ({
          card_id: `c${i}`,
          interval_days: 7,
          next_review_at: '2026-12-19T08:00:00Z',
          scope: null,
          updated_at: '2026-12-20T09:30:00Z',
        })),
        mastery: [],
        lessonProgress: [],
        xpTotal: 42,
      },
      parisDay: '2026-12-20',
      hasFullAccess: false,
      nextLesson: null,
      now: new Date('2026-12-20T10:00:00Z'),
    });
    const byKind = Object.fromEntries(habit.mission.quests.map((q) => [q.kind, q]));
    expect(byKind.due_cards?.status).toBe('done');
    // Quota gratuit épuisé par la progression du jour : les quêtes
    // terminées restent affichées « done », elles ne disparaissent pas.
    expect(habit.mission.quests).toHaveLength(3);
    expect(byKind.quiz_weak_theme?.status).toBe('done');
    expect(habit.xpTotal).toBe(42);
    // 3 sessions quiz mais seulement 5 cartes : toujours en calibration.
    expect(habit.readiness.calibration.isCalibrating).toBe(true);
    expect(habit.readiness.calibration.reasons).toEqual(['cards_reviewed']);
  });

  it('historique suffisant : indice décomposé affiché, composantes réelles', () => {
    const habit = assembleDailyHabit({
      rows: {
        journal: [{ kind: 'quiz_session', paris_day: '2026-12-20', source_ref: 's1' }],
        quizAttempts: [1, 2, 3].map((n) => ({
          fascicule_num: n,
          percent: 80,
          total: 5,
          created_at: '2026-12-19T09:00:00Z',
        })),
        flashcardReviews: Array.from({ length: 25 }, (_, i) => ({
          card_id: `c${i}`,
          interval_days: 10,
          next_review_at: '2027-01-01T08:00:00Z',
          scope: null,
          updated_at: '2026-12-19T09:00:00Z',
        })),
        mastery: [{ infraction_id: 'vol', mastered: true, updated_at: '2026-12-19T09:00:00Z' }],
        lessonProgress: [{ lesson_id: 'l1', score: 90, completed_at: '2026-12-19T09:00:00Z' }],
        xpTotal: 100,
      },
      parisDay: '2026-12-20',
      hasFullAccess: true,
      nextLesson: null,
      now: new Date('2026-12-20T10:00:00Z'),
    });
    expect(habit.readiness.calibration.isCalibrating).toBe(false);
    expect(habit.readiness.components).toHaveLength(4);
    expect(habit.readiness.index).toBeGreaterThan(0);
    expect(habit.readiness.index).toBeLessThanOrEqual(100);
  });

  it('lignes Par cœur exclues des cartes dues, ancrées et du quota flashcards', () => {
    const habit = assembleDailyHabit({
      rows: {
        ...emptyRows,
        flashcardReviews: [
          // 10 fiches Par cœur dues et « ancrées », révisées aujourd'hui.
          ...Array.from({ length: 10 }, (_, i) => ({
            card_id: `par-coeur:def-${i}`,
            interval_days: 30,
            next_review_at: '2026-12-19T08:00:00Z',
            scope: 'par-coeur',
            updated_at: '2026-12-20T09:00:00Z',
          })),
          // 1 vraie flashcard due.
          {
            card_id: 'fc-1',
            interval_days: 6,
            next_review_at: '2026-12-19T08:00:00Z',
            scope: 'all',
            updated_at: '2026-12-18T09:00:00Z',
          },
        ],
      },
      parisDay: '2026-12-20',
      hasFullAccess: false,
      nextLesson: null,
      now: new Date('2026-12-20T10:00:00Z'),
    });
    const due = habit.mission.quests.find((q) => q.kind === 'due_cards');
    expect(due?.target).toBe(1);
    expect(due?.detail).toContain('1 carte due');
    const anchored = habit.readiness.components.find((c) => c.key === 'anchoredCards');
    expect(anchored?.numerator).toBe(1);
    expect(anchored?.denominator).toBe(418);
    const definitions = habit.readiness.components.find((c) => c.key === 'definitions');
    expect(definitions?.denominator).toBe(164);
  });
});
