import { describe, expect, it } from 'vitest';

import {
  addDaysToDayId,
  buildActivityIdempotencyKey,
  computeStreak,
  diffDayIds,
  isValidDayId,
  parisDayId,
  xpForDefinitionMastered,
  xpForFlashcardReview,
  xpForLesson,
  xpForMissionComplete,
  xpForMissionQuest,
  xpForQuizSession,
} from './habit';

describe('jour Europe/Paris', () => {
  it('bascule à minuit heure de Paris, pas UTC', () => {
    // 23h30 UTC en hiver = 00h30 le lendemain à Paris (UTC+1).
    expect(parisDayId(new Date('2026-12-19T23:30:00Z'))).toBe('2026-12-20');
    expect(parisDayId(new Date('2026-12-19T22:59:00Z'))).toBe('2026-12-19');
    // Été (UTC+2) : 22h30 UTC = 00h30 le lendemain à Paris.
    expect(parisDayId(new Date('2026-07-01T22:30:00Z'))).toBe('2026-07-02');
  });

  it('gère les changements d’heure', () => {
    // Passage à l’heure d’été 2026 : 29 mars, 02:00 -> 03:00 à Paris.
    expect(parisDayId(new Date('2026-03-28T23:30:00Z'))).toBe('2026-03-29');
    expect(parisDayId(new Date('2026-03-29T22:30:00Z'))).toBe('2026-03-30');
    // Retour à l’heure d’hiver 2026 : 25 octobre.
    expect(parisDayId(new Date('2026-10-24T22:30:00Z'))).toBe('2026-10-25');
    expect(parisDayId(new Date('2026-10-25T23:30:00Z'))).toBe('2026-10-26');
  });

  it('arithmétique calendaire et validation', () => {
    expect(addDaysToDayId('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDaysToDayId('2026-03-01', -1)).toBe('2026-02-28');
    expect(diffDayIds('2026-12-19', '2026-12-21')).toBe(2);
    expect(isValidDayId('2026-02-30')).toBe(false);
    expect(isValidDayId('19/12/2026')).toBe(false);
    expect(isValidDayId('2026-12-19')).toBe(true);
  });
});

describe('série à repos protégé', () => {
  const today = '2026-12-19';

  it('un jour de repos entre deux activités ne casse pas la série', () => {
    const streak = computeStreak(['2026-12-15', '2026-12-17', '2026-12-19'], today);
    expect(streak.currentStreak).toBe(3);
    expect(streak.status).toBe('done_today');
    expect(streak.deadlineDay).toBe('2026-12-21');
  });

  it('deux jours de repos d’affilée terminent la série, le record reste', () => {
    const streak = computeStreak(['2026-12-10', '2026-12-11', '2026-12-12'], today);
    expect(streak.currentStreak).toBe(0);
    expect(streak.longestStreak).toBe(3);
    expect(streak.status).toBe('broken');
    expect(streak.deadlineDay).toBeNull();
  });

  it('repos protégé consommé : aujourd’hui est le dernier jour', () => {
    const streak = computeStreak(['2026-12-16', '2026-12-17'], today);
    expect(streak.currentStreak).toBe(2);
    expect(streak.status).toBe('last_chance_today');
    expect(streak.protectedRestUsed).toBe(true);
    expect(streak.deadlineDay).toBe(today);
  });

  it('activité hier : série en cours, à faire', () => {
    const streak = computeStreak(['2026-12-18'], today);
    expect(streak).toMatchObject({ currentStreak: 1, status: 'to_do', activeToday: false });
  });

  it('ignore doublons, dates invalides et jours futurs (anti-triche)', () => {
    const streak = computeStreak(
      ['2026-12-19', '2026-12-19', '2026-12-25', 'nimporte-quoi', '2026-02-30'],
      today,
    );
    expect(streak.currentStreak).toBe(1);
    expect(streak.totalActivityDays).toBe(1);
  });

  it('aucune activité', () => {
    expect(computeStreak([], today)).toMatchObject({ currentStreak: 0, status: 'none' });
  });
});

describe('économie XP', () => {
  const day = '2026-12-19';

  it('bandes quiz alignées sur le parcours (5/10/20), pourcentage recalculé', () => {
    expect(xpForQuizSession({ sessionId: 's1', score: 3, total: 10, parisDay: day }).amount).toBe(5);
    expect(xpForQuizSession({ sessionId: 's2', score: 7, total: 10, parisDay: day }).amount).toBe(10);
    expect(xpForQuizSession({ sessionId: 's3', score: 9, total: 10, parisDay: day }).amount).toBe(20);
  });

  it('rejette score incohérent, pourcentage client mensonger et session trop rapide', () => {
    expect(
      xpForQuizSession({ sessionId: 's', score: 11, total: 10, parisDay: day }).rejection,
    ).toBe('invalid_input');
    expect(
      xpForQuizSession({ sessionId: 's', score: 1, total: 10, parisDay: day, claimedPercent: 100 })
        .rejection,
    ).toBe('percent_mismatch');
    expect(
      xpForQuizSession({ sessionId: 's', score: 10, total: 10, parisDay: day, durationSeconds: 5 })
        .rejection,
    ).toBe('too_fast');
  });

  it('plafond anti-farm : 3 sessions de quiz créditées par jour', () => {
    const award = xpForQuizSession({
      sessionId: 's4',
      score: 10,
      total: 10,
      parisDay: day,
      earningSessionsToday: 3,
    });
    expect(award).toMatchObject({ amount: 0, rejection: 'daily_cap_reached' });
  });

  it('clés d’idempotence stables par source', () => {
    expect(xpForQuizSession({ sessionId: 'abc', score: 1, total: 1, parisDay: day }).idempotencyKey).toBe(
      'xp:quiz_session:abc',
    );
    expect(xpForFlashcardReview({ cardId: 'fc-1', parisDay: day }).idempotencyKey).toBe(
      'xp:flashcard_review:fc-1:2026-12-19',
    );
    // Définition : une fois à vie, pas par jour.
    expect(xpForDefinitionMastered({ infractionId: 'vol', parisDay: day }).idempotencyKey).toBe(
      'xp:definition_mastered:vol',
    );
    expect(xpForMissionQuest({ questId: '2026-12-19:due_cards', parisDay: day }).amount).toBe(5);
    expect(xpForMissionComplete({ parisDay: day })).toMatchObject({
      amount: 10,
      idempotencyKey: 'xp:mission_complete:2026-12-19',
    });
  });

  it('plafonds flashcards et définitions', () => {
    expect(xpForFlashcardReview({ cardId: 'c', parisDay: day, xpEarnedToday: 20 }).amount).toBe(0);
    expect(xpForFlashcardReview({ cardId: 'c', parisDay: day, xpEarnedToday: 19 }).amount).toBe(1);
    expect(xpForDefinitionMastered({ infractionId: 'vol', parisDay: day, xpEarnedToday: 15 }).amount).toBe(0);
    expect(xpForDefinitionMastered({ infractionId: 'vol', parisDay: day }).amount).toBe(3);
  });

  it('leçon : motifs historiques conservés', () => {
    expect(xpForLesson({ lessonId: 'l1', scorePercent: 95, parisDay: day }).reason).toBe('perfect_score');
    expect(xpForLesson({ lessonId: 'l1', scorePercent: 80, parisDay: day }).reason).toBe('lesson_complete');
    expect(xpForLesson({ lessonId: 'l1', scorePercent: 50, parisDay: day }).reason).toBe('lesson_attempt');
  });

  it('clés journal : définition à vie, flashcard par jour', () => {
    expect(
      buildActivityIdempotencyKey({ kind: 'definition_mastered', sourceRef: 'vol', parisDay: day }),
    ).toBe('activity:definition_mastered:vol');
    expect(
      buildActivityIdempotencyKey({ kind: 'flashcard_review', sourceRef: 'fc-1', parisDay: day }),
    ).toBe('activity:flashcard_review:fc-1:2026-12-19');
  });
});
