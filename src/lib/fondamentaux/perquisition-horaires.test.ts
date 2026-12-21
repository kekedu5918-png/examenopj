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
