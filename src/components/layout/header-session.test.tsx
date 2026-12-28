/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { WrittenExamDaysCount } from '@/components/home/hydration-safe-day-counts';
import { EXAM_SESSION_STORAGE_KEY } from '@/lib/exam-session';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { SiteHeaderClient } from './SiteHeaderClient';

/**
 * Chantier « date et phase unifiées » (2026-12-28) : le chrome global
 * affiche la session visée par le candidat — un candidat de juin voit
 * juin (et la mention du repère), jamais « 8 janvier 2027 » ni son J-x.
 */

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({ refresh: () => {} }),
}));

const signOut = async () => ({ data: null, error: null });

describe('SiteHeaderClient — pilule examen selon la session visée', () => {
  afterEach(() => cleanup());

  it('session de juin : J-155 et libellé juin avec repère, aucun « 8 janvier 2027 »', () => {
    const { container } = render(
      <SiteHeaderClient
        homeHref='/'
        isLoggedIn={false}
        isPremium={false}
        signOut={signOut}
        trialReminder={null}
        daysUntilExam={155}
        examSessionLabel='Juin 2027 (repère : 1er juin)'
        examSessionIsPlanningAnchor
      />,
    );
    expect(container.textContent).toContain('J-155');
    expect(container.textContent).toContain('Session de juin 2027');
    expect(container.textContent).toContain('repère de planification au 1er juin');
    expect(container.textContent).toContain('jour officiel non communiqué');
    expect(container.textContent).not.toContain('8 janvier 2027');
    const compact = screen.getByLabelText(/Repère de planification dans 155 jours/);
    expect(compact).toBeTruthy();
    // La pilule complète (J-x + libellé de session) vit dans le tiroir.
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(screen.getAllByText('Juin 2027 (repère : 1er juin)').length).toBeGreaterThan(0);
  });

  it('session de janvier : J-11 et « 8 janvier 2027 »', () => {
    const { container } = render(
      <SiteHeaderClient
        homeHref='/'
        isLoggedIn={false}
        isPremium={false}
        signOut={signOut}
        trialReminder={null}
        daysUntilExam={11}
        examSessionLabel='8 janvier 2027'
      />,
    );
    expect(container.textContent).toContain('J-11');
    expect(container.textContent).toContain('8 janvier 2027');
  });
});

describe('Compte à rebours accueil — session visée lue dans le stockage local', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-28T12:00:00Z'));
  });
  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it('choix juin ⇒ 155 jours (et non 11, celui de janvier)', () => {
    localStorage.setItem(EXAM_SESSION_STORAGE_KEY, 'juin-2027');
    render(<WrittenExamDaysCount />);
    expect(screen.getByText('155')).toBeTruthy();
  });

  it('choix janvier ⇒ 11 jours', () => {
    localStorage.setItem(EXAM_SESSION_STORAGE_KEY, 'janvier-2027');
    render(<WrittenExamDaysCount />);
    expect(screen.getByText('11')).toBeTruthy();
  });
});
