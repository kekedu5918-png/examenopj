import { createElement } from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { CopieModeleE1Section } from '@/components/methodo/MethodoSections';
import { COPIE_MODELE_E1, ETIQUETTE_COPIE_MODELE_E1 } from '@/data/methodo/copie-modele-e1';
import { E1_OUVERTURE } from '@/data/methodo/methode-epreuve1';
import { DECOUPAGE_ORAL_PREP, ORAL_BLOCS_EXPOSE, ORAL_CONDUITE_QUESTIONS } from '@/features/methodologie/data';

const read = (p: string) => readFileSync(join(process.cwd(), p), 'utf8');
const texteSection = (id: string) =>
  COPIE_MODELE_E1.sections.find((s) => s.id === id)!.paragraphes.join('\n');

describe('axe 7 — modèle de copie E1 complet', () => {
  it('ouverture exacte de la formation, suivie de la liste numérotée', () => {
    expect(COPIE_MODELE_E1.ouverture).toBe(E1_OUVERTURE);
    expect(COPIE_MODELE_E1.ouverture).toBe('Dans le thème proposé, il est possible de relever les faits suivants :');
    expect(COPIE_MODELE_E1.introductionListe).toHaveLength(5);
    expect(COPIE_MODELE_E1.introductionListe[0]).toMatch(/^1\)/);
  });

  it('étiquetage honnête : copie fictive reconstruite, jamais officielle', () => {
    expect(ETIQUETTE_COPIE_MODELE_E1).toContain('Copie fictive');
    expect(ETIQUETTE_COPIE_MODELE_E1).toContain('reconstruite');
    expect(ETIQUETTE_COPIE_MODELE_E1).toContain('ni une copie officielle');
  });

  it('chaque démonstration suit l’ordre matériel → moral → légal', () => {
    for (const s of COPIE_MODELE_E1.sections) {
      if (s.id === 'conclusion') continue;
      const texte = s.paragraphes.join('\n');
      const iMat = texte.indexOf('Élément matériel');
      const iMor = texte.indexOf('Élément moral');
      const iLeg = texte.indexOf('Élément légal');
      expect(iMat, s.id).toBeGreaterThanOrEqual(0);
      expect(iMor, s.id).toBeGreaterThan(iMat);
      expect(iLeg, s.id).toBeGreaterThan(iMor);
    }
  });

  it('barème annoté 15/1/2/2, total 20, malus et seuil éliminatoire rappelés', () => {
    expect(COPIE_MODELE_E1.notation.map((n) => n.points)).toEqual([15, 1, 2, 2]);
    expect(COPIE_MODELE_E1.notation.reduce((a, n) => a + n.points, 0)).toBe(20);
    const tout = COPIE_MODELE_E1.notation.map((n) => n.attendu).join(' ');
    expect(tout).toContain('−5 points par mauvaise infraction');
    expect(tout).toContain('éliminatoire');
  });

  it('tentative démontrée au niveau matériel, participation et concours présents', () => {
    expect(texteSection('fait-3-tentative')).toContain('commencement d’exécution');
    expect(texteSection('fait-3-tentative')).toContain('121-5');
    const yassine = texteSection('yassine-faux-complicite-recel');
    expect(yassine).toContain('121-7');
    expect(yassine).toContain('121-6');
    const conclusion = texteSection('conclusion');
    expect(conclusion).toContain('Karim pourrait être poursuivi');
    expect(conclusion).toContain('Yassine pourrait être poursuivi');
    expect(conclusion).toContain('132-2');
    expect(conclusion).toContain('132-3');
    expect(conclusion).toContain('132-4');
  });

  it('point de vigilance du corrigé source conservé, non tranché (CA 313-2 en suspens)', () => {
    const fait1 = texteSection('fait-1-escroquerie');
    expect(fait1).toContain('313-2');
    expect(fait1).toContain('en suspens');
    expect(fait1).toContain('l’âge seul ne suffit pas');
  });

  it('aperçu gratuit : ouverture + première démonstration seulement, suite Premium absente du rendu anonyme', () => {
    const html = renderToStaticMarkup(createElement(CopieModeleE1Section, { fullAccess: false }));
    expect(html).toContain('Dans le thème proposé, il est possible de relever les faits suivants');
    expect(html).toContain('Élément matériel, en trois temps');
    // Fragments propres aux paragraphes Premium : absents du rendu anonyme.
    for (const fragment of ['détenteur précaire', 'altération frauduleuse de la vérité', 'commencement d’exécution', '132-2 du code pénal, ce qui entraîne']) {
      expect(html, fragment).not.toContain(fragment);
    }
    const htmlFull = renderToStaticMarkup(createElement(CopieModeleE1Section, { fullAccess: true }));
    for (const fragment of ['détenteur précaire', 'altération frauduleuse de la vérité', 'commencement d’exécution', '132-2 du code pénal, ce qui entraîne']) {
      expect(htmlFull, fragment).toContain(fragment);
    }
  });

  it('une seule section en aperçu gratuit, placée en premier', () => {
    const apercu = COPIE_MODELE_E1.sections.filter((s) => s.apercuGratuit);
    expect(apercu).toHaveLength(1);
    expect(COPIE_MODELE_E1.sections[0].apercuGratuit).toBe(true);
  });
});

describe('axe 7 — page oral gratuite (/epreuves/epreuve-3)', () => {
  it('les 5 blocs de l’exposé existent dans les données partagées, dans l’ordre', () => {
    expect(ORAL_BLOCS_EXPOSE.map((b) => b.titre)).toEqual([
      'Chapeau',
      'Faits chronologiques',
      'Qualifications avec articles',
      'Actes accomplis et état de l’enquête',
      'Demandes et suites proposées',
    ]);
    expect(DECOUPAGE_ORAL_PREP).toHaveLength(4);
    expect(ORAL_CONDUITE_QUESTIONS.join(' ')).toContain('je vérifie dans le code');
  });

  it('la page coquille compose les briques gratuites : forme, 5 blocs, découpage, conduite', () => {
    const src = read('src/app/epreuves/[slug]/page.tsx');
    expect(src).toContain('ORAL_BLOCS_EXPOSE');
    expect(src).toContain('DECOUPAGE_ORAL_PREP');
    expect(src).toContain('ORAL_CONDUITE_QUESTIONS');
    expect(src).toContain('Coefficient 1');
    expect(src).toContain('40 min de préparation + 20 min');
    expect(src).toContain('éliminatoire');
  });

  it('la page gratuite ne contient aucun contenu Premium des sujets oral', () => {
    const src = read('src/app/epreuves/[slug]/page.tsx');
    expect(src).not.toContain('SUJETS_ORAL');
    expect(src).not.toContain('attendusPreparation');
    expect(src).not.toContain('BANQUE_QUESTIONS');
    expect(src).not.toContain('oral-entrainement');
  });
});
