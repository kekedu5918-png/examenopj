export type FlashcardsProgressBucket = 'know' | 'review' | 'dontKnow';

export type FlashcardsStoredProgress = {
  masteredIds: string[];
  reviewIds: string[];
  unknownIds: string[];
};

const empty: FlashcardsStoredProgress = {
  masteredIds: [],
  reviewIds: [],
  unknownIds: [],
};

function parse(raw: string | null): FlashcardsStoredProgress {
  if (!raw) return { ...empty, masteredIds: [], reviewIds: [], unknownIds: [] };
  try {
    const j = JSON.parse(raw) as Partial<FlashcardsStoredProgress>;
    return {
      masteredIds: Array.isArray(j.masteredIds) ? j.masteredIds : [],
      reviewIds: Array.isArray(j.reviewIds) ? j.reviewIds : [],
      unknownIds: Array.isArray(j.unknownIds) ? j.unknownIds : [],
    };
  } catch {
    return { ...empty, masteredIds: [], reviewIds: [], unknownIds: [] };
  }
}

/** Portée de session : `all`, numéro de fascicule (`2`), ou `cat-atteintes-aux-biens`. */
export function progressStorageKey(scope: string): string {
  return `flashcards-progress-${scope}`;
}

export function loadFlashcardsProgress(scope: string): FlashcardsStoredProgress {
  if (typeof window === 'undefined') return { ...empty };
  return parse(localStorage.getItem(progressStorageKey(scope)));
}

export function recordFlashcardAnswer(
  scope: string,
  cardId: string,
  bucket: FlashcardsProgressBucket
): void {
  if (typeof window === 'undefined') return;
  const key = progressStorageKey(scope);
  const p = parse(localStorage.getItem(key));
  const remove = (id: string) => {
    p.masteredIds = p.masteredIds.filter((x) => x !== id);
    p.reviewIds = p.reviewIds.filter((x) => x !== id);
    p.unknownIds = p.unknownIds.filter((x) => x !== id);
  };
  remove(cardId);
  if (bucket === 'know') p.masteredIds.push(cardId);
  else if (bucket === 'review') p.reviewIds.push(cardId);
  else p.unknownIds.push(cardId);
  localStorage.setItem(key, JSON.stringify(p));
  const schedule = loadFlashcardSchedule();
  schedule[cardId] = computeNextSchedule(bucket, schedule[cardId]);
  saveFlashcardSchedule(schedule);
}

/* ── Répétition espacée (SM-2 simplifié, miroir local du calcul serveur) ── */

export type FlashcardScheduleEntry = {
  easeFactor: number;
  intervalDays: number;
  nextReviewAt: string;
};

export type FlashcardSchedule = Record<string, FlashcardScheduleEntry>;

const SCHEDULE_KEY = 'flashcards-srs-schedule-v1';

/** Même algorithme que le serveur : know=5, review=3, dontKnow=1. */
export function computeNextSchedule(
  bucket: FlashcardsProgressBucket,
  current: FlashcardScheduleEntry | undefined,
  now: Date = new Date(),
): FlashcardScheduleEntry {
  const grade = bucket === 'know' ? 5 : bucket === 'review' ? 3 : 1;
  const currentEF = current?.easeFactor ?? 2.5;
  const currentInterval = current?.intervalDays ?? 0;
  let newEF = currentEF + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
  if (newEF < 1.3) newEF = 1.3;
  let newInterval: number;
  if (grade < 3) newInterval = 1;
  else if (currentInterval === 0) newInterval = 1;
  else if (currentInterval === 1) newInterval = 6;
  else newInterval = Math.round(currentInterval * newEF);
  const next = new Date(now);
  next.setDate(next.getDate() + newInterval);
  return {
    easeFactor: Math.round(newEF * 100) / 100,
    intervalDays: newInterval,
    nextReviewAt: next.toISOString(),
  };
}

export function loadFlashcardSchedule(): FlashcardSchedule {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(SCHEDULE_KEY);
    if (!raw) return {};
    const j = JSON.parse(raw) as FlashcardSchedule;
    return j && typeof j === 'object' ? j : {};
  } catch {
    return {};
  }
}

export function saveFlashcardSchedule(schedule: FlashcardSchedule): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SCHEDULE_KEY, JSON.stringify(schedule));
  } catch {
    /* stockage plein ou bloqué : la session continue sans persistance */
  }
}

/** Fusionne le planning du compte (serveur) et le planning local : la date la plus récente gagne. */
export function mergeSchedules(
  local: FlashcardSchedule,
  remote: FlashcardSchedule,
): FlashcardSchedule {
  const merged: FlashcardSchedule = { ...local };
  for (const [id, entry] of Object.entries(remote)) {
    const existing = merged[id];
    if (!existing || entry.nextReviewAt > existing.nextReviewAt) merged[id] = entry;
  }
  return merged;
}

export type DeckOrder<T> = { due: T[]; fresh: T[]; later: T[]; ordered: T[] };

/**
 * File de révision : cartes dues d'abord (les plus en retard en premier),
 * puis nouvelles cartes, puis cartes pas encore dues.
 */
export function orderByDue<T extends { id: string }>(
  cards: T[],
  schedule: FlashcardSchedule,
  now: Date = new Date(),
): DeckOrder<T> {
  const due: T[] = [];
  const fresh: T[] = [];
  const later: T[] = [];
  for (const card of cards) {
    const entry = schedule[card.id];
    if (!entry) fresh.push(card);
    else if (new Date(entry.nextReviewAt).getTime() <= now.getTime()) due.push(card);
    else later.push(card);
  }
  due.sort(
    (a, b) =>
      new Date(schedule[a.id]!.nextReviewAt).getTime() -
      new Date(schedule[b.id]!.nextReviewAt).getTime(),
  );
  later.sort(
    (a, b) =>
      new Date(schedule[a.id]!.nextReviewAt).getTime() -
      new Date(schedule[b.id]!.nextReviewAt).getTime(),
  );
  return { due, fresh, later, ordered: [...due, ...fresh, ...later] };
}
