import {
  computeNextSchedule,
  type FlashcardScheduleEntry,
  type FlashcardsProgressBucket,
} from '@/components/flashcards/flashcards-progress';
import { PRIORITE_ORDER, type PublicInfractionItem, type RecapPriorite } from '@/data/infractions-public';

/**
 * File « Par cœur » (mot pour mot) : même répétition espacée SM-2 que les
 * flashcards (`computeNextSchedule`, know=5 / review=3 / dontKnow=1),
 * appliquée aux fiches infractions.
 *
 * Ordre de session, réel et vérifiable :
 * 1. fiches dues (date de révision atteinte), les plus en retard d'abord ;
 * 2. nouvelles fiches, mélangées à l'intérieur de chaque niveau de
 *    priorité examen : incontournables, puis forte chance, puis à connaître ;
 * 3. fiches déjà programmées pas encore dues, par date croissante.
 *
 * Aucune donnée nouvelle n'est envoyée au navigateur : on ne lit que la
 * forme publique existante (`id`, `priorite`, segments mot pour mot).
 */

export type ParCoeurGrade = FlashcardsProgressBucket;

export type ParCoeurScheduleEntry = FlashcardScheduleEntry & {
  /** Dernière auto-évaluation, pour fusionner local et compte sans deviner. */
  updatedAt?: string;
  bucket?: ParCoeurGrade;
};

export type ParCoeurSchedule = Record<string, ParCoeurScheduleEntry>;

/** Portée dans la table de progression existante (flashcard_reviews). */
export const PAR_COEUR_SCOPE = 'par-coeur' as const;

/** Préfixe de clé serveur : jamais affiché, jamais dans une URL. */
export function parCoeurCardId(infractionId: string): string {
  return `${PAR_COEUR_SCOPE}:${infractionId}`;
}

export function infractionIdFromParCoeurCardId(cardId: string): string | null {
  const prefix = `${PAR_COEUR_SCOPE}:`;
  return cardId.startsWith(prefix) && cardId.length > prefix.length
    ? cardId.slice(prefix.length)
    : null;
}

/** Note une fiche avec le SM-2 des flashcards et horodate la décision. */
export function gradeParCoeur(
  grade: ParCoeurGrade,
  current: ParCoeurScheduleEntry | undefined,
  now: Date = new Date(),
): ParCoeurScheduleEntry {
  return { ...computeNextSchedule(grade, current, now), updatedAt: now.toISOString(), bucket: grade };
}

export type ParCoeurQueue<T> = {
  /** Dues aujourd'hui ou en retard, plus en retard d'abord. */
  due: T[];
  /** Jamais notées, mélangées par niveau de priorité décroissant. */
  fresh: T[];
  /** Programmées dans le futur, prochaine échéance d'abord. */
  later: T[];
  ordered: T[];
};

type QueueItem = Pick<PublicInfractionItem, 'id' | 'priorite'>;

function priorityRank(item: QueueItem): number {
  return PRIORITE_ORDER[(item.priorite ?? 'secours') as RecapPriorite];
}

/** Mélange Fisher-Yates avec source aléatoire injectable (tests déterministes). */
export function shuffleWith<T>(items: readonly T[], random: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.min(i, Math.floor(random() * (i + 1)));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** Générateur pseudo-aléatoire à graine : une session = un ordre stable. */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function buildParCoeurQueue<T extends QueueItem>(
  rows: readonly T[],
  schedule: ParCoeurSchedule,
  options: { now?: Date; random?: () => number } = {},
): ParCoeurQueue<T> {
  const now = options.now ?? new Date();
  const random = options.random ?? Math.random;
  const due: T[] = [];
  const fresh: T[] = [];
  const later: T[] = [];

  for (const row of rows) {
    const entry = schedule[row.id];
    const next = entry ? new Date(entry.nextReviewAt).getTime() : Number.NaN;
    if (!entry || Number.isNaN(next)) fresh.push(row);
    else if (next <= now.getTime()) due.push(row);
    else later.push(row);
  }

  const byDueDate = (a: T, b: T) =>
    new Date(schedule[a.id]!.nextReviewAt).getTime() -
      new Date(schedule[b.id]!.nextReviewAt).getTime() ||
    priorityRank(a) - priorityRank(b);

  due.sort(byDueDate);
  later.sort(byDueDate);

  // Nouvelles : priorité examen d'abord, ordre mélangé dans chaque niveau
  // pour ne pas réciter toujours le catalogue dans le même ordre.
  const freshOrdered = (['core', 'freq', 'secours'] as RecapPriorite[]).flatMap((tier) =>
    shuffleWith(
      fresh.filter((row) => (row.priorite ?? 'secours') === tier),
      random,
    ),
  );

  return { due, fresh: freshOrdered, later, ordered: [...due, ...freshOrdered, ...later] };
}

/**
 * Lien profond « Réviser en Par cœur » (fiche et cartes, direction A
 * 2026-12-29) : la fiche ciblée par `?focus=<slug>` est épinglée EN
 * TÊTE de la file, sans changer l'ordre du reste — le candidat révise
 * d'abord la fiche d'où il vient, puis la file SM-2 reprend son cours.
 * Id inconnu ou absent : la file est renvoyée telle quelle.
 */
export function pinFocusedFirst<T extends { id: string }>(
  ordered: readonly T[],
  focusId: string | null | undefined,
): T[] {
  if (!focusId) return [...ordered];
  const index = ordered.findIndex((row) => row.id === focusId);
  if (index <= 0) return [...ordered];
  const out = [...ordered];
  const [focused] = out.splice(index, 1);
  out.unshift(focused!);
  return out;
}

/* ── Révélation par segments et maîtrise ─────────────────────────────── */

/**
 * Une fiche ne peut être notée (et donc marquée maîtrisée) qu'après
 * révélation complète de tous ses segments en mode auto-test.
 * Le mode lecture (tout visible) ne donne aucun droit de notation.
 * Une fiche sans segment mot pour mot n'est jamais notifiable ici.
 */
export function canGradeParCoeur(input: {
  totalSegments: number;
  revealedSegments: number;
  autoTest: boolean;
}): boolean {
  return (
    input.autoTest &&
    input.totalSegments > 0 &&
    input.revealedSegments >= input.totalSegments
  );
}

/** La coche maîtrise suit la même règle, sauf pour retirer une maîtrise. */
export function canToggleMastery(input: {
  mastered: boolean;
  totalSegments: number;
  revealedSegments: number;
  autoTest: boolean;
}): boolean {
  return input.mastered || canGradeParCoeur(input);
}

/* ── Échéances lisibles ──────────────────────────────────────────────── */

const DAY_MS = 24 * 60 * 60 * 1000;

function startOfLocalDay(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/** Écart en jours calendaires locaux entre l'échéance et aujourd'hui. */
export function dueInDays(entry: ParCoeurScheduleEntry, now: Date = new Date()): number {
  return Math.round((startOfLocalDay(new Date(entry.nextReviewAt)) - startOfLocalDay(now)) / DAY_MS);
}

export function dueLabel(entry: ParCoeurScheduleEntry | undefined, now: Date = new Date()): string {
  if (!entry) return 'Nouvelle';
  const days = dueInDays(entry, now);
  if (days < -1) return `À revoir · en retard de ${-days} j`;
  if (days === -1) return 'À revoir · en retard d’1 j';
  if (days === 0) return 'À revoir aujourd’hui';
  if (days === 1) return 'Prévue demain';
  return `Prévue dans ${days} j`;
}

/* ── Persistance locale et fusion compte ─────────────────────────────── */

export const PAR_COEUR_STORAGE_KEY = 'opj-par-coeur-srs-v1' as const;

export type ParCoeurLocalPayload = {
  v: 1;
  /** Compte propriétaire du miroir local, comme la maîtrise infractions. */
  ownerId: string | null;
  schedule: ParCoeurSchedule;
};

const GRADES: readonly string[] = ['know', 'review', 'dontKnow'];

function sanitizeEntry(raw: unknown): ParCoeurScheduleEntry | null {
  if (!raw || typeof raw !== 'object') return null;
  const e = raw as Record<string, unknown>;
  const easeFactor = Number(e.easeFactor);
  const intervalDays = Number(e.intervalDays);
  const nextReviewAt = typeof e.nextReviewAt === 'string' ? e.nextReviewAt : '';
  if (!Number.isFinite(easeFactor) || easeFactor < 1.3 || easeFactor > 5) return null;
  if (!Number.isInteger(intervalDays) || intervalDays < 0 || intervalDays > 3650) return null;
  if (!nextReviewAt || Number.isNaN(new Date(nextReviewAt).getTime())) return null;
  const entry: ParCoeurScheduleEntry = { easeFactor, intervalDays, nextReviewAt };
  if (typeof e.updatedAt === 'string' && !Number.isNaN(new Date(e.updatedAt).getTime())) {
    entry.updatedAt = e.updatedAt;
  }
  if (typeof e.bucket === 'string' && GRADES.includes(e.bucket)) {
    entry.bucket = e.bucket as ParCoeurGrade;
  }
  return entry;
}

/** Ne garde que des entrées saines ; `allowedIds` borne au catalogue réel. */
export function sanitizeParCoeurSchedule(
  raw: unknown,
  allowedIds?: ReadonlySet<string>,
): ParCoeurSchedule {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: ParCoeurSchedule = {};
  for (const [id, value] of Object.entries(raw as Record<string, unknown>)) {
    if (allowedIds && !allowedIds.has(id)) continue;
    const entry = sanitizeEntry(value);
    if (entry) out[id] = entry;
  }
  return out;
}

export function parseParCoeurLocalPayload(raw: string | null): ParCoeurLocalPayload {
  const empty: ParCoeurLocalPayload = { v: 1, ownerId: null, schedule: {} };
  if (!raw) return empty;
  try {
    const p = JSON.parse(raw) as Partial<ParCoeurLocalPayload>;
    if (p?.v !== 1) return empty;
    return {
      v: 1,
      ownerId: typeof p.ownerId === 'string' ? p.ownerId : null,
      schedule: sanitizeParCoeurSchedule(p.schedule),
    };
  } catch {
    return empty;
  }
}

/**
 * Fusion local/compte : la notation la plus récente gagne (updatedAt),
 * à défaut l'échéance la plus lointaine, comme les flashcards.
 */
export function mergeParCoeurSchedules(
  a: ParCoeurSchedule,
  b: ParCoeurSchedule,
): ParCoeurSchedule {
  const merged: ParCoeurSchedule = { ...a };
  for (const [id, entry] of Object.entries(b)) {
    const existing = merged[id];
    if (!existing) {
      merged[id] = entry;
      continue;
    }
    const aTime = existing.updatedAt ? new Date(existing.updatedAt).getTime() : Number.NaN;
    const bTime = entry.updatedAt ? new Date(entry.updatedAt).getTime() : Number.NaN;
    if (!Number.isNaN(aTime) && !Number.isNaN(bTime)) {
      if (bTime > aTime) merged[id] = entry;
    } else if (entry.nextReviewAt > existing.nextReviewAt) {
      merged[id] = entry;
    }
  }
  return merged;
}
