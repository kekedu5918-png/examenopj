import { describe, expect, it } from 'vitest';

import {
  EXAM_SESSION_STORAGE_KEY,
  examSessionTargetPhrase,
  parseExamSessionChoice,
  resolveExamSession,
  serializeExamSessionChoice,
} from './exam-session';

/** Midi UTC : même jour calendaire Europe/Paris que la date ISO donnée. */
const day = (isoDay: string) => new Date(`${isoDay}T12:00:00Z`);

describe('resolveExamSession — choix explicite', () => {
  it('janvier explicite : date officielle du 8 janvier 2027, pas une ancre', () => {
    const resolved = resolveExamSession('janvier-2027', day('2026-12-24'));
    expect(resolved.id).toBe('janvier-2027');
    expect(resolved.isExplicitChoice).toBe(true);
    expect(resolved.isPlanningAnchor).toBe(false);
    expect(resolved.effectiveDate.toISOString()).toBe(
      new Date('2027-01-08T08:00:00+01:00').toISOString(),
    );
    expect(resolved.session.effectiveParisDay).toBe('2027-01-08');
  });

  it('juin explicite : ancre de planification du 1er juin 2027, drapeau levé', () => {
    const resolved = resolveExamSession('juin-2027', day('2026-12-24'));
    expect(resolved.id).toBe('juin-2027');
    expect(resolved.isExplicitChoice).toBe(true);
    expect(resolved.isPlanningAnchor).toBe(true);
    expect(resolved.session.kind).toBe('planning-anchor');
    expect(resolved.session.effectiveParisDay).toBe('2027-06-01');
    // Le libellé ne présente jamais le 1er juin comme date officielle.
    expect(resolved.session.optionLabel).toContain('jour officiel non communiqué');
    expect(examSessionTargetPhrase('juin-2027')).toContain('repère de planification');
    expect(examSessionTargetPhrase('juin-2027')).toContain('jour officiel non communiqué');
  });

  it('janvier : libellé de phase historique exact', () => {
    expect(examSessionTargetPhrase('janvier-2027')).toBe('l’épreuve du 8 janvier');
  });
});

describe('resolveExamSession — défaut (aucun choix)', () => {
  it('le 24 décembre 2026 : janvier 2027, session la plus proche', () => {
    const resolved = resolveExamSession(null, day('2026-12-24'));
    expect(resolved.id).toBe('janvier-2027');
    expect(resolved.isExplicitChoice).toBe(false);
    expect(resolved.isPlanningAnchor).toBe(false);
  });

  it('le jour de l’épreuve de janvier : janvier (non passée)', () => {
    expect(resolveExamSession(null, day('2027-01-08')).id).toBe('janvier-2027');
  });

  it('entre le 9 janvier et juin 2027 : juin (ancre)', () => {
    for (const d of ['2027-01-09', '2027-03-15', '2027-05-31', '2027-06-01']) {
      const resolved = resolveExamSession(null, day(d));
      expect(resolved.id).toBe('juin-2027');
      expect(resolved.isPlanningAnchor).toBe(true);
      expect(resolved.isExplicitChoice).toBe(false);
    }
  });

  it('après juin 2027 : repli sur janvier 2027 (la phase retombera à null)', () => {
    const resolved = resolveExamSession(null, day('2027-06-02'));
    expect(resolved.id).toBe('janvier-2027');
    expect(resolved.isExplicitChoice).toBe(false);
  });
});

describe('parse / serialize du choix stocké', () => {
  it('clé localStorage stable', () => {
    expect(EXAM_SESSION_STORAGE_KEY).toBe('examenopj:exam-session-v1');
  });

  it('valeurs valides aller-retour', () => {
    for (const id of ['janvier-2027', 'juin-2027'] as const) {
      expect(parseExamSessionChoice(serializeExamSessionChoice(id))).toBe(id);
    }
  });

  it('valeur stockée invalide → null (donc résolution par défaut)', () => {
    for (const raw of [null, undefined, '', 'janvier', '2027-01-08', 'JUIN-2027', '{}']) {
      expect(parseExamSessionChoice(raw)).toBeNull();
    }
    // Et le défaut s'applique ensuite normalement.
    expect(resolveExamSession(parseExamSessionChoice('nimporte-quoi'), day('2026-12-24')).id).toBe(
      'janvier-2027',
    );
  });
});
