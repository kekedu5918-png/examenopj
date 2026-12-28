import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  COPIE_COMPLETE_E2,
  COPIES_CALIBRATION_E1,
  COPIES_CALIBRATION_E2,
} from '@/data/methodo/copies-calibration';
import { TOUS_MICRO } from '@/data/methodo/exercices-micro';
import { EXERCICES_PARTIELS } from '@/data/methodo/exercices-partiels';
import { FAMILLES_ERREURS } from '@/data/methodo/methodo-types';
import { BANQUE_QUESTIONS, GRILLE_ORAL, SUJETS_ORAL } from '@/data/methodo/oral-entrainement';
import { ECHEANCES_PLAN, genererSemaine, phasePourEcheance,PLAFONDS } from '@/data/methodo/plan-vacations';

const sum = (xs: { points: number }[]) => xs.reduce((n, x) => n + x.points, 0);

describe('lot méthodologie 3 — exercices gradués', () => {
  it('stock : 30 micro-exercices et 12 partiels, ids uniques', () => {
    expect(TOUS_MICRO).toHaveLength(30);
    expect(EXERCICES_PARTIELS).toHaveLength(12);
    const ids = [...TOUS_MICRO, ...EXERCICES_PARTIELS].map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('chaque exercice : durée cohérente avec son niveau, grille courte sur 20', () => {
    for (const e of TOUS_MICRO) {
      expect(e.dureeMinutes, e.id).toBeGreaterThanOrEqual(5);
      expect(e.dureeMinutes, e.id).toBeLessThanOrEqual(15);
      expect(sum(e.grille), e.id).toBe(20);
      expect(e.corrige.length, e.id).toBeGreaterThanOrEqual(2);
      expect(e.consigne.length, e.id).toBeGreaterThan(40);
    }
    for (const e of EXERCICES_PARTIELS) {
      expect(e.dureeMinutes, e.id).toBeGreaterThanOrEqual(30);
      expect(e.dureeMinutes, e.id).toBeLessThanOrEqual(60);
      expect(sum(e.grille), e.id).toBe(20);
    }
  });

  it('toutes les familles d’erreurs du catalogue sont entraînées par au moins un micro-exercice', () => {
    const covered = new Set(TOUS_MICRO.flatMap((e) => e.familles));
    for (const f of FAMILLES_ERREURS) expect(covered.has(f), f).toBe(true);
  });

  it('les formats imposés sont présents (6 lignes, cartouche, code vierge, chapeau oral)', () => {
    const titres = TOUS_MICRO.map((e) => e.titre + e.id).join(' ');
    for (const needle of ['cartouche', 'code-vierge', 'chapeau', 'delai-gav', 'statuer-trois-personnes', 'qualifier']) {
      expect(titres).toContain(needle);
    }
  });
});

describe('lot méthodologie 4 — copies de calibration', () => {
  it('même sujet, trois niveaux, épreuves 1 et 2', () => {
    for (const copies of [COPIES_CALIBRATION_E1, COPIES_CALIBRATION_E2]) {
      expect(copies.map((c) => c.niveau).sort()).toEqual(['bonne', 'faible', 'moyenne']);
      expect(new Set(copies.map((c) => c.sujetId)).size).toBe(1);
      const notes = Object.fromEntries(copies.map((c) => [c.niveau, c.noteIndicative]));
      expect(notes.faible).toBeGreaterThanOrEqual(7);
      expect(notes.faible).toBeLessThanOrEqual(8);
      expect(notes.moyenne).toBeGreaterThanOrEqual(10.5);
      expect(notes.moyenne).toBeLessThanOrEqual(11.5);
      expect(notes.bonne).toBeGreaterThanOrEqual(14);
      expect(notes.bonne).toBeLessThanOrEqual(15);
    }
  });

  it('note justifiée critère par critère : la notation somme exactement à la note indicative', () => {
    for (const c of [...COPIES_CALIBRATION_E1, ...COPIES_CALIBRATION_E2]) {
      expect(sum(c.notation), c.id).toBe(c.noteIndicative);
      expect(c.annotations.length, c.id).toBeGreaterThanOrEqual(3);
      for (const a of c.annotations) expect(FAMILLES_ERREURS).toContain(a.famille);
    }
    expect(sum(COPIE_COMPLETE_E2.notation)).toBe(COPIE_COMPLETE_E2.noteIndicative);
  });

  it('copie épreuve 2 complète : articulation + PV + rapport, volume réel', () => {
    expect(COPIE_COMPLETE_E2.articulation.length).toBeGreaterThanOrEqual(12);
    expect(COPIE_COMPLETE_E2.pvRedige.paragraphes.length).toBeGreaterThanOrEqual(5);
    expect(COPIE_COMPLETE_E2.rapport.paragraphes.length).toBeGreaterThanOrEqual(5);
  });
});

describe('lot méthodologie 5 — plan vacations et oral', () => {
  it('périodisation selon la distance à l’échéance', () => {
    expect(phasePourEcheance(200)).toBe('lointaine');
    expect(phasePourEcheance(90)).toBe('intermediaire');
    expect(phasePourEcheance(40)).toBe('proche');
    // Chantier « date et phase unifiées » (2026-12-28) : l'affûtage
    // (« aucune notion nouvelle ») ne commence qu'à J-7, dans la même
    // fenêtre que la phase Simulations de la mission. À J-10, le plan
    // reste en intensité « proche » (notions nouvelles autorisées),
    // cohérent avec la mission en phase Consolider.
    expect(phasePourEcheance(10)).toBe('proche');
    expect(phasePourEcheance(8)).toBe('proche');
    expect(phasePourEcheance(7)).toBe('affutage');
    expect(phasePourEcheance(0)).toBe('affutage');
  });

  it('charge hebdomadaire plafonnée et affichée, formats selon le jour', () => {
    for (const cycle of ['jour-repos', 'nuit', 'administratif'] as const) {
      for (const phase of ['lointaine', 'intermediaire', 'proche', 'affutage'] as const) {
        const s = genererSemaine(cycle, phase);
        expect(s.chargeTotaleMinutes, `${cycle}/${phase}`).toBeLessThanOrEqual(PLAFONDS[phase]);
        expect(s.plafondMinutes).toBe(PLAFONDS[phase]);
        for (const session of s.sessions.filter((x) => x.type === 'vacation')) {
          expect(session.dureeMinutes, `${cycle}/${phase}`).toBeLessThanOrEqual(15);
        }
        expect(s.sessions.some((x) => x.format === 'oral')).toBe(true);
        expect(s.sessions.some((x) => x.format === 'revue')).toBe(true);
      }
    }
  });

  it('juin 2027 : aucun jour inventé, hypothèse étiquetée', () => {
    const juin = ECHEANCES_PLAN.find((e) => e.id === 'juin-2027');
    expect(juin?.label).toContain('jour à confirmer');
    expect(juin?.detail).toContain('hypothèse');
    expect(juin?.detail).not.toMatch(/\d{1,2} juin/);
  });

  it('oral : sujets, grille sur 20, banque de questions par famille', () => {
    expect(SUJETS_ORAL.length).toBeGreaterThanOrEqual(6);
    expect(sum(GRILLE_ORAL)).toBe(20);
    expect(BANQUE_QUESTIONS.length).toBeGreaterThanOrEqual(12);
    const familles = new Set(BANQUE_QUESTIONS.map((q) => q.famille));
    for (const f of ['cadre', 'droits', 'delais', 'qualifications-voisines', 'avis', 'scelles', 'statuts', 'oral'] as const) {
      expect(familles.has(f), f).toBe(true);
    }
  });
});

describe('verrouillage contenu du lot', () => {
  const files = [
    'src/data/methodo/exercices-micro.ts',
    'src/data/methodo/exercices-partiels.ts',
    'src/data/methodo/copies-calibration.ts',
    'src/data/methodo/plan-vacations.ts',
    'src/data/methodo/oral-entrainement.ts',
  ];
  it('données protégées par server-only', () => {
    for (const f of files) {
      expect(readFileSync(path.join(process.cwd(), f), 'utf8'), f).toContain("import 'server-only'");
    }
  });
  it('aucun code de fascicule, aucun nom de cours, aucune republication', () => {
    for (const f of files) {
      const src = readFileSync(path.join(process.cwd(), f), 'utf8');
      expect(src, f).not.toMatch(/fascicule/i);
      expect(src, f).not.toMatch(/FELDMAN|TAUTE|CHARLY/);
      expect(src, f).not.toMatch(/\bF(0[1-9]|1[0-8])\b/);
    }
  });
});
