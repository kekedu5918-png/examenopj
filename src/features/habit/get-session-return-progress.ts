'use server';

import { getSession } from '@/features/account/controllers/get-session';
import { getDailyHabit } from '@/features/habit/get-daily-habit';
import { getUserFullProgress, pickNextLessonFromProgress } from '@/lib/learningPath';
import type { ReadinessComponentKey } from '@/lib/readiness';
import type { SessionReturnKind } from '@/lib/session-return';

/**
 * Progression compte affichée en fin de session (lot A) : mission du
 * jour, indice de préparation et série, calculés par les moteurs
 * existants (`getDailyHabit` → mission/indice/série) depuis les lignes
 * réelles du compte. Même prochaine leçon que le dashboard pour que la
 * mission affichée ici soit celle du dashboard.
 *
 * Visiteur ou erreur : `null`, l'écran affiche alors l'état honnête
 * « session sur cet appareil » sans aucun chiffre de compte inventé.
 * Aucune donnée de contenu ne transite ici, uniquement des compteurs.
 */

export type SessionReturnProgress = {
  streakDays: number;
  /** Jour déjà validé par l'activité du jour (journal réel). */
  activeToday: boolean;
  mission: {
    completedCount: number;
    totalCount: number;
    isComplete: boolean;
    /** Première quête non terminée, ou `null` si mission bouclée. */
    nextQuest: { label: string; href: string; progress: number; target: number; unit: string } | null;
  };
  readiness: {
    /** `null` en calibration : aucune valeur unique présentée comme un niveau. */
    index: number | null;
    isCalibrating: boolean;
    /** Composante liée au mode qui vient de se terminer (détail réel). */
    componentDetail: string;
  };
};

const COMPONENT_BY_KIND: Record<SessionReturnKind, ReadinessComponentKey> = {
  quiz: 'quizThemes',
  flashcards: 'anchoredCards',
  'par-coeur': 'definitions',
  // L'examen blanc n'alimente aucune composante de l'indice : on montre
  // la composante quiz, la plus proche, sans prétendre qu'il l'a bougée.
  'examen-blanc': 'quizThemes',
};

export async function getSessionReturnProgressAction(
  kind: SessionReturnKind,
): Promise<SessionReturnProgress | null> {
  if (kind !== 'quiz' && kind !== 'flashcards' && kind !== 'par-coeur' && kind !== 'examen-blanc') {
    return null;
  }
  try {
    const session = await getSession();
    if (!session?.user?.id) return null;

    const pathProgress = await getUserFullProgress(session.user.id).catch(() => []);
    const pathPick = pickNextLessonFromProgress(pathProgress);
    const habit = await getDailyHabit(
      session.user.id,
      pathPick ? { title: `${pathPick.moduleTitle} — ${pathPick.lessonTitle}`, href: pathPick.href } : null,
    );

    const nextQuest = habit.mission.quests.find((q) => q.status !== 'done') ?? null;
    const component = habit.readiness.components.find((c) => c.key === COMPONENT_BY_KIND[kind]);

    return {
      streakDays: habit.streak.currentStreak,
      activeToday: habit.streak.activeToday,
      mission: {
        completedCount: habit.mission.completedCount,
        totalCount: habit.mission.quests.length,
        isComplete: habit.mission.isComplete,
        nextQuest: nextQuest
          ? {
              label: nextQuest.label,
              href: nextQuest.href,
              progress: nextQuest.progress,
              target: nextQuest.target,
              unit: nextQuest.unit,
            }
          : null,
      },
      readiness: {
        index: habit.readiness.calibration.isCalibrating ? null : habit.readiness.index,
        isCalibrating: habit.readiness.calibration.isCalibrating,
        componentDetail: component?.detail ?? '',
      },
    };
  } catch (e) {
    console.error('[getSessionReturnProgress] progression indisponible, état honnête affiché', e);
    return null;
  }
}
