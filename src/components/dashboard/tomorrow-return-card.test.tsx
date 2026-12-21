/** @vitest-environment jsdom */

import { afterEach, describe, expect, it, vi } from 'vitest';

import { cleanup, render, screen } from '@testing-library/react';

import { TomorrowReturnCard } from './TomorrowReturnCard';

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

describe('TomorrowReturnCard — demain réel, point faible réel, sans notification', () => {
  afterEach(() => cleanup());

  it('affiche les échéances de demain et les déjà-dues séparément', () => {
    render(
      <TomorrowReturnCard
        tomorrow={{
          parisDay: '2026-12-21',
          flashcardsDueTomorrow: 4,
          flashcardsAlreadyDue: 2,
          parCoeurDueTomorrow: 1,
          parCoeurAlreadyDue: 0,
        }}
        weakestTheme={{
          numero: 11,
          titre: 'Garde à vue',
          bestPercent: 55,
          attempts: 2,
          href: '/entrainement/quiz?mode=module&f=11',
        }}
      />,
    );
    expect(screen.getByRole('heading', { name: /5 révisions vous attendent demain/ })).toBeTruthy();
    expect(screen.getByText(/4 cartes dues demain/)).toBeTruthy();
    expect(screen.getByText(/2 déjà dues aujourd’hui ou avant/)).toBeTruthy();
    expect(screen.getByText(/1 définition due demain/)).toBeTruthy();
    expect(screen.getByText(/Aucune notification ne vous sera envoyée/)).toBeTruthy();
    expect(screen.getByText(/record sur ce thème est de 55 %/)).toBeTruthy();
    expect(screen.getByText(/2 sessions de quiz sur ce thème/)).toBeTruthy();
    expect(
      screen.getByRole('link', { name: /Quiz ciblé/ }).getAttribute('href'),
    ).toBe('/entrainement/quiz?mode=module&f=11');
  });

  it('sans échéance ni historique : rien d’inventé, ton sans culpabilisation', () => {
    render(
      <TomorrowReturnCard
        tomorrow={{
          parisDay: '2026-12-21',
          flashcardsDueTomorrow: 0,
          flashcardsAlreadyDue: 0,
          parCoeurDueTomorrow: 0,
          parCoeurAlreadyDue: 0,
        }}
        weakestTheme={null}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Aucune échéance demain' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Pas encore de thème mesuré' })).toBeTruthy();
    expect(screen.getByText(/sans estimation/)).toBeTruthy();
    expect(screen.getByText(/Un jour de repos ne casse pas votre série/)).toBeTruthy();
  });
});
