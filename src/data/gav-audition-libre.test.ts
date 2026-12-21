import { describe, expect, it } from 'vitest';

import {
  GAV_AUTOTEST,
  GAV_DROITS,
  GAV_DUREES,
  GAV_MINEURS,
  GAV_OBJECTIFS_62_2,
  GAV_PIEGES,
} from '@/data/gav-audition-libre';

const blob = JSON.stringify({
  GAV_AUTOTEST,
  GAV_DROITS,
  GAV_DUREES,
  GAV_MINEURS,
  GAV_OBJECTIFS_62_2,
  GAV_PIEGES,
});

describe('synthèse garde à vue / audition libre', () => {
  it('vise les 6 objectifs 62-2, un seul suffit', () => {
    expect(GAV_OBJECTIFS_62_2).toHaveLength(6);
  });

  it('avocat sans délai, carence 2 h, jamais informé sous 3 heures', () => {
    expect(blob).toContain('sans délai');
    expect(blob).toContain('2 h');
    expect(blob).not.toContain('informé sous 3');
    expect(blob).not.toContain('informe sous 3');
  });

  it('seuils de prolongation : 1 an droit commun, 5 ans mineur 13-16', () => {
    expect(blob).toContain('≥ 1 an');
    expect(blob).toContain('≥ 5 ans');
    expect(blob).not.toContain('pas de prolongation possible');
  });

  it('plafonds par régime 48 / 96 / 120 / 144 h', () => {
    for (const plafond of ['48 h', '96 h', '120 h', '144 h']) {
      expect(blob).toContain(plafond);
    }
  });

  it('chaque droit porte délai, autorité et sanction', () => {
    expect(GAV_DROITS.length).toBeGreaterThanOrEqual(8);
    for (const droit of GAV_DROITS) {
      expect(droit.delai.length).toBeGreaterThan(0);
      expect(droit.autorite.length).toBeGreaterThan(0);
      expect(droit.sanction.length).toBeGreaterThan(0);
    }
  });

  it('auto-test sans code de page dans le payload, ids uniques', () => {
    const ids = GAV_AUTOTEST.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const item of GAV_AUTOTEST) {
      expect(item.reponse.length).toBeGreaterThan(10);
      expect(JSON.stringify(item)).not.toMatch(/fascicule|\bME[12]\b|\bp\. \d/i);
    }
  });
});
