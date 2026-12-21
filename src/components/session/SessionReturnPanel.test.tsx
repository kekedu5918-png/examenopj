/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { buildQuizReturn } from '@/lib/session-return';
import { act, cleanup, render, screen } from '@testing-library/react';

import { SessionReturnPanel } from './SessionReturnPanel';

const progressMock = vi.fn();

vi.mock('@/features/habit/get-session-return-progress', () => ({
  getSessionReturnProgressAction: (...args: unknown[]) => progressMock(...args),
}));

const summary = buildQuizReturn({
  correct: 6,
  total: 10,
  mistakeQueueCount: 4,
  outcomes: [
    { themeLabel: 'Procédure', ok: false },
    { themeLabel: 'Procédure', ok: false },
    { themeLabel: 'Procédure', ok: true },
  ],
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

beforeEach(() => {
  progressMock.mockReset();
  vi.useFakeTimers();
});

describe('SessionReturnPanel — boucle retour lot A', () => {
  it('affiche sécurisé, demain, point faible, progression compte et une action', async () => {
    progressMock.mockResolvedValue({
      streakDays: 3,
      activeToday: true,
      mission: {
        completedCount: 1,
        totalCount: 3,
        isComplete: false,
        nextQuest: {
          label: 'Réviser ce qui est dû',
          href: '/entrainement/flashcards',
          progress: 2,
          target: 5,
          unit: 'cartes',
        },
      },
      readiness: {
        index: null,
        isCalibrating: true,
        componentDetail: '4/15 thèmes tentés, moyenne des meilleurs scores 32 %',
      },
    });
    const onClick = vi.fn();
    render(
      <SessionReturnPanel
        summary={summary}
        nextAction={{ label: 'Revoir mes erreurs maintenant', onClick }}
      />,
    );
    expect(screen.getByText(/Sécurisé/)).toBeTruthy();
    expect(screen.getByText('6/10')).toBeTruthy();
    expect(screen.getByText('4 questions')).toBeTruthy();
    expect(screen.getByText(/Point faible/)).toBeTruthy();
    expect(screen.getByText('Procédure')).toBeTruthy();

    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText('1/3 quêtes du jour')).toBeTruthy();
    expect(screen.getByText(/Série de 3 jours/)).toBeTruthy();
    expect(screen.getByText(/en calibration/)).toBeTruthy();
    // Une seule action principale dans le panneau.
    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(screen.getByRole('button', { name: /Revoir mes erreurs/ })).toBeTruthy();
  });

  it('visiteur : état honnête, aucun chiffre de compte inventé', async () => {
    progressMock.mockResolvedValue(null);
    render(
      <SessionReturnPanel
        summary={summary}
        nextAction={{ label: 'Continuer', href: '/entrainement/quiz' }}
      />,
    );
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    await act(async () => {
      vi.advanceTimersByTime(2600);
    });
    expect(screen.getByText('Sur cet appareil')).toBeTruthy();
    expect(screen.getByText(/connectez-vous pour retrouver mission/)).toBeTruthy();
    expect(screen.queryByText(/quêtes du jour/)).toBeNull();
  });
});
