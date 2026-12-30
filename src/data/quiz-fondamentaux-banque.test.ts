import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { quizQuestions } from '@/data/quiz-questions';
import { quizQuestionsFondamentauxG1 } from '@/data/quiz-questions-fondamentaux-g1';
import { quizQuestionsFondamentauxG2 } from '@/data/quiz-questions-fondamentaux-g2';
import { quizQuestionsFondamentauxG3 } from '@/data/quiz-questions-fondamentaux-g3';
import { quizQuestionsFondamentauxG4 } from '@/data/quiz-questions-fondamentaux-g4';
import { SYNTHESES_THEMES } from '@/data/syntheses-registry';
import type { QuizQuestion } from '@/data/types';

/**
 * Intégrité de la banque quiz Fondamentaux (lot exceptionnel
 * 2026-12-30, fichiers g1..g4) : volume, champs obligatoires,
 * couverture des 46 fiches `content/cours` + des 6 synthèses,
 * distribution des bonnes réponses (position et biais de longueur),
 * unicité des ids (y compris contre la banque historique) et
 * unicité (fiche, notion, question) — une même notion peut revenir
 * dans une fiche sous un angle différent, jamais en doublon exact.
 */

const banque: QuizQuestion[] = [
  ...quizQuestionsFondamentauxG1,
  ...quizQuestionsFondamentauxG2,
  ...quizQuestionsFondamentauxG3,
  ...quizQuestionsFondamentauxG4,
];

/** Les 46 slugs de fiches : fichiers markdown de `content/cours`. */
function coursSlugs(): string[] {
  return fs
    .readdirSync(path.join(process.cwd(), 'content/cours'))
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''))
    .sort();
}

/**
 * Les 6 slugs de synthèses : registre `SYNTHESES_THEMES` (5) + pages
 * dédiées de `src/app/fondamentaux` hors route dynamique `[slug]`
 * (la 6e, `garde-a-vue-audition-libre`, n'est pas au registre).
 */
function syntheseSlugs(): string[] {
  const fromRegistry = SYNTHESES_THEMES.map((s) => s.slug);
  const pagesDir = path.join(process.cwd(), 'src/app/fondamentaux');
  const fromPages = fs
    .readdirSync(pagesDir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith('['))
    .map((e) => e.name);
  return [...new Set([...fromRegistry, ...fromPages])].sort();
}

describe('banque quiz Fondamentaux (g1..g4) — intégrité', () => {
  it('volume : au moins 300 questions au total', () => {
    expect(banque.length).toBeGreaterThanOrEqual(300);
  });

  it('chaque question porte fondamentalSlug, ficheSection, notion, explication et article', () => {
    // Exception documentée (lot exceptionnel, 2026-12-30) : les fiches méta
    // d'entraînement (méthode de révision / d'oral) ne rattachent leurs points
    // à aucun texte légal ; y inventer un article violerait la règle de
    // fidélité aux documents. Leurs questions portent donc une explication
    // sourcée sur la fiche, sans champ article. Toute autre question sans
    // article fait échouer ce test.
    const FICHES_META_SANS_ARTICLE = new Set(['entrainement-session-2026', 'outils-oral-entrainement']);
    const incompletes = banque
      .filter(
        (q) =>
          !q.fondamentalSlug?.trim() ||
          !q.ficheSection?.trim() ||
          !q.notion?.trim() ||
          !q.explication?.trim() ||
          (!q.article?.trim() && !FICHES_META_SANS_ARTICLE.has(q.fondamentalSlug ?? '')),
      )
      .map((q) => q.id);
    expect(incompletes).toEqual([]);
  });

  it('couverture : les 46 fiches cours et les 6 synthèses sont toutes testées', () => {
    const cours = coursSlugs();
    expect(cours).toHaveLength(46);
    const syntheses = syntheseSlugs();
    expect(syntheses).toHaveLength(6);
    const couverts = new Set(banque.map((q) => q.fondamentalSlug));
    const manquants = [...cours, ...syntheses].filter((slug) => !couverts.has(slug));
    expect(manquants).toEqual([]);
    // Et aucun slug hors périmètre (faute de frappe = fiche introuvable).
    const perimetre = new Set([...cours, ...syntheses]);
    const horsPerimetre = [...couverts].filter((slug) => slug && !perimetre.has(slug));
    expect(horsPerimetre).toEqual([]);
  });

  it('distribution globale des correctIndex : chaque position entre 20 % et 30 %', () => {
    const counts = [0, 0, 0, 0];
    for (const q of banque) counts[q.correctIndex] = (counts[q.correctIndex] ?? 0) + 1;
    for (let i = 0; i < 4; i += 1) {
      const pct = ((counts[i] ?? 0) / banque.length) * 100;
      expect(pct, `correctIndex ${i} : ${pct.toFixed(1)} %`).toBeGreaterThanOrEqual(20);
      expect(pct, `correctIndex ${i} : ${pct.toFixed(1)} %`).toBeLessThanOrEqual(30);
    }
  });

  it('biais de longueur : bonne réponse strictement la plus longue dans ≤ 45 % des questions', () => {
    let strictementPlusLongue = 0;
    for (const q of banque) {
      const correctLen = q.options[q.correctIndex]!.length;
      const maxDistracteur = Math.max(
        ...q.options.filter((_, i) => i !== q.correctIndex).map((o) => o.length),
      );
      if (correctLen > maxDistracteur) strictementPlusLongue += 1;
    }
    const pct = (strictementPlusLongue / banque.length) * 100;
    expect(pct, `${pct.toFixed(1)} %`).toBeLessThanOrEqual(45);
  });

  it('aucun id dupliqué, ni dans la banque ni contre la banque existante', () => {
    const ids = banque.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    const idsBanque = new Set(ids);
    // `quizQuestions` (banque distribuée) contient la nouvelle banque
    // après intégration : on compare aux seules questions historiques.
    const historiques = quizQuestions.filter((q) => !idsBanque.has(q.id));
    const idsHistoriques = new Set(historiques.map((q) => q.id));
    const collisions = ids.filter((id) => idsHistoriques.has(id));
    expect(collisions).toEqual([]);
  });

  it('unicité (fondamentalSlug, notion, question) : pas de doublon de notion à angle identique dans une fiche', () => {
    const cles = banque.map((q) => `${q.fondamentalSlug}::${q.notion}::${q.question}`);
    expect(new Set(cles).size).toBe(cles.length);
  });
});
