import type { Metadata } from 'next';

import { FrequenceHomeShell } from '@/components/frequence/FrequenceHomeShell';
import { HomeInfractionsSeoIndex } from '@/components/home/home-infractions-seo-index';
import type { HomeSceneVol } from '@/components/home/home-product-scene';
import { CHAINES_SUJETS } from '@/data/chaine/chaine-sujets';
import { EXAM_SHORT_LABEL } from '@/data/exam-competency-map';
import { flashcardsData } from '@/data/flashcards-data';
import { quizQuestions } from '@/data/quiz-questions';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { getCourseSummaries } from '@/lib/content/courses';
import { getExamPhaseForParisDay } from '@/lib/exam-phase';
import { resolveExamSession } from '@/lib/exam-session';
import { parisDayId } from '@/lib/habit';
import { buildDailyMission } from '@/lib/mission';
import { READINESS_TOTALS } from '@/lib/readiness';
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
 * - la session + l'habitude du jour : calculées par `/api/home-state`
 *   (`private, no-store`) et appliquées côté client par
 *   `FrequenceHomeShell`, comme l'en-tête depuis le lot cache ;
 * - le cookie `opj-hero-played` de l'ancien accueil : disparu avec
 *   lui (la révélation FRÉQUENCE ne dépend d'aucun cookie).
 *
 * Accueil FRÉQUENCE (Lot 3 de la refonte, 2026-12-30) : visiteur
 * anonyme → héros, barre de commande sur le vrai moteur de
 * recherche, parcours du jour (mission STANDARD composée par le vrai
 * `buildDailyMission`, progression 0), carte fiche du Vol, relevé de
 * semaine en invitation (aucune donnée personnelle à montrer),
 * compteurs réels ; visiteur connecté → dès l'état personnalisé
 * chargé, sa vraie mission et son vrai relevé remplacent la vitrine.
 */
export const revalidate = 3600;

export default async function HomePage() {
  // Nombre réel de fiches fondamentaux (cours markdown du hub) : le
  // compteur de l'accueil le lit ici au lieu de le figer en dur
  // (audit visuel 2026-12-29, point technique P3).
  const courseSummaries = await getCourseSummaries();
  const fondamentauxTotal = courseSummaries.length;
  const rawCatalog = getInfractionsCatalog();
  const catalog = toPublicInfractionsCatalog(rawCatalog);
  const slugMap = buildInfractionSlugMap(rawCatalog);

  // Scène produit : la fiche du Vol, segments du mode Par cœur inclus.
  // Les segments viennent de `getMotPourMot` sur l'item public complet —
  // exactement ce que /infractions?vue=mot-pour-mot fait réviser.
  const volItem = catalog.find((i) => i.id === 'f02-vol-r0');
  const volSlug = slugMap.get('f02-vol-r0') ?? 'le-vol';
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

  // Parcours anonyme : la MISSION STANDARD du jour, composée par le
  // vrai moteur avec des entrées vides (aucune donnée personnelle
  // pour un anonyme) : quêtes réelles du jour, progression 0, phase
  // résolue comme pour un candidat sans choix explicite de session.
  // Le dénominateur des définitions est celui du moteur côté compte
  // (READINESS_TOTALS : 168 fiches) — même source que la mission
  // connectée, pour que les deux écrans racontent la même mission.
  const now = new Date();
  const parisDay = parisDayId(now);
  const resolvedSession = resolveExamSession(null, now);
  const examPhase = getExamPhaseForParisDay(parisDay, resolvedSession.effectiveDate);
  const mission = buildDailyMission({
    parisDay,
    examPhase,
    hasFullAccess: false,
    dueCards: [],
    mistakeCount: 0,
    weakestTheme: null,
    masteredDefinitions: 0,
    totalDefinitions: READINESS_TOTALS.definitions,
    usedToday: { quizQuestions: 0, flashcards: 0 },
    doneToday: {
      quizQuestions: 0,
      flashcardsReviewed: 0,
      definitionsMastered: 0,
      lessonsCompleted: 0,
    },
    nextLesson: null,
    chaineDisponible: CHAINES_SUJETS.length > 0,
  });

  // Index léger de la barre de commande : mêmes champs que la
  // recherche publique, corps matériel/moral omis (le moteur retombe
  // sur titre + légal + groupe, comme un premier niveau de recherche).
  const searchInfractions = rawCatalog.map((i) => ({
    id: i.id,
    infraction: i.infraction,
    legal: i.legal,
    groupTitle: i.groupTitle,
    materiel: '',
    moral: '',
  }));
  const searchFondamentaux = courseSummaries.map((c) => ({
    slug: c.slug,
    title: c.title,
    description: c.description,
    tags: c.tags ?? [],
  }));
  const slugById: Record<string, string> = {};
  for (const [id, slug] of slugMap) slugById[id] = slug;

  return (
    <>
      <FrequenceHomeShell
        catalogTotal={catalog.length}
        fondamentauxTotal={fondamentauxTotal}
        quizTotal={quizQuestions.length}
        flashcardsTotal={flashcardsData.length}
        epreuvesTotal={Object.keys(EXAM_SHORT_LABEL).length}
        missionQuests={mission.quests}
        missionDurationLabel={null}
        sceneVol={sceneVol}
        searchInfractions={searchInfractions}
        searchFondamentaux={searchFondamentaux}
        slugById={slugById}
      />
      <HomeInfractionsSeoIndex catalog={catalog} />
    </>
  );
}
