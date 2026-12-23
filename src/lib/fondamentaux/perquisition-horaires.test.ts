import matter from 'gray-matter';
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { parseFicheFrontmatterV3 } from './fiche-frontmatter-v3';

const COURS = path.join(process.cwd(), 'content/cours');

/**
 * Arbitrage nuit (cours des cadres d'enquête, version 01/12/2025) :
 * heures légales 6 h – 21 h au début, trois cadres ; art. 59-1 limité à la
 * flagrance de crime contre les personnes hors criminalité organisée ;
 * art. 706-89 (flagrance), 706-90 (préliminaire hors habitation),
 * 706-91 (commission rogatoire) en criminalité organisée ; régimes spéciaux
 * stupéfiants (706-28, hors habitation) et proxénétisme (706-35, lieux publics).
 */
describe('Perquisition — colonne horaires et tableau nuit', () => {
  const raw = fs.readFileSync(path.join(COURS, 'perquisition.md'), 'utf8');
  const { data } = matter(raw);
  const parsed = parseFicheFrontmatterV3(data);

  it('le tableau de synthèse porte une colonne Horaires pour les trois cadres', () => {
    expect(parsed.success).toBe(true);
    if (!parsed.success || parsed.data.schemaMemo.type !== 'tableau') return;
    const rows = parsed.data.schemaMemo.rows;
    expect(rows.map((r) => r.Cadre)).toEqual(['Flagrance', 'Préliminaire', 'Instruction']);
    for (const row of rows) {
      expect(row.Horaires).toContain('6 h');
      expect(row.Horaires).toContain('21 h');
    }
  });

  it('le point clé ne généralise plus l’art. 59-1 à toute perquisition de nuit', () => {
    if (!parsed.success) return;
    expect(parsed.data.blocs.pointCle).toContain('59-1');
    expect(parsed.data.blocs.pointCle).toContain('crime contre');
    expect(parsed.data.blocs.pointCle).not.toMatch(/Pour perquisitionner de nuit.*obligatoire/);
  });

  it('le tableau nuit distingue les régimes par cadre et par lieu', () => {
    for (const ref of ['59-1', '706-89', '706-90', '706-91', '706-28', '706-35']) {
      expect(raw).toContain(ref);
    }
    expect(raw).toMatch(/hors locaux d.habitation/);
    expect(raw).toContain('commencées');
    expect(raw).not.toMatch(/fascicule|\bF\d{2}\b|TODO/i);
  });

  it('la fiche préliminaire ne renvoie plus sa nuit à l’art. 59-1', () => {
    const preliminaire = fs.readFileSync(path.join(COURS, 'enquete-preliminaire.md'), 'utf8');
    expect(preliminaire).not.toContain('nuit possible (59-1 JLD) Identique');
    expect(preliminaire).toContain('706-90');
  });
});

/**
 * Correction 2026-12-22 : deux contenus reprenaient l'erreur « perquisition
 * en flagrance à toute heure » (fiche Alpha cadres §3.3.4 + tableau FD/EP,
 * leçons L201/L203/L401). Art. 59 CPP : début 6 h – 21 h dans les trois
 * cadres, nuit seulement par exception légale. Ce garde-fou balaye les
 * formulations fausses dans le code/contenu servi (hors distracteurs de
 * quiz, qui doivent rester faux, et hors reference/ non servi).
 */
describe('Perquisition — aucune formulation « à toute heure » servie', () => {
  const SRC = path.join(process.cwd(), 'src');
  const CONTENT = path.join(process.cwd(), 'content');
  const walk = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) return e.name === '_sources' ? [] : walk(p);
      return /\.(ts|tsx|md)$/.test(e.name) && !/\.test\./.test(e.name) ? [p] : [];
    });
  // Distracteurs volontaires : la proposition fausse est l'objet du quiz.
  const DISTRACTEURS = ['quiz-questions-opj-supplement.ts', 'banque-serveur-parties-4-6.ts'];
  const FAUSSES = [
    /perquisition[^'\n]{0,60}à toute heure/i,
    /réalisables à toute heure/i,
    /pas de limite horaire/i,
    /perquisitions? 24h\/24/i,
    /24h\/24 possible/i,
    /flagrance autorise les perquisitions de nuit/i,
    /perquisitions sont possibles de nuit/i,
    /\['Perquisitions de nuit', 'Oui'/,
  ];

  it('aucune formulation fausse dans src/ et content/ servis', () => {
    const fautes: string[] = [];
    for (const file of [...walk(SRC), ...walk(CONTENT)]) {
      if (DISTRACTEURS.some((d) => file.endsWith(d))) continue;
      const raw = fs.readFileSync(file, 'utf8');
      for (const re of FAUSSES) {
        if (re.test(raw)) fautes.push(`${path.relative(process.cwd(), file)} :: ${re}`);
      }
    }
    expect(fautes).toEqual([]);
  });

  it('fiche Alpha §3.3.4 et tableau FD/EP portent la règle art. 59 et ses exceptions', () => {
    const alpha = fs.readFileSync(
      path.join(SRC, 'components/cours/formation/AlphaCadresFlagranceFiche.tsx'),
      'utf8',
    );
    expect(alpha).toContain('avant 6 h ni après 21 h (art. 59');
    for (const ref of ['706-35', '706-28', '706-24', '706-89', '59-1']) {
      expect(alpha).toContain(ref);
    }
    expect(alpha).toContain("['Perquisitions de nuit', 'Non, sauf exceptions légales");
  });

  it('leçons L201/L202/L203/L401 : heures légales dans les trois cadres', () => {
    const lecons = fs.readFileSync(path.join(SRC, 'data/lecons-chapters.ts'), 'utf8');
    expect(lecons).toContain('début entre 6 h et 21 h (art. 59 CPP)');
    expect(lecons).toContain("hors locaux d\\'habitation seulement (art. 706-90 CPP)");
    expect(lecons).toContain('Début 6 h – 21 h ; nuit : exceptions légales (706-91…)');
  });
});
