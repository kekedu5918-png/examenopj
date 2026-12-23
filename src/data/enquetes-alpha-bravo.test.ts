import { describe, expect, it } from 'vitest';

import { ENQUETES_ALPHA_BRAVO } from '@/data/enquetes-alpha-bravo';
import { ENQUETES } from '@/data/enquetes-data';
import { ENQUETES_PREMIUM } from '@/data/enquetes-premium';

describe('enquêtes Alpha et Bravo — couche pédagogique (lot cap-9 n°3)', () => {
  it('Alpha et Bravo atteignent le gabarit des enquêtes complètes', () => {
    for (const id of ['alpha', 'bravo']) {
      const e = ENQUETES_ALPHA_BRAVO[id];
      expect(e, id).toBeDefined();
      expect(e.id).toBe(id);
      expect(e.scenario.length, id).toBeGreaterThanOrEqual(3);
      expect(e.faitsCles.length, id).toBeGreaterThanOrEqual(5);
      expect(e.actes.length, id).toBeGreaterThanOrEqual(8);
      expect(e.documentsAttendus.length, id).toBeGreaterThanOrEqual(6);
      expect(e.piegesNullites.length, id).toBeGreaterThanOrEqual(4);
      expect(e.corrige.length, id).toBeGreaterThanOrEqual(5);
      for (const acte of e.actes) {
        expect(acte.titre.trim().length, id).toBeGreaterThan(0);
        expect(acte.base.trim().length, id).toBeGreaterThan(0);
        expect(acte.pvAttendu.trim().length, id).toBeGreaterThan(0);
        expect(acte.piege.trim().length, id).toBeGreaterThan(0);
      }
    }
  });

  it('les dix enquêtes du catalogue ont désormais une couche complète', () => {
    expect(ENQUETES).toHaveLength(10);
    for (const meta of ENQUETES) {
      expect(ENQUETES_PREMIUM[meta.id], meta.id).toBeDefined();
    }
  });

  it('aucun attendu ne repose sur le cartouche 4 Bravo en brouillon, aucun code de fascicule visible', () => {
    const visible = JSON.stringify(ENQUETES_ALPHA_BRAVO);
    expect(visible).not.toContain('JJ/MM/AA');
    expect(visible).not.toMatch(/\bF\d{2}\b|\bME[12]\b/);
    expect(visible.toLowerCase()).not.toContain('fascicule');
  });

  it('les qualifications portées sont celles des rapports des deux dossiers', () => {
    expect(ENQUETES_ALPHA_BRAVO.alpha.faitsCles.join('\n')).toContain('311-4 6°');
    expect(ENQUETES_ALPHA_BRAVO.bravo.faitsCles.join('\n')).toContain('222-13');
    expect(ENQUETES_ALPHA_BRAVO.bravo.corrige.join('\n')).toContain('76 C.P.P.');
  });
});
