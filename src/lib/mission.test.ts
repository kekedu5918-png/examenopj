import { describe, expect, it } from 'vitest';

import {
  applyTargetedSessionToMission,
  buildDailyMission,
  type DailyMissionInput,
  dedupeDueCards,
  type DueCard,
} from './mission';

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

describe('séquence Consolider formalisée (lot 3 parcours candidat)', () => {
  it('dues + thème faible + leçon disponibles ⇒ ordre exact [due_cards, quiz_weak_theme, lesson]', () => {
    const mission = buildDailyMission({
      ...baseInput,
      examPhase: 'consolider',
      dueCards: [due('a', 1), due('b', 2)],
      weakestTheme: { numero: 4, titre: 'Perquisitions', bestPercent: 55 },
    });
    // Les définitions sont disponibles (0/164) mais passent en complément :
    // le plafond de 3 quêtes est atteint avant elles.
    expect(mission.quests.map((q) => q.kind)).toEqual(['due_cards', 'quiz_weak_theme', 'lesson']);
  });

  it('dues + erreurs + leçon ⇒ [due_cards, quiz_mistakes, lesson] (erreurs avant leçon)', () => {
    const mission = buildDailyMission({
      ...baseInput,
      examPhase: 'consolider',
      dueCards: [due('a', 1)],
      mistakeCount: 4,
      weakestTheme: { numero: 4, titre: 'Perquisitions', bestPercent: 55 },
    });
    expect(mission.quests.map((q) => q.kind)).toEqual(['due_cards', 'quiz_mistakes', 'lesson']);
  });

  it('sans dues : [quiz, lesson, définitions en complément]', () => {
    const mission = buildDailyMission({ ...baseInput, examPhase: 'consolider' });
    expect(mission.quests.map((q) => q.kind)).toEqual(['quiz_global', 'lesson', 'definitions']);
  });

  it('sans leçon disponible : repli reading en dernier, définitions en complément', () => {
    const mission = buildDailyMission({
      ...baseInput,
      examPhase: 'consolider',
      nextLesson: null,
      masteredDefinitions: 164,
      dueCards: [due('a', 1)],
    });
    expect(mission.quests.map((q) => q.kind)).toEqual(['due_cards', 'quiz_global', 'reading']);
  });

  it('quota gratuit épuisé en consolider : mêmes replis (leçon, définitions, lecture), aucune quête bloquée', () => {
    const mission = buildDailyMission({
      ...baseInput,
      examPhase: 'consolider',
      dueCards: [due('a', 1)],
      mistakeCount: 3,
      usedToday: { quizQuestions: 5, flashcards: 5 },
    });
    expect(mission.quests.map((q) => q.kind)).toEqual(['lesson', 'definitions', 'reading']);
    expect(mission.quests.every((q) => q.target > 0)).toBe(true);
  });

  it('rétro-compatibilité : sans examPhase, les mêmes entrées gardent l’ordre historique (définitions avant leçon)', () => {
    const mission = buildDailyMission({
      ...baseInput,
      dueCards: [due('a', 1), due('b', 2)],
      weakestTheme: { numero: 4, titre: 'Perquisitions', bestPercent: 55 },
    });
    expect(mission.quests.map((q) => q.kind)).toEqual(['due_cards', 'quiz_weak_theme', 'definitions']);
  });

  it('examPhase null explicite = aucune phase : ordre historique inchangé', () => {
    const mission = buildDailyMission({ ...baseInput, examPhase: null });
    expect(mission.quests.map((q) => q.kind)).toEqual(['quiz_global', 'definitions', 'lesson']);
  });
});

describe('phase Simulations (lot 4 parcours candidat)', () => {
  const simInput = (parisDay: string, extra: Partial<DailyMissionInput> = {}): DailyMissionInput => ({
    ...baseInput,
    parisDay,
    examPhase: 'simulations',
    now: new Date(`${parisDay}T10:00:00Z`),
    ...extra,
  });

  it('J-7 avec dues + erreurs ⇒ exactement [due_cards, quiz_mistakes, simulation]', () => {
    const mission = buildDailyMission(
      simInput('2027-01-01', { dueCards: [due('a', 1)], mistakeCount: 3 }),
    );
    expect(mission.quests.map((q) => q.kind)).toEqual(['due_cards', 'quiz_mistakes', 'simulation']);
    const sim = mission.quests[2];
    expect(sim).toMatchObject({
      id: '2027-01-01:simulation',
      href: '/entrainement/examen-blanc',
      target: 1,
      unit: 'sujet',
    });
    // Aucune durée affichée pour le sujet (il est la session du jour).
    expect(sim.detail).not.toMatch(/\d+\s*(h|min)/);
    // Aucune promesse de sujet neuf : le compositeur ne connaît pas les
    // sujets déjà tentés, le libellé ne prétend donc pas à la nouveauté.
    expect(sim.label + sim.detail).not.toMatch(/nouveau|neuf|inédit/);
  });

  it('sans dues ⇒ [quiz, simulation, définitions], plafond de 3 quêtes respecté', () => {
    const mission = buildDailyMission(simInput('2027-01-01'));
    expect(mission.quests.map((q) => q.kind)).toEqual(['quiz_global', 'simulation', 'definitions']);
    expect(mission.quests).toHaveLength(3);
  });

  it('en Simulations, aucune quête leçon même si elle est la seule source restante (chantier date/phase unifiées, 2026-12-28)', () => {
    // Quota quiz épuisé, tout est maîtrisé : avant ce chantier, le filet
    // de sécurité servait la leçon du parcours en pleine dernière
    // semaine — en contradiction avec le « aucune notion nouvelle »
    // du plan hebdomadaire pour la même phase.
    const mission = buildDailyMission(
      simInput('2027-01-05', {
        usedToday: { quizQuestions: 5, flashcards: 5 },
        masteredDefinitions: 164,
      }),
    );
    expect(mission.quests.map((q) => q.kind)).not.toContain('lesson');
  });

  it('J-8 (phase consolider) ⇒ aucune quête simulation', () => {
    const mission = buildDailyMission({
      ...baseInput,
      parisDay: '2026-12-31',
      examPhase: 'consolider',
      dueCards: [due('a', 1)],
      mistakeCount: 3,
    });
    expect(mission.quests.some((q) => q.kind === 'simulation')).toBe(false);
  });

  it('alternance E1/E2 déterministe : 2 jours consécutifs alternent, même jour = même sujet', () => {
    const labelOf = (parisDay: string) =>
      buildDailyMission(simInput(parisDay)).quests.find((q) => q.kind === 'simulation')?.label;
    const day1 = labelOf('2027-01-01');
    const day2 = labelOf('2027-01-02');
    expect(day1).not.toBe(day2);
    expect([day1, day2].map((l) => l?.replace('Simulation : sujet ', ''))).toEqual(
      expect.arrayContaining(['E1', 'E2']),
    );
    expect(labelOf('2027-01-01')).toBe(day1);
  });

  it('toute la semaine J-7 → J-0 : exactement 1 sujet par jour, jamais plus de 3 quêtes', () => {
    const week = [
      '2027-01-01',
      '2027-01-02',
      '2027-01-03',
      '2027-01-04',
      '2027-01-05',
      '2027-01-06',
      '2027-01-07',
      '2027-01-08',
    ];
    for (const parisDay of week) {
      const mission = buildDailyMission(
        simInput(parisDay, { dueCards: [due('a', 1)], mistakeCount: 3 }),
      );
      expect(mission.quests.filter((q) => q.kind === 'simulation')).toHaveLength(1);
      expect(mission.quests.length).toBeLessThanOrEqual(3);
      expect(mission.quests.find((q) => q.kind === 'simulation')?.id).toBe(`${parisDay}:simulation`);
    }
  });

  it('session ciblée acceptée en Simulations : elle prend le créneau quiz (2), jamais les dues ni le sujet, pas de 4e quête', () => {
    const mission = buildDailyMission(
      simInput('2027-01-01', { dueCards: [due('a', 1)], mistakeCount: 3 }),
    );
    const withTargeted = applyTargetedSessionToMission(
      mission,
      {
        pointKey: 'quiz-theme:4',
        pointLabel: 'Perquisitions',
        href: '/entrainement/quiz?mode=module&f=4',
        justification: '2 erreurs sur ce point',
        errorCount: 2,
        targetDay: '2027-01-01',
      },
      0,
    );
    expect(withTargeted.quests.map((q) => q.kind)).toEqual([
      'due_cards',
      'targeted_session',
      'simulation',
    ]);
    expect(withTargeted.quests).toHaveLength(3);
    expect(withTargeted.quests[0]).toMatchObject({ kind: 'due_cards' });
    expect(withTargeted.quests[2]).toMatchObject({ kind: 'simulation', id: '2027-01-01:simulation' });
  });

  it('session ciblée acceptée en Simulations sans dues : elle remplace le quiz, le sujet reste', () => {
    const mission = buildDailyMission(simInput('2027-01-02'));
    const withTargeted = applyTargetedSessionToMission(
      mission,
      {
        pointKey: 'quiz-theme:4',
        pointLabel: 'Perquisitions',
        href: '/entrainement/quiz?mode=module&f=4',
        justification: '2 erreurs sur ce point',
        errorCount: 2,
        targetDay: '2027-01-02',
      },
      0,
    );
    expect(withTargeted.quests.map((q) => q.kind)).toEqual([
      'targeted_session',
      'simulation',
      'definitions',
    ]);
  });

  it('veto SM-2 hors Simulations (régression) : la ciblée remplace la dernière quête, jamais due_cards', () => {
    const mission = buildDailyMission({
      ...baseInput,
      dueCards: [due('a', 1)],
      mistakeCount: 3,
    });
    expect(mission.quests.map((q) => q.kind)).toEqual(['due_cards', 'quiz_mistakes', 'definitions']);
    const withTargeted = applyTargetedSessionToMission(
      mission,
      {
        pointKey: 'quiz-theme:4',
        pointLabel: 'Perquisitions',
        href: '/entrainement/quiz?mode=module&f=4',
        justification: '2 erreurs sur ce point',
        errorCount: 2,
        targetDay: '2026-12-19',
      },
      0,
    );
    expect(withTargeted.quests.map((q) => q.kind)).toEqual([
      'due_cards',
      'quiz_mistakes',
      'targeted_session',
    ]);
    expect(withTargeted.quests).toHaveLength(3);
  });
});

describe('arriéré SM-2 après absence (lot 7) — verrouillage, aucun changement d’algorithme', () => {
  // 40 cartes échues depuis 4 jours, retards tous distincts (1 h d’écart)
  // pour rendre l’ordre « plus en retard d’abord » observable sans égalité.
  const backlog = (at: Date): DueCard[] =>
    Array.from({ length: 40 }, (_, i) => ({
      cardId: `fc-${i}`,
      scope: 'all',
      intervalDays: 6,
      nextReviewAt: new Date(at.getTime() - 4 * 86_400_000 - i * 3_600_000).toISOString(),
    }));

  it('40 dues vieilles de 4 jours, gratuit : target 5, détail « sur 40 dues », mission à 3 quêtes', () => {
    const mission = buildDailyMission({ ...baseInput, dueCards: backlog(now) });
    const dueQuest = mission.quests.find((q) => q.kind === 'due_cards');
    expect(dueQuest?.target).toBe(5);
    expect(dueQuest?.detail).toContain('sur 40 dues');
    expect(mission.quests).toHaveLength(3);
  });

  it('40 dues vieilles de 4 jours, accès complet : target 10, détail « sur 40 dues », mission à 3 quêtes', () => {
    const mission = buildDailyMission({ ...baseInput, hasFullAccess: true, dueCards: backlog(now) });
    const dueQuest = mission.quests.find((q) => q.kind === 'due_cards');
    expect(dueQuest?.target).toBe(10);
    expect(dueQuest?.detail).toContain('sur 40 dues');
    expect(mission.quests).toHaveLength(3);
  });

  it('ordre des dues : la plus en retard d’abord', () => {
    const ordered = dedupeDueCards(backlog(now), now);
    expect(ordered).toHaveLength(40);
    expect(ordered[0]?.cardId).toBe('fc-39');
    expect(ordered[39]?.cardId).toBe('fc-0');
  });

  it('lendemain simulé : les mêmes 40 cartes restent dues, dans le même ordre, plafond inchangé', () => {
    const cards = backlog(now);
    const tomorrow = new Date(now.getTime() + 86_400_000);
    const orderToday = dedupeDueCards(cards, now).map((c) => c.cardId);
    const orderTomorrow = dedupeDueCards(cards, tomorrow).map((c) => c.cardId);
    expect(orderTomorrow).toEqual(orderToday);
    expect(orderTomorrow).toHaveLength(40);

    const missionTomorrow = buildDailyMission({
      ...baseInput,
      parisDay: '2026-12-20',
      now: tomorrow,
      dueCards: cards,
    });
    const dueQuest = missionTomorrow.quests.find((q) => q.kind === 'due_cards');
    expect(dueQuest?.target).toBe(5);
    expect(dueQuest?.detail).toContain('sur 40 dues');
    expect(missionTomorrow.quests).toHaveLength(3);
  });
});
