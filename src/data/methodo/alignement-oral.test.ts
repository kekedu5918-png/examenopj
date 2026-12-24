import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { EXAMEN_BLANC_SUJETS, toCorrection, toPublicSujet } from '@/data/examen-blanc';
import {
  GRILLE_CONTROLE_CANEVAS_ORAL,
  GRILLE_CONTROLE_CHAPEAU_ORAL,
  GRILLE_CONTROLE_METHODE_ORAL,
} from '@/data/methodo/grille-controle-methode-oral';
import { GRILLE_ORAL, SUJETS_ORAL } from '@/data/methodo/oral-entrainement';

const read = (p: string) => readFileSync(join(process.cwd(), p), 'utf8');

/**
 * Garde-fous du chantier « alignement oral » (2026-12-23) : la page
 * épreuve 3 enseigne la méthodologie des documents de formation
 * (fiche CR au parquet réf. 01_FICHE_METHODO_CR_Pqt_FIOPJ_M2_0122 et
 * Synthèse de la méthodologie de l'épreuve oral), et la grille de
 * contrôle de la méthode est appliquée aux 3 dispositifs d'évaluation.
 */

describe('alignement oral — grille de contrôle de la méthode', () => {
  it('les 8 points du chapeau sont cochés un par un, dans l’ordre', () => {
    expect(GRILLE_CONTROLE_CHAPEAU_ORAL).toHaveLength(8);
    expect(GRILLE_CONTROLE_CHAPEAU_ORAL[0]).toContain('Présentation');
    expect(GRILLE_CONTROLE_CHAPEAU_ORAL[1]).toContain('But de l’appel');
    expect(GRILLE_CONTROLE_CHAPEAU_ORAL[2]).toContain('Qualifications exactes');
    expect(GRILLE_CONTROLE_CHAPEAU_ORAL[3]).toContain('Cadre juridique');
    expect(GRILLE_CONTROLE_CHAPEAU_ORAL[4]).toContain('Auteurs des faits');
    expect(GRILLE_CONTROLE_CHAPEAU_ORAL[5]).toContain('Victimes');
  });

  it('point 7 (retentissement) et point 8 (rappel des faits) sont des critères explicites', () => {
    const texte = GRILLE_CONTROLE_METHODE_ORAL.join('\n');
    expect(texte).toContain('Retentissement médiatique');
    expect(texte).toContain('Rappel des faits motivant la saisine');
    expect(GRILLE_CONTROLE_CHAPEAU_ORAL[6]).toContain('Retentissement');
    expect(GRILLE_CONTROLE_CHAPEAU_ORAL[7]).toContain('Rappel des faits motivant la saisine');
  });

  it('les items critiques du canevas sont présents', () => {
    const texte = GRILLE_CONTROLE_CANEVAS_ORAL.join('\n');
    expect(texte).toContain('ITT');
    expect(texte).toContain('certificat médical');
    expect(texte).toContain('examen médical ou psychiatrique');
    expect(texte).toContain('prolongation');
    expect(texte).toContain('temps restant');
    expect(texte).toContain('n° de sécurité sociale');
    expect(texte).toContain('Conditions d’interpellation');
    expect(GRILLE_CONTROLE_METHODE_ORAL).toHaveLength(
      GRILLE_CONTROLE_CHAPEAU_ORAL.length + GRILLE_CONTROLE_CANEVAS_ORAL.length,
    );
  });

  it('entraînement : les 6 sujets portent la grille, en plus de la grille /20', () => {
    expect(SUJETS_ORAL).toHaveLength(6);
    for (const sujet of SUJETS_ORAL) {
      const texte = sujet.grilleControleMethode.join('\n');
      expect(texte, sujet.id).toContain('Retentissement');
      expect(texte, sujet.id).toContain('Rappel des faits motivant la saisine');
    }
    expect(GRILLE_ORAL.reduce((sum, g) => sum + g.points, 0)).toBe(20);
  });

  it('examens blancs : les 2 sujets oraux portent la grille, les écrits non', () => {
    const oraux = EXAMEN_BLANC_SUJETS.filter((s) => s.grilleControleMethode);
    expect(oraux.map((s) => s.id).sort()).toEqual(['jeu2-oral', 'oral']);
    for (const sujet of oraux) {
      const texte = (sujet.grilleControleMethode ?? []).join('\n');
      expect(texte, sujet.id).toContain('Retentissement');
      expect(texte, sujet.id).toContain('Rappel des faits motivant la saisine');
      expect(sujet.grille.reduce((sum, g) => sum + g.points, 0), sujet.id).toBe(20);
    }
  });

  it('la grille de contrôle n’est livrée qu’avec la correction, jamais dans le sujet public', () => {
    for (const sujet of EXAMEN_BLANC_SUJETS.filter((s) => s.grilleControleMethode)) {
      expect(toPublicSujet(sujet)).not.toHaveProperty('grilleControleMethode');
      expect(toCorrection(sujet).grilleControleMethode).toEqual(sujet.grilleControleMethode);
    }
  });
});

describe('alignement oral — page épreuve 3', () => {
  // Le JSX casse les phrases sur plusieurs lignes : on normalise les
  // blancs avant les recherches de phrases complètes.
  const src = read('src/components/epreuves/epreuve-3/epreuve-3-sections.tsx').replace(/\s+/g, ' ');

  it('source officielle assumée : référence de la fiche CR citée, réserve levée', () => {
    expect(src).toContain('01_FICHE_METHODO_CR_Pqt_FIOPJ_M2_0122');
    expect(src).toContain('Le compte rendu téléphonique au parquet');
    expect(src).toContain('Synthèse de la méthodologie de l’épreuve oral');
    expect(src).toContain('jury composé d’un magistrat et d’un commissaire');
    expect(src).not.toContain('garde une valeur pédagogique');
  });

  it('suites judiciaires détaillées : COPJ, CRPC, réquisitoire introductif, mesures', () => {
    expect(src).toContain('COPJ');
    expect(src).toContain('CPV');
    expect(src).toContain('CRPC');
    expect(src).toContain('réquisitoire introductif si crime');
    expect(src).toContain('Comparution immédiate');
    expect(src).toContain('Contrôle judiciaire');
    expect(src).toContain('ARSE');
    expect(src).toContain('détention provisoire');
    expect(src).toContain('Alternatives aux poursuites');
    expect(src).toContain('Suites civiles et administratives');
  });

  it('discernement et stratégies nommées dans la préparation', () => {
    expect(src).toContain('discernement');
    expect(src).toContain('sensibilité connue du magistrat');
    expect(src).toContain('commencer');
    expect(src).toContain('retentissement médiatique');
    expect(src).toContain('stratégies pour la suite de l’enquête');
  });

  it('exemple du point 3 de la Synthèse (Bordeaux) présent', () => {
    expect(src).toContain('vol en réunion dans un local d’habitation');
    expect(src).toContain('01/01/2018');
    expect(src).toContain('25 rue de la Paix à Bordeaux');
  });
});

describe('alignement oral — double structure et étiquettes', () => {
  it('la grille d’écoute /20 n’est plus étiquetée simple reconstruction', () => {
    const data = read('src/data/methodo/oral-entrainement.ts');
    const client = read('src/components/methodo/OralEntrainementClient.tsx');
    expect(data).toContain('alignée sur la fiche');
    expect(data).toContain('barème');
    expect(data).toContain('reconstruit');
    expect(client).toContain('alignée sur la fiche de formation');
    expect(client).not.toContain('Grille d’écoute /20 (reconstruction pédagogique)');
  });

  it('les 5 blocs sont rattachés comme aide-mémoire dérivé de la trame en 3 temps', () => {
    const methodo = read('src/app/methodologie/epreuve-3/page.tsx');
    expect(methodo).toContain('trame officielle en 3 temps');
    expect(methodo).toContain('Aide-mémoire dérivé de cette trame');
    const data = read('src/features/methodologie/data.ts');
    expect(data).toContain('aide-mémoire dérivé de la trame officielle');
  });
});
