/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { assembleDailyHabit, type DailyHabit } from '@/lib/daily-habit';
import { buildDailyMission, type DailyMission, type DueCard } from '@/lib/mission';
import { RETEST_LEDGER_KEY } from '@/lib/retest';
import { cleanup, render, screen } from '@testing-library/react';

import { DailyMissionCard } from './DailyMissionCard';

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    ...rest
  }: {
    children: React.ReactNode;
    href: string;
    className?: string;
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const emptyRows = {
  journal: [],
  quizAttempts: [],
  flashcardReviews: [],
  mastery: [],
  lessonProgress: [],
  xpTotal: null,
};

/** Habit réel assemblé pour un jour Paris figé (date d'épreuve globale : 8 janvier 2027). */
function habitFor(parisDay: string, mission?: DailyMission): DailyHabit {
  const habit = assembleDailyHabit({
    rows: emptyRows,
    parisDay,
    hasFullAccess: false,
    nextLesson: null,
  });
  return mission ? { ...habit, mission } : habit;
}

const dueForty = (now: Date): DueCard[] =>
  Array.from({ length: 40 }, (_, i) => ({
    cardId: `fc-${i}`,
    scope: 'all',
    intervalDays: 6,
    nextReviewAt: new Date(now.getTime() - 4 * 86_400_000).toISOString(),
  }));

function missionWithFortyDue(hasFullAccess: boolean): DailyMission {
  const now = new Date('2026-12-19T10:00:00Z');
  return buildDailyMission({
    parisDay: '2026-12-19',
    hasFullAccess,
    dueCards: dueForty(now),
    now,
    mistakeCount: 0,
    weakestTheme: null,
    masteredDefinitions: 0,
    totalDefinitions: 168,
    nextLesson: null,
    usedToday: { quizQuestions: 0, flashcards: 0 },
    doneToday: { flashcardsReviewed: 0, quizQuestions: 0, definitionsMastered: 0, lessonsCompleted: 0 },
  });
}

describe('DailyMissionCard — badge de phase (lot 2)', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => cleanup());

  it('phase Consolider : badge avec J-x exact pour une date figée (J-21)', () => {
    render(<DailyMissionCard habit={habitFor('2026-12-18')} />);
    expect(
      screen.getByText('Mission du jour · phase Consolider — J-21 avant l’épreuve du 8 janvier'),
    ).toBeTruthy();
  });

  it('quête « chaine » : la progression réelle du registre local valide la quête affichée', async () => {
    const habit = assembleDailyHabit({
      rows: emptyRows,
      parisDay: '2026-12-18',
      hasFullAccess: false,
      nextLesson: null,
      chaineDisponible: true,
    });
    expect(habit.mission.quests.some((q) => q.kind === 'chaine' && q.status === 'todo')).toBe(true);
    const ts = new Date('2026-12-18T10:00:00Z').getTime();
    localStorage.setItem(
      RETEST_LEDGER_KEY,
      JSON.stringify({
        records: [],
        processedSessionIds: [`chaine-temoin-appartement-${ts}`],
        refusals: [],
        accepted: null,
        proposals: [],
        acceptances: [],
      }),
    );
    render(<DailyMissionCard habit={habit} />);
    expect(screen.getByText('Qualification en chaîne')).toBeTruthy();
    // L'aria du lien porte la valeur finale dès la correction locale…
    expect(
      screen.getByLabelText('Qualification en chaîne — 1 sur 1 chaîne, terminé'),
    ).toBeTruthy();
    // …et le compteur visuel, qui défile de 0/1 vers 1/1 (lot
    // « fluidité »), finit exactement sur la valeur réelle.
    expect(await screen.findByText('1/1 chaîne', undefined, { timeout: 3000 })).toBeTruthy();
  });

  it('phase Simulations : badge « dernière semaine », sans J-x', () => {
    render(<DailyMissionCard habit={habitFor('2027-01-05')} />);
    expect(
      screen.getByText('Phase Simulations — dernière semaine avant l’épreuve du 8 janvier'),
    ).toBeTruthy();
    expect(screen.queryByText(/J-\d+ avant l’épreuve/)).toBeNull();
  });

  it('après l’épreuve : aucun badge, aucun J-0 éternel', () => {
    // Adaptation pièce « date choisie » : au 9 janvier, le défaut vise
    // désormais juin ; on vise donc explicitement la session de janvier
    // pour garder l'attendu métier d'origine (épreuve passée → rien).
    const habit = assembleDailyHabit({
      rows: emptyRows,
      parisDay: '2027-01-09',
      hasFullAccess: false,
      nextLesson: null,
      examSessionChoice: 'janvier-2027',
    });
    render(<DailyMissionCard habit={habit} />);
    expect(screen.queryByText(/phase Consolider/)).toBeNull();
    expect(screen.queryByText(/Phase Simulations/)).toBeNull();
    expect(screen.queryByText(/J-0/)).toBeNull();
  });

  it('session de juin (repère de planification) : ligne boussole sans J-x ni phase', () => {
    const habit = assembleDailyHabit({
      rows: emptyRows,
      parisDay: '2026-12-29',
      hasFullAccess: false,
      nextLesson: null,
      examSessionChoice: 'juin-2027',
    });
    render(<DailyMissionCard habit={habit} />);
    expect(
      screen.getByText(
        'Session de juin 2027 — repère de planification : 1er juin (jour officiel non communiqué)',
      ),
    ).toBeTruthy();
    expect(screen.queryByText(/J-\d+ avant/)).toBeNull();
    expect(screen.queryByText(/phase Consolider|Phase Simulations/)).toBeNull();
  });

  it('durée de mission : « ≈ 12 min au total » pour la mission standard de 3 quêtes', () => {
    render(<DailyMissionCard habit={habitFor('2026-12-18')} />);
    expect(screen.getByText(/≈ 12 min au total/)).toBeTruthy();
  });

  it('durée de mission : aucun chiffre supposé pour une mission de 2 quêtes', () => {
    const habit = habitFor('2026-12-18');
    const twoQuests: DailyMission = {
      ...habit.mission,
      quests: habit.mission.quests.slice(0, 2),
      completedCount: 0,
      isComplete: false,
    };
    render(<DailyMissionCard habit={{ ...habit, mission: twoQuests }} />);
    expect(screen.queryByText(/≈ 12 min/)).toBeNull();
  });

  it('sans phase (habit sans date datée) : aucun badge', () => {
    const habit = assembleDailyHabit({
      rows: emptyRows,
      parisDay: '2026-12-18',
      hasFullAccess: false,
      nextLesson: null,
      examDate: null,
    });
    render(<DailyMissionCard habit={habit} />);
    expect(screen.queryByText(/avant l’épreuve du 8 janvier/)).toBeNull();
  });

  it('rendu générique : une quête simulation s’affiche par son label, son détail et son href', () => {
    const now = new Date('2027-01-05T10:00:00Z');
    const mission = buildDailyMission({
      parisDay: '2027-01-05',
      examPhase: 'simulations',
      hasFullAccess: false,
      dueCards: [],
      now,
      mistakeCount: 0,
      weakestTheme: null,
      masteredDefinitions: 0,
      totalDefinitions: 168,
      nextLesson: null,
      usedToday: { quizQuestions: 0, flashcards: 0 },
      doneToday: { flashcardsReviewed: 0, quizQuestions: 0, definitionsMastered: 0, lessonsCompleted: 0 },
    });
    expect(mission.quests.some((q) => q.kind === 'simulation')).toBe(true);
    render(<DailyMissionCard habit={habitFor('2027-01-05', mission)} />);
    const link = screen.getByRole('link', { name: /Simulation : sujet/ });
    expect(link.getAttribute('href')).toBe('/entrainement/examen-blanc');
    expect(link.textContent).toContain('0/1 sujet');
  });

  it('lien d’accès au panneau « Où j’en suis »', () => {
    render(<DailyMissionCard habit={habitFor('2026-12-18')} />);
    expect(screen.getByRole('link', { name: /Où j’en suis/ }).getAttribute('href')).toBe(
      '#ou-je-en-suis',
    );
  });
});

describe('DailyMissionCard — doctrine de l’arriéré SM-2 (lot 7)', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => cleanup());

  it('dues plafonnées en gratuit : libellé exact avec plafond 5', () => {
    render(<DailyMissionCard habit={habitFor('2026-12-19', missionWithFortyDue(false))} />);
    expect(
      screen.getByText(
        'Un jour manqué décale la mission, il ne la double pas. Les révisions dues restent dues — la mission n’en met que 5 par jour, dans l’ordre des plus en retard ; le reste attend demain, rien n’est perdu et rien ne s’ajoute en rattrapage.',
      ),
    ).toBeTruthy();
  });

  it('dues plafonnées en accès complet : libellé exact avec plafond 10', () => {
    render(<DailyMissionCard habit={habitFor('2026-12-19', missionWithFortyDue(true))} />);
    expect(
      screen.getByText(/la mission n’en met que 10 par jour, dans l’ordre des plus en retard/),
    ).toBeTruthy();
  });

  it('dues sous le plafond : aucun libellé de doctrine (il ne serait pas vrai ici)', () => {
    render(<DailyMissionCard habit={habitFor('2026-12-18')} />);
    expect(screen.queryByText(/Un jour manqué décale la mission/)).toBeNull();
  });
});
