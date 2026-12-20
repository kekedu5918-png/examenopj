import { describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));

import { type ActivityJournalEntry, type StreakState, type XpAward,xpForFlashcardReview, xpForQuizSession } from './habit';
import {
  awardXpIdempotent,
  getXpDayContext,
  type HabitStore,
  recordActivity,
  recordLessonCompletion,
  type XpEventRow,
} from './habit-server';
import type { DailyMission } from './mission';
import type { ReadinessSnapshot } from './readiness';

const USER = '123e4567-e89b-12d3-a456-426614174000';

/** Faux magasin en mémoire respectant les clés d'idempotence. */
class FakeStore implements HabitStore {
  activities = new Map<string, ActivityJournalEntry>();
  xpEvents = new Map<string, XpAward>();
  streak: StreakState | null = null;
  missions: DailyMission[] = [];
  snapshots: ReadinessSnapshot[] = [];

  async insertActivityIfAbsent(_userId: string, entry: ActivityJournalEntry) {
    if (this.activities.has(entry.idempotencyKey)) return false;
    this.activities.set(entry.idempotencyKey, entry);
    return true;
  }
  async listActivityDays() {
    return [...this.activities.values()].map((a) => a.parisDay);
  }
  async upsertStreakProjection(_userId: string, streak: StreakState) {
    this.streak = streak;
  }
  async listXpEventsForDay(_userId: string, parisDay: string): Promise<XpEventRow[]> {
    return [...this.xpEvents.values()]
      .filter((e) => e.parisDay === parisDay)
      .map((e) => ({ source: e.source, amount: e.amount, parisDay: e.parisDay }));
  }
  async insertXpEventIfAbsent(_userId: string, award: XpAward) {
    if (this.xpEvents.has(award.idempotencyKey)) return false;
    this.xpEvents.set(award.idempotencyKey, award);
    return true;
  }
  async upsertDailyMission(_userId: string, mission: DailyMission) {
    this.missions.push(mission);
  }
  async upsertReadinessSnapshot(_userId: string, snapshot: ReadinessSnapshot) {
    this.snapshots.push(snapshot);
  }
}

describe('écriture serveur idempotente', () => {
  it('même session de quiz rejouée : un seul crédit XP', async () => {
    const store = new FakeStore();
    const award = xpForQuizSession({ sessionId: 'sess-1', score: 9, total: 10, parisDay: '2026-12-19' });
    expect(await awardXpIdempotent(store, USER, award)).toEqual({ awardedAmount: 20, duplicate: false });
    expect(await awardXpIdempotent(store, USER, award)).toEqual({ awardedAmount: 0, duplicate: true });
    expect(store.xpEvents.size).toBe(1);
  });

  it('award refusé par les règles : rien n’est écrit', async () => {
    const store = new FakeStore();
    const award = xpForQuizSession({ sessionId: 'sess-2', score: 99, total: 10, parisDay: '2026-12-19' });
    const result = await awardXpIdempotent(store, USER, award);
    expect(result).toMatchObject({ awardedAmount: 0, rejection: 'invalid_input' });
    expect(store.xpEvents.size).toBe(0);
  });

  it('journal + série : jour Paris calculé serveur, rejeu sans double jour', async () => {
    const store = new FakeStore();
    // 23h30 UTC = lendemain à Paris.
    const first = await recordActivity(store, {
      userId: USER,
      kind: 'quiz_session',
      sourceRef: 'sess-1',
      now: new Date('2026-12-19T23:30:00Z'),
    });
    expect(first.parisDay).toBe('2026-12-20');
    expect(first.inserted).toBe(true);
    expect(first.streak).toMatchObject({ currentStreak: 1, status: 'done_today' });

    const replay = await recordActivity(store, {
      userId: USER,
      kind: 'quiz_session',
      sourceRef: 'sess-1',
      now: new Date('2026-12-19T23:31:00Z'),
    });
    expect(replay.inserted).toBe(false);
    expect(replay.streak.totalActivityDays).toBe(1);
    expect(store.streak?.currentStreak).toBe(1);
  });

  it('contexte XP du jour pour les plafonds', async () => {
    const store = new FakeStore();
    await awardXpIdempotent(
      store,
      USER,
      xpForQuizSession({ sessionId: 'a', score: 5, total: 5, parisDay: '2026-12-19' }),
    );
    await awardXpIdempotent(store, USER, xpForFlashcardReview({ cardId: 'fc-1', parisDay: '2026-12-19' }));
    const ctx = await getXpDayContext(store, USER, '2026-12-19');
    expect(ctx.earningQuizSessionsToday).toBe(1);
    expect(ctx.xpEarnedToday('flashcard_review')).toBe(1);
    expect(ctx.xpEarnedToday('definition_mastered')).toBe(0);
  });

  it('leçon : journal lesson_completed + XP idempotent une fois par jour', async () => {
    const store = new FakeStore();
    const now = new Date('2026-12-19T10:00:00Z');
    const first = await recordLessonCompletion(store, {
      userId: USER,
      lessonId: 'lesson-1',
      scorePercent: 95,
      now,
    });
    expect(first).toMatchObject({ parisDay: '2026-12-19', xpGained: 20, duplicate: false });
    expect([...store.activities.values()][0]).toMatchObject({
      kind: 'lesson_completed',
      sourceRef: 'lesson-1',
    });
    expect([...store.xpEvents.values()][0]).toMatchObject({
      source: 'lesson_completed',
      reason: 'perfect_score',
      amount: 20,
    });

    // Rejeu le même jour (même leçon, autre score) : aucun double crédit.
    const replay = await recordLessonCompletion(store, {
      userId: USER,
      lessonId: 'lesson-1',
      scorePercent: 80,
      now,
    });
    expect(replay).toMatchObject({ xpGained: 0, duplicate: true });
    expect(store.xpEvents.size).toBe(1);
    expect(store.activities.size).toBe(1);
  });

  it('leçon en régression : journalisée pour la série, sans XP', async () => {
    const store = new FakeStore();
    const result = await recordLessonCompletion(store, {
      userId: USER,
      lessonId: 'lesson-2',
      scorePercent: 60,
      awardXp: false,
      now: new Date('2026-12-19T10:00:00Z'),
    });
    expect(result.xpGained).toBe(0);
    expect(store.activities.size).toBe(1);
    expect(store.xpEvents.size).toBe(0);
    expect(store.streak?.currentStreak).toBe(1);
  });

  it('userId non-UUID rejeté (doit venir de la session serveur)', async () => {
    const store = new FakeStore();
    await expect(
      recordActivity(store, { userId: 'pas-un-uuid', kind: 'quiz_session', sourceRef: 'x' }),
    ).rejects.toThrow();
  });
});
