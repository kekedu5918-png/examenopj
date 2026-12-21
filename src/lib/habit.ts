/**
 * Socle « habitude honnête » — fonctions pures, sans I/O, consommables côté
 * client comme serveur.
 *
 * - Jour de référence unique : Europe/Paris (jamais le fuseau de l'appareil,
 *   jamais UTC). Toute la série, les quotas de mission et les clés
 *   d'idempotence XP sont exprimés en `ParisDayId` (`YYYY-MM-DD`).
 * - Série à repos protégé : un jour de repos entre deux jours d'activité ne
 *   casse pas la série (écart de 2 jours calendaires toléré, aligné sur
 *   `quiz-gamification.ts`). Deux jours de repos d'affilée la terminent.
 * - Économie XP unique : les montants sont calculés ici, côté serveur, à
 *   partir des faits vérifiés (score/total, carte, quête…). Le client ne
 *   transmet jamais un montant. Bandes quiz/leçon alignées sur l'existant
 *   `learningPath.completeLesson` (5 / 10 / 20 XP).
 */

export const HABIT_TIME_ZONE = 'Europe/Paris' as const;

/** Jour calendaire Europe/Paris au format `YYYY-MM-DD`. */
export type ParisDayId = string;

const DAY_ID_RE = /^\d{4}-\d{2}-\d{2}$/;

const parisDayFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: HABIT_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

/** Jour Europe/Paris d'un instant donné. Gère les changements d'heure (DST). */
export function parisDayId(instant: Date = new Date()): ParisDayId {
  // en-CA produit YYYY-MM-DD ; on reconstruit depuis les parties pour ne pas
  // dépendre d'un format d'affichage localisé.
  const parts = parisDayFormatter.formatToParts(instant);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}

/** Vrai si `value` est un jour calendaire réel au format `YYYY-MM-DD`. */
export function isValidDayId(value: unknown): value is ParisDayId {
  if (typeof value !== 'string' || !DAY_ID_RE.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

function dayIdToUtcMs(dayId: ParisDayId): number {
  const [y, m, d] = dayId.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

/** Ajoute `delta` jours calendaires à un jour (arithmétique calendaire pure). */
export function addDaysToDayId(dayId: ParisDayId, delta: number): ParisDayId {
  const date = new Date(dayIdToUtcMs(dayId) + Math.trunc(delta) * 86_400_000);
  return date.toISOString().slice(0, 10);
}

/** Écart calendaire `to - from` en jours (positif si `to` est après `from`). */
export function diffDayIds(from: ParisDayId, to: ParisDayId): number {
  return Math.round((dayIdToUtcMs(to) - dayIdToUtcMs(from)) / 86_400_000);
}

// ---------------------------------------------------------------------------
// Journal d'activité unifié
// ---------------------------------------------------------------------------

/**
 * Activités qui comptent pour la série. Une seule de ces activités un jour
 * donné suffit à valider le jour (quiz OU flashcards OU définitions OU
 * parcours) : la série est unifiée, pas propre à un mode.
 */
export type ActivityKind =
  | 'quiz_session'
  | 'flashcard_review'
  | 'definition_mastered'
  | 'lesson_completed'
  | 'mission_quest_completed';

export const ACTIVITY_KINDS: readonly ActivityKind[] = [
  'quiz_session',
  'flashcard_review',
  'definition_mastered',
  'lesson_completed',
  'mission_quest_completed',
] as const;

export type ActivityJournalEntry = {
  kind: ActivityKind;
  /** Jour Europe/Paris de l'activité, calculé côté serveur à l'écriture. */
  parisDay: ParisDayId;
  /** Référence source (id de session, de carte, d'infraction, de leçon…). */
  sourceRef: string;
  /** Clé d'idempotence unique par utilisateur (voir `buildActivityIdempotencyKey`). */
  idempotencyKey: string;
  occurredAt: string;
};

/**
 * Réservation de quota historiquement écrite dans le journal (avant la
 * table dédiée `quota_reservations`) : ouvrir une session réservait des
 * unités sous les kinds `quiz_session` / `flashcard_review`, avec
 * `source_ref` et clé d'idempotence préfixés `quota:`. Une réservation
 * n'est PAS une activité réalisée : elle ne valide ni la série, ni une
 * quête, ni la semaine d'activité. Tous les lecteurs du journal doivent
 * exclure ces lignes (rétroactivement, pour les jours déjà pollués).
 */
export function isQuotaReservationJournalRow(row: {
  source_ref?: string | null;
  idempotency_key?: string | null;
}): boolean {
  return (
    (row.source_ref?.startsWith('quota:') ?? false) ||
    (row.idempotency_key?.startsWith('quota:') ?? false)
  );
}

/** Jours d'activité RÉELLE du journal, réservations de quota exclues. */
export function realActivityDays(
  rows: readonly {
    paris_day: string;
    source_ref?: string | null;
    idempotency_key?: string | null;
  }[],
): ParisDayId[] {
  return rows.filter((r) => !isQuotaReservationJournalRow(r)).map((r) => r.paris_day);
}

/**
 * Clé d'idempotence du journal. Les activités répétables dans la journée
 * (flashcards) sont dédupliquées par jour ; les activités « une fois »
 * (définition maîtrisée) le sont à vie.
 */
export function buildActivityIdempotencyKey(input: {
  kind: ActivityKind;
  sourceRef: string;
  parisDay: ParisDayId;
}): string {
  const ref = input.sourceRef.trim();
  switch (input.kind) {
    case 'definition_mastered':
      return `activity:definition_mastered:${ref}`;
    case 'flashcard_review':
      return `activity:flashcard_review:${ref}:${input.parisDay}`;
    case 'lesson_completed':
      return `activity:lesson_completed:${ref}:${input.parisDay}`;
    case 'mission_quest_completed':
      return `activity:mission_quest_completed:${ref}:${input.parisDay}`;
    case 'quiz_session':
      return `activity:quiz_session:${ref}`;
  }
}

// ---------------------------------------------------------------------------
// Série à repos protégé
// ---------------------------------------------------------------------------

export type StreakStatus =
  /** Aucune activité enregistrée. */
  | 'none'
  /** Jour déjà validé aujourd'hui. */
  | 'done_today'
  /** Activité hier : il faut agir aujourd'hui ou demain (repos protégé). */
  | 'to_do'
  /** Hier était le jour de repos protégé : aujourd'hui est le dernier jour pour continuer la série. */
  | 'last_chance_today'
  /** Série terminée (deux jours de repos d'affilée ou plus). */
  | 'broken';

export type StreakState = {
  /** Jours d'activité de la série en cours (0 si terminée ou jamais commencée). */
  currentStreak: number;
  /** Plus longue série jamais atteinte (même règle de repos protégé). */
  longestStreak: number;
  /** Nombre total de jours d'activité distincts. */
  totalActivityDays: number;
  lastActivityDay: ParisDayId | null;
  activeToday: boolean;
  status: StreakStatus;
  /**
   * Dernier jour (inclus) où une activité prolonge encore la série en cours,
   * ou `null` si aucune série n'est en cours. Après un jour d'activité J,
   * c'est J+2 (J+1 peut être le repos protégé).
   */
  deadlineDay: ParisDayId | null;
  /** Vrai si le jour de repos protégé a déjà été consommé (activité à J-2, rien hier). */
  protectedRestUsed: boolean;
};

/** Écart maximal entre deux jours d'activité sans casser la série (1 repos protégé). */
export const STREAK_MAX_GAP_DAYS = 2;

/**
 * Calcule la série depuis l'ensemble des jours d'activité (journal).
 * Entrées invalides, doublons et jours futurs (> `today`) sont ignorés :
 * un client ne peut pas gonfler sa série avec des dates fabriquées, le
 * serveur ne journalise de toute façon que le jour Paris courant.
 */
export function computeStreak(activityDays: Iterable<string>, today: ParisDayId): StreakState {
  const days = [...new Set([...activityDays].filter(isValidDayId))]
    .filter((d) => diffDayIds(d, today) >= 0)
    .sort();

  if (days.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      totalActivityDays: 0,
      lastActivityDay: null,
      activeToday: false,
      status: 'none',
      deadlineDay: null,
      protectedRestUsed: false,
    };
  }

  let longest = 1;
  let run = 1;
  for (let i = 1; i < days.length; i += 1) {
    run = diffDayIds(days[i - 1], days[i]) <= STREAK_MAX_GAP_DAYS ? run + 1 : 1;
    longest = Math.max(longest, run);
  }

  const lastActivityDay = days[days.length - 1];
  const gapToToday = diffDayIds(lastActivityDay, today);
  const activeToday = gapToToday === 0;
  const alive = gapToToday <= STREAK_MAX_GAP_DAYS;

  const status: StreakStatus = activeToday
    ? 'done_today'
    : gapToToday === 1
      ? 'to_do'
      : gapToToday === STREAK_MAX_GAP_DAYS
        ? 'last_chance_today'
        : 'broken';

  return {
    currentStreak: alive ? run : 0,
    longestStreak: longest,
    totalActivityDays: days.length,
    lastActivityDay,
    activeToday,
    status,
    deadlineDay: alive ? addDaysToDayId(lastActivityDay, STREAK_MAX_GAP_DAYS) : null,
    protectedRestUsed: gapToToday === STREAK_MAX_GAP_DAYS,
  };
}

// ---------------------------------------------------------------------------
// Économie XP
// ---------------------------------------------------------------------------

export type XpSource =
  | 'quiz_session'
  | 'flashcard_review'
  | 'definition_mastered'
  | 'lesson_completed'
  | 'mission_quest'
  | 'mission_complete';

/**
 * Règles XP centralisées. Plafonds journaliers par source : ils bornent le
 * farm (répéter la même action) sans punir une vraie session. Le quota
 * gratuit (5 questions + 5 flashcards/jour) reste très en dessous.
 */
export const XP_RULES = {
  /** Bandes alignées sur `learningPath.completeLesson` : <70 % / ≥70 % / ≥90 %. */
  quizSession: { attempt: 5, complete: 10, excellent: 20, maxEarningSessionsPerDay: 3 },
  lesson: { attempt: 5, complete: 10, excellent: 20 },
  flashcardReview: { perCard: 1, maxPerDay: 20 },
  definitionMastered: { perDefinition: 3, maxPerDay: 15 },
  missionQuest: { perQuest: 5 },
  missionComplete: { bonus: 10 },
  /** Durée minimale plausible par question de quiz (anti-bot / anti-clic). */
  minSecondsPerQuizQuestion: 2,
} as const;

export type XpAward = {
  source: XpSource;
  /** Montant calculé par la règle (jamais fourni par le client). 0 = rien à créditer. */
  amount: number;
  /** Motif stable stocké dans `learning_path.xp_events.reason`. */
  reason: string;
  idempotencyKey: string;
  parisDay: ParisDayId;
  /** Raison du refus quand `amount === 0` pour cause d'inéligibilité. */
  rejection?: 'invalid_input' | 'too_fast' | 'percent_mismatch' | 'daily_cap_reached';
};

function bandAmount(percent: number, bands: { attempt: number; complete: number; excellent: number }) {
  if (percent >= 90) return { amount: bands.excellent, band: 'excellent' as const };
  if (percent >= 70) return { amount: bands.complete, band: 'complete' as const };
  return { amount: bands.attempt, band: 'attempt' as const };
}

/**
 * XP d'une session de quiz terminée. Le pourcentage est recalculé depuis
 * score/total ; un pourcentage client incohérent (> 1 point d'écart) ou une
 * durée implausiblement courte rejettent le crédit (l'activité peut rester
 * journalisée, seul l'XP est refusé).
 */
export function xpForQuizSession(input: {
  sessionId: string;
  score: number;
  total: number;
  parisDay: ParisDayId;
  claimedPercent?: number;
  durationSeconds?: number;
  /** Sessions de quiz déjà créditées ce jour-là (plafond anti-farm). */
  earningSessionsToday?: number;
}): XpAward {
  const base = {
    source: 'quiz_session' as const,
    idempotencyKey: `xp:quiz_session:${input.sessionId.trim()}`,
    parisDay: input.parisDay,
  };
  const { score, total } = input;
  if (
    !input.sessionId.trim() ||
    !Number.isInteger(score) ||
    !Number.isInteger(total) ||
    total <= 0 ||
    score < 0 ||
    score > total
  ) {
    return { ...base, amount: 0, reason: 'quiz_session', rejection: 'invalid_input' };
  }
  const percent = (score / total) * 100;
  if (input.claimedPercent !== undefined && Math.abs(input.claimedPercent - percent) > 1) {
    return { ...base, amount: 0, reason: 'quiz_session', rejection: 'percent_mismatch' };
  }
  if (
    input.durationSeconds !== undefined &&
    input.durationSeconds < total * XP_RULES.minSecondsPerQuizQuestion
  ) {
    return { ...base, amount: 0, reason: 'quiz_session', rejection: 'too_fast' };
  }
  if ((input.earningSessionsToday ?? 0) >= XP_RULES.quizSession.maxEarningSessionsPerDay) {
    return { ...base, amount: 0, reason: 'quiz_session', rejection: 'daily_cap_reached' };
  }
  const { amount, band } = bandAmount(percent, XP_RULES.quizSession);
  return { ...base, amount, reason: `quiz_session_${band}` };
}

/** XP d'une leçon du parcours validée (mêmes bandes que l'existant). Une fois par leçon et par jour. */
export function xpForLesson(input: {
  lessonId: string;
  scorePercent: number;
  parisDay: ParisDayId;
}): XpAward {
  const base = {
    source: 'lesson_completed' as const,
    idempotencyKey: `xp:lesson_completed:${input.lessonId.trim()}:${input.parisDay}`,
    parisDay: input.parisDay,
  };
  if (!input.lessonId.trim() || !Number.isFinite(input.scorePercent) || input.scorePercent < 0 || input.scorePercent > 100) {
    return { ...base, amount: 0, reason: 'lesson_completed', rejection: 'invalid_input' };
  }
  const { amount, band } = bandAmount(input.scorePercent, XP_RULES.lesson);
  // Motifs historiques de completeLesson conservés pour la continuité des données.
  const reason = band === 'excellent' ? 'perfect_score' : band === 'complete' ? 'lesson_complete' : 'lesson_attempt';
  return { ...base, amount, reason };
}

/** XP d'une carte révisée : 1 XP, une fois par carte et par jour Paris, plafond 20/jour. */
export function xpForFlashcardReview(input: {
  cardId: string;
  parisDay: ParisDayId;
  /** XP flashcards déjà crédité ce jour-là. */
  xpEarnedToday?: number;
}): XpAward {
  const base = {
    source: 'flashcard_review' as const,
    idempotencyKey: `xp:flashcard_review:${input.cardId.trim()}:${input.parisDay}`,
    parisDay: input.parisDay,
  };
  if (!input.cardId.trim()) {
    return { ...base, amount: 0, reason: 'flashcard_review', rejection: 'invalid_input' };
  }
  if ((input.xpEarnedToday ?? 0) >= XP_RULES.flashcardReview.maxPerDay) {
    return { ...base, amount: 0, reason: 'flashcard_review', rejection: 'daily_cap_reached' };
  }
  return { ...base, amount: XP_RULES.flashcardReview.perCard, reason: 'flashcard_review' };
}

/** XP d'une définition nouvellement maîtrisée : 3 XP, une fois par définition à vie, plafond 15/jour. */
export function xpForDefinitionMastered(input: {
  infractionId: string;
  parisDay: ParisDayId;
  xpEarnedToday?: number;
}): XpAward {
  const base = {
    source: 'definition_mastered' as const,
    idempotencyKey: `xp:definition_mastered:${input.infractionId.trim()}`,
    parisDay: input.parisDay,
  };
  if (!input.infractionId.trim()) {
    return { ...base, amount: 0, reason: 'definition_mastered', rejection: 'invalid_input' };
  }
  if ((input.xpEarnedToday ?? 0) >= XP_RULES.definitionMastered.maxPerDay) {
    return { ...base, amount: 0, reason: 'definition_mastered', rejection: 'daily_cap_reached' };
  }
  return { ...base, amount: XP_RULES.definitionMastered.perDefinition, reason: 'definition_mastered' };
}

/** XP d'une quête de la mission du jour : 5 XP, une fois par quête et par jour. */
export function xpForMissionQuest(input: { questId: string; parisDay: ParisDayId }): XpAward {
  const base = {
    source: 'mission_quest' as const,
    idempotencyKey: `xp:mission_quest:${input.questId.trim()}`,
    parisDay: input.parisDay,
  };
  if (!input.questId.trim()) {
    return { ...base, amount: 0, reason: 'mission_quest', rejection: 'invalid_input' };
  }
  return { ...base, amount: XP_RULES.missionQuest.perQuest, reason: 'mission_quest' };
}

/** Bonus mission du jour entièrement terminée : 10 XP, une fois par jour. */
export function xpForMissionComplete(input: { parisDay: ParisDayId }): XpAward {
  return {
    source: 'mission_complete',
    amount: XP_RULES.missionComplete.bonus,
    reason: 'mission_complete',
    idempotencyKey: `xp:mission_complete:${input.parisDay}`,
    parisDay: input.parisDay,
  };
}

/** Somme des XP d'une source un jour donné, pour appliquer les plafonds. */
export function xpEarnedForSource(
  events: readonly { source: string | null; amount: number; parisDay: ParisDayId | null }[],
  source: XpSource,
  parisDay: ParisDayId,
): number {
  return events
    .filter((e) => e.source === source && e.parisDay === parisDay)
    .reduce((sum, e) => sum + Math.max(0, e.amount), 0);
}
