import { themeShortLabel } from '@/data/fascicules-list';
import {
  type ExamPhase,
  getExamPhaseForParisDay,
  getSignedDaysUntilExamForParisDay,
} from '@/lib/exam-phase';
import {
  type ExamSessionId,
  resolveExamSession,
} from '@/lib/exam-session';
import {
  addDaysToDayId,
  computeStreak,
  isQuotaReservationJournalRow,
  parisDayId,
  realActivityDays,
  type StreakState,
} from '@/lib/habit';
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

/** Échéances réelles de demain (jour Europe/Paris), par file de révision. */
export type TomorrowDue = {
  /** Jour Paris de demain (`YYYY-MM-DD`). */
  parisDay: string;
  /** Flashcards dont l'échéance tombe demain. */
  flashcardsDueTomorrow: number;
  /** Flashcards déjà dues aujourd'hui ou avant (elles resteront dues demain). */
  flashcardsAlreadyDue: number;
  /** Définitions Par cœur dont l'échéance tombe demain. */
  parCoeurDueTomorrow: number;
  /** Définitions Par cœur déjà dues aujourd'hui ou avant. */
  parCoeurAlreadyDue: number;
};

/** Thème déjà tenté au record le plus faible, avec son historique réel. */
export type WeakestTheme = {
  numero: number;
  titre: string;
  /** Meilleur score obtenu sur ce thème (0–100). */
  bestPercent: number;
  /** Nombre de sessions de quiz enregistrées sur ce thème. */
  attempts: number;
  href: string;
};

/**
 * L'unique action suivante évidente : la première quête non terminée de la
 * mission, ou le rendez-vous de demain quand la mission est complète.
 * Le dashboard n'affiche qu'un seul CTA primaire, aligné sur cette action.
 */
export type HabitNextAction = {
  label: string;
  detail: string;
  href: string;
  ctaLabel: string;
  kind: 'mission_quest' | 'tomorrow';
};

export type ActivityWeekDay = {
  parisDay: string;
  active: boolean;
  isToday: boolean;
  /**
   * Nombre d'actions réelles du journal ce jour-là (lignes hors
   * réservations de quota) — la hauteur des barres du relevé de
   * semaine FRÉQUENCE (Lot 3 de la refonte). `active` vaut exactement
   * `actions > 0` : même filtre, aucune seconde source.
   */
  actions: number;
};

export type DailyHabit = {
  parisDay: string;
  /**
   * Phase de préparation du jour (lot 1) : 'consolider' | 'simulations',
   * ou `null` quand aucune phase ne s'applique (épreuve passée ou pas de
   * date datée — session de juin 2027). Dérivée du jour Paris de la mission
   * et de la date globale, jamais d'une déclaration inventée.
   */
  examPhase: ExamPhase | null;
  /**
   * Jours calendaires avant l'épreuve datée quand une phase s'applique
   * (J-7…J-0 en Simulations, ≥ 8 en Consolider) ; `null` sinon — après
   * l'épreuve on n'affiche pas un « J-0 » éternel.
   */
  daysUntilExam: number | null;
  /**
   * Session visée résolue pour ce jour (pièce « date choisie ») : choix
   * explicite du candidat ou, à défaut, session la plus proche non
   * passée. Sert uniquement aux libellés (badges, liens) — la phase et
   * le J-x ci-dessus restent la source des calculs.
   */
  examSessionId: ExamSessionId;
  /** Vrai quand la session visée est juin 2027 : date = ancre de planification, pas un jour officiel. */
  examSessionIsPlanningAnchor: boolean;
  /** Jour Paris de la date effective de la session visée. */
  examSessionEffectiveParisDay: string;
  streak: StreakState;
  mission: DailyMission;
  readiness: ReadinessIndex;
  xpTotal: number | null;
  tomorrow: TomorrowDue;
  weakestTheme: WeakestTheme | null;
  nextAction: HabitNextAction;
  /** 7 derniers jours Paris (aujourd'hui inclus), activité réelle du journal. */
  activityWeek: ActivityWeekDay[];
};

export type JournalRow = {
  kind: string;
  paris_day: string;
  source_ref: string;
  idempotency_key?: string | null;
};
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
  /**
   * Unités de quota réservées aujourd'hui (table quota_reservations),
   * distinctes de l'activité réalisée : ouvrir/abandonner réserve sans
   * progresser. Plafonne les cibles de quête au quota réellement
   * restant, sans jamais valider une quête.
   */
  reservedToday?: { quizQuestions: number; flashcards: number };
};

function parisDayOf(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  return Number.isFinite(date.getTime()) ? parisDayId(date) : null;
}

/**
 * Échéances d'une file de révision, dédupliquées par carte (une même carte
 * peut exister en plusieurs scopes : on retient son échéance la plus
 * ancienne). Aucune projection : seules les dates SM-2 déjà planifiées.
 */
function dueCounts(
  rows: readonly CardRow[],
  parisDay: string,
  tomorrowDay: string,
): { dueTomorrow: number; alreadyDue: number } {
  const earliestByCard = new Map<string, string>();
  for (const row of rows) {
    const cardId = row.card_id?.trim();
    const dueDay = parisDayOf(row.next_review_at);
    if (!cardId || !dueDay) continue;
    const existing = earliestByCard.get(cardId);
    if (!existing || dueDay < existing) earliestByCard.set(cardId, dueDay);
  }
  let dueTomorrow = 0;
  let alreadyDue = 0;
  for (const dueDay of earliestByCard.values()) {
    if (dueDay === tomorrowDay) dueTomorrow += 1;
    else if (dueDay <= parisDay) alreadyDue += 1;
  }
  return { dueTomorrow, alreadyDue };
}

const QUEST_CTA_LABELS: Record<string, string> = {
  due_cards: 'Réviser →',
  quiz_mistakes: 'Retravailler →',
  quiz_weak_theme: 'Lancer le quiz →',
  quiz_global: 'Lancer le quiz →',
  definitions: 'Travailler le Par cœur →',
  chaine: 'Enchaîner →',
  lesson: 'Continuer →',
  reading: 'Lire la fiche →',
  simulation: 'Lancer la simulation →',
};

/** Assemblage pur (testable) : lignes réelles -> série, mission, indice. */
export function assembleDailyHabit(input: {
  rows: DailyHabitRows;
  parisDay: string;
  hasFullAccess: boolean;
  nextLesson: { title: string; href: string } | null;
  now?: Date;
  /**
   * Date d'épreuve datée à utiliser pour la phase (lot 1). Par défaut la
   * date effective de la session visée (voir `examSessionChoice`) ;
   * `null` explicite = aucune session datée → aucune phase.
   */
  examDate?: Date | null;
  /**
   * Session visée par le candidat (pièce « date choisie »). Précédence :
   * si `examDate` est explicitement fourni (y compris `null`), il fait
   * foi et le comportement historique est inchangé ; sinon la date
   * effective vient de `resolveExamSession(examSessionChoice, jour Paris
   * de la mission)` — choix explicite, ou session la plus proche.
   */
  examSessionChoice?: ExamSessionId | null;
  /**
   * Compte à rebours plafonné fourni par l'appelant serveur
   * (`getDaysUntilExam()`, aucune requête nouvelle). Il ne sert qu'à
   * exposer `daysUntilExam` quand une phase s'applique : la phase, elle,
   * est toujours déduite de l'écart signé, car la valeur plafonnée vaut
   * encore 0 après l'épreuve.
   */
  daysUntilExam?: number | null;
  /**
   * Chaîne de qualification proposable (lot 2, fusion chaine-essentiel) :
   * transmise telle quelle au compositeur de mission. L'appelant serveur
   * la déduit du catalogue public des sujets ; absente, aucune quête
   * `chaine` n'est composée.
   */
  chaineDisponible?: boolean;
  /**
   * Chaînes terminées aujourd'hui, quand l'appelant les connaît. Le
   * serveur ne les connaît pas (registre local de l'appareil, lu côté
   * client par `DailyMissionCard` via `applyChaineProgressToMission`) :
   * absent, la quête part à 0 et sa progression réelle est appliquée à
   * l'affichage, jamais inventée ici.
   */
  chainesTerminees?: number;
}): DailyHabit {
  const { rows, parisDay } = input;
  // Phase du jour (lot 1) : écart signé entre le jour Paris de la mission
  // et la date d'épreuve — voir `exam-phase.ts` (bascule V1). La date
  // effective vient de la session visée résolue pour le jour Paris de la
  // mission, sauf `examDate` explicite qui garde la précédence (voir
  // l'input `examSessionChoice`).
  const resolvedSession = resolveExamSession(
    input.examSessionChoice ?? null,
    new Date(`${parisDay}T12:00:00Z`),
  );
  const examDate = input.examDate === undefined ? resolvedSession.effectiveDate : input.examDate;
  const signedDaysUntilExam = getSignedDaysUntilExamForParisDay(parisDay, examDate);
  const examPhase = getExamPhaseForParisDay(parisDay, examDate);
  const daysUntilExam: number | null =
    examPhase === null || signedDaysUntilExam === null
      ? null
      : input.daysUntilExam != null && input.daysUntilExam >= 0
        ? input.daysUntilExam
        : signedDaysUntilExam;
  // Activité réelle uniquement : les anciennes lignes de réservation
  // quota: du journal (ouverture de session sans réponse) ne valident
  // ni la série, ni une quête, ni la semaine d'activité.
  const realJournal = rows.journal.filter((r) => !isQuotaReservationJournalRow(r));
  const streak = computeStreak(realActivityDays(rows.journal), parisDay);

  const journalToday = realJournal.filter((r) => r.paris_day === parisDay);
  // Réservations du jour : table dédiée si fournie, sinon anciennes
  // lignes quota: du journal (transition). Max, pas somme : l'amorçage
  // recopie les anciennes réservations dans la table dédiée.
  const legacyReservedToday = (kind: string) =>
    rows.journal.filter(
      (r) => r.paris_day === parisDay && r.kind === kind && isQuotaReservationJournalRow(r),
    ).length;
  const reservedQuiz = Math.max(rows.reservedToday?.quizQuestions ?? 0, legacyReservedToday('quiz_session'));
  const reservedFlashcards = Math.max(
    rows.reservedToday?.flashcards ?? 0,
    legacyReservedToday('flashcard_review'),
  );
  const distinctToday = (kind: string) =>
    new Set(journalToday.filter((r) => r.kind === kind).map((r) => r.source_ref)).size;

  // Les lignes « Par cœur » (scope `par-coeur`, fiches infractions) vivent
  // dans la même table que les flashcards : elles ne doivent ni gonfler
  // les cartes dues/ancrées (dénominateur 425) ni consommer le quota
  // flashcards. Les définitions ont leur propre composante (168).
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

  // Thème le plus faible parmi ceux déjà tentés (meilleur score par thème),
  // avec le nombre réel de sessions sur ce thème : un record issu d'une
  // seule session ne se présente pas comme un diagnostic définitif.
  const bestByTheme = quizThemeBestScores(
    rows.quizAttempts.map((a) => ({ fasciculeNum: a.fascicule_num, percent: a.percent })),
  );
  const attemptsByTheme = new Map<number, number>();
  for (const attempt of rows.quizAttempts) {
    if (attempt.fascicule_num === null || !bestByTheme.has(attempt.fascicule_num)) continue;
    attemptsByTheme.set(
      attempt.fascicule_num,
      (attemptsByTheme.get(attempt.fascicule_num) ?? 0) + 1,
    );
  }
  let weakestTheme: WeakestTheme | null = null;
  for (const [numero, bestPercent] of bestByTheme) {
    if (!weakestTheme || bestPercent < weakestTheme.bestPercent) {
      weakestTheme = {
        numero,
        titre: themeShortLabel(numero),
        bestPercent,
        attempts: attemptsByTheme.get(numero) ?? 0,
        href: `/entrainement/quiz?mode=module&f=${numero}`,
      };
    }
  }

  const masteredIds = rows.mastery.filter((m) => m.mastered).map((m) => m.infraction_id);

  const mission = buildDailyMission({
    parisDay,
    examPhase,
    hasFullAccess: input.hasFullAccess,
    dueCards: flashcardRows.map((c) => ({
      cardId: c.card_id,
      nextReviewAt: c.next_review_at,
      intervalDays: c.interval_days ?? 0,
      scope: c.scope ?? undefined,
    })),
    // Définitions Par cœur dues : file SM-2 propre (scope `par-coeur`),
    // jamais mélangée aux flashcards dues ci-dessus. Progression du
    // jour = lignes Par cœur réellement mises à jour aujourd'hui.
    parCoeurDueCards: rows.flashcardReviews
      .filter((c) => c.scope === 'par-coeur')
      .map((c) => ({
        cardId: c.card_id,
        nextReviewAt: c.next_review_at,
        intervalDays: c.interval_days ?? 0,
        scope: c.scope ?? undefined,
      })),
    parCoeurReviewedToday: new Set(
      rows.flashcardReviews
        .filter((c) => c.scope === 'par-coeur' && parisDayOf(c.updated_at) === parisDay)
        .map((c) => c.card_id),
    ).size,
    now: input.now,
    // La file d'erreurs quiz vit en localStorage : côté serveur on ne
    // l'invente pas, la quête quiz vise le thème faible réel.
    mistakeCount: 0,
    weakestTheme,
    masteredDefinitions: new Set(masteredIds).size,
    totalDefinitions: READINESS_TOTALS.definitions,
    nextLesson: input.nextLesson,
    // usedToday = réservé (quota consommé, réalisé ou non) ;
    // doneToday = réalisé (réponses / notations). Ne jamais confondre.
    usedToday: { quizQuestions: reservedQuiz, flashcards: reservedFlashcards },
    doneToday: {
      flashcardsReviewed: flashcardsToday,
      quizQuestions: quizQuestionsToday,
      definitionsMastered: definitionsToday,
      lessonsCompleted: lessonsToday,
      chainesTerminees: input.chainesTerminees,
    },
    chaineDisponible: input.chaineDisponible,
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

  // Bloc « demain » : échéances SM-2 réelles de demain, flashcards et
  // Par cœur séparés (même table, scopes distincts). Ce qui est déjà dû
  // aujourd'hui ou avant est compté à part : il restera dû demain, sans
  // être présenté comme une échéance de demain.
  const tomorrowDay = addDaysToDayId(parisDay, 1);
  const flashcardsDue = dueCounts(flashcardRows, parisDay, tomorrowDay);
  const parCoeurDue = dueCounts(
    rows.flashcardReviews.filter((c) => c.scope === 'par-coeur'),
    parisDay,
    tomorrowDay,
  );
  const tomorrow: TomorrowDue = {
    parisDay: tomorrowDay,
    flashcardsDueTomorrow: flashcardsDue.dueTomorrow,
    flashcardsAlreadyDue: flashcardsDue.alreadyDue,
    parCoeurDueTomorrow: parCoeurDue.dueTomorrow,
    parCoeurAlreadyDue: parCoeurDue.alreadyDue,
  };

  // Une seule action suivante évidente : première quête non terminée.
  // Mission complète : le rendez-vous de demain, sans pousser de session
  // supplémentaire ni culpabiliser.
  const firstTodo = mission.quests.find((q) => q.status === 'todo') ?? null;
  const tomorrowTotal = tomorrow.flashcardsDueTomorrow + tomorrow.parCoeurDueTomorrow;
  const nextAction: HabitNextAction = firstTodo
    ? {
        label: firstTodo.label,
        detail: `${firstTodo.detail} · ${firstTodo.progress}/${firstTodo.target} ${firstTodo.unit}`,
        href: firstTodo.href,
        ctaLabel: QUEST_CTA_LABELS[firstTodo.kind] ?? 'Commencer →',
        kind: 'mission_quest',
      }
    : {
        label: 'Mission du jour terminée',
        detail:
          tomorrowTotal > 0
            ? `Demain, ${tomorrowTotal} révision${tomorrowTotal > 1 ? 's' : ''} arriver${tomorrowTotal > 1 ? 'ont' : 'a'} à échéance. Le repos est protégé : votre série tiendra.`
            : 'Aucune échéance de révision demain. Le repos est protégé : votre série tiendra, la mission se recomposera à votre retour.',
        href: '#dashboard-demain',
        ctaLabel: 'Voir demain →',
        kind: 'tomorrow',
      };

  const activeDays = new Set(realActivityDays(rows.journal));
  const actionsByDay = new Map<string, number>();
  for (const row of realJournal) {
    actionsByDay.set(row.paris_day, (actionsByDay.get(row.paris_day) ?? 0) + 1);
  }
  const activityWeek: ActivityWeekDay[] = Array.from({ length: 7 }, (_, i) => {
    const day = addDaysToDayId(parisDay, i - 6);
    return {
      parisDay: day,
      active: activeDays.has(day),
      isToday: day === parisDay,
      actions: actionsByDay.get(day) ?? 0,
    };
  });

  return {
    parisDay,
    examPhase,
    daysUntilExam,
    examSessionId: resolvedSession.id,
    examSessionIsPlanningAnchor: resolvedSession.isPlanningAnchor,
    examSessionEffectiveParisDay: resolvedSession.session.effectiveParisDay,
    streak,
    mission,
    readiness,
    xpTotal: rows.xpTotal,
    tomorrow,
    weakestTheme,
    nextAction,
    activityWeek,
  };
}

