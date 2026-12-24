import { describe, expect, it } from 'vitest';

import {
  examPhaseFromSignedDays,
  getExamPhase,
  getExamPhaseForParisDay,
  getSignedDaysUntilExam,
} from './exam-phase';

/** Session datée : épreuve le 8 janvier 2027 (constante globale du site). */
const EXAM_DATE = new Date('2027-01-08T08:00:00+01:00');

/** Midi UTC : même jour calendaire Europe/Paris que la date ISO donnée. */
const day = (isoDay: string) => new Date(`${isoDay}T12:00:00Z`);

describe('getExamPhase — bascule calendaire V1 (épreuve du 8 janvier 2027)', () => {
  it('J-8 (31 décembre 2026) : consolider', () => {
    expect(getExamPhase(day('2026-12-31'), EXAM_DATE)).toBe('consolider');
    expect(getSignedDaysUntilExam(day('2026-12-31'), EXAM_DATE)).toBe(8);
  });

  it('J-7 (1er janvier 2027) : bascule en simulations, borne incluse', () => {
    expect(getExamPhase(day('2027-01-01'), EXAM_DATE)).toBe('simulations');
    expect(getSignedDaysUntilExam(day('2027-01-01'), EXAM_DATE)).toBe(7);
  });

  it('J-0 (8 janvier 2027, jour de l’épreuve) : simulations', () => {
    expect(getExamPhase(day('2027-01-08'), EXAM_DATE)).toBe('simulations');
    expect(getSignedDaysUntilExam(day('2027-01-08'), EXAM_DATE)).toBe(0);
  });

  it('J+1 (9 janvier 2027) : aucune phase — l’écart signé est négatif, pas plafonné à 0', () => {
    expect(getSignedDaysUntilExam(day('2027-01-09'), EXAM_DATE)).toBe(-1);
    expect(getExamPhase(day('2027-01-09'), EXAM_DATE)).toBeNull();
  });

  it('date absente : aucune phase', () => {
    expect(getExamPhase(day('2027-01-05'), null)).toBeNull();
    expect(getSignedDaysUntilExam(day('2027-01-05'), null)).toBeNull();
  });

  it('session de juin 2027 non datée (pas de jour précis) : aucune phase, même en juin', () => {
    // La session de juin n'a pas de date : on lui passe `null`, jamais un
    // jour inventé — la phase de janvier ne doit pas fuiter sur juin.
    expect(getExamPhase(day('2027-06-15'), null)).toBeNull();
    expect(getExamPhaseForParisDay('2027-06-15', null)).toBeNull();
  });

  it('loin avant l’épreuve : consolider', () => {
    expect(getExamPhase(day('2026-12-20'), EXAM_DATE)).toBe('consolider');
  });

  it('examPhaseFromSignedDays : bornes exactes', () => {
    expect(examPhaseFromSignedDays(8)).toBe('consolider');
    expect(examPhaseFromSignedDays(7)).toBe('simulations');
    expect(examPhaseFromSignedDays(0)).toBe('simulations');
    expect(examPhaseFromSignedDays(-1)).toBeNull();
    expect(examPhaseFromSignedDays(null)).toBeNull();
  });

  it('variante jour Paris : mêmes bornes depuis le ParisDayId de la mission', () => {
    expect(getExamPhaseForParisDay('2026-12-31', EXAM_DATE)).toBe('consolider');
    expect(getExamPhaseForParisDay('2027-01-01', EXAM_DATE)).toBe('simulations');
    expect(getExamPhaseForParisDay('2027-01-08', EXAM_DATE)).toBe('simulations');
    expect(getExamPhaseForParisDay('2027-01-09', EXAM_DATE)).toBeNull();
  });
});
