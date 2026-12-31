import matter from 'gray-matter';
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { parseFicheFrontmatterV3 } from '@/lib/fondamentaux/fiche-frontmatter-v3';
import { FICHE_V3_DEMO_DATA } from '@/lib/fondamentaux/fiche-v3-demo-fixture';
import { splitMarkdownByH2, stripLeadingH1 } from '@/lib/fondamentaux/split-markdown-h2';
import {
  deriveSynthese,
  extraireFriseDelais,
  friseSynthesePourcent,
} from '@/lib/fondamentaux/synthese-noeuds';

const COURS_DIR = path.join(process.cwd(), 'content/cours');

function chargeFiche(file: string) {
  const raw = fs.readFileSync(path.join(COURS_DIR, file), 'utf8');
  const { data, content } = matter(raw);
  const parsed = parseFicheFrontmatterV3(data);
  if (!parsed.success) throw new Error(`Frontmatter V3 invalide : ${file}`);
  const sections = splitMarkdownByH2(stripLeadingH1(content));
  return { data: parsed.data, sections };
}

describe('Greffe C — dérivation de la synthèse (46 fiches fondamentaux)', () => {
  const files = fs.readdirSync(COURS_DIR).filter((f) => f.endsWith('.md')).sort();

  it('couvre les 46 fiches sans repli', () => {
    expect(files).toHaveLength(46);
    for (const file of files) {
      const { data, sections } = chargeFiche(file);
      const synthese = deriveSynthese(data, sections);
      expect(synthese, file).not.toBeNull();
      // 5 lignes d'essentiel + 1 nœud Mémo : dans la fenêtre 7±2.
      expect(synthese!.noeuds.length, file).toBe(6);
      // Phrases = lignes d'essentiel verbatim (aucune réécriture).
      expect(synthese!.noeuds[0]!.phrase, file).toBe(data.essentiel.quoi);
      expect(synthese!.noeuds[3]!.phrase, file).toBe(data.essentiel.delai);
      expect(synthese!.noeuds[5]!.phrase, file).toBe(data.blocs.memo);
    }
  });

  it('pastilles non uniformes sur chaque fiche : le modèle distingue Par cœur et Référence', () => {
    for (const file of files) {
      const { data, sections } = chargeFiche(file);
      const genres = new Set(deriveSynthese(data, sections)!.noeuds.map((n) => n.genre));
      expect(genres, file).toEqual(new Set(['par-coeur', 'reference']));
    }
  });

  it('repli propre (null) si l’essentiel est incomplet', () => {
    const casse = {
      ...FICHE_V3_DEMO_DATA,
      essentiel: { ...FICHE_V3_DEMO_DATA.essentiel, delai: 'court' },
    };
    expect(deriveSynthese(casse, [])).toBeNull();
  });
});

describe('Greffe C — frise des délais à échelle linéaire vraie', () => {
  it('garde à vue : repères 0/24/96/144 h, positions strictement proportionnelles aux heures', () => {
    const { data, sections } = chargeFiche('garde-a-vue.md');
    const frise = deriveSynthese(data, sections)!.frise;
    expect(frise).not.toBeNull();
    expect(frise!.reperes.map((r) => r.heures)).toEqual([0, 24, 96, 144]);
    expect(frise!.maxHeures).toBe(144);
    // Proportionnalité exacte : pct = heures / max × 100, aucun intervalle égal.
    for (const repere of frise!.reperes) {
      expect(friseSynthesePourcent(repere.heures, frise!.maxHeures)).toBeCloseTo(
        (repere.heures / 144) * 100,
        10,
      );
    }
    expect(friseSynthesePourcent(24, 144)).toBeCloseTo(16.667, 2);
    expect(friseSynthesePourcent(96, 144)).toBeCloseTo(66.667, 2);
    // Régimes spéciaux en Référence, droit commun en Par cœur.
    const parHeures = new Map(frise!.reperes.map((r) => [r.heures, r.genre]));
    expect(parHeures.get(24)).toBe('par-coeur');
    expect(parHeures.get(96)).toBe('reference');
    expect(parHeures.get(144)).toBe('reference');
  });

  it('pas de frise quand les délais sont en mois/années ou à valeur unique', () => {
    expect(extraireFriseDelais('Prescription de 6 ans, interrompue par tout acte de poursuite.')).toBeNull();
    expect(extraireFriseDelais('Un délai unique de 24 heures, sans prolongation possible.')).toBeNull();
    expect(extraireFriseDelais('Aucun délai chiffré dans cette ligne de synthèse.')).toBeNull();
    // Mélange hétérogène (horaires d'ouverture + durées sans rapport) :
    // pas de frise plutôt qu'une échelle trompeuse.
    expect(
      extraireFriseDelais(
        'Repères : flagrance 16 jours maximum, garde à vue 48 heures en droit commun, perquisitions de 6 à 21 heures.',
      ),
    ).toBeNull();
  });

  it('légendes : le séparateur ne mange jamais la première lettre du segment', () => {
    // Régression lot correctif immédiat 2026-12-31 : la classe [et] de
    // l'ancienne expression de nettoyage transformait « en criminalité
    // organisée » en « n criminalité organisée » sur le repère 144 h.
    const frise = extraireFriseDelais(
      '24 heures renouvelables 1 fois en droit commun ; 96 heures en criminalité organisée, 144 heures en terrorisme.',
    );
    expect(frise).not.toBeNull();
    const legendes = new Map(frise!.reperes.map((r) => [r.heures, r.legende]));
    expect(legendes.get(144)).toBe('en criminalité organisée, 144 heures en terrorisme');
    expect(legendes.get(96)).toBe('96 heures en criminalité organisée');
    expect(legendes.get(24)).toContain('renouvelables');
  });

  it('conversion jours → heures sur la même échelle linéaire', () => {
    const frise = extraireFriseDelais('8 jours en droit commun ; 16 jours après prolongation autorisée.');
    expect(frise).not.toBeNull();
    expect(frise!.reperes.map((r) => r.heures)).toEqual([0, 192, 384]);
    expect(friseSynthesePourcent(192, frise!.maxHeures)).toBe(50);
  });
});
