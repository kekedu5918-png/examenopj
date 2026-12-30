import { describe, expect, it } from 'vitest';

import {
  ANCRE_INTERVAL_DAYS,
  deriveFicheProgression,
  shouldShowProgression,
  summarizeProgression,
} from './fiche-progression';
import type { ParCoeurSchedule, ParCoeurScheduleEntry } from './par-coeur-queue';

function entry(partial: Partial<ParCoeurScheduleEntry>): ParCoeurScheduleEntry {
  return {
    easeFactor: 2.5,
    intervalDays: 1,
    nextReviewAt: '2027-01-02T08:00:00.000Z',
    ...partial,
  };
}

describe('deriveFicheProgression — preuves différées SM-2 uniquement', () => {
  it('aucune notation Par cœur → jamais ouverte', () => {
    expect(deriveFicheProgression(undefined)).toBe('jamais-ouverte');
  });

  it('premier « Je sais » (intervalle 1 j) → en cours, pas ancrée', () => {
    // Un succès à chaud, le jour même, ne vaut jamais ancrage.
    expect(deriveFicheProgression(entry({ bucket: 'know', intervalDays: 1 }))).toBe('en-cours');
  });

  it('« À revoir » (intervalle 1 j) → en cours', () => {
    expect(deriveFicheProgression(entry({ bucket: 'review', intervalDays: 1 }))).toBe('en-cours');
  });

  it('intervalle 6 j (deux notations réussies à des jours différents) → ancrée', () => {
    expect(deriveFicheProgression(entry({ bucket: 'know', intervalDays: ANCRE_INTERVAL_DAYS }))).toBe(
      'ancree',
    );
    expect(deriveFicheProgression(entry({ bucket: 'review', intervalDays: 15 }))).toBe('ancree');
  });

  it('dernier geste = échec → à re-tester', () => {
    expect(deriveFicheProgression(entry({ bucket: 'dontKnow', intervalDays: 1 }))).toBe('a-retester');
  });

  it('un échec casse un ancrage hérité : le dernier geste fait foi', () => {
    expect(deriveFicheProgression(entry({ bucket: 'dontKnow', intervalDays: 6 }))).toBe('a-retester');
  });

  it('entrée sans bucket (donnée héritée) : l’intervalle tranche', () => {
    expect(deriveFicheProgression(entry({ intervalDays: 3 }))).toBe('en-cours');
    expect(deriveFicheProgression(entry({ intervalDays: 6 }))).toBe('ancree');
  });
});

describe('summarizeProgression — compteur d’ensemble sur le catalogue', () => {
  const ids = ['a', 'b', 'c', 'd', 'e'];
  const schedule: ParCoeurSchedule = {
    a: entry({ bucket: 'know', intervalDays: 6 }),
    b: entry({ bucket: 'review', intervalDays: 1 }),
    c: entry({ bucket: 'dontKnow', intervalDays: 1 }),
    // d et e : jamais ouvertes
  };

  it('compte chaque état sur le catalogue entier', () => {
    expect(summarizeProgression(ids, schedule)).toEqual({
      total: 5,
      worked: 3,
      ancrees: 1,
      enCours: 1,
      aRetester: 1,
      jamaisOuvertes: 2,
    });
  });

  it('planning vide → rien de travaillé', () => {
    const s = summarizeProgression(ids, {});
    expect(s.worked).toBe(0);
    expect(s.jamaisOuvertes).toBe(5);
  });

  it('les ids hors catalogue du planning sont ignorés', () => {
    const s = summarizeProgression(['a'], { ...schedule, zzz: entry({ bucket: 'know', intervalDays: 30 }) });
    expect(s.total).toBe(1);
    expect(s.ancrees).toBe(1);
  });
});

describe('shouldShowProgression — aucun état inventé', () => {
  const withData = summarizeProgression(['a', 'b'], { a: entry({ bucket: 'know', intervalDays: 1 }) });
  const empty = summarizeProgression(['a', 'b'], {});

  it('compte connecté avec des données → affiché', () => {
    expect(shouldShowProgression('account', withData)).toBe(true);
  });

  it('visiteur anonyme → jamais affiché, même avec un résumé', () => {
    expect(shouldShowProgression('visitor', withData)).toBe(false);
  });

  it('compte connecté sans aucune donnée → pas de compteur à zéro', () => {
    expect(shouldShowProgression('account', empty)).toBe(false);
  });

  it('synchronisation en cours ou indisponible → rien', () => {
    expect(shouldShowProgression('pending', withData)).toBe(false);
    expect(shouldShowProgression('unavailable', withData)).toBe(false);
    expect(shouldShowProgression('account', null)).toBe(false);
  });
});
