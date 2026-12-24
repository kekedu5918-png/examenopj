/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { assembleDailyHabit, type DailyHabit } from '@/lib/daily-habit';
import { RETEST_LEDGER_KEY } from '@/lib/retest';
import { cleanup, render, screen } from '@testing-library/react';

import { DailyMissionCard } from './DailyMissionCard';
import { OuJeEnSuisPanel } from './OuJeEnSuisPanel';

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

function mockMatchMedia(reduced: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: reduced,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

function chaineHabit(): DailyHabit {
  return assembleDailyHabit({
    rows: emptyRows,
    parisDay: '2026-12-18',
    hasFullAccess: false,
    nextLesson: null,
    chaineDisponible: true,
  });
}

function seedChaineDone() {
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
}

function panelHabit(lessonsOk: number, masteryCount: number): DailyHabit {
  return assembleDailyHabit({
    rows: {
      journal: [],
      quizAttempts: [],
      flashcardReviews: [],
      mastery: Array.from({ length: masteryCount }, (_, i) => ({
        infraction_id: `inf-${i}`,
        mastered: true,
        updated_at: '2026-12-18T09:00:00Z',
      })),
      lessonProgress: Array.from({ length: lessonsOk }, (_, i) => ({
        lesson_id: `lesson-ok-${i}`,
        score: 90,
        completed_at: '2026-12-10T09:00:00Z',
      })),
      xpTotal: null,
    },
    parisDay: '2026-12-18',
    hasFullAccess: false,
    nextLesson: null,
  });
}

describe('Fluidité — mission et « Où j’en suis »', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('quête qui se termine pendant l’affichage : coche dessinée (classe quest-check-draw)', async () => {
    seedChaineDone();
    const { container } = render(<DailyMissionCard habit={chaineHabit()} />);
    expect(await screen.findByText('1/1 chaîne', undefined, { timeout: 3000 })).toBeTruthy();
    expect(container.querySelector('.quest-check-draw')).not.toBeNull();
  });

  it('reduced-motion : compteur final immédiat et aucune coche dessinée', () => {
    mockMatchMedia(true);
    seedChaineDone();
    const { container } = render(<DailyMissionCard habit={chaineHabit()} />);
    expect(screen.getByText('1/1 chaîne')).toBeTruthy();
    expect(container.querySelector('.quest-check-draw')).toBeNull();
  });

  it('« Où j’en suis » : leçons et définitions défilent vers la nouvelle valeur, aria = finale d’emblée', async () => {
    const { container, rerender } = render(<OuJeEnSuisPanel habit={panelHabit(7, 12)} />);
    expect(screen.getByText('7/35')).toBeTruthy();
    expect(screen.getByText('12/168')).toBeTruthy();
    rerender(<OuJeEnSuisPanel habit={panelHabit(9, 14)} />);
    // Les lecteurs d’écran reçoivent la valeur finale immédiatement.
    expect(container.querySelector('[aria-label="9/35"]')).not.toBeNull();
    expect(container.querySelector('[aria-label="14/168"]')).not.toBeNull();
    // Le visuel finit exactement sur les valeurs réelles.
    expect(await screen.findByText('9/35', undefined, { timeout: 3000 })).toBeTruthy();
    expect(await screen.findByText('14/168', undefined, { timeout: 3000 })).toBeTruthy();
  });

  it('« Où j’en suis » en reduced-motion : nouvelles valeurs immédiates', () => {
    mockMatchMedia(true);
    const { rerender } = render(<OuJeEnSuisPanel habit={panelHabit(7, 12)} />);
    rerender(<OuJeEnSuisPanel habit={panelHabit(9, 14)} />);
    expect(screen.getByText('9/35')).toBeTruthy();
    expect(screen.getByText('14/168')).toBeTruthy();
  });
});
