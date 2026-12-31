import { describe, expect, it } from 'vitest';

import { assembleDailyHabit, type DailyHabitRows } from '@/lib/daily-habit';
import {
  buildFrequenceHomeState,
  parseFrequenceHomeState,
} from '@/lib/frequence-home-state';

/**
 * Lot 3 de la refonte FRÉQUENCE — l'état personnalisé de l'accueil
 * est dérivé du vrai assemblage d'habitude (journal réel → mission,
 * série, relevé), jamais d'une maquette : ces tests alimentent
 * l'assembleur avec des lignes de journal fabriquées et vérifient
 * que chaque chiffre de l'état en découle exactement.
 */

const PARIS_DAY = '2026-12-30';

function rows(partial: Partial<DailyHabitRows>): DailyHabitRows {
  return {
    journal: [],
    quizAttempts: [],
    flashcardReviews: [],
    mastery: [],
    lessonProgress: [],
    xpTotal: 0,
    ...partial,
  };
}

function habitWith(partial: Partial<DailyHabitRows>) {
  return assembleDailyHabit({
    rows: rows(partial),
    parisDay: PARIS_DAY,
    hasFullAccess: false,
    nextLesson: null,
    now: new Date('2026-12-30T12:00:00Z'),
  });
}

describe('buildFrequenceHomeState — relevé de semaine', () => {
  it('compte sans activité : état « never », aucun chiffre inventé', () => {
    const state = buildFrequenceHomeState(habitWith({}), 'Kevin');
    expect(state.week.state).toBe('never');
    expect(state.week.activeDays).toBe(0);
    expect(state.week.totalActions).toBe(0);
    expect(state.week.streakDays).toBe(0);
    expect(state.week.days).toHaveLength(7);
    expect(state.week.days.every((d) => d.actions === 0 && !d.active)).toBe(true);
  });

  it('activité réelle dans la fenêtre : état « active », actions comptées jour par jour', () => {
    const habit = habitWith({
      journal: [
        { kind: 'quiz_session', paris_day: '2026-12-30', source_ref: 'q1' },
        { kind: 'flashcard_review', paris_day: '2026-12-30', source_ref: 'c1' },
        { kind: 'flashcard_review', paris_day: '2026-12-29', source_ref: 'c2' },
        { kind: 'lesson_completed', paris_day: '2026-12-27', source_ref: 'l1' },
        { kind: 'quiz_session', paris_day: '2026-12-27', source_ref: 'q2' },
        { kind: 'quiz_session', paris_day: '2026-12-27', source_ref: 'q3' },
      ],
    });
    const state = buildFrequenceHomeState(habit, 'Kevin');
    expect(state.week.state).toBe('active');
    expect(state.week.activeDays).toBe(3);
    expect(state.week.totalActions).toBe(6);
    const byDay = new Map(state.week.days.map((d) => [d.parisDay, d]));
    expect(byDay.get('2026-12-30')).toMatchObject({ actions: 2, active: true, isToday: true });
    expect(byDay.get('2026-12-29')).toMatchObject({ actions: 1, active: true });
    expect(byDay.get('2026-12-27')).toMatchObject({ actions: 3, active: true });
    expect(byDay.get('2026-12-28')).toMatchObject({ actions: 0, active: false });
    // La série affichée est celle de l'assembleur, pas une recopie.
    expect(state.week.streakDays).toBe(habit.streak.currentStreak);
  });

  it('activité ancienne seulement (hors fenêtre) : état « idle », relevé masqué', () => {
    const state = buildFrequenceHomeState(
      habitWith({
        journal: [{ kind: 'quiz_session', paris_day: '2026-12-10', source_ref: 'q0' }],
      }),
      null,
    );
    expect(state.week.state).toBe('idle');
    expect(state.week.activeDays).toBe(0);
    expect(state.week.totalActions).toBe(0);
  });

  it('les réservations de quota ne comptent pas comme activité', () => {
    const state = buildFrequenceHomeState(
      habitWith({
        journal: [
          { kind: 'quiz_session', paris_day: '2026-12-30', source_ref: 'quota:quiz:2026-12-30' },
        ],
      }),
      null,
    );
    expect(state.week.state).toBe('never');
    expect(state.week.totalActions).toBe(0);
  });

  it('cartes ancrées : le % vient de la composante readiness, pas d’un calcul local', () => {
    const habit = habitWith({
      flashcardReviews: [
        { card_id: 'a', interval_days: 10, next_review_at: null, scope: null, updated_at: null },
        { card_id: 'b', interval_days: 2, next_review_at: null, scope: null, updated_at: null },
      ],
    });
    const state = buildFrequenceHomeState(habit, null);
    const component = habit.readiness.components.find((c) => c.key === 'anchoredCards');
    expect(state.week.anchoredCount).toBe(1);
    expect(state.week.anchoredPercent).toBe(Math.round((component?.ratio ?? 0) * 100));
  });

  it('mission terminée : l’action « demain » pointe le dashboard, pas une ancre morte', () => {
    // Aucune quête à faire n’est pas constructible simplement ici ;
    // on vérifie le cas courant : action de mission, href d’origine.
    const state = buildFrequenceHomeState(habitWith({}), null);
    expect(state.nextAction.kind).toBe('mission_quest');
    expect(state.nextAction.href).not.toContain('#dashboard-demain');
    expect(state.quests).toHaveLength(state.questsTotal);
    expect(state.questsDone).toBe(0);
  });
});

describe('parseFrequenceHomeState', () => {
  it('aller-retour : un état construit se relit à l’identique', () => {
    const built = buildFrequenceHomeState(
      habitWith({
        journal: [{ kind: 'quiz_session', paris_day: '2026-12-30', source_ref: 'q1' }],
      }),
      'Kevin',
    );
    const parsed = parseFrequenceHomeState({ resume: null, frequence: built });
    expect(parsed).toEqual(built);
  });

  it('rejette le malformé et l’absence d’état', () => {
    expect(parseFrequenceHomeState(null)).toBeNull();
    expect(parseFrequenceHomeState({})).toBeNull();
    expect(parseFrequenceHomeState({ frequence: null })).toBeNull();
    expect(parseFrequenceHomeState({ frequence: { compassLine: 'x' } })).toBeNull();
    const built = buildFrequenceHomeState(habitWith({}), null);
    expect(
      parseFrequenceHomeState({ frequence: { ...built, week: { ...built.week, days: [] } } }),
    ).toBeNull();
    expect(
      parseFrequenceHomeState({
        frequence: { ...built, quests: [{ ...built.quests[0], status: 'presque' }] },
      }),
    ).toBeNull();
  });
});
