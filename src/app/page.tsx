import type { Metadata } from 'next';

import { HomeInfractionsSeoIndex } from '@/components/home/home-infractions-seo-index';
import { HomePagePersonalized } from '@/components/home/home-page-personalized';
import type { HomeSceneVol } from '@/components/home/home-product-scene';
import { flashcardsData } from '@/data/flashcards-data';
import { INFRACTION_FAMILY_OPTIONS } from '@/data/infractions-family-filter';
import { quizQuestions } from '@/data/quiz-questions';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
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

  return (
    <>
      <HomePagePersonalized
        catalogTotal={catalog.length}
        quizTotal={quizQuestions.length}
        flashcardsTotal={flashcardsData.length}
        infractionPreview={infractionPreview}
        sceneVol={sceneVol}
      />
      <HomeInfractionsSeoIndex catalog={catalog} />
    </>
  );
}
