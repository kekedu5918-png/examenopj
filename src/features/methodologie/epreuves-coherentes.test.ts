import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { EXAMEN_BLANC_SUJETS } from '@/data/examen-blanc';
import { EXAMEN_BLANC_JEU2_SUJETS } from '@/data/examen-blanc-jeu2';
import { COPIE_COMPLETE_E2,COPIES_CALIBRATION_E2 } from '@/data/methodo/copies-calibration';
import { GRILLES } from '@/features/methodologie/data';

const read = (p: string) => readFileSync(join(process.cwd(), p), 'utf8');

describe('lot épreuves cohérentes — barème épreuve 2 unique', () => {
  it('grille d’auto-évaluation E2 : articulation 12, PV rédigés 4, rapport 4', () => {
    const e2 = GRILLES.find((g) => g.id === 'e2');
    expect(e2).toBeDefined();
    expect(e2!.criteres.map((c) => c.max)).toEqual([12, 4, 4]);
    expect(e2!.plafond).toContain('articulation 12, PV rédigés 4, rapport 4');
    expect(e2!.plafond).toMatch(/reconstruction/);
  });

  it('examens blancs jeux 1 et 2 : même convention (articulation 12, total 20)', () => {
    for (const sujets of [EXAMEN_BLANC_SUJETS, EXAMEN_BLANC_JEU2_SUJETS]) {
      const e2 = sujets.filter((s) => s.dureeMinutes === 240);
      expect(e2.length).toBeGreaterThanOrEqual(1);
      for (const sujet of e2) {
        const total = sujet.grille.reduce((acc, c) => acc + c.points, 0);
        expect(total, sujet.id).toBe(20);
        const articulation = sujet.grille.find((c) => c.critere.toLowerCase().includes('articulation'));
        expect(articulation?.points, sujet.id).toBe(12);
      }
    }
  });

  it('lot 6 : les modules de justification (mission / tomorrow-session / session-return) ne citent aucun poste E2 sans l’étiquette « barème du site — reconstruit », et jamais le seuil interdit', () => {
    // Périmètre justifications de quête ciblée / de session : balayage
    // de chaînes (le test fonctionnel complet est dans
    // src/lib/bareme-e2-justifications.test.ts).
    for (const path of ['src/lib/mission.ts', 'src/lib/tomorrow-session.ts', 'src/lib/session-return.ts']) {
      const src = read(path);
      expect(src, path).not.toMatch(/éliminatoire/i);
      expect(src, path).not.toContain('60/120');
      for (const line of src.split('\n')) {
        const poste = /articulation|procès-verbaux|pv rédigés|rapport de synthèse/i.test(line);
        const points = /\b12\s*(points?|\/\s*20)|\b4\s*(points?|\/\s*20)/i.test(line);
        if (poste && points) expect(line, `${path}: ${line}`).toContain('barème du site — reconstruit');
      }
    }
  });

  it('copies de calibration E2 : maxima alignés (Sur 12 / Sur 4), notes inchangées', () => {
    for (const copie of [...COPIES_CALIBRATION_E2, COPIE_COMPLETE_E2]) {
      const somme = copie.notation.reduce((acc, n) => acc + n.points, 0);
      expect(somme, copie.id).toBe(copie.noteIndicative);
      expect(copie.notation).toHaveLength(3);
      for (const n of copie.notation) {
        expect(n.attendu, copie.id).toMatch(/^Sur (12|4) :/);
      }
    }
  });
});

describe('lot épreuves cohérentes — §4 qualifications et NOTA', () => {
  it('le bloc §4 énonce la règle complète, évolution comprise', () => {
    const src = read('src/components/epreuves/epreuve-2/qualification-faits-block.tsx');
    for (const needle of ['en toutes lettres', 'Q1, Q2', 'nouveau numéro', 'Nouvelle infraction', 'Q3', 'Q4']) {
      expect(src, needle).toContain(needle);
    }
  });

  it('le bloc §4 est présent sur la méthodologie gratuite ET la page épreuve 2 Premium', () => {
    expect(read('src/app/methodologie/epreuve-2/page.tsx')).toContain('QualificationFaitsBlock');
    expect(read('src/components/epreuves/epreuve-2/epreuve-2-sections.tsx')).toContain('QualificationFaitsBlock');
  });

  it('la méthodologie gratuite annonce le poids unique de l’articulation (12/20)', () => {
    const src = read('src/app/methodologie/epreuve-2/page.tsx');
    expect(src).toContain('12 points sur 20');
    expect(src).not.toContain('6 points sur 20');
    expect(src).toContain('D. 15-5-3');
  });

  it('NOTA D. 15-5-3 dans la cartouche fin de GAV majeur, exception mineurs en regard', () => {
    const src = read('src/components/epreuves/epreuve-2/pv-cartouches-section.tsx');
    expect(src).toContain('D. 15-5-3');
    expect(src).toContain('Exception mineurs');
    expect(src).toContain('procès-verbaux distincts');
  });

  it('NOTA avis avocat victime dans les cartouches plainte et audition de victime', () => {
    const src = read('src/components/epreuves/epreuve-2/pv-cartouches-panels-extra.tsx')
      .replace(/&apos;/g, '’')
      .replace(/\s+/g, ' ');
    const occurrences = src.split('assistance avocat pour confrontation / séance d’identification').length - 1;
    expect(occurrences).toBeGreaterThanOrEqual(3);
  });

  it('principe d’accès : définition et forme de l’articulation en gratuit, via le composant partagé', () => {
    const gratuit = read('src/app/methodologie/epreuve-2/page.tsx');
    expect(gratuit).toContain('ArticulationDefinitionForme');
    expect(gratuit).toContain('ArticulationTableExample');
    // La profondeur (catalogue de cartouches) ne doit pas fuiter sur la page gratuite.
    expect(gratuit).not.toContain('PVCartouchesSection');
    expect(gratuit).not.toContain('pv-cartouches');
    // La page Premium utilise le même composant (pas de copie divergente).
    const premium = read('src/components/epreuves/epreuve-2/epreuve-2-sections.tsx');
    expect(premium).toContain('ArticulationDefinitionForme');
    expect(premium).not.toContain('liste chronologique des divers procès-verbaux');
    // Le contenu du composant partagé couvre toute la forme de base.
    const forme = read('src/components/epreuves/epreuve-2/articulation-definition-forme.tsx');
    for (const needle of [
      'tableau à deux colonnes',
      'colonne de gauche',
      'colonne de droite',
      'Mode télégraphique',
      'PV rédigé intégralement',
      'art. 18 alinéa 3',
      'procès-verbal distinct',
    ]) {
      expect(forme, needle).toContain(needle);
    }
  });

  it('principe d’accès : les écrans Premium des pages épreuves annoncent honnêtement la frontière', () => {
    const slug = read('src/app/epreuves/[slug]/page.tsx');
    expect(slug).not.toContain('Méthodologie Épreuve 1 — réservée au Premium');
    expect(slug).not.toContain('Méthodologie Épreuve 2 — réservée au Premium');
    expect(slug).toContain('gratuite sur la page Méthodologie épreuve 1');
    expect(slug).toContain('gratuite sur la page Méthodologie épreuve 2');
    expect(slug).toContain('catalogue complet des cartouches modèles');
  });

  it('exemple d’articulation enrichi : trois cartouches complets, gras et italique', () => {
    const src = read('src/components/epreuves/epreuve-2/articulation-table-example.tsx');
    expect(src).not.toContain('suite de la procédure');
    for (const needle of ['Notification de placement en GAV', 'Perquisition au domicile', 'Avis parquet']) {
      expect(src, needle).toContain(needle);
    }
  });
});
