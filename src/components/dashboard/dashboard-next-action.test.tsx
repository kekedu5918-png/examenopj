/** @vitest-environment jsdom */

import { afterEach, describe, expect, it, vi } from 'vitest';

import { cleanup, render, screen } from '@testing-library/react';

import { DashboardNextAction } from './DashboardNextAction';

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

describe('DashboardNextAction — un seul prochain pas réel', () => {
  afterEach(() => cleanup());

  it('la prochaine leçon du parcours prime, un seul lien CTA', () => {
    const { container } = render(
      <DashboardNextAction
        loginResume={null}
        todayReviews={5}
        userName='Kevin'
        nextLesson={{ title: 'Garde à vue — placement', href: '/fondamentaux/garde-a-vue', kind: 'continue' }}
      />,
    );
    expect(screen.getByText(/Bonjour Kevin — votre prochain pas/)).toBeTruthy();
    expect(screen.getByRole('heading', { name: /Continuer le parcours/ })).toBeTruthy();
    const liens = container.querySelectorAll('a');
    expect(liens).toHaveLength(1);
    expect(liens[0]?.getAttribute('href')).toBe('/fondamentaux/garde-a-vue');
  });

  it('l’action de la mission prime sur parcours et révisions : un seul CTA', () => {
    const { container } = render(
      <DashboardNextAction
        loginResume={null}
        todayReviews={5}
        userName='Kevin'
        nextLesson={{ title: 'Garde à vue — placement', href: '/fondamentaux/garde-a-vue', kind: 'continue' }}
        habitAction={{
          label: 'Réviser ce qui est dû',
          detail: '3 cartes dues aujourd’hui · 0/3 cartes',
          href: '/entrainement/flashcards',
          ctaLabel: 'Réviser →',
          kind: 'mission_quest',
        }}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Réviser ce qui est dû' })).toBeTruthy();
    expect(screen.getByText(/3 cartes dues aujourd’hui/)).toBeTruthy();
    const liens = container.querySelectorAll('a');
    expect(liens).toHaveLength(1);
    expect(liens[0]?.getAttribute('href')).toBe('/entrainement/flashcards');
  });

  it('sans parcours, les révisions dues du jour deviennent le prochain pas', () => {
    render(<DashboardNextAction loginResume={null} todayReviews={3} userName={null} nextLesson={null} />);
    expect(screen.getByRole('heading', { name: /3 révisions espacées/ })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Réviser/ }).getAttribute('href')).toBe('/entrainement');
  });
});
