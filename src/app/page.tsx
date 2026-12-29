import type { Metadata } from 'next';

import { HomeInfractionsSeoIndex } from '@/components/home/home-infractions-seo-index';
import { HomePagePersonalized } from '@/components/home/home-page-personalized';
import type { HomeSceneVol } from '@/components/home/home-product-scene';
import { CHAINES_SUJETS } from '@/data/chaine/chaine-sujets';
import { flashcardsData } from '@/data/flashcards-data';
import { INFRACTION_FAMILY_OPTIONS } from '@/data/infractions-family-filter';
import { quizQuestions } from '@/data/quiz-questions';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { getCourseSummaries } from '@/lib/content/courses';
import { buildInfractionSlugMap } from '@/utils/infraction-slug';
import { getMotPourMot } from '@/utils/mot-pour-mot';
import { toPublicInfractionsCatalog } from '@/utils/public-infractions-catalog';
import { openGraphForPage } from '@/utils/seo-metadata';

const homeTitle = 'ExamenOPJ — Révisions OPJ 2027 | Fiches, quiz, méthodologie & procédure pénale';
const homeDescription =
  "Prépare ton examen OPJ 2027 : 168 fiches infractions avec l'essentiel en 5 lignes, 46 fiches fondamentaux, la méthodologie des épreuves, des enquêtes types, un quiz et des flashcards.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: '/' },
  ...openGraphForPage('/', homeTitle, homeDescription),
};

/**
 * Accueil public en ISR (lot cap-9-2) : le HTML servi est la vitrine
 * anonyme, identique pour tous les visiteurs, avec ou sans cookie de
 * session — c'est la condition du cache partagé, prouvée par le test
 * anti-fuite du lot.
 *
 * Ce qui forçait le dynamique, et où il vit désormais :
 * - la session + l'habitude du jour (bloc « Reprendre ») : calculés par
 *   `/api/home-state` (`private, no-store`) et appliqués côté client
 *   par `HomePagePersonalized`, comme l'en-tête depuis le lot cache ;
 * - le cookie `opj-hero-played` (animation du hero déjà vue) : posé et
 *   lu côté client uniquement, il ne touche plus au rendu serveur.
 *
 * Accueil « vivant » (lot 2026-12-29, direction A) : visiteur connecté
 * → porte « Reprendre » en premier dès l'état personnalisé chargé ;
 * visiteur anonyme → promesse, scène produit animée (fiche du Vol et
 * ses segments Par cœur, calculés ici depuis le catalogue public —
 * même source que le mode Par cœur), portes, puis chapitres
 * fonctionnalités.
 */
export const revalidate = 3600;

export default async function HomePage() {
  // Nombre réel de fiches fondamentaux (cours markdown du hub) : le
  // compteur de l'accueil le lit ici au lieu de le figer en dur
  // (audit visuel 2026-12-29, point technique P3).
  const fondamentauxTotal = (await getCourseSummaries()).length;
  const rawCatalog = getInfractionsCatalog();
  const catalog = toPublicInfractionsCatalog(rawCatalog);
  const infractionPreview = catalog.slice(0, 12).map((i) => {
    const fam = i.family;
    const familleLabel = INFRACTION_FAMILY_OPTIONS.find((o) => o.id === fam)?.label ?? 'Référentiel';
    return {
      id: i.id,
      infraction: i.infraction,
      familleLabel,
    };
  });

  // Scène produit : la fiche du Vol, segments du mode Par cœur inclus.
  // Les segments viennent de `getMotPourMot` sur l'item public complet —
  // exactement ce que /infractions?vue=mot-pour-mot fait réviser.
  const volItem = catalog.find((i) => i.id === 'f02-vol-r0');
  const volSlug = buildInfractionSlugMap(rawCatalog).get('f02-vol-r0') ?? 'le-vol';
  const volMotPourMot = volItem ? getMotPourMot(volItem) : null;
  const sceneVol: HomeSceneVol = {
    title: 'Le vol',
    articleLabel: 'art. 311-1 C.P.',
    ficheHref: `/infractions/${volSlug}`,
    autoTestHref: `/infractions/${volSlug}#auto-test-elements`,
    parCoeurHref: '/infractions?vue=mot-pour-mot',
    materiel: volMotPourMot?.materiel ?? [],
    moral: volMotPourMot?.moral ?? [],
  };

  // Vignette du chapitre « Quiz » (lot « accueil maximum ») : une vraie
  // question du quiz, choisie courte pour tenir dans une carte de
  // démonstration. Seuls l'énoncé, les réponses et le domaine sont
  // transmis — jamais l'index de la bonne réponse : le corrigé reste
  // dans le quiz, après soumission, comme partout sur le site.
  const sceneQuizQuestion = quizQuestions.find(
    (q) =>
      q.question.length <= 100 &&
      q.options.length === 4 &&
      q.options.every((o) => o.length <= 30),
  );
  const sceneQuiz = sceneQuizQuestion
    ? {
        question: sceneQuizQuestion.question.replace(/\*\*/g, ''),
        options: sceneQuizQuestion.options.map((o) => o.replace(/\*\*/g, '')),
        domaine: sceneQuizQuestion.domaine,
      }
    : null;

  // Vignette du chapitre 01 (cycle 2) : l'auto-test d'une fiche AUTRE
  // que le Vol — la scène démontre déjà le Vol, la vignette varie la
  // preuve. Première fiche du catalogue (hors Vol) dont les segments
  // Par cœur existent ; le segment montré est son plus long segment
  // matériel, mot pour mot, comme l'auto-test de sa fiche.
  const slugMap = buildInfractionSlugMap(rawCatalog);
  const autoTestItem = catalog.find((i) => {
    if (i.id === 'f02-vol-r0') return false;
    const mpm = getMotPourMot(i);
    return mpm !== null && mpm.materiel.length > 0;
  });
  const autoTestMpm = autoTestItem ? getMotPourMot(autoTestItem) : null;
  const sceneAutoTest =
    autoTestItem && autoTestMpm
      ? {
          title: autoTestItem.infraction.replace(/\*\*/g, '').trim(),
          ficheHref: `/infractions/${slugMap.get(autoTestItem.id) ?? ''}`,
          autoTestHref: `/infractions/${slugMap.get(autoTestItem.id) ?? ''}#auto-test-elements`,
          segment: autoTestMpm.materiel.reduce((a, b) => (a.length >= b.length ? a : b)),
        }
      : null;

  // Carte maillon de l'état 2 de la scène (cycle 2) : le fait réel du
  // maillon Q3 le plus court parmi les vraies chaînes — c'est la
  // question posée au candidat (publique), jamais le corrigé.
  const q3Faits = CHAINES_SUJETS.flatMap((s) =>
    s.maillons.filter((m) => m.id === 'q3').map((m) => m.faits),
  );
  const sceneChaineFait =
    q3Faits.length > 0 ? q3Faits.reduce((a, b) => (a.length <= b.length ? a : b)) : null;

  return (
    <>
      <HomePagePersonalized
        catalogTotal={catalog.length}
        fondamentauxTotal={fondamentauxTotal}
        quizTotal={quizQuestions.length}
        flashcardsTotal={flashcardsData.length}
        infractionPreview={infractionPreview}
        sceneVol={sceneVol}
        sceneQuiz={sceneQuiz}
        sceneAutoTest={sceneAutoTest}
        sceneChaineFait={sceneChaineFait}
      />
      <HomeInfractionsSeoIndex catalog={catalog} />
    </>
  );
}
