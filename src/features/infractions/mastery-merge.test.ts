import { describe, expect, it } from 'vitest';

import { planMasteryMerge, sanitizeLocalMasteryIds } from '@/features/infractions/mastery-merge';

const catalog = new Set(['f01-p1-r0', 'f01-p1-r1', 'f02-r3']);

describe('fusion progression maîtrise', () => {
  it('nettoie les ids locaux : types, doublons, ids hors catalogue', () => {
    expect(sanitizeLocalMasteryIds(['f01-p1-r0', 'f01-p1-r0', 42, 'inconnu', null], catalog)).toEqual([
      'f01-p1-r0',
    ]);
    expect(sanitizeLocalMasteryIds('pas-un-tableau', catalog)).toEqual([]);
    expect(sanitizeLocalMasteryIds(undefined, catalog)).toEqual([]);
  });

  it('insère les ids locaux absents du serveur, sans écraser les présents', () => {
    const { toInsert, effectiveIds } = planMasteryMerge(
      [{ infraction_id: 'f01-p1-r0', mastered: true }],
      ['f01-p1-r0', 'f01-p1-r1'],
    );
    expect(toInsert).toEqual(['f01-p1-r1']);
    expect(new Set(effectiveIds)).toEqual(new Set(['f01-p1-r0', 'f01-p1-r1']));
  });

  it('une tombe mastered=false exclut l’id même si le local le contient encore', () => {
    const { toInsert, effectiveIds } = planMasteryMerge(
      [
        { infraction_id: 'f01-p1-r0', mastered: false },
        { infraction_id: 'f02-r3', mastered: true },
      ],
      ['f01-p1-r0'],
    );
    expect(toInsert).toEqual([]);
    expect(effectiveIds).toEqual(['f02-r3']);
  });

  it('compte vide + local vide = aucun effectif', () => {
    expect(planMasteryMerge([], [])).toEqual({ toInsert: [], effectiveIds: [] });
  });
});
