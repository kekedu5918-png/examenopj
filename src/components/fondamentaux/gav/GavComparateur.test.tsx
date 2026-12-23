/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { GAV_CRITERES, GAV_ENTRAINEMENT, GAV_REGIMES_FRISE } from '@/data/gav-comparateur';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { GavComparateur } from './GavComparateur';
import { GavFriseDelais } from './GavFriseDelais';

const recordReview = vi.fn(async (_input: unknown) => ({ ok: true }));
vi.mock('@/features/examenopj/actions/record-flashcard-review', () => ({
  recordFlashcardReview: (input: unknown) => recordReview(input),
}));

vi.mock('next/link', () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

const SM2_IDS: Record<string, string> = Object.fromEntries(
  GAV_ENTRAINEMENT.map((q) => [q.critere, `pub-${q.critere}`]),
);

describe('GavComparateur — direction C', () => {
  beforeEach(() => {
    localStorage.clear();
    recordReview.mockClear();
  });
  afterEach(() => cleanup());

  it('mode comparer : les deux statuts côte à côte pour chaque critère, sans interaction', () => {
    render(
      <GavComparateur criteres={GAV_CRITERES} questions={GAV_ENTRAINEMENT} sm2CardIds={SM2_IDS} />,
    );
    expect(screen.getAllByText('Garde à vue').length).toBe(GAV_CRITERES.length);
    expect(screen.getAllByText('Audition libre').length).toBe(GAV_CRITERES.length);
    expect(screen.getByText('Oui, mesure de contrainte')).toBeTruthy();
    expect(screen.getByText('Non, la personne peut partir à tout moment')).toBeTruthy();
    expect(screen.getByText('Art. 63-3-1 CPP')).toBeTruthy();
  });

  it('entraînement : une erreur note la flashcard du critère dans le SM-2 (local + serveur)', () => {
    render(
      <GavComparateur criteres={GAV_CRITERES} questions={GAV_ENTRAINEMENT} sm2CardIds={SM2_IDS} />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'S’entraîner' }));
    // Q1 : « peut quitter les locaux » = audition libre ; on répond faux exprès.
    fireEvent.click(screen.getByRole('button', { name: 'Garde à vue' }));
    expect(screen.getByText(/Non — c’était l’autre statut/)).toBeTruthy();
    const schedule = JSON.parse(localStorage.getItem('flashcards-srs-schedule-v1') ?? '{}') as Record<
      string,
      unknown
    >;
    expect(schedule['pub-Contrainte']).toBeDefined();
    expect(recordReview).toHaveBeenCalledWith({
      cardId: 'pub-Contrainte',
      scope: 'c:procedure-penale',
      bucket: 'dontKnow',
    });
  });

  it('entraînement : critère masqué avant la réponse, écran final en tableau sourcé', () => {
    render(
      <GavComparateur criteres={GAV_CRITERES} questions={GAV_ENTRAINEMENT} sm2CardIds={SM2_IDS} />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'S’entraîner' }));
    // Le nom du critère ne doit pas transformer l'identification en lecture.
    expect(screen.queryByText(/Critère :/)).toBeNull();
    for (const q of GAV_ENTRAINEMENT) {
      fireEvent.click(
        screen.getByRole('button', { name: q.reponse === 0 ? 'Garde à vue' : 'Audition libre' }),
      );
      expect(screen.getByText(`Critère : ${q.critere}`)).toBeTruthy();
      fireEvent.click(
        screen.getByRole('button', {
          name: /Question suivante|Voir mon résultat/,
        }),
      );
    }
    expect(screen.getByText(`Résultat : ${GAV_ENTRAINEMENT.length} / ${GAV_ENTRAINEMENT.length}`)).toBeTruthy();
    // Tableau final Fait | Statut correct | Article.
    expect(screen.getByText('Statut correct')).toBeTruthy();
    expect(screen.getByText('Art. 61-1, 5° CPP')).toBeTruthy();
    expect(screen.getByText('Art. 62 CPP')).toBeTruthy();
  });

  it('entraînement : une bonne réponse ne note rien', () => {
    render(
      <GavComparateur criteres={GAV_CRITERES} questions={GAV_ENTRAINEMENT} sm2CardIds={SM2_IDS} />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'S’entraîner' }));
    fireEvent.click(screen.getByRole('button', { name: 'Audition libre' }));
    expect(screen.getByText(/Exact\./)).toBeTruthy();
    expect(recordReview).not.toHaveBeenCalled();
  });
});

describe('GavFriseDelais — échelle vraie', () => {
  afterEach(() => cleanup());

  it('affiche les 7 régimes simultanément sur la même échelle', () => {
    render(<GavFriseDelais regimes={GAV_REGIMES_FRISE} />);
    for (const r of GAV_REGIMES_FRISE) {
      expect(screen.getByRole('button', { name: new RegExp(r.nom.replace(/[()«»]/g, '.')) })).toBeTruthy();
    }
  });

  it('affiche le plafond du régime sélectionné et ses autorité/condition', () => {
    render(<GavFriseDelais regimes={GAV_REGIMES_FRISE} />);
    expect(screen.getByText(/plafond 48 h/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Terrorisme \(706-73 11°\)/ }));
    expect(screen.getByText(/plafond 144 h/)).toBeTruthy();
    expect(screen.getByText(/JLD, présentation obligatoire/)).toBeTruthy();
  });
});
