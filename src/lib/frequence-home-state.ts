import type { DailyHabit } from '@/lib/daily-habit';
import { buildExamCompass } from '@/lib/exam-compass';
import type { MissionQuest } from '@/lib/mission';

/**
 * État personnalisé de l'accueil FRÉQUENCE (Lot 3 de la refonte,
 * 2026-12-30) : la mission du jour avec sa progression réelle, la
 * prochaine action, et le relevé de semaine — tout est dérivé du
 * `DailyHabit` du compte (journal d'activité réel, jour Europe/Paris),
 * par le même assemblage que le dashboard et le bloc « Reprendre ».
 *
 * Règle du relevé (décision de Kevin, 2026-12-30, déléguée à Plume) :
 * - `active` : au moins un jour d'activité dans la fenêtre des 7
 *   derniers jours → le relevé s'affiche, sur vraies données ;
 * - `idle` : le compte a déjà une activité, mais aucune dans la
 *   fenêtre → le relevé est masqué, remplacé par l'invitation à
 *   relancer une session (jamais de barres à zéro, ça a l'air cassé) ;
 * - `never` : aucune activité du tout → même invitation, formulée
 *   pour la première session.
 * Aucune valeur de démonstration, étiquetée ou non, ne transite par
 * cet état : chaque chiffre vient d'une ligne réelle du compte.
 */

export type FrequenceQuestState = Pick<
  MissionQuest,
  'id' | 'kind' | 'label' | 'detail' | 'href' | 'target' | 'progress' | 'unit' | 'status'
>;

export type FrequenceWeekDayState = {
  parisDay: string;
  actions: number;
  active: boolean;
  isToday: boolean;
};

export type FrequenceWeekState = {
  state: 'active' | 'idle' | 'never';
  days: FrequenceWeekDayState[];
  /** Jours actifs dans la fenêtre des 7 derniers jours. */
  activeDays: number;
  /** Actions réelles du journal dans la fenêtre. */
  totalActions: number;
  /** Série en cours (jours de relève), repos protégé compris. */
  streakDays: number;
  /** Cartes SM-2 ancrées (intervalle ≥ 6 jours), dédupliquées. */
  anchoredCount: number;
  /** Part des cartes ancrées dans le deck complet, en %. */
  anchoredPercent: number;
};

export type FrequenceHomeState = {
  displayName: string | null;
  compassLine: string | null;
  missionDurationLabel: string | null;
  quests: FrequenceQuestState[];
  questsDone: number;
  questsTotal: number;
  missionComplete: boolean;
  nextAction: { label: string; detail: string; href: string; ctaLabel: string; kind: 'mission_quest' | 'tomorrow' };
  weakestTheme: { titre: string; bestPercent: number; href: string } | null;
  week: FrequenceWeekState;
};

/** Assemblage pur : `DailyHabit` réel du compte → état de l'accueil FRÉQUENCE. */
export function buildFrequenceHomeState(
  habit: DailyHabit,
  displayName: string | null,
): FrequenceHomeState {
  // Boussole du jour J : même dérivation partagée que le bloc
  // « Reprendre » et le dashboard — mêmes libellés, mêmes chiffres.
  const compass = buildExamCompass({
    examPhase: habit.examPhase,
    daysUntilExam: habit.daysUntilExam,
    examSessionId: habit.examSessionId,
    examSessionIsPlanningAnchor: habit.examSessionIsPlanningAnchor,
    questsTotal: habit.mission.quests.length,
  });

  const days: FrequenceWeekDayState[] = habit.activityWeek.map((d) => ({
    parisDay: d.parisDay,
    actions: d.actions,
    active: d.active,
    isToday: d.isToday,
  }));
  const activeDays = days.filter((d) => d.active).length;
  const anchored = habit.readiness.components.find((c) => c.key === 'anchoredCards');

  return {
    displayName,
    compassLine: compass.line,
    // Mission déjà terminée : la durée de la mission complète serait
    // une information périmée (même correctif que le bloc Reprendre).
    missionDurationLabel: habit.mission.isComplete ? null : compass.missionDurationLabel,
    quests: habit.mission.quests.map((q) => ({
      id: q.id,
      kind: q.kind,
      label: q.label,
      detail: q.detail,
      href: q.href,
      target: q.target,
      progress: q.progress,
      unit: q.unit,
      status: q.status,
    })),
    questsDone: habit.mission.quests.filter((q) => q.status === 'done').length,
    questsTotal: habit.mission.quests.length,
    missionComplete: habit.mission.isComplete,
    nextAction: {
      label: habit.nextAction.label,
      detail: habit.nextAction.detail,
      // Mission terminée : l'action « demain » de l'habitude pointe
      // l'ancre `#dashboard-demain`, qui vit sur le dashboard — depuis
      // l'accueil, on y mène par l'URL complète, jamais par une ancre
      // morte sur la page courante.
      href:
        habit.nextAction.kind === 'tomorrow'
          ? '/dashboard#dashboard-demain'
          : habit.nextAction.href,
      ctaLabel: habit.nextAction.ctaLabel,
      kind: habit.nextAction.kind,
    },
    weakestTheme: habit.weakestTheme
      ? {
          titre: habit.weakestTheme.titre,
          bestPercent: habit.weakestTheme.bestPercent,
          href: habit.weakestTheme.href,
        }
      : null,
    week: {
      state: activeDays > 0 ? 'active' : habit.streak.totalActivityDays > 0 ? 'idle' : 'never',
      days,
      activeDays,
      totalActions: days.reduce((sum, d) => sum + d.actions, 0),
      streakDays: habit.streak.currentStreak,
      anchoredCount: anchored?.numerator ?? 0,
      anchoredPercent: Math.round((anchored?.ratio ?? 0) * 100),
    },
  };
}

const QUEST_KINDS = new Set([
  'due_cards',
  'quiz_mistakes',
  'quiz_weak_theme',
  'quiz_global',
  'definitions',
  'lesson',
  'reading',
  'targeted_session',
  'simulation',
  'chaine',
]);
const QUEST_UNITS = new Set(['cartes', 'questions', 'définitions', 'leçon', 'fiche', 'sujet', 'chaîne']);

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null;
}

function parseQuest(v: unknown): FrequenceQuestState | null {
  if (!isRecord(v)) return null;
  if (
    typeof v.id !== 'string' ||
    typeof v.kind !== 'string' ||
    !QUEST_KINDS.has(v.kind) ||
    typeof v.label !== 'string' ||
    typeof v.detail !== 'string' ||
    typeof v.href !== 'string' ||
    typeof v.target !== 'number' ||
    typeof v.progress !== 'number' ||
    typeof v.unit !== 'string' ||
    !QUEST_UNITS.has(v.unit) ||
    (v.status !== 'done' && v.status !== 'todo')
  ) {
    return null;
  }
  return {
    id: v.id,
    kind: v.kind as FrequenceQuestState['kind'],
    label: v.label,
    detail: v.detail,
    href: v.href,
    target: v.target,
    progress: v.progress,
    unit: v.unit as FrequenceQuestState['unit'],
    status: v.status,
  };
}

function parseWeekDay(v: unknown): FrequenceWeekDayState | null {
  if (!isRecord(v)) return null;
  if (
    typeof v.parisDay !== 'string' ||
    typeof v.actions !== 'number' ||
    typeof v.active !== 'boolean' ||
    typeof v.isToday !== 'boolean'
  ) {
    return null;
  }
  return { parisDay: v.parisDay, actions: v.actions, active: v.active, isToday: v.isToday };
}

/**
 * Validation de la réponse de `/api/home-state` avant application
 * (même discipline que `parseHomeResume` / `parseHeaderState`) : toute
 * réponse malformée est rejetée — l'accueil reste sur sa version
 * anonyme plutôt que d'afficher des données incohérentes.
 */
export function parseFrequenceHomeState(value: unknown): FrequenceHomeState | null {
  if (!isRecord(value)) return null;
  const f = value.frequence;
  if (f === null || f === undefined) return null;
  if (!isRecord(f)) return null;

  if (f.compassLine !== null && typeof f.compassLine !== 'string') return null;
  if (!Array.isArray(f.quests) || f.quests.length === 0) return null;
  const quests: FrequenceQuestState[] = [];
  for (const q of f.quests) {
    const parsed = parseQuest(q);
    if (!parsed) return null;
    quests.push(parsed);
  }
  if (
    typeof f.questsDone !== 'number' ||
    typeof f.questsTotal !== 'number' ||
    typeof f.missionComplete !== 'boolean'
  ) {
    return null;
  }
  const next = f.nextAction;
  if (
    !isRecord(next) ||
    typeof next.label !== 'string' ||
    typeof next.detail !== 'string' ||
    typeof next.href !== 'string' ||
    typeof next.ctaLabel !== 'string' ||
    (next.kind !== 'mission_quest' && next.kind !== 'tomorrow')
  ) {
    return null;
  }
  const week = f.week;
  if (!isRecord(week)) return null;
  if (week.state !== 'active' && week.state !== 'idle' && week.state !== 'never') return null;
  if (!Array.isArray(week.days) || week.days.length !== 7) return null;
  const days: FrequenceWeekDayState[] = [];
  for (const d of week.days) {
    const parsed = parseWeekDay(d);
    if (!parsed) return null;
    days.push(parsed);
  }
  if (
    typeof week.activeDays !== 'number' ||
    typeof week.totalActions !== 'number' ||
    typeof week.streakDays !== 'number' ||
    typeof week.anchoredCount !== 'number' ||
    typeof week.anchoredPercent !== 'number'
  ) {
    return null;
  }
  const weakest = f.weakestTheme;
  return {
    displayName: typeof f.displayName === 'string' ? f.displayName : null,
    compassLine: typeof f.compassLine === 'string' ? f.compassLine : null,
    missionDurationLabel: typeof f.missionDurationLabel === 'string' ? f.missionDurationLabel : null,
    quests,
    questsDone: f.questsDone,
    questsTotal: f.questsTotal,
    missionComplete: f.missionComplete,
    nextAction: {
      label: next.label,
      detail: next.detail,
      href: next.href,
      ctaLabel: next.ctaLabel,
      kind: next.kind,
    },
    weakestTheme:
      isRecord(weakest) &&
      typeof weakest.titre === 'string' &&
      typeof weakest.bestPercent === 'number' &&
      typeof weakest.href === 'string'
        ? { titre: weakest.titre, bestPercent: weakest.bestPercent, href: weakest.href }
        : null,
    week: {
      state: week.state,
      days,
      activeDays: week.activeDays,
      totalActions: week.totalActions,
      streakDays: week.streakDays,
      anchoredCount: week.anchoredCount,
      anchoredPercent: week.anchoredPercent,
    },
  };
}
