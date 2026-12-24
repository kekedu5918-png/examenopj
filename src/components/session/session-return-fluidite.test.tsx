/** @vitest-environment jsdom */

import { afterEach, describe, expect, it, vi } from 'vitest';

import { buildQuizReturn } from '@/lib/session-return';
import { cleanup, render, screen } from '@testing-library/react';

import { SessionReturnPanel } from './SessionReturnPanel';

const progressMock = vi.fn();

vi.mock('@/features/habit/get-session-return-progress', () => ({
  getSessionReturnProgressAction: (...args: unknown[]) => progressMock(...args),
}));

afterEach(() => {
  cleanup();
  progressMock.mockReset();
});

describe('SessionReturnPanel — fluidité des compteurs du bilan', () => {
  it('valeur qui change : aria annonce la finale d’emblée, le visuel finit exact', async () => {
    progressMock.mockResolvedValue(null);
    const first = buildQuizReturn({
      correct: 6,
      total: 10,
      mistakeQueueCount: 4,
      outcomes: [],
    });
    const { container, rerender } = render(
      <SessionReturnPanel summary={first} nextAction={{ label: 'Continuer', onClick: vi.fn() }} />,
    );
    expect(screen.getByText('6/10')).toBeTruthy();

    const second = buildQuizReturn({
      correct: 8,
      total: 10,
      mistakeQueueCount: 2,
      outcomes: [],
    });
    rerender(
      <SessionReturnPanel summary={second} nextAction={{ label: 'Continuer', onClick: vi.fn() }} />,
    );
    // Valeur finale accessible immédiatement, pas de valeur transitoire annoncée.
    expect(container.querySelector('[aria-label="8/10"]')).not.toBeNull();
    // Le défilement visuel se termine exactement sur la valeur réelle.
    expect(await screen.findByText('8/10', undefined, { timeout: 3000 })).toBeTruthy();
  });

  it('compteurs de section : « à re-tester » = nombre réel d’erreurs nommées', () => {
    progressMock.mockResolvedValue(null);
    const summary = buildQuizReturn({
      correct: 1,
      total: 3,
      mistakeQueueCount: 2,
      outcomes: [
        {
          themeLabel: 'Garde à vue',
          ok: false,
          itemKey: 'q-1',
          itemLabel: 'Question un',
          pointKey: 'quiz-theme:7',
          pointLabel: 'les délais de prolongation de la GAV',
        },
        {
          themeLabel: 'Garde à vue',
          ok: false,
          itemKey: 'q-2',
          itemLabel: 'Question deux',
          pointKey: 'quiz-theme:7',
          pointLabel: 'les délais de prolongation de la GAV',
        },
        { themeLabel: 'Garde à vue', ok: true, itemKey: 'q-3', itemLabel: 'Question trois' },
      ],
    });
    const { container } = render(
      <SessionReturnPanel summary={summary} nextAction={{ label: 'Continuer', onClick: vi.fn() }} />,
    );
    expect(container.querySelector('[aria-label="2 à re-tester"]')).not.toBeNull();
    expect(screen.getByText('Question un')).toBeTruthy();
    expect(screen.getByText('Question deux')).toBeTruthy();
  });
});
