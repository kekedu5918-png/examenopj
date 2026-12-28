/** @vitest-environment jsdom */

import { beforeEach, describe, expect, it } from 'vitest';

import {
  readSessionState,
  readSessionVisibleCount,
  writeSessionState,
  writeSessionVisibleCount,
} from './session-pagination';

beforeEach(() => {
  window.sessionStorage.clear();
});

describe('session-pagination — fenêtre conservée au retour arrière', () => {
  it('relit le compte écrit, arrondi au palier et borné au catalogue', () => {
    writeSessionVisibleCount('infractions', 90);
    expect(readSessionVisibleCount('infractions', 30, 168)).toBe(90);
    writeSessionVisibleCount('infractions', 95);
    expect(readSessionVisibleCount('infractions', 30, 168)).toBe(120);
    writeSessionVisibleCount('infractions', 9999);
    expect(readSessionVisibleCount('infractions', 30, 168)).toBe(180);
  });

  it('ignore les valeurs absentes, trop petites ou corrompues', () => {
    expect(readSessionVisibleCount('infractions', 30, 168)).toBeNull();
    writeSessionVisibleCount('infractions', 10);
    expect(readSessionVisibleCount('infractions', 30, 168)).toBeNull();
    window.sessionStorage.setItem('examenopj:pagination:infractions:count', 'abc');
    expect(readSessionVisibleCount('infractions', 30, 168)).toBeNull();
  });

  it('relit un état JSON complet (fenêtre + recherche de /essentiel)', () => {
    writeSessionState('essentiel', { visibleCount: 60, query: 'vol' });
    expect(readSessionState<{ visibleCount: number; query: string }>('essentiel')).toEqual({
      visibleCount: 60,
      query: 'vol',
    });
    window.sessionStorage.setItem('examenopj:pagination:essentiel:state', '{corrompu');
    expect(readSessionState('essentiel')).toBeNull();
  });
});
