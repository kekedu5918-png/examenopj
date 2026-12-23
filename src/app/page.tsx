import type { Metadata } from 'next';

import { HomeInfractionsSeoIndex } from '@/components/home/home-infractions-seo-index';
import { HomePagePersonalized } from '@/components/home/home-page-personalized';
import { INFRACTION_FAMILY_OPTIONS } from '@/data/infractions-family-filter';
import { quizQuestions } from '@/data/quiz-questions';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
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
 * Accueil « une question, trois portes » (revue générale 2026-12-23,
 * chantier 2) : visiteur connecté → porte « Reprendre » en premier dès
 * l'état personnalisé chargé ; visiteur anonyme → portes « Réviser un
 * thème » / « M'entraîner » / compte gratuit, puis « Par où commencer ».
 */
export const revalidate = 3600;

export default async function HomePage() {
  const catalog = toPublicInfractionsCatalog(getInfractionsCatalog());
  const infractionPreview = catalog.slice(0, 12).map((i) => {
    const fam = i.family;
    const familleLabel = INFRACTION_FAMILY_OPTIONS.find((o) => o.id === fam)?.label ?? 'Référentiel';
    return {
      id: i.id,
      infraction: i.infraction,
      familleLabel,
    };
  });

  return (
    <>
      <HomePagePersonalized
        catalogTotal={catalog.length}
        quizTotal={quizQuestions.length}
        infractionPreview={infractionPreview}
      />
      <HomeInfractionsSeoIndex catalog={catalog} />
    </>
  );
}
