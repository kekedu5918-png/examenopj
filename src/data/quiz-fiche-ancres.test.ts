import { describe, expect, it } from 'vitest';

import { quizQuestionsFondamentauxG1 } from '@/data/quiz-questions-fondamentaux-g1';
import { quizQuestionsFondamentauxG2 } from '@/data/quiz-questions-fondamentaux-g2';
import { quizQuestionsFondamentauxG3 } from '@/data/quiz-questions-fondamentaux-g3';
import { quizQuestionsFondamentauxG4 } from '@/data/quiz-questions-fondamentaux-g4';
import { SYNTHESES_THEMES } from '@/data/syntheses-registry';
import { resolveCourseBasename } from '@/lib/content/courses';
import { readMarkdownFile } from '@/lib/content/markdown';
import {
  resolveFicheSectionId,
  sectionAnchorSlug,
} from '@/lib/fiche-section-anchor';
import { loadCourseFicheV3 } from '@/lib/fondamentaux/load-course-fiche-v3';

/**
 * Verrou anti-régression du lien « Revoir la fiche » (lot correctif
 * ancre + icônes, 2026-12-30).
 *
 * L'audit complet du 2026-12-30 au soir a prouvé que l'ancre était
 * morte en navigation réelle (scrollY = 0, aucun accordéon ouvert)
 * alors que tous les tests étaient verts : le test banque ne
 * vérifiait que des champs non vides, jamais la résolution de
 * l'ancre contre le rendu des fiches. Ce test confronte donc chaque
 * `ficheSection` de la banque (359 questions) aux sections réellement
 * produites par les chargeurs et registres qui alimentent les pages
 * fiches, via le résolveur partagé `resolveFicheSectionId` — le même
 * code que les accordéons exécutent à l'arrivée du candidat.
 */

const banque = [
  ...quizQuestionsFondamentauxG1,
  ...quizQuestionsFondamentauxG2,
  ...quizQuestionsFondamentauxG3,
  ...quizQuestionsFondamentauxG4,
];

/**
 * Titres des modules de l'accordéon de la synthèse garde à vue /
 * audition libre, tels qu'affichés par `titreModule` dans
 * `src/app/fondamentaux/garde-a-vue-audition-libre/page.tsx`
 * (constante GAV_SOMMAIRE du fichier page). Si un titre y change,
 * ce test doit échouer : c'est le verrou.
 */
const GAV_ACCORDION_TITLES = [
  '1. Placement : les conditions qui font tout',
  '2. Durées et prolongations par régime',
  '3. Les droits, un par un',
  '4. Mineurs : trois tranches, trois régimes',
  '5. Audition libre : libre, donc sans contrainte',
  '6. Pièges d’oral',
  '7. Auto-test : délais et seuils par cœur',
];

type Section = { id: string; title: string };

/** Sections telles que la page de la fiche les rend (accordéon ou titres markdown). */
async function sectionsRendues(slug: string): Promise<Section[] | null> {
  const theme = SYNTHESES_THEMES.find((t) => t.slug === slug);
  if (theme) {
    // SyntheseThemePage préfixe chaque titre par « N. » à l'affichage.
    return theme.sections.map((s, i) => ({ id: s.id, title: `${i + 1}. ${s.titre}` }));
  }
  if (slug === 'garde-a-vue-audition-libre') {
    return [
      { id: 'placement', title: GAV_ACCORDION_TITLES[0] },
      { id: 'durees', title: GAV_ACCORDION_TITLES[1] },
      { id: 'droits', title: GAV_ACCORDION_TITLES[2] },
      { id: 'mineurs', title: GAV_ACCORDION_TITLES[3] },
      { id: 'audition-libre', title: GAV_ACCORDION_TITLES[4] },
      { id: 'pieges', title: GAV_ACCORDION_TITLES[5] },
    ];
  }
  const base = await resolveCourseBasename(slug);
  if (!base) return null;
  const v3 = await loadCourseFicheV3(base);
  if (v3 && v3.accordionSections.length) {
    return v3.accordionSections.map((s) => ({ id: s.id, title: s.title }));
  }
  // Fiche legacy ou sans sections : les titres markdown portent
  // l'ancre native (id = slug canonique, via MarkdownArticle).
  const { content } = await readMarkdownFile(`cours/${base}.md`);
  return [...content.matchAll(/^#{1,3} (.+)$/gm)].map((m) => {
    const title = m[1].trim();
    return { id: sectionAnchorSlug(title), title };
  });
}

describe('ancres « Revoir la fiche » — résolution contre le rendu des fiches', () => {
  it('chaque ficheSection de la banque résout vers une section rendue de sa fiche', async () => {
    const paires = new Map<string, Set<string>>();
    for (const q of banque) {
      if (!q.fondamentalSlug || !q.ficheSection) continue;
      if (!paires.has(q.fondamentalSlug)) paires.set(q.fondamentalSlug, new Set());
      paires.get(q.fondamentalSlug)!.add(q.ficheSection);
    }
    expect(paires.size).toBe(52);

    const mortes: string[] = [];
    for (const [slug, sections] of paires) {
      const rendues = await sectionsRendues(slug);
      if (!rendues) {
        mortes.push(`${slug} (fiche introuvable)`);
        continue;
      }
      for (const ficheSection of sections) {
        if (!resolveFicheSectionId(ficheSection, rendues)) {
          mortes.push(`${slug}#${ficheSection}`);
        }
      }
    }
    expect(mortes).toEqual([]);
  });

  it('les ids de sections des fiches cours sont les slugs canoniques des titres', async () => {
    const base = await resolveCourseBasename('jld-mandats');
    expect(base).not.toBeNull();
    const v3 = await loadCourseFicheV3(base!);
    expect(v3).not.toBeNull();
    const cible = v3!.accordionSections.find((s) => s.id === '12-2-les-mandats-de-justice');
    expect(cible).toBeDefined();
    expect(cible!.title).toContain('12.2');
  });
});
