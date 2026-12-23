import type { Metadata } from 'next';
import { cookies } from 'next/headers';

import { HERO_PLAYED_COOKIE } from '@/components/home/hero-intro';
import { HomeInfractionsSeoIndex } from '@/components/home/home-infractions-seo-index';
import { HomePageClient, type HomeResume } from '@/components/home/home-page-client';
import { INFRACTION_FAMILY_OPTIONS } from '@/data/infractions-family-filter';
import { quizQuestions } from '@/data/quiz-questions';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { getSession } from '@/features/account/controllers/get-session';
import { getDailyHabit } from '@/features/habit/get-daily-habit';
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
 * Accueil hybride : la session est lue côté serveur (mécanisme en place,
 * inchangé — aucune lecture de session ajoutée côté client ni serveur).
 * Accueil « une question, trois portes » (revue générale 2026-12-23,
 * chantier 2) : le premier écran demande « Tu fais quoi, là,
 * maintenant ? ». Visiteur connecté → porte « Reprendre » en premier
 * (mission, dues, point faible réels). Visiteur anonyme → portes
 * « Réviser un thème » / « M'entraîner » / compte gratuit, puis le
 * parcours « Par où commencer ». Tarifs complets sur /pricing et FAQ
 * longue hors de l'accueil : il ne reste qu'un renvoi d'une ligne et
 * l'index SEO replié. Tout échec de lecture retombe sur la vitrine
 * anonyme, jamais d’erreur.
 */
export default async function HomePage() {
  // Animation d'ouverture du hero : une seule fois par session. Le cookie
  // de session est posé côté client après le premier affichage
  // (HomeHeroSessionMark) ; s'il est présent, le hero est rendu statique
  // côté serveur — aucun rejeu, aucun flash avant hydratation.
  const heroIntroPlayed = cookies().get(HERO_PLAYED_COOKIE)?.value === '1';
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

  let resume: HomeResume | null = null;
  try {
    const session = await getSession();
    if (session) {
      const habit = await getDailyHabit(session.user.id, null).catch(() => null);
      if (habit) {
        const displayName =
          (session.user.user_metadata as { full_name?: string } | null)?.full_name?.trim() ||
          session.user.email?.split('@')[0] ||
          null;
        resume = {
          displayName,
          nextAction: {
            label: habit.nextAction.label,
            detail: habit.nextAction.detail,
            href: habit.nextAction.href,
            ctaLabel: habit.nextAction.ctaLabel,
          },
          questsDone: habit.mission.quests.filter((q) => q.status === 'done').length,
          questsTotal: habit.mission.quests.length,
          dueToday: habit.tomorrow.flashcardsAlreadyDue + habit.tomorrow.parCoeurAlreadyDue,
          weakestTheme: habit.weakestTheme
            ? {
                titre: habit.weakestTheme.titre,
                bestPercent: habit.weakestTheme.bestPercent,
                href: habit.weakestTheme.href,
              }
            : null,
        };
      }
    }
  } catch {
    resume = null;
  }

  return (
    <>
      <HomePageClient
        catalogTotal={catalog.length}
        quizTotal={quizQuestions.length}
        infractionPreview={infractionPreview}
        resume={resume}
        heroIntroPlayed={heroIntroPlayed}
      />
      <HomeInfractionsSeoIndex catalog={catalog} />
    </>
  );
}
