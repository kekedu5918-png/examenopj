import { themeShortLabel } from '@/data/fascicules-list';
import { computeStreak, parisDayId, type StreakState } from '@/lib/habit';
import { buildDailyMission, type DailyMission } from '@/lib/mission';
import {
  computeReadinessIndex,
  quizThemeBestScores,
  READINESS_TOTALS,
  type ReadinessIndex,
} from '@/lib/readiness';

/**
 * Assemblage pur mission du jour + indice décomposé + série, depuis les
 * lignes réelles du compte. Série source unique : journal d'activité
 * (jour Europe/Paris, repos protégé). Aucune probabilité de réussite.
 */

export type DailyHabit = {
  parisDay: string;
  streak: StreakState;
  mission: DailyMission;
  readiness: ReadinessIndex;
  xpTotal: number | null;
};

export type JournalRow = { kind: string; paris_day: string; source_ref: string };
export type QuizRow = {
  fascicule_num: number | null;
  percent: number;
  total: number;
  created_at: string | null;
};
export type CardRow = {
  card_id: string;
  interval_days: number | null;
  next_review_at: string | null;
  scope: string | null;
  updated_at: string | null;
};
export type MasteryRow = { infraction_id: string; mastered: boolean; updated_at: string | null };
export type LessonRow = { lesson_id: string; score: number; completed_at: string | null };

export type DailyHabitRows = {
  journal: JournalRow[];
  quizAttempts: QuizRow[];
  flashcardReviews: CardRow[];
  mastery: MasteryRow[];
  lessonProgress: LessonRow[];
  xpTotal: number | null;
};

function parisDayOf(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  return Number.isFinite(date.getTime()) ? parisDayId(date) : null;
}

/** Assemblage pur (testable) : lignes réelles -> série, mission, indice. */
export function assembleDailyHabit(input: {
  rows: DailyHabitRows;
  parisDay: string;
  hasFullAccess: boolean;
  nextLesson: { title: string; href: string } | null;
  now?: Date;
}): DailyHabit {
  const { rows, parisDay } = input;
  const streak = computeStreak(
    rows.journal.map((r) => r.paris_day),
    parisDay,
  );

  const journalToday = rows.journal.filter((r) => r.paris_day === parisDay);
  const distinctToday = (kind: string) =>
    new Set(journalToday.filter((r) => r.kind === kind).map((r) => r.source_ref)).size;

  // Les lignes « Par cœur » (scope `par-coeur`, fiches infractions) vivent
  // dans la même table que les flashcards : elles ne doivent ni gonfler
  // les cartes dues/ancrées (dénominateur 418) ni consommer le quota
  // flashcards. Les définitions ont leur propre composante (164).
  const flashcardRows = rows.flashcardReviews.filter((c) => c.scope !== 'par-coeur');

  const quizToday = rows.quizAttempts.filter((a) => parisDayOf(a.created_at) === parisDay);
  const quizQuestionsToday = quizToday.reduce((sum, a) => sum + Math.max(0, a.total || 0), 0);
  // Flashcards du jour : journal d'abord ; à défaut (activité antérieure au
  // journal), les révisions SM-2 mises à jour aujourd'hui.
  const flashcardsFromJournal = distinctToday('flashcard_review');
  const flashcardsToday =
    flashcardsFromJournal > 0
      ? flashcardsFromJournal
      : new Set(
          flashcardRows
            .filter((c) => parisDayOf(c.updated_at) === parisDay)
            .map((c) => c.card_id),
        ).size;
  const definitionsToday = rows.mastery.filter(
    (m) => m.mastered && parisDayOf(m.updated_at) === parisDay,
  ).length;
  const lessonsFromJournal = distinctToday('lesson_completed');
  const lessonsToday =
    lessonsFromJournal > 0
      ? lessonsFromJournal
      : rows.lessonProgress.filter((l) => parisDayOf(l.completed_at) === parisDay).length;

  // Thème le plus faible parmi ceux déjà tentés (meilleur score par thème).
  const bestByTheme = quizThemeBestScores(
    rows.quizAttempts.map((a) => ({ fasciculeNum: a.fascicule_num, percent: a.percent })),
  );
  let weakestTheme: { numero: number; titre: string; bestPercent: number } | null = null;
  for (const [numero, bestPercent] of bestByTheme) {
    if (!weakestTheme || bestPercent < weakestTheme.bestPercent) {
      weakestTheme = { numero, titre: themeShortLabel(numero), bestPercent };
    }
  }

  const masteredIds = rows.mastery.filter((m) => m.mastered).map((m) => m.infraction_id);

  const mission = buildDailyMission({
    parisDay,
    hasFullAccess: input.hasFullAccess,
    dueCards: flashcardRows.map((c) => ({
      cardId: c.card_id,
      nextReviewAt: c.next_review_at,
      intervalDays: c.interval_days ?? 0,
      scope: c.scope ?? undefined,
    })),
    now: input.now,
    // La file d'erreurs quiz vit en localStorage : côté serveur on ne
    // l'invente pas, la quête quiz vise le thème faible réel.
    mistakeCount: 0,
    weakestTheme,
    masteredDefinitions: new Set(masteredIds).size,
    totalDefinitions: READINESS_TOTALS.definitions,
    nextLesson: input.nextLesson,
    usedToday: { quizQuestions: quizQuestionsToday, flashcards: flashcardsToday },
    doneToday: {
      flashcardsReviewed: flashcardsToday,
      quizQuestions: quizQuestionsToday,
      definitionsMastered: definitionsToday,
      lessonsCompleted: lessonsToday,
    },
  });

  const readiness = computeReadinessIndex({
    quizAttempts: rows.quizAttempts.map((a) => ({
      fasciculeNum: a.fascicule_num,
      percent: a.percent,
    })),
    flashcardReviews: flashcardRows.map((c) => ({
      cardId: c.card_id,
      intervalDays: c.interval_days ?? 0,
    })),
    masteredDefinitionIds: masteredIds,
    lessonProgress: rows.lessonProgress.map((l) => ({ lessonId: l.lesson_id, score: l.score })),
  });

  return { parisDay, streak, mission, readiness, xpTotal: rows.xpTotal };
}

