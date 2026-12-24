import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { modeleRapportSynthese } from '@/data/modeles-pv/rapport-synthese';
import {
  PHRASE_ACCROCHE_RAPPORT,
  PHRASE_CONCLUSION_QUALIFICATION_RAPPORT,
  PHRASE_CONCLUSION_SUITES_RAPPORT,
  STRUCTURE_RAPPORT_A14,
  STRUCTURE_RAPPORT_A14_JUGE_INSTRUCTION,
  TRAME_RAPPORT_POINTS,
  TRAME_RAPPORT_REFERENCE,
} from '@/data/rapport-synthese-trame';
import { SUJETS_RAPPORT_SYNTHESE } from '@/data/sujets-rapport-synthese';
import { systemPrompt } from '@/features/correction-rapport/correction-rapport';

const RUBRIQUES_TRAME = ['REFERENCE', 'P. JOINTES', 'accroche', 'ETAT CIVIL', 'VU ET TRANSMIS', 'DESTINATAIRES'];

describe('trame A14_04 — source unique du rapport de synthèse', () => {
  it('la référence exacte du support est tracée et la trame compte 16 points', () => {
    expect(TRAME_RAPPORT_REFERENCE).toBe('A14_04_Rapp_synth_1024');
    expect(TRAME_RAPPORT_POINTS).toHaveLength(16);
    expect(TRAME_RAPPORT_POINTS.map((p) => p.numero)).toEqual(
      Array.from({ length: 16 }, (_, i) => i + 1),
    );
  });

  it('les phrases types imposées sont celles du modèle', () => {
    expect(PHRASE_ACCROCHE_RAPPORT).toContain(
      "J'ai l'honneur de vous rendre compte des résultats de l'enquête diligentée",
    );
    expect(PHRASE_ACCROCHE_RAPPORT).toContain('vous avez été constamment informé');
    expect(PHRASE_CONCLUSION_QUALIFICATION_RAPPORT).toContain(
      'Des éléments rassemblés au cours de cette enquête, il ressort que le nommé',
    );
    expect(PHRASE_CONCLUSION_QUALIFICATION_RAPPORT).toContain('pourrait être poursuivi pour');
    expect(PHRASE_CONCLUSION_QUALIFICATION_RAPPORT).toContain('faits prévus par les articles');
    expect(PHRASE_CONCLUSION_QUALIFICATION_RAPPORT).toContain('réprimés par l’article');
    expect(PHRASE_CONCLUSION_SUITES_RAPPORT).toContain('conformément à vos instructions');
    expect(PHRASE_CONCLUSION_SUITES_RAPPORT).toContain('A l’issue de la garde à vue');
  });

  it('la structureAttendue des 6 sujets suit les rubriques de la trame', () => {
    expect(SUJETS_RAPPORT_SYNTHESE).toHaveLength(6);
    for (const sujet of SUJETS_RAPPORT_SYNTHESE) {
      const structure = sujet.structureAttendue.join('\n');
      for (const rubrique of RUBRIQUES_TRAME) {
        expect(structure, `${sujet.id} — ${rubrique}`).toContain(rubrique);
      }
      expect(structure, sujet.id).toContain('OBJET');
      expect(structure, sujet.id).toContain('AFFAIRE');
      expect(structure, sujet.id).toContain('LES FAITS');
      expect(structure, sujet.id).toContain('CONCLUSION');
    }
  });

  it('le sujet commission rogatoire garde sa variante juge d’instruction', () => {
    const sujet = SUJETS_RAPPORT_SYNTHESE.find(
      (s) => s.id === 'rapport-commission-rogatoire-identification-differee',
    );
    expect(sujet).toBeDefined();
    expect(sujet!.structureAttendue).toEqual([...STRUCTURE_RAPPORT_A14_JUGE_INSTRUCTION]);
    const structure = sujet!.structureAttendue.join('\n');
    expect(structure).toContain('juge d’instruction');
    expect(structure).toContain('commission rogatoire');
    for (const autre of SUJETS_RAPPORT_SYNTHESE.filter((s) => s.id !== sujet!.id)) {
      expect(autre.structureAttendue, autre.id).toEqual([...STRUCTURE_RAPPORT_A14]);
    }
  });

  it('chaque sujet a un corrigé rédigé complet dans la trame', () => {
    for (const sujet of SUJETS_RAPPORT_SYNTHESE) {
      const corrige = sujet.corrigeRedige;
      expect(corrige, sujet.id).toBeDefined();
      expect(corrige!.length, sujet.id).toBeGreaterThan(1_500);
      expect(corrige, sujet.id).toContain('RAPPORT DE SYNTHESE');
      expect(corrige, sujet.id).toContain('OBJET :');
      expect(corrige, sujet.id).toContain('AFFAIRE :');
      expect(corrige, sujet.id).toContain('REFERENCE :');
      expect(corrige, sujet.id).toContain('P. JOINTES :');
      expect(corrige, sujet.id).toContain("J'ai l'honneur de vous rendre compte");
      expect(corrige, sujet.id).toContain('LES FAITS');
      expect(corrige, sujet.id).toContain('CONCLUSION');
      expect(corrige, sujet.id).toContain('il ressort que le nommé');
      expect(corrige, sujet.id).toContain('pourrait être poursuivi pour');
      expect(corrige, sujet.id).toContain('ETAT CIVIL DES MIS EN CAUSE');
      expect(corrige, sujet.id).toContain('VU ET TRANSMIS');
      expect(corrige, sujet.id).toContain('DESTINATAIRES');
    }
  });

  it('le corrigé commission rogatoire est adressé au juge d’instruction', () => {
    const sujet = SUJETS_RAPPORT_SYNTHESE.find(
      (s) => s.id === 'rapport-commission-rogatoire-identification-differee',
    );
    expect(sujet!.corrigeRedige).toContain("Monsieur le juge d'instruction");
    expect(sujet!.corrigeRedige).toContain('commission rogatoire');
    expect(sujet!.corrigeRedige).toContain('Conformément à vos instructions');
  });

  it('le modèle ME1 ne se présente plus comme « structure officielle »', () => {
    expect(modeleRapportSynthese.titre).not.toContain('structure officielle');
    // Aucun code de support visible dans un libellé candidat (règle du dépôt,
    // verrouillée par visible-labels.test.ts) : la provenance ME1 reste dans
    // le commentaire du fichier et le champ interne `fascicule`.
    expect(modeleRapportSynthese.titre).not.toContain('ME1');
    expect(modeleRapportSynthese.titre).toContain('à titre de comparaison');
    expect(modeleRapportSynthese.fascicule).toBe('ME1');
  });

  it('la transcription Alpha est recollée sur le modèle : 22 procès verbaux', () => {
    const alpha = readFileSync(
      join(process.cwd(), 'src/data/enquetes/alpha-rapport-transcription.ts'),
      'utf8',
    );
    expect(alpha).toContain('22 procès verbaux');
    expect(alpha).not.toContain('23 procès verbaux');
  });

  it('la correction IA contrôle la trame et ses formules imposées', () => {
    const prompt = systemPrompt('rapport-synthese');
    expect(prompt).toContain('A14_04_Rapp_synth_1024');
    expect(prompt).not.toContain('structuration parquet');
    expect(prompt).toContain('il ressort que le nommé');
    expect(prompt).toContain('conformément à vos instructions');
    expect(prompt).toContain('Suite à votre accord');
    expect(prompt).toContain('DESTINATAIRES');
    expect(prompt).toContain('P. JOINTES');
  });

  it('les phrases types sont présentes dans le bloc méthodologie de l’épreuve 2', () => {
    const blocks = readFileSync(
      join(process.cwd(), 'src/components/epreuves/epreuve-2/rapport-synthese-blocks.tsx'),
      'utf8',
    );
    expect(blocks).toContain('TRAME_RAPPORT_POINTS');
    expect(blocks).toContain('PHRASE_ACCROCHE_RAPPORT');
    expect(blocks).toContain('PHRASE_CONCLUSION_QUALIFICATION_RAPPORT');
    expect(blocks).toContain('PHRASE_CONCLUSION_SUITES_RAPPORT');
    const methodology = readFileSync(
      join(process.cwd(), 'src/components/epreuves/epreuve-2/epreuve-2-methodology.tsx'),
      'utf8',
    );
    expect(methodology).toContain('PHRASE_ACCROCHE_RAPPORT');
    expect(methodology).not.toContain('à stabiliser à l’entraînement');
  });

  it('le panneau-gabarit est branché dans la section Méthode, derrière le Premium serveur', () => {
    const modesSection = readFileSync(
      join(process.cwd(), 'src/components/rapport-synthese/RapportSyntheseModesSection.tsx'),
      'utf8',
    );
    // Le panneau est réellement importé et rendu, pas seulement présent dans le code.
    expect(modesSection).toContain('RapportModeleOfficielPanel');
    expect(modesSection).toContain('<RapportModeleOfficielPanel />');
    // L'exemple corrigé VERT / VILLA est le vrai rapport Bravo, plus le texte d'attente.
    expect(modesSection).toContain('BRAVO_RAPPORT_SECTIONS');
    expect(modesSection).not.toContain('à intégrer depuis le support officiel');
    // Le panneau est un composant serveur : aucun 'use client', sinon son
    // contenu partirait dans le bundle JS public.
    const panel = readFileSync(
      join(process.cwd(), 'src/components/rapport-synthese/RapportModeleOfficielPanel.tsx'),
      'utf8',
    );
    expect(panel.startsWith("'use client'")).toBe(false);
    expect(panel).toContain('A14_04_Rapp_synth_1024');
    // La page atelier ne monte la section qu'après le contrôle serveur.
    const page = readFileSync(join(process.cwd(), 'src/app/entrainement/rapport-synthese/page.tsx'), 'utf8');
    expect(page).toContain('hasPremiumAccess()');
    expect(page).toContain('{ok ? <RapportSyntheseModesSection /> : null}');
  });

  it('le corrigé rédigé est affiché dans l’atelier rapport', () => {
    const atelier = readFileSync(
      join(process.cwd(), 'src/components/rapport-synthese/RapportSyntheseAtelierClient.tsx'),
      'utf8',
    );
    expect(atelier).toContain('sujet.corrigeRedige');
    expect(atelier).toContain('Corrigé rédigé — trame A14_04');
  });
});
