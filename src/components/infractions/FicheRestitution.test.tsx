/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { PAR_COEUR_STORAGE_KEY } from '@/components/infractions/par-coeur-queue';
import type { RestitutionItem } from '@/components/infractions/restitution-types';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { FicheRestitution } from './FicheRestitution';

const answerAction = vi.fn();
vi.mock('@/features/infractions/actions/restitution-actions', () => ({
  answerRestitutionQuizAction: (input: unknown) => answerAction(input),
}));

const recordParCoeur = vi.fn(async (_id: string, _grade: string) => ({ mode: 'visitor', ok: true }));
vi.mock('@/features/infractions/actions/par-coeur-schedule-actions', () => ({
  recordParCoeurReviewAction: (id: string, grade: string) => recordParCoeur(id, grade),
}));

const recordFlashcard = vi.fn(async (_input: unknown) => ({ ok: true }));
vi.mock('@/features/examenopj/actions/record-flashcard-review', () => ({
  recordFlashcardReview: (input: unknown) => recordFlashcard(input),
}));

vi.mock('next/link', () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

const ITEMS: RestitutionItem[] = [
  {
    kind: 'quiz',
    id: 'pubq1',
    question: 'Quel article définit le vol ?',
    options: ['Art. 311-1 C.P.', 'Art. 313-1 C.P.', 'Art. 314-1 C.P.', 'Art. 321-1 C.P.'],
    distinction: false,
  },
  { kind: 'piege', etiquette: 'Piège', reveal: 'La soustraction doit être frauduleuse.' },
];

describe('FicheRestitution — Vérifie que tu sais', () => {
  beforeEach(() => {
    localStorage.clear();
    answerAction.mockReset();
    recordParCoeur.mockClear();
    recordFlashcard.mockClear();
  });
  afterEach(() => cleanup());

  it('aucun item : rien n’est rendu', () => {
    const { container } = render(<FicheRestitution infractionId='f02-p1-r0' items={[]} />);
    expect(container.innerHTML).toBe('');
  });

  it('erreur quiz : feedback serveur, fiche notée dontKnow dans le Par cœur (local + action)', async () => {
    answerAction.mockResolvedValue({
      ok: true,
      isCorrect: false,
      correctOption: 'Art. 311-1 C.P.',
      explanation: 'Art. 311-1 C.P. : le vol est la soustraction frauduleuse de la chose d’autrui.',
      article: 'Art. 311-1 C.P.',
    });
    render(<FicheRestitution infractionId='f02-p1-r0' items={ITEMS} />);
    fireEvent.click(screen.getByRole('button', { name: 'Art. 313-1 C.P.' }));
    await waitFor(() => expect(screen.getByText(/soustraction frauduleuse/)).toBeTruthy());
    expect(recordParCoeur).toHaveBeenCalledWith('f02-p1-r0', 'dontKnow');
    const mirror = JSON.parse(localStorage.getItem(PAR_COEUR_STORAGE_KEY) ?? '{}') as {
      schedule: Record<string, { bucket?: string }>;
    };
    expect(mirror.schedule['f02-p1-r0']?.bucket).toBe('dontKnow');
    expect(screen.getByText(/rejoint tes révisions Par cœur/)).toBeTruthy();
  });

  it('bonne réponse quiz : aucune notation Par cœur', async () => {
    answerAction.mockResolvedValue({
      ok: true,
      isCorrect: true,
      correctOption: 'Art. 311-1 C.P.',
      explanation: 'Bonne réponse, c’est bien l’article du vol.',
      article: null,
    });
    render(<FicheRestitution infractionId='f02-p1-r0' items={ITEMS} />);
    fireEvent.click(screen.getByRole('button', { name: 'Art. 311-1 C.P.' }));
    await waitFor(() => expect(screen.getByText(/Bonne réponse/)).toBeTruthy());
    expect(recordParCoeur).not.toHaveBeenCalled();
    expect(localStorage.getItem(PAR_COEUR_STORAGE_KEY)).toBeNull();
  });

  it('question de distinction : étiquette visible, absente sur une question directe', () => {
    const avecDistinction: RestitutionItem[] = [
      {
        kind: 'quiz',
        id: 'pubq2',
        question: 'Le meurtre commis avec préméditation (art. 221-3 C.P.) constitue :',
        options: ['Un assassinat', 'Un meurtre simple', 'Un homicide involontaire', 'Un empoisonnement'],
        distinction: true,
      },
    ];
    render(<FicheRestitution infractionId='f01-p1-r0' items={avecDistinction} />);
    expect(screen.getByText('Question de distinction')).toBeTruthy();
    cleanup();
    render(<FicheRestitution infractionId='f02-p1-r0' items={ITEMS} />);
    expect(screen.queryByText('Question de distinction')).toBeNull();
  });

  it('piège : révélation puis « Je ne savais pas » note la fiche une seule fois', async () => {
    answerAction.mockResolvedValue({
      ok: true,
      isCorrect: false,
      correctOption: 'Art. 311-1 C.P.',
      explanation: 'Non.',
      article: null,
    });
    render(<FicheRestitution infractionId='f02-p1-r0' items={ITEMS} />);
    // D'abord une erreur quiz (note la fiche), puis le piège raté : pas de double notation.
    fireEvent.click(screen.getByRole('button', { name: 'Art. 313-1 C.P.' }));
    await waitFor(() => expect(recordParCoeur).toHaveBeenCalledTimes(1));
    fireEvent.click(screen.getByRole('button', { name: 'Révéler' }));
    fireEvent.click(screen.getByRole('button', { name: 'Je ne savais pas' }));
    expect(recordParCoeur).toHaveBeenCalledTimes(1);
  });
});
