import type { HomeResume } from '@/components/home/home-page-client';
import { getSession } from '@/features/account/controllers/get-session';
import { getDailyHabit } from '@/features/habit/get-daily-habit';
import { buildExamCompass } from '@/lib/exam-compass';
import {
  buildFrequenceHomeState,
  type FrequenceHomeState,
} from '@/lib/frequence-home-state';

export type HomeStatePayload = {
  resume: HomeResume | null;
  frequence: FrequenceHomeState | null;
};

/**
 * États personnalisés de l'accueil (bloc « Reprendre » de l'ancien
 * accueil et du hub, état FRÉQUENCE du Lot 3 de la refonte), calculés
 * pour le visiteur connecté.
 *
 * C'était exactement le calcul de l'ancienne page d'accueil serveur ;
 * il ne doit plus être exécuté pendant le rendu de `/` (il lit la
 * session et forçait `private, no-store` sur la page la plus visitée).
 * Il n'est appelé que par `/api/home-state`, dont la réponse est
 * `private, no-store`. Les deux états partagent UN seul calcul
 * d'habitude du jour (mission, série, relevé) : mêmes sources, mêmes
 * chiffres, zéro écart entre les surfaces. Tout échec de lecture
 * retombe sur `null` (vitrine anonyme), jamais d'erreur — comportement
 * historique conservé.
 */
export async function getHomeState(): Promise<HomeStatePayload> {
  try {
    const session = await getSession();
    if (!session) return { resume: null, frequence: null };

    const habit = await getDailyHabit(session.user.id, null).catch(() => null);
    if (!habit) return { resume: null, frequence: null };

    const displayName =
      (session.user.user_metadata as { full_name?: string } | null)?.full_name?.trim() ||
      session.user.email?.split('@')[0] ||
      null;

    // Boussole du jour J (Lot 1) : même dérivation partagée que le
    // badge de la carte mission au dashboard — mêmes libellés, mêmes
    // chiffres, zéro écart entre l'accueil connecté et le dashboard.
    const compass = buildExamCompass({
      examPhase: habit.examPhase,
      daysUntilExam: habit.daysUntilExam,
      examSessionId: habit.examSessionId,
      examSessionIsPlanningAnchor: habit.examSessionIsPlanningAnchor,
      questsTotal: habit.mission.quests.length,
    });

    const resume: HomeResume = {
      displayName,
      compassLine: compass.line,
      // Mission déjà terminée : la durée de la mission complète serait
      // une information périmée (correctif D6, aligné sur la carte).
      missionDurationLabel: habit.mission.isComplete ? null : compass.missionDurationLabel,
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

    return { resume, frequence: buildFrequenceHomeState(habit, displayName) };
  } catch {
    return { resume: null, frequence: null };
  }
}

/** Bloc « Reprendre » seul (compatibilité des appelants historiques). */
export async function getHomeResume(): Promise<HomeResume | null> {
  return (await getHomeState()).resume;
}
