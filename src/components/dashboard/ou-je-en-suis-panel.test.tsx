/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { assembleDailyHabit, type DailyHabit } from '@/lib/daily-habit';
import { RETEST_LEDGER_KEY, type RetestRecord } from '@/lib/retest';
import { cleanup, render, screen } from '@testing-library/react';

import { OuJeEnSuisPanel } from './OuJeEnSuisPanel';

/**
 * Habit figé : 12 définitions maîtrisées (source `user_infraction_mastery`),
 * 7 leçons validées ≥ 80 % sur 10 lignes de progression, échéances de
 * demain = 1 flashcard due demain + 1 déjà due + 1 définition Par cœur
 * due demain. Jour Paris figé au 2026-12-18 → phase Consolider, J-21.
 */
function frozenHabit(): DailyHabit {
  return assembleDailyHabit({
    rows: {
      journal: [],
      quizAttempts: [],
      flashcardReviews: [
        { card_id: 'fc-demain', interval_days: 6, next_review_at: '2026-12-19T12:00:00Z', scope: 'all', updated_at: null },
        { card_id: 'fc-en-retard', interval_days: 6, next_review_at: '2026-12-16T12:00:00Z', scope: 'all', updated_at: null },
        { card_id: 'pc-demain', interval_days: 6, next_review_at: '2026-12-19T12:00:00Z', scope: 'par-coeur', updated_at: null },
      ],
      mastery: Array.from({ length: 12 }, (_, i) => ({
        infraction_id: `inf-${i}`,
        mastered: true,
        updated_at: '2026-12-18T09:00:00Z',
      })),
      lessonProgress: [
        ...Array.from({ length: 7 }, (_, i) => ({
          lesson_id: `lesson-ok-${i}`,
          score: 90,
          completed_at: '2026-12-10T09:00:00Z',
        })),
        ...Array.from({ length: 3 }, (_, i) => ({
          lesson_id: `lesson-ko-${i}`,
          score: 50,
          completed_at: '2026-12-10T09:00:00Z',
        })),
      ],
      xpTotal: null,
    },
    parisDay: '2026-12-18',
    hasFullAccess: false,
    nextLesson: null,
  });
}

function record(itemKey: string, status: 'a-retester' | 'corrigee'): RetestRecord {
  return {
    itemKey,
    source: 'quiz',
    pointKey: 'quiz-theme:7',
    pointLabel: 'les délais de prolongation de la GAV',
    label: `Question ${itemKey}`,
    themeLabel: 'Garde à vue',
    status,
    markedDay: '2026-12-15',
    markedSessionId: `s-${itemKey}`,
    resolvedDay: status === 'corrigee' ? '2026-12-17' : null,
    errorEvents: [{ day: '2026-12-15', sessionId: `s-${itemKey}` }],
    retestEvents: [],
  };
}

function seedLedger(records: RetestRecord[]) {
  localStorage.setItem(
    RETEST_LEDGER_KEY,
    JSON.stringify({
      records,
      processedSessionIds: [],
      refusals: [],
      accepted: null,
      proposals: [],
      acceptances: [],
    }),
  );
}

describe('OuJeEnSuisPanel — lecture seule, compteurs = données sources injectées (lot 5)', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => cleanup());

  it('session de juin : ligne repère partagée, aucun J-x calculé sur l’ancre (correctif D1)', () => {
    const habit = assembleDailyHabit({
      rows: { journal: [], quizAttempts: [], flashcardReviews: [], mastery: [], lessonProgress: [], xpTotal: null },
      parisDay: '2026-12-29',
      hasFullAccess: false,
      nextLesson: null,
      examSessionChoice: 'juin-2027',
    });
    // L'habit juin porte bien une phase et un J-x calculés sur l'ancre :
    // c'est l'affichage qui doit les borner, pas la donnée.
    expect(habit.daysUntilExam).not.toBeNull();
    render(<OuJeEnSuisPanel habit={habit} />);
    expect(
      screen.getByText(
        'Session de juin 2027 — repère de planification : 1er juin (jour officiel non communiqué)',
      ),
    ).toBeTruthy();
    expect(screen.queryByText(/J-\d+ avant ton repère/)).toBeNull();
    expect(screen.queryByText(/Consolider — J-/)).toBeNull();
  });

  it('chaque compteur affiché égale la donnée source', async () => {
    seedLedger([record('a', 'a-retester'), record('b', 'a-retester'), record('c', 'corrigee')]);
    render(<OuJeEnSuisPanel habit={frozenHabit()} />);
    // Phase + J-x depuis habit.
    expect(screen.getByText('Consolider — J-21 avant l’épreuve du 8 janvier')).toBeTruthy();
    // Registre local : 2 à re-tester, 1 corrigée.
    expect(await screen.findByText('2 points à re-tester')).toBeTruthy();
    expect(screen.getByText(/1 point corrigé/)).toBeTruthy();
    // Readiness : définitions 12/168, leçons du parcours 7/35.
    expect(screen.getByText('12/168')).toBeTruthy();
    expect(screen.getByText('Leçons du parcours terminées')).toBeTruthy();
    expect(screen.getByText('7/35')).toBeTruthy();
    // Demain depuis TomorrowDue déjà calculé.
    expect(screen.getByText(/1 carte due demain/)).toBeTruthy();
    expect(screen.getByText(/1 déjà due aujourd’hui ou avant, toujours là demain/)).toBeTruthy();
    expect(screen.getByText(/1 définition due demain/)).toBeTruthy();
  });

  it('bloc « Ce qui m’attend » : libellé Simulations exact du plan §2', () => {
    render(<OuJeEnSuisPanel habit={frozenHabit()} />);
    expect(
      screen.getByText(
        /Dernière semaine : c’est la date qui décide\. Tes points pas encore corrigés passent en premier dans chaque mission, avant le sujet du jour — ils ne repoussent pas les simulations\./,
      ),
    ).toBeTruthy();
  });

  it('registre vide : états vides dits tels quels, jamais un 0 déguisé en progression', async () => {
    render(<OuJeEnSuisPanel habit={frozenHabit()} />);
    expect(await screen.findByText('Aucun point à re-tester')).toBeTruthy();
    expect(screen.getByText('Aucun point corrigé pour le moment')).toBeTruthy();
    expect(screen.queryByText(/0 point/)).toBeNull();
  });

  it('non-régression : aucun libellé interdit', () => {
    const { container } = render(<OuJeEnSuisPanel habit={frozenHabit()} />);
    const text = container.textContent ?? '';
    // Pas de score à chaud, pas de compteur sans source réelle.
    expect(text).not.toContain('Enquêtes');
    expect(text).not.toContain('Fondamentaux ouverts');
    // La formule écartée pour la phase ne doit pas apparaître ici.
    expect(text).not.toContain('la preuve décide, pas la date');
    // Aucun « maîtrisé / terminé » appliqué à une fiche, un thème ou une phase.
    expect(text).not.toMatch(/fiches?\s+maîtrisée/i);
    expect(text).not.toMatch(/thèmes?\s+maîtrisé/i);
    expect(text).not.toMatch(/phases?\s+terminée/i);
    expect(text).not.toMatch(/phases?\s+maîtrisée/i);
  });
});
