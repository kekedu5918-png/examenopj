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

  it('erreur nommée avec lien fiche : « Revoir la fiche » rendu avec l’ancre exacte (audit point 3)', async () => {
    progressMock.mockResolvedValue(null);
    const avecLien = buildQuizReturn({
      correct: 1,
      total: 2,
      mistakeQueueCount: 1,
      outcomes: [
        {
          themeLabel: 'Procédure',
          ok: false,
          itemKey: 'q-1',
          itemLabel: 'La durée maximale initiale de la garde à vue est de :',
          pointKey: 'quiz-theme:12',
          pointLabel: 'Garde à vue',
          review: { fondamentalSlug: 'garde-a-vue', ficheSection: 'durees' },
        },
        { themeLabel: 'Procédure', ok: true, itemKey: 'q-2', itemLabel: 'Question réussie' },
      ],
    });
    render(
      <SessionReturnPanel
        summary={avecLien}
        nextAction={{ label: 'Continuer', href: '/entrainement/quiz' }}
      />,
    );
    const lien = screen.getByRole('link', { name: /Revoir la fiche/ });
    expect(lien.getAttribute('href')).toBe('/fondamentaux/garde-a-vue#durees');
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
    expect(screen.getByText(/connecte-toi pour retrouver mission/)).toBeTruthy();
    expect(screen.queryByText(/quêtes du jour/)).toBeNull();
  });

  it('action serveur qui ne se résout jamais : le plafond d’attente bascule sur l’état honnête', async () => {
    progressMock.mockReturnValue(new Promise(() => {}));
    render(
      <SessionReturnPanel
        summary={summary}
        nextAction={{ label: 'Continuer', href: '/entrainement/quiz' }}
      />,
    );
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    expect(screen.getByText('Lecture du compte…')).toBeTruthy();
    await act(async () => {
      vi.advanceTimersByTime(8000);
    });
    expect(screen.getByText('Sur cet appareil')).toBeTruthy();
    expect(screen.queryByText('Lecture du compte…')).toBeNull();
  });
});

describe('SessionReturnPanel — plan sincère (erreurs nommées, session de demain)', () => {
  it('nomme chaque erreur « à re-tester », propose la session ciblée avec sa preuve, acceptation en un tap', async () => {
    const { addDaysToDayId, parisDayId } = await import('@/lib/habit');
    const { RETEST_LEDGER_KEY } = await import('@/lib/retest');
    const today = parisDayId();
    const point = {
      pointKey: 'quiz-theme:7',
      pointLabel: 'les délais de prolongation de la GAV',
    };
    // Historique : 2 erreurs sur le point, dans 2 sessions distinctes
    // récentes → le point est éligible avant même la session du jour.
    localStorage.setItem(
      RETEST_LEDGER_KEY,
      JSON.stringify({
        records: [
          {
            itemKey: 'q-old-1',
            source: 'quiz',
            ...point,
            label: 'Ancienne question 1',
            themeLabel: 'Garde à vue',
            status: 'a-retester',
            markedDay: addDaysToDayId(today, -3),
            markedSessionId: 's-old-1',
            resolvedDay: null,
            errorEvents: [{ day: addDaysToDayId(today, -3), sessionId: 's-old-1' }],
            retestEvents: [],
          },
          {
            itemKey: 'q-old-2',
            source: 'quiz',
            ...point,
            label: 'Ancienne question 2',
            themeLabel: 'Garde à vue',
            status: 'a-retester',
            markedDay: addDaysToDayId(today, -1),
            markedSessionId: 's-old-2',
            resolvedDay: null,
            errorEvents: [{ day: addDaysToDayId(today, -1), sessionId: 's-old-2' }],
            retestEvents: [],
          },
        ],
        processedSessionIds: ['s-old-1', 's-old-2'],
        refusals: [],
        accepted: null,
        proposals: [],
        acceptances: [],
      }),
    );
    progressMock.mockResolvedValue(null);
    const summaryWithErrors = buildQuizReturn({
      correct: 1,
      total: 2,
      mistakeQueueCount: 3,
      sessionId: 's-today',
      outcomes: [
        {
          themeLabel: 'Garde à vue',
          ok: false,
          itemKey: 'q-new',
          itemLabel: 'Qui peut prolonger la garde à vue ?',
          reference: 'Art. 63 CPP',
          ...point,
        },
        { themeLabel: 'Garde à vue', ok: true, itemKey: 'q-ok', itemLabel: 'Question réussie' },
      ],
    });
    render(
      <SessionReturnPanel
        summary={summaryWithErrors}
        nextAction={{ label: 'Continuer', href: '/entrainement/quiz' }}
      />,
    );
    // Erreur nommée individuellement, étiquette honnête.
    expect(screen.getByText('Qui peut prolonger la garde à vue ?')).toBeTruthy();
    expect(screen.getByText('À re-tester')).toBeTruthy();
    expect(screen.getByText(/Art\. 63 CPP/)).toBeTruthy();
    expect(screen.queryByText('Corrigée')).toBeNull();
    // Proposition fondée sur preuve : justification chiffrée exacte.
    expect(
      screen.getByText(/3 erreurs sur les délais de prolongation de la GAV, en 3 sessions sur 14 jours/),
    ).toBeTruthy();
    // Acceptation en un tap → inscrite pour demain dans le registre.
    await act(async () => {
      screen.getByRole('button', { name: 'Oui, demain' }).click();
    });
    expect(screen.getByText(/sera dans ta mission de demain/)).toBeTruthy();
    const ledger = JSON.parse(localStorage.getItem(RETEST_LEDGER_KEY) ?? '{}') as {
      accepted?: { targetDay: string; pointKey: string } | null;
    };
    expect(ledger.accepted?.pointKey).toBe('quiz-theme:7');
    expect(ledger.accepted?.targetDay).toBe(addDaysToDayId(today, 1));
    localStorage.removeItem(RETEST_LEDGER_KEY);
  });
});
