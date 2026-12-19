import { describe, expect, it } from 'vitest';

import { ENQUETES } from '@/data/enquetes-data';
import { ENQUETES_PREMIUM } from '@/data/enquetes-premium';
import { EXAMEN_BLANC_SUJETS } from '@/data/examen-blanc';

const PEDAGO_IDS = ['charlie', 'delta', 'echo', 'foxtrot', 'golf', 'india', 'accident', 'patrimoniale'];

describe('enquêtes Premium complètes', () => {
  it('les 8 anciennes coquilles sont remplies, scénario, actes, corrigé', () => {
    for (const id of PEDAGO_IDS) {
      const e = ENQUETES_PREMIUM[id];
      expect(e, id).toBeDefined();
      expect(e.id).toBe(id);
      expect(e.scenario.length, id).toBeGreaterThanOrEqual(3);
      expect(e.faitsCles.length, id).toBeGreaterThanOrEqual(5);
      expect(e.actes.length, id).toBeGreaterThanOrEqual(8);
      expect(e.documentsAttendus.length, id).toBeGreaterThanOrEqual(6);
      expect(e.piegesNullites.length, id).toBeGreaterThanOrEqual(4);
      expect(e.corrige.length, id).toBeGreaterThanOrEqual(5);
      for (const acte of e.actes) {
        expect(acte.titre.trim().length).toBeGreaterThan(0);
        expect(acte.base.trim().length).toBeGreaterThan(0);
        expect(acte.pvAttendu.trim().length).toBeGreaterThan(0);
        expect(acte.piege.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('toutes les enquêtes Premium du catalogue ont un contenu complet ou des documents', () => {
    for (const meta of ENQUETES.filter((e) => e.premium)) {
      const complete = ENQUETES_PREMIUM[meta.id];
      expect(complete || meta.documents.length > 0, meta.id).toBeTruthy();
    }
    expect(ENQUETES.filter((e) => e.premium)).toHaveLength(9);
    expect(ENQUETES.find((e) => e.id === 'alpha')?.premium).toBe(false);
  });

  it('aucun code de fascicule visible dans les enquêtes complètes', () => {
    const visible = JSON.stringify(ENQUETES_PREMIUM);
    expect(visible).not.toMatch(/\bF\d{2}\b|\bME[12]\b/);
    expect(visible.toLowerCase()).not.toContain('fascicule');
  });
});

describe('examen blanc', () => {
  it('trois sujets au format des épreuves, durées et coefficients exacts', () => {
    expect(EXAMEN_BLANC_SUJETS).toHaveLength(3);
    const [ecrit1, ecrit2, oral] = EXAMEN_BLANC_SUJETS;
    expect(ecrit1.dureeMinutes).toBe(180);
    expect(ecrit1.coefficient).toBe(2);
    expect(ecrit2.dureeMinutes).toBe(240);
    expect(ecrit2.coefficient).toBe(3);
    expect(oral.dureeMinutes).toBe(40);
    expect(oral.coefficient).toBe(1);
  });

  it('chaque sujet a consignes, sujet, grille sur 20, corrigé, auto-évaluation', () => {
    for (const s of EXAMEN_BLANC_SUJETS) {
      expect(s.consignes.length, s.id).toBeGreaterThanOrEqual(3);
      expect(s.sujet.length, s.id).toBeGreaterThanOrEqual(2);
      expect(s.grille.reduce((sum, g) => sum + g.points, 0), s.id).toBe(20);
      expect(s.corrige.length, s.id).toBeGreaterThanOrEqual(2);
      expect(s.autoEvaluation.length, s.id).toBeGreaterThanOrEqual(6);
    }
  });

  it('sujets présentés honnêtement, aucun code de fascicule visible', () => {
    const visible = JSON.stringify(EXAMEN_BLANC_SUJETS);
    expect(visible).not.toMatch(/\bF\d{2}\b|\bME[12]\b/);
    expect(visible.toLowerCase()).not.toContain('fascicule');
    expect(visible.toLowerCase()).toContain('entraînement');
  });
});
