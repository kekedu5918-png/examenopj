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

  it('P0-2 : ouvrir/abandonner (réservations quota:) ne valide ni série ni quête', () => {
    const quotaRows = [
      ...[1, 2, 3, 4, 5].map((i) => ({
        kind: 'quiz_session',
        paris_day: '2026-12-20',
        source_ref: `quota:quiz:item-${i}`,
        idempotency_key: `quota:quiz:2026-12-20:slot:${i}`,
      })),
      ...[1, 2, 3, 4, 5].map((i) => ({
        kind: 'flashcard_review',
        paris_day: '2026-12-20',
        source_ref: `quota:flashcards:item-${i}`,
        idempotency_key: `quota:flashcards:2026-12-20:slot:${i}`,
      })),
    ];
    const habit = assembleDailyHabit({
      rows: {
        ...emptyRows,
        journal: quotaRows,
        // Cartes dues réelles : la quête due_cards existerait si le quota
        // flashcards n'était pas déjà réservé en entier.
        flashcardReviews: [1, 2, 3].map((i) => ({
          card_id: `fc-${i}`,
          interval_days: 3,
          next_review_at: '2026-12-19T08:00:00Z',
          scope: null,
          updated_at: '2026-12-18T09:00:00Z',
        })),
      },
      parisDay: '2026-12-20',
      hasFullAccess: false,
      nextLesson: { title: 'Garde à vue', href: '/dashboard/parcours' },
      now: new Date('2026-12-20T10:00:00Z'),
    });
    // Aucune activité réalisée : série à 0, semaine inactive, aucune
    // quête validée, et pas de quête quiz/flashcards impossible
    // (quota réservé épuisé) affichée bloquée.
    expect(habit.streak.currentStreak).toBe(0);
    expect(habit.streak.status).toBe('none');
    expect(habit.activityWeek.every((d) => !d.active)).toBe(true);
    expect(habit.mission.quests.every((q) => q.status === 'todo')).toBe(true);
    expect(habit.mission.quests.some((q) => q.kind.startsWith('quiz'))).toBe(false);
    expect(habit.mission.quests.some((q) => q.kind === 'due_cards')).toBe(false);
    expect(habit.mission.quests).toHaveLength(3);
  });

  it('P0-2 : réservé partiel + réalisé — cible plafonnée au restant, progression réelle seule', () => {
    const habit = assembleDailyHabit({
      rows: {
        ...emptyRows,
        reservedToday: { quizQuestions: 5, flashcards: 3 },
        journal: [1, 2].map((i) => ({
          kind: 'flashcard_review',
          paris_day: '2026-12-20',
          source_ref: `c${i}`,
        })),
        flashcardReviews: [1, 2, 3, 4, 5].map((i) => ({
          card_id: `c${i}`,
          interval_days: 3,
          next_review_at: '2026-12-19T08:00:00Z',
          scope: null,
          updated_at: i <= 2 ? '2026-12-20T09:00:00Z' : '2026-12-18T09:00:00Z',
        })),
      },
      parisDay: '2026-12-20',
      hasFullAccess: false,
      nextLesson: null,
      now: new Date('2026-12-20T10:00:00Z'),
    });
    const due = habit.mission.quests.find((q) => q.kind === 'due_cards');
    // 3 réservées, 2 notées : capacité = 2 restantes + 2 réalisées = 4,
    // progression = 2 (le réalisé), pas 3 (le réservé).
    expect(due?.target).toBe(4);
    expect(due?.progress).toBe(2);
    expect(due?.status).toBe('todo');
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
    expect(anchored?.denominator).toBe(425);
    const definitions = habit.readiness.components.find((c) => c.key === 'definitions');
    expect(definitions?.denominator).toBe(168);
  });

  it('bloc demain : échéances réelles dédupliquées, Par cœur séparé, déjà-dues à part', () => {
    const habit = assembleDailyHabit({
      rows: {
        ...emptyRows,
        flashcardReviews: [
          // 2 flashcards dues demain (21 déc. Paris), dont une en double scope.
          { card_id: 'fc-1', interval_days: 3, next_review_at: '2026-12-21T07:00:00Z', scope: 'all', updated_at: null },
          { card_id: 'fc-1', interval_days: 3, next_review_at: '2026-12-21T09:00:00Z', scope: 'module', updated_at: null },
          { card_id: 'fc-2', interval_days: 1, next_review_at: '2026-12-20T23:30:00Z', scope: null, updated_at: null },
          // 1 flashcard déjà due hier, 1 dans 5 jours (hors bloc demain).
          { card_id: 'fc-3', interval_days: 1, next_review_at: '2026-12-19T08:00:00Z', scope: null, updated_at: null },
          { card_id: 'fc-4', interval_days: 5, next_review_at: '2026-12-25T08:00:00Z', scope: null, updated_at: null },
          // Par cœur : 1 demain, 1 déjà due, jamais comptées en flashcards.
          { card_id: 'par-coeur:vol', interval_days: 2, next_review_at: '2026-12-21T08:00:00Z', scope: 'par-coeur', updated_at: null },
          { card_id: 'par-coeur:escroquerie', interval_days: 1, next_review_at: '2026-12-20T08:00:00Z', scope: 'par-coeur', updated_at: null },
        ],
      },
      parisDay: '2026-12-20',
      hasFullAccess: false,
      nextLesson: null,
      now: new Date('2026-12-20T10:00:00Z'),
    });
    expect(habit.tomorrow.parisDay).toBe('2026-12-21');
    expect(habit.tomorrow.flashcardsDueTomorrow).toBe(2);
    expect(habit.tomorrow.flashcardsAlreadyDue).toBe(1);
    expect(habit.tomorrow.parCoeurDueTomorrow).toBe(1);
    expect(habit.tomorrow.parCoeurAlreadyDue).toBe(1);
  });

  it('point faible réel : record le plus bas et nombre de sessions du thème', () => {
    const habit = assembleDailyHabit({
      rows: {
        ...emptyRows,
        quizAttempts: [
          { fascicule_num: 11, percent: 40, total: 5, created_at: '2026-12-18T09:00:00Z' },
          { fascicule_num: 11, percent: 55, total: 5, created_at: '2026-12-19T09:00:00Z' },
          { fascicule_num: 2, percent: 90, total: 5, created_at: '2026-12-19T10:00:00Z' },
          { fascicule_num: null, percent: 10, total: 5, created_at: '2026-12-19T11:00:00Z' },
        ],
      },
      parisDay: '2026-12-20',
      hasFullAccess: false,
      nextLesson: null,
      now: new Date('2026-12-20T10:00:00Z'),
    });
    expect(habit.weakestTheme?.numero).toBe(11);
    expect(habit.weakestTheme?.bestPercent).toBe(55);
    expect(habit.weakestTheme?.attempts).toBe(2);
    expect(habit.weakestTheme?.href).toBe('/entrainement/quiz?mode=module&f=11');
  });

  it('sans quiz par thème : aucun point faible inventé', () => {
    const habit = assembleDailyHabit({
      rows: emptyRows,
      parisDay: '2026-12-20',
      hasFullAccess: false,
      nextLesson: null,
      now: new Date('2026-12-20T10:00:00Z'),
    });
    expect(habit.weakestTheme).toBeNull();
    expect(habit.tomorrow.flashcardsDueTomorrow).toBe(0);
    expect(habit.tomorrow.parCoeurDueTomorrow).toBe(0);
  });

  it('action unique : première quête non terminée de la mission', () => {
    const habit = assembleDailyHabit({
      rows: {
        ...emptyRows,
        flashcardReviews: [
          { card_id: 'fc-1', interval_days: 1, next_review_at: '2026-12-19T08:00:00Z', scope: null, updated_at: null },
        ],
      },
      parisDay: '2026-12-20',
      hasFullAccess: false,
      nextLesson: { title: 'Garde à vue', href: '/dashboard/parcours' },
      now: new Date('2026-12-20T10:00:00Z'),
    });
    const firstTodo = habit.mission.quests.find((q) => q.status === 'todo');
    expect(habit.nextAction.kind).toBe('mission_quest');
    expect(habit.nextAction.href).toBe(firstTodo?.href);
    expect(habit.nextAction.label).toBe(firstTodo?.label);
  });

  it('mission complète : action unique = rendez-vous de demain, repos protégé', () => {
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
          { fascicule_num: 11, percent: 80, total: 5, created_at: '2026-12-20T09:00:00Z' },
        ],
        flashcardReviews: [
          ...[1, 2, 3, 4, 5].map((i) => ({
            card_id: `c${i}`,
            interval_days: 3,
            next_review_at: '2026-12-19T08:00:00Z',
            scope: null,
            updated_at: '2026-12-20T09:30:00Z',
          })),
          {
            card_id: 'c-demain',
            interval_days: 1,
            next_review_at: '2026-12-21T08:00:00Z',
            scope: null,
            updated_at: '2026-12-20T09:30:00Z',
          },
        ],
        mastery: [1, 2, 3].map((i) => ({
          infraction_id: `def-${i}`,
          mastered: true,
          updated_at: '2026-12-20T09:45:00Z',
        })),
        lessonProgress: [],
        xpTotal: 0,
      },
      parisDay: '2026-12-20',
      hasFullAccess: false,
      nextLesson: null,
      now: new Date('2026-12-20T10:00:00Z'),
    });
    expect(habit.mission.isComplete).toBe(true);
    expect(habit.nextAction.kind).toBe('tomorrow');
    expect(habit.nextAction.href).toBe('#dashboard-demain');
    expect(habit.nextAction.detail).toContain('1 révision');
    expect(habit.nextAction.detail).toContain('repos est protégé');
  });

  it('semaine d’activité : 7 jours Paris réels, aujourd’hui marqué', () => {
    const habit = assembleDailyHabit({
      rows: {
        ...emptyRows,
        journal: [
          { kind: 'quiz_session', paris_day: '2026-12-18', source_ref: 'a' },
          { kind: 'quiz_session', paris_day: '2026-12-20', source_ref: 'b' },
          { kind: 'quiz_session', paris_day: '2026-12-01', source_ref: 'hors-fenêtre' },
        ],
      },
      parisDay: '2026-12-20',
      hasFullAccess: false,
      nextLesson: null,
      now: new Date('2026-12-20T10:00:00Z'),
    });
    expect(habit.activityWeek).toHaveLength(7);
    expect(habit.activityWeek[0]?.parisDay).toBe('2026-12-14');
    expect(habit.activityWeek.filter((d) => d.active).map((d) => d.parisDay)).toEqual([
      '2026-12-18',
      '2026-12-20',
    ]);
    expect(habit.activityWeek[6]?.isToday).toBe(true);
  });
});

describe('assembleDailyHabit — dues Par cœur (lot 6)', () => {  it('les lignes par-coeur alimentent la quête définitions, jamais les flashcards dues', () => {
    const habit = assembleDailyHabit({
      rows: {
        ...emptyRows,
        flashcardReviews: [
          {
            card_id: 'par-coeur:vol',
            interval_days: 6,
            next_review_at: '2026-12-19T08:00:00Z',
            scope: 'par-coeur',
            updated_at: '2026-12-19T08:00:00Z',
          },
        ],
      },
      parisDay: '2026-12-20',
      hasFullAccess: false,
      nextLesson: null,
      now: new Date('2026-12-20T10:00:00Z'),
    });
    expect(habit.mission.quests.some((q) => q.kind === 'due_cards')).toBe(false);
    expect(habit.mission.quests.find((q) => q.kind === 'definitions')).toMatchObject({
      label: 'Par cœur : définitions dues',
      target: 1,
    });
    expect(habit.tomorrow.parCoeurAlreadyDue).toBe(1);
    expect(habit.tomorrow.flashcardsAlreadyDue).toBe(0);
  });
});

describe('assembleDailyHabit — phase d’examen et J-x (lot 1 parcours candidat)', () => {
  const habitOn = (parisDay: string, extra: Record<string, unknown> = {}) =>
    assembleDailyHabit({
      rows: emptyRows,
      parisDay,
      hasFullAccess: false,
      nextLesson: null,
      now: new Date(`${parisDay}T10:00:00Z`),
      ...extra,
    });

  it('J-19 (20 décembre 2026) : phase consolider, daysUntilExam = 19', () => {
    const habit = habitOn('2026-12-20');
    expect(habit.examPhase).toBe('consolider');
    expect(habit.daysUntilExam).toBe(19);
  });

  it('J-8 : consolider ; J-7 : simulations ; J-0 : simulations', () => {
    expect(habitOn('2026-12-31')).toMatchObject({ examPhase: 'consolider', daysUntilExam: 8 });
    expect(habitOn('2027-01-01')).toMatchObject({ examPhase: 'simulations', daysUntilExam: 7 });
    expect(habitOn('2027-01-08')).toMatchObject({ examPhase: 'simulations', daysUntilExam: 0 });
  });

  it('J+1 (session de janvier visée explicitement) : aucune phase et aucun J-x — pas de « J-0 » éternel après l’épreuve', () => {
    // Adaptation pièce « date choisie » : sans choix, le défaut vise
    // désormais la session suivante (juin) dès le 9 janvier — l'ancien
    // attendu « phase null au 9 janvier » supposait la constante globale
    // unique. Avec la session de janvier visée, l'attendu métier est
    // inchangé : après l'épreuve, ni phase ni J-x.
    const habit = habitOn('2027-01-09', { examSessionChoice: 'janvier-2027' });
    expect(habit.examPhase).toBeNull();
    expect(habit.daysUntilExam).toBeNull();
  });

  it('J+1 sans choix : le défaut vise la session de juin (ancre), phase consolider', () => {
    const habit = habitOn('2027-01-09');
    expect(habit.examSessionId).toBe('juin-2027');
    expect(habit.examSessionIsPlanningAnchor).toBe(true);
    expect(habit.examPhase).toBe('consolider');
    expect(habit.daysUntilExam).toBe(143); // 9 janvier → 1er juin 2027
  });

  it('quête « chaine » (fusion chaine-essentiel) : transmise au compositeur, Consolider uniquement', () => {
    const habit = habitOn('2026-12-20', { chaineDisponible: true, chainesTerminees: 1 });
    const q = habit.mission.quests.find((quest) => quest.kind === 'chaine');
    expect(q).toBeDefined();
    expect(q?.status).toBe('done');
    expect(habit.mission.quests.length).toBeLessThanOrEqual(3);
    // Sans disponibilité transmise par l'appelant : aucune quête chaîne.
    const sans = habitOn('2026-12-20');
    expect(sans.mission.quests.some((quest) => quest.kind === 'chaine')).toBe(false);
    // En phase Simulations, même disponible : aucune quête chaîne.
    const simu = habitOn('2027-01-05', { chaineDisponible: true });
    expect(simu.mission.quests.some((quest) => quest.kind === 'chaine')).toBe(false);
  });

  it('valeur plafonnée fournie par l’appelant (0 après l’épreuve) ne ressuscite pas la phase', () => {
    // Session de janvier visée explicitement : voir le test J+1 ci-dessus
    // pour la justification de l'adaptation (défaut = session suivante).
    const habit = habitOn('2027-01-09', { daysUntilExam: 0, examSessionChoice: 'janvier-2027' });
    expect(habit.examPhase).toBeNull();
    expect(habit.daysUntilExam).toBeNull();
  });

  it('aucune date datée (session de juin) : phase et J-x absents', () => {
    const habit = habitOn('2027-06-15', { examDate: null });
    expect(habit.examPhase).toBeNull();
    expect(habit.daysUntilExam).toBeNull();
  });
});

describe('assembleDailyHabit — session visée choisie (pièce « date choisie »)', () => {
  const habitOn = (parisDay: string, extra: Record<string, unknown> = {}) =>
    assembleDailyHabit({
      rows: emptyRows,
      parisDay,
      hasFullAccess: false,
      nextLesson: null,
      now: new Date(`${parisDay}T10:00:00Z`),
      ...extra,
    });

  it('choix juin explicite : phase et J-x calculés sur l’ancre du 1er juin, drapeaux exposés', () => {
    const habit = habitOn('2026-12-24', { examSessionChoice: 'juin-2027' });
    expect(habit.examSessionId).toBe('juin-2027');
    expect(habit.examSessionIsPlanningAnchor).toBe(true);
    expect(habit.examSessionEffectiveParisDay).toBe('2027-06-01');
    expect(habit.examPhase).toBe('consolider');
    expect(habit.daysUntilExam).toBe(159); // 24 décembre 2026 → 1er juin 2027
  });

  it('choix juin : bascule Simulations à J-7 de l’ancre (25 mai 2027), J-0 le 1er juin', () => {
    expect(habitOn('2027-05-24', { examSessionChoice: 'juin-2027' })).toMatchObject({
      examPhase: 'consolider',
      daysUntilExam: 8,
    });
    expect(habitOn('2027-05-25', { examSessionChoice: 'juin-2027' })).toMatchObject({
      examPhase: 'simulations',
      daysUntilExam: 7,
    });
    expect(habitOn('2027-06-01', { examSessionChoice: 'juin-2027' })).toMatchObject({
      examPhase: 'simulations',
      daysUntilExam: 0,
    });
    expect(habitOn('2027-06-02', { examSessionChoice: 'juin-2027' }).examPhase).toBeNull();
  });

  it('non-régression défaut janvier : le 24 décembre 2026, session janvier, consolider J-15', () => {
    const habit = habitOn('2026-12-24');
    expect(habit.examSessionId).toBe('janvier-2027');
    expect(habit.examSessionIsPlanningAnchor).toBe(false);
    expect(habit.examSessionEffectiveParisDay).toBe('2027-01-08');
    expect(habit.examPhase).toBe('consolider');
    expect(habit.daysUntilExam).toBe(15);
  });

  it('examDate explicite garde la précédence sur le choix de session', () => {
    const habit = habitOn('2026-12-24', {
      examSessionChoice: 'juin-2027',
      examDate: new Date('2027-01-08T08:00:00+01:00'),
    });
    expect(habit.examPhase).toBe('consolider');
    expect(habit.daysUntilExam).toBe(15); // date de janvier, pas l'ancre de juin
  });
});

describe('assembleDailyHabit — phase Simulations (lot 4 parcours candidat)', () => {
  it('J-7 : la mission assemblée contient la quête simulation après le quiz', () => {
    const habit = assembleDailyHabit({
      rows: emptyRows,
      parisDay: '2027-01-01',
      hasFullAccess: false,
      nextLesson: null,
      now: new Date('2027-01-01T10:00:00Z'),
    });
    expect(habit.examPhase).toBe('simulations');
    expect(habit.mission.quests.map((q) => q.kind)).toEqual([
      'quiz_global',
      'simulation',
      'definitions',
    ]);
    const sim = habit.mission.quests.find((q) => q.kind === 'simulation');
    expect(sim).toMatchObject({ id: '2027-01-01:simulation', href: '/entrainement/examen-blanc', unit: 'sujet', target: 1 });
  });

  it('J-8 : aucune quête simulation dans la mission assemblée', () => {
    const habit = assembleDailyHabit({
      rows: emptyRows,
      parisDay: '2026-12-31',
      hasFullAccess: false,
      nextLesson: null,
      now: new Date('2026-12-31T10:00:00Z'),
    });
    expect(habit.examPhase).toBe('consolider');
    expect(habit.mission.quests.some((q) => q.kind === 'simulation')).toBe(false);
  });

  it('action unique sur la simulation : CTA « Lancer la simulation → » depuis QUEST_CTA_LABELS', () => {
    const habit = assembleDailyHabit({
      rows: { ...emptyRows, reservedToday: { quizQuestions: 5, flashcards: 0 } },
      parisDay: '2027-01-01',
      hasFullAccess: false,
      nextLesson: null,
      now: new Date('2027-01-01T10:00:00Z'),
    });
    // Quota quiz réservé en entier et aucune due : la simulation devient
    // la première quête non terminée, donc l'action unique du dashboard.
    expect(habit.mission.quests[0]?.kind).toBe('simulation');
    expect(habit.nextAction).toMatchObject({
      kind: 'mission_quest',
      href: '/entrainement/examen-blanc',
      ctaLabel: 'Lancer la simulation →',
    });
  });
});
