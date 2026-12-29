import { describe, expect, it } from 'vitest';

import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { toPublicInfractionsCatalog } from '@/utils/public-infractions-catalog';

import {
  buildParCoeurQueue,
  canGradeParCoeur,
  canToggleMastery,
  dueLabel,
  gradeParCoeur,
  infractionIdFromParCoeurCardId,
  mergeParCoeurSchedules,
  parCoeurCardId,
  type ParCoeurSchedule,
  parseParCoeurLocalPayload,
  pinFocusedFirst,
  sanitizeParCoeurSchedule,
  seededRandom,
} from './par-coeur-queue';

const now = new Date('2026-12-20T10:00:00');

function entry(nextReviewAt: string, extra: Partial<ParCoeurSchedule[string]> = {}) {
  return { easeFactor: 2.5, intervalDays: 1, nextReviewAt, ...extra };
}

describe('lien profond Par cœur (direction A, 2026-12-29)', () => {
  const rows = [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }];

  it('épingle la fiche ciblée en tête, sans changer l’ordre du reste', () => {
    expect(pinFocusedFirst(rows, 'c').map((r) => r.id)).toEqual(['c', 'a', 'b', 'd']);
  });

  it('fiche déjà en tête, id inconnu ou absent : file inchangée', () => {
    expect(pinFocusedFirst(rows, 'a').map((r) => r.id)).toEqual(['a', 'b', 'c', 'd']);
    expect(pinFocusedFirst(rows, 'inconnu').map((r) => r.id)).toEqual(['a', 'b', 'c', 'd']);
    expect(pinFocusedFirst(rows, null).map((r) => r.id)).toEqual(['a', 'b', 'c', 'd']);
    expect(pinFocusedFirst(rows, undefined).map((r) => r.id)).toEqual(['a', 'b', 'c', 'd']);
  });

  it('ne mute pas la file d’origine', () => {
    const before = [...rows];
    pinFocusedFirst(rows, 'd');
    expect(rows).toEqual(before);
  });
});

describe('SM-2 Par cœur (même scheduler que les flashcards)', () => {
  it('know allonge 1 j puis 6 j puis davantage, dontKnow réinitialise à 1 j', () => {
    const first = gradeParCoeur('know', undefined, now);
    expect(first.intervalDays).toBe(1);
    expect(first.bucket).toBe('know');
    expect(first.updatedAt).toBe(now.toISOString());
    const second = gradeParCoeur('know', first, now);
    expect(second.intervalDays).toBe(6);
    const third = gradeParCoeur('know', second, now);
    expect(third.intervalDays).toBeGreaterThan(6);
    const reset = gradeParCoeur('dontKnow', third, now);
    expect(reset.intervalDays).toBe(1);
    expect(reset.easeFactor).toBeLessThan(third.easeFactor);
  });

  it('hésitant (review) programme aussi une échéance réelle', () => {
    const hesitant = gradeParCoeur('review', undefined, now);
    expect(hesitant.intervalDays).toBe(1);
    expect(new Date(hesitant.nextReviewAt).getTime()).toBeGreaterThan(now.getTime());
  });
});

describe('file à revoir Par cœur', () => {
  const rows = [
    { id: 'secours-1', priorite: 'secours' as const },
    { id: 'core-1', priorite: 'core' as const },
    { id: 'freq-1', priorite: 'freq' as const },
    { id: 'core-2', priorite: 'core' as const },
    { id: 'due-recent', priorite: 'secours' as const },
    { id: 'due-old', priorite: 'freq' as const },
    { id: 'later', priorite: 'core' as const },
    { id: 'freq-2', priorite: 'freq' as const },
    { id: 'secours-2', priorite: 'secours' as const },
  ];
  const schedule: ParCoeurSchedule = {
    'due-recent': entry('2026-12-19T10:00:00'),
    'due-old': entry('2026-12-15T10:00:00'),
    later: entry('2026-12-27T10:00:00'),
  };

  it('dues d’abord (plus en retard d’abord), nouvelles par priorité, programmées en dernier', () => {
    const queue = buildParCoeurQueue(rows, schedule, { now, random: seededRandom(42) });
    expect(queue.due.map((r) => r.id)).toEqual(['due-old', 'due-recent']);
    expect(queue.later.map((r) => r.id)).toEqual(['later']);
    // Nouvelles : incontournables, puis forte chance, puis à connaître.
    expect(queue.fresh.map((r) => r.priorite)).toEqual([
      'core',
      'core',
      'freq',
      'freq',
      'secours',
      'secours',
    ]);
    expect(queue.ordered.map((r) => r.id)).toEqual([
      ...queue.due.map((r) => r.id),
      ...queue.fresh.map((r) => r.id),
      'later',
    ]);
    // Aucune fiche perdue ni dupliquée.
    expect(new Set(queue.ordered.map((r) => r.id)).size).toBe(rows.length);
  });

  it('mélange réel dans chaque niveau : deux graines, deux ordres, mêmes niveaux', () => {
    const many = Array.from({ length: 30 }, (_, i) => ({
      id: `core-${i}`,
      priorite: 'core' as const,
    }));
    const a = buildParCoeurQueue(many, {}, { now, random: seededRandom(1) }).ordered.map((r) => r.id);
    const b = buildParCoeurQueue(many, {}, { now, random: seededRandom(2) }).ordered.map((r) => r.id);
    expect(a).not.toEqual(b);
    expect([...a].sort()).toEqual([...b].sort());
    // Même graine : ordre stable pendant la session.
    expect(buildParCoeurQueue(many, {}, { now, random: seededRandom(1) }).ordered.map((r) => r.id)).toEqual(a);
  });

  it('sur le catalogue public réel : dues devant, aucun code de support ajouté', () => {
    const catalog = toPublicInfractionsCatalog(getInfractionsCatalog());
    const firstCore = catalog.find((i) => i.priorite === 'core')!;
    const queue = buildParCoeurQueue(
      catalog,
      { [firstCore.id]: entry('2026-12-10T10:00:00') },
      { now, random: seededRandom(7) },
    );
    expect(queue.ordered).toHaveLength(catalog.length);
    expect(queue.ordered[0]!.id).toBe(firstCore.id);
    const freshPriorities = queue.fresh.map((r) => r.priorite ?? 'secours');
    const rank = { core: 0, freq: 1, secours: 2 } as const;
    for (let i = 1; i < freshPriorities.length; i += 1) {
      expect(rank[freshPriorities[i]!]).toBeGreaterThanOrEqual(rank[freshPriorities[i - 1]!]);
    }
    expect(JSON.stringify(queue.ordered.map((r) => r.id))).not.toMatch(/fascicule/i);
  });
});

describe('révélation par segments et maîtrise', () => {
  it('notation impossible avant révélation complète, en lecture, ou sans segment', () => {
    expect(canGradeParCoeur({ totalSegments: 4, revealedSegments: 3, autoTest: true })).toBe(false);
    expect(canGradeParCoeur({ totalSegments: 4, revealedSegments: 4, autoTest: true })).toBe(true);
    expect(canGradeParCoeur({ totalSegments: 4, revealedSegments: 4, autoTest: false })).toBe(false);
    expect(canGradeParCoeur({ totalSegments: 0, revealedSegments: 0, autoTest: true })).toBe(false);
  });

  it('maîtrise verrouillée avant révélation complète, retrait toujours possible', () => {
    expect(
      canToggleMastery({ mastered: false, totalSegments: 2, revealedSegments: 1, autoTest: true }),
    ).toBe(false);
    expect(
      canToggleMastery({ mastered: false, totalSegments: 2, revealedSegments: 2, autoTest: false }),
    ).toBe(false);
    expect(
      canToggleMastery({ mastered: false, totalSegments: 2, revealedSegments: 2, autoTest: true }),
    ).toBe(true);
    expect(
      canToggleMastery({ mastered: true, totalSegments: 2, revealedSegments: 0, autoTest: true }),
    ).toBe(true);
  });
});

describe('échéances et persistance honnête', () => {
  it('libellés d’échéance en jours calendaires', () => {
    expect(dueLabel(undefined, now)).toBe('Nouvelle');
    expect(dueLabel(entry('2026-12-17T10:00:00'), now)).toBe('À revoir · en retard de 3 j');
    expect(dueLabel(entry('2026-12-20T23:00:00'), now)).toBe('À revoir aujourd’hui');
    expect(dueLabel(entry('2026-12-21T08:00:00'), now)).toBe('Prévue demain');
    expect(dueLabel(entry('2026-12-26T08:00:00'), now)).toBe('Prévue dans 6 j');
  });

  it('fusion : la notation la plus récente gagne, pas l’échéance la plus lointaine', () => {
    const account = {
      a: entry('2027-01-10T10:00:00', { updatedAt: '2026-12-01T10:00:00', bucket: 'know' as const }),
    };
    const local = {
      a: entry('2026-12-21T10:00:00', { updatedAt: '2026-12-20T10:00:00', bucket: 'dontKnow' as const }),
    };
    expect(mergeParCoeurSchedules(account, local).a!.bucket).toBe('dontKnow');
    expect(mergeParCoeurSchedules(local, account).a!.bucket).toBe('dontKnow');
  });

  it('sanitize rejette les entrées invalides et les ids hors catalogue', () => {
    const cleaned = sanitizeParCoeurSchedule(
      {
        ok: entry('2026-12-21T10:00:00'),
        junk: { easeFactor: 'x', intervalDays: -1, nextReviewAt: 'jamais' },
        unknown: entry('2026-12-21T10:00:00'),
      },
      new Set(['ok', 'junk']),
    );
    expect(Object.keys(cleaned)).toEqual(['ok']);
    expect(sanitizeParCoeurSchedule('pas un objet')).toEqual({});
    expect(parseParCoeurLocalPayload('{cassé')).toEqual({ v: 1, ownerId: null, schedule: {} });
  });

  it('clé serveur préfixée, aller-retour exact, sans libellé de support', () => {
    expect(parCoeurCardId('abc')).toBe('par-coeur:abc');
    expect(infractionIdFromParCoeurCardId('par-coeur:abc')).toBe('abc');
    expect(infractionIdFromParCoeurCardId('autre:abc')).toBeNull();
    expect(parCoeurCardId('abc')).not.toMatch(/fascicule/i);
  });
});
