import { describe, expect, it } from 'vitest';

import { computeNextSchedule, orderByDue } from '@/components/flashcards/flashcards-progress';
import { flashcardsData } from '@/data/flashcards-data';
import { flashcardsProcedure } from '@/data/flashcards-procedure';

describe('flashcards procédure', () => {
  it('paquet procédure substantiel, ids uniques, réponses présentes', () => {
    expect(flashcardsProcedure.length).toBeGreaterThanOrEqual(60);
    const ids = flashcardsProcedure.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const card of flashcardsProcedure) {
      expect(card.domaine).toBe('Procédure pénale');
      expect(card.materiel.length).toBeGreaterThan(0);
      expect(card.nom.trim().length).toBeGreaterThan(0);
    }
  });

  it('aucun code de fascicule visible sur les cartes procédure', () => {
    const visible = flashcardsProcedure
      .map((c) => [c.nom, c.legal, ...c.materiel].join(' '))
      .join(' ');
    expect(visible).not.toMatch(/\bF\d{2}\b|\bME[12]\b/);
  });

  it('les cartes procédure sont dans le paquet global', () => {
    const all = new Set(flashcardsData.map((c) => c.id));
    for (const card of flashcardsProcedure) expect(all.has(card.id)).toBe(true);
    const procedureInDeck = flashcardsData.filter((c) => c.domaine === 'Procédure pénale');
    expect(procedureInDeck.length).toBeGreaterThanOrEqual(60);
  });
});

describe('répétition espacée', () => {
  it('SM-2 : know allonge, dontKnow réinitialise à 1 jour', () => {
    const now = new Date('2026-12-19T10:00:00Z');
    const first = computeNextSchedule('know', undefined, now);
    expect(first.intervalDays).toBe(1);
    const second = computeNextSchedule('know', first, now);
    expect(second.intervalDays).toBe(6);
    const third = computeNextSchedule('know', second, now);
    expect(third.intervalDays).toBeGreaterThan(6);
    const reset = computeNextSchedule('dontKnow', third, now);
    expect(reset.intervalDays).toBe(1);
  });

  it('file due : dues d’abord, nouvelles ensuite, pas encore dues en dernier', () => {
    const now = new Date('2026-12-19T10:00:00Z');
    const cards = [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }];
    const schedule = {
      a: { easeFactor: 2.5, intervalDays: 6, nextReviewAt: '2026-12-25T10:00:00Z' },
      b: { easeFactor: 2.5, intervalDays: 1, nextReviewAt: '2026-12-18T10:00:00Z' },
      d: { easeFactor: 2.5, intervalDays: 1, nextReviewAt: '2026-12-17T10:00:00Z' },
    };
    const { due, fresh, later, ordered } = orderByDue(cards, schedule, now);
    expect(due.map((c) => c.id)).toEqual(['d', 'b']);
    expect(fresh.map((c) => c.id)).toEqual(['c']);
    expect(later.map((c) => c.id)).toEqual(['a']);
    expect(ordered.map((c) => c.id)).toEqual(['d', 'b', 'c', 'a']);
  });
});
