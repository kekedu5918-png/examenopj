import type { HomeResume } from '@/components/home/home-page-client';
import { getSession } from '@/features/account/controllers/get-session';
import { getDailyHabit } from '@/features/habit/get-daily-habit';

/**
 * Bloc « Reprendre » personnalisé de l'accueil (mission du jour, dues,
 * point faible), calculé pour le visiteur connecté.
 *
 * C'était exactement le calcul de l'ancienne page d'accueil serveur ;
 * il ne doit plus être exécuté pendant le rendu de `/` (il lit la
 * session et forçait `private, no-store` sur la page la plus visitée).
 * Il n'est appelé que par `/api/home-state`, dont la réponse est
 * `private, no-store`. Tout échec de lecture retombe sur `null`
 * (vitrine anonyme), jamais d'erreur — comportement historique conservé.
 */
export async function getHomeResume(): Promise<HomeResume | null> {
  try {
    const session = await getSession();
    if (!session) return null;

    const habit = await getDailyHabit(session.user.id, null).catch(() => null);
    if (!habit) return null;

    const displayName =
      (session.user.user_metadata as { full_name?: string } | null)?.full_name?.trim() ||
      session.user.email?.split('@')[0] ||
      null;

    return {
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
  } catch {
    return null;
  }
}
