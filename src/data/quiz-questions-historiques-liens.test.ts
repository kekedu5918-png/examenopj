import { describe, expect, it } from 'vitest';

import { quizQuestions } from '@/data/quiz-questions';
import { QUIZ_QUESTIONS_HISTORIQUES_LIENS } from '@/data/quiz-questions-historiques-liens';
import { SYNTHESES_THEMES } from '@/data/syntheses-registry';
import { resolveCourseBasename } from '@/lib/content/courses';

/**
 * Confrontation exhaustive du rattachement des questions historiques
 * (lot correctif immédiat 2026-12-31, audit complet points 4 et 8).
 *
 * Avant ce lot, 252 questions sur 611 n'avaient ni `fondamentalSlug`
 * (lien « Revoir la fiche » absent en session comme au bilan) ni
 * `notion` (règle anti-doublon aveugle sur 41 % de la banque). Ce test
 * verrouille la couverture complète et la résolution réelle de chaque
 * slug vers une fiche existante — même logique de résolution que
 * `quiz-fiche-ancres.test.ts` (registre des synthèses, page spéciale
 * garde à vue / audition libre, basenames des cours).
 */
describe('rattachement des questions historiques — couverture exhaustive', () => {
  it('toute la banque assemblée porte un fondamentalSlug et une notion', () => {
    expect(quizQuestions.length).toBe(611);
    const sansLien = quizQuestions
      .filter((q) => !q.fondamentalSlug || !q.notion)
      .map((q) => q.id);
    expect(sansLien).toEqual([]);
  });

  it('les notions des questions historiques rattachées sont toutes distinctes', () => {
    const rattachées = quizQuestions.filter(
      (q) => q.id in QUIZ_QUESTIONS_HISTORIQUES_LIENS,
    );
    expect(rattachées.length).toBe(252);
    const notions = rattachées.map((q) => q.notion);
    expect(new Set(notions).size).toBe(notions.length);
  });

  it('chaque slug rattaché résout vers une fiche réelle', async () => {
    const slugs = new Set(
      Object.values(QUIZ_QUESTIONS_HISTORIQUES_LIENS).map((l) => l.fondamentalSlug),
    );
    const morts: string[] = [];
    for (const slug of slugs) {
      if (SYNTHESES_THEMES.some((t) => t.slug === slug)) continue;
      if (slug === 'garde-a-vue-audition-libre') continue;
      if (!(await resolveCourseBasename(slug))) morts.push(slug);
    }
    expect(morts).toEqual([]);
  });

  it('aucune clé de la table ne vise une question absente ou déjà rattachée', () => {
    const parId = new Map(quizQuestions.map((q) => [q.id, q]));
    const orphelines: string[] = [];
    for (const [id, lien] of Object.entries(QUIZ_QUESTIONS_HISTORIQUES_LIENS)) {
      const question = parId.get(id);
      if (!question) {
        orphelines.push(`${id} (absente de la banque assemblée)`);
        continue;
      }
      // La question assemblée doit porter exactement le rattachement de la table.
      if (question.fondamentalSlug !== lien.fondamentalSlug || question.notion !== lien.notion) {
        orphelines.push(`${id} (rattachement non appliqué)`);
      }
    }
    expect(orphelines).toEqual([]);
  });

  it('les questions fondamentaux gardent leur ancre de section, les historiques restent sans', () => {
    const avecSection = quizQuestions.filter((q) => q.ficheSection);
    expect(avecSection.length).toBe(359);
    const historiques = quizQuestions.filter((q) => q.id in QUIZ_QUESTIONS_HISTORIQUES_LIENS);
    expect(historiques.every((q) => !q.ficheSection)).toBe(true);
  });
});
