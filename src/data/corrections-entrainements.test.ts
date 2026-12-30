import { describe, expect, it } from 'vitest';

import { EXAMEN_BLANC_SUJETS } from '@/data/examen-blanc';
import { BAREME_FORMATION_E1 } from '@/data/methodo/methode-epreuve1';
import { quizQuestions } from '@/data/quiz-questions';

/**
 * Garde-fous du lot « corrections-entrainements-2026-12-23 » :
 * barèmes des blancs raccordés au canonique, champ article du quiz
 * cohérent avec le texte, pas de doublon, explications non coquilles,
 * articulations E2 en tableau.
 */

const e1 = EXAMEN_BLANC_SUJETS.filter((s) => s.id.endsWith('ecrit-1'));
const e2 = EXAMEN_BLANC_SUJETS.filter((s) => s.id.endsWith('ecrit-2'));

describe('examen blanc — barèmes raccordés', () => {
  it('deux sujets par épreuve écrite', () => {
    expect(e1).toHaveLength(2);
    expect(e2).toHaveLength(2);
  });

  it('E1 : chaque grille totalise 20 et suit le canonique 15/1/2/2', () => {
    for (const s of e1) {
      expect(s.grille.reduce((sum, g) => sum + g.points, 0), s.id).toBe(20);
      const parCritere = new Map(s.grille.map((g) => [g.critere, g.points]));
      expect(parCritere.get('Introduction'), s.id).toBe(BAREME_FORMATION_E1.introduction);
      expect(parCritere.get('Conclusion et concours') ?? parCritere.get('Conclusion — Aggravantes et concours'), s.id).toBe(
        BAREME_FORMATION_E1.conclusion,
      );
      const presentation = s.grille.find((g) => g.critere.startsWith('Présentation'));
      expect(presentation?.points, s.id).toBe(BAREME_FORMATION_E1.presentation);
      const demonstration = s.grille
        .filter((g) => g.critere.startsWith('Démonstration'))
        .reduce((sum, g) => sum + g.points, 0);
      expect(demonstration, s.id).toBe(BAREME_FORMATION_E1.demonstration);
      expect(s.grilleTitre, s.id).toContain('Barème de formation');
    }
  });

  it('E2 : grille 12/4/4 étiquetée « reconstruction / convention du site »', () => {
    for (const s of e2) {
      expect(s.grille.reduce((sum, g) => sum + g.points, 0), s.id).toBe(20);
      expect(s.grille.map((g) => g.points), s.id).toEqual([12, 2, 2, 4]);
      expect(s.grilleTitre, s.id).toMatch(/Convention du site \(reconstruction/);
      const texte = JSON.stringify(s);
      expect(texte, s.id).not.toContain('calquée sur la correction de formation');
      expect(texte, s.id).not.toContain('calquée sur la correction fournie en formation');
    }
  });

  it('E2 : articulation convertie en tableau (27 PV jeu 1, 22 PV jeu 2)', () => {
    for (const s of e2) {
      const blocs = s.corrige.filter((b) => b.tableau);
      const lignes = blocs.reduce((sum, b) => sum + (b.tableau?.lignes.length ?? 0), 0);
      expect(lignes, s.id).toBe(s.jeu === 'jeu-1' ? 27 : 22);
      for (const b of blocs) {
        expect(b.tableau?.colonnes).toEqual(['N°', 'Heure', 'Rédacteur (qualité)', 'Objet', 'Apport / piège']);
        for (const ligne of b.tableau?.lignes ?? []) expect(ligne).toHaveLength(5);
      }
    }
  });

  it('E1 : récapitulatif des qualifications en tableau dans chaque jeu', () => {
    for (const s of e1) {
      const recap = s.corrige.find((b) => b.titre === 'Récapitulatif des qualifications');
      expect(recap?.tableau?.lignes.length, s.id).toBeGreaterThanOrEqual(4);
      expect(recap?.tableau?.colonnes[0]).toBe('Infraction');
    }
  });

  it('aucune qualification « à vérifier » laissée flottante dans le jeu 1', () => {
    const jeu1 = EXAMEN_BLANC_SUJETS.filter((s) => s.jeu === 'jeu-1');
    const texte = JSON.stringify(jeu1);
    expect(texte).not.toContain('à vérifier dans le texte en vigueur');
    expect(texte).not.toContain('à articuler selon le texte en vigueur');
    expect(texte).toContain('Point de vigilance documenté');
  });
});

describe('quiz — corrections du lot', () => {
  it('611 questions, aucun doublon sur l’article de l’état de nécessité', () => {
    // 252 questions historiques + 359 de la banque Fondamentaux (lot
    // exceptionnel, 2026-12-30).
    expect(quizQuestions).toHaveLength(611);
    const ids = quizQuestions.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).not.toContain('f09-q-112');
    const necessite = quizQuestions.filter((q) => /état de nécessité/i.test(q.question));
    // Historiquement une seule question (f09-06, son article). La banque
    // Fondamentaux (lot exceptionnel, 2026-12-30) ajoute une question sur les
    // conditions de l'état de nécessité (fiche causes d'irresponsabilité) :
    // angle distinct, pas un doublon — on verrouille l'absence de doublon de
    // formulation plutôt que l'unicité du sujet.
    expect(necessite.map((q) => q.id)).toContain('f09-06');
    const formulations = necessite.map((q) => q.question.trim().toLowerCase());
    expect(new Set(formulations).size).toBe(formulations.length);
  });

  it('aucune explication-coquille : toutes les explications font au moins 80 caractères', () => {
    const courtes = quizQuestions.filter((q) => (q.explication ?? '').length < 80);
    expect(courtes.map((q) => q.id)).toEqual([]);
  });

  it('champ article : la référence affichée est présente dans l’explication', () => {
    for (const q of quizQuestions) {
      // Seules les références « Art. … » sont concernées : les champs
      // préexistants de type note jurisprudentielle ne sont pas des articles.
      if (!q.article || !q.article.startsWith('Art.')) continue;
      const numeros = q.article.match(/\d[\d-]*/g) ?? [];
      for (const n of numeros) {
        expect(q.explication ?? '', `${q.id} (${q.article})`).toContain(n);
      }
    }
    const remplies = quizQuestions.filter((q) => q.article).length;
    expect(remplies / quizQuestions.length).toBeGreaterThan(0.6);
  });

  it('les 5 clusters comparatifs portent un tableau de synthèse cohérent', () => {
    const avecSynthese = quizQuestions.filter((q) => q.synthese);
    expect(avecSynthese.length).toBeGreaterThanOrEqual(20);
    for (const q of avecSynthese) {
      expect(q.synthese?.lignes.length, q.id).toBeGreaterThanOrEqual(2);
      for (const ligne of q.synthese?.lignes ?? []) {
        expect(ligne.length, q.id).toBe(q.synthese?.colonnes.length);
      }
    }
  });
});
