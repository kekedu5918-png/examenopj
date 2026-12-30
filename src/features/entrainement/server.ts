import { cookies } from 'next/headers';

import { flashcardsData } from '@/data/flashcards-data';
import type { Flashcard } from '@/data/flashcards-types';
import { quizQuestions } from '@/data/quiz-questions';
import type { QuizQuestion } from '@/data/types';
import { getContentAccess } from '@/features/access/get-content-access';
import {
  FREEMIUM_FLASHCARDS_PER_DAY,
  FREEMIUM_QUIZ_QUESTIONS_PER_DAY,
} from '@/features/access/quota-limits';
import { getSession } from '@/features/account/controllers/get-session';
import { parisDayId } from '@/lib/habit';
import { createSupabaseQuotaReservationStore } from '@/lib/quota-reservations';
import { getSupabaseAdminClient, hasSupabaseAdminKey } from '@/libs/supabase/supabase-admin';
import type { SupabaseClient } from '@supabase/supabase-js';

import { isHardcoreAnswerCorrect } from './hardcore-match';
import { balancedByTheme, countByTheme, dedupeByNotion, type Rng, shuffleWith } from './selection';
import {
  decodeSessionToken,
  encodeSessionToken,
  encodeVisitorState,
  publicItemId,
  readVisitorState,
  resolveEntrainementSecret,
  VISITOR_COOKIE_NAME,
  type VisitorQuotaState,
} from './token';
import type {
  ContentStudyMode,
  EntrainementQuotaSnapshot,
  FlashcardFacet,
  FlashcardsPreviewResponse,
  FlashcardsSessionResponse,
  FlashcardVersoResponse,
  QuizAnswerMode,
  QuizAnswerResponse,
  QuizDomaine,
  QuizMode,
  QuizSessionResponse,
  QuotaKind,
  QuotaState,
} from './types';

import 'server-only';

/**
 * Distribution serveur du quiz et des flashcards.
 *
 * - La banque (réponses, explications, versos) ne quitte le serveur que
 *   item par item, après réponse (quiz) ou retournement (flashcard).
 * - Quota gratuit 5 + 5 par jour Europe/Paris, réservé à l'émission :
 *   émettre un item le compte, qu'il soit ensuite répondu ou non. Sans
 *   cela, enchaîner les sessions sans répondre moissonnerait la banque.
 * - Compte connecté gratuit : réservation atomique en base, par slots
 *   numérotés 1..5 dans la table dédiée `quota_reservations`
 *   (migration 20261220210000, écriture service-role, unicité
 *   `(user_id, kind, paris_day, slot)`). Séparée du journal
 *   d'activité : ouvrir puis abandonner une session consomme le quota
 *   mais ne valide ni série, ni quête, ni XP — seuls les réponses quiz
 *   enregistrées et les flashcards notées journalisent une activité.
 *   Deux requêtes concurrentes ne peuvent pas réserver le même slot.
 * - Premium, Pass annuel et essai d'inscription : illimité, vérifié
 *   serveur via `getContentAccess()` à chaque émission, aucune
 *   réservation.
 * - Visiteur sans compte : compteur signé en cookie httpOnly. Honnête
 *   mais pas infaillible (effacer ses cookies repart à zéro) ; le quota
 *   ferme est celui du compte. À la connexion, l'usage visiteur du jour
 *   est transféré dans le quota du compte pour éviter le double quota
 *   immédiat dans le même navigateur.
 * - Transition : l'usage du jour déjà enregistré avant ce chantier
 *   (sessions quiz terminées, flashcards révisées) amorce les slots,
 *   le quota ne repart pas à zéro au déploiement.
 */

export class EntrainementError extends Error {
  constructor(
    public code: 'quota_exhausted' | 'invalid_request' | 'invalid_session' | 'server_error',
    public status: number,
    message: string,
    public quota?: QuotaState,
    public parisDay?: string,
  ) {
    super(message);
  }
}

export type Actor = {
  subject: string;
  userId: string | null;
  tier: 'full' | 'freemium';
  visitor: VisitorQuotaState;
};

export interface QuotaStore {
  /** Slots déjà réservés aujourd'hui pour ce compte et ce type. */
  listClaimedSlots(userId: string, kind: QuotaKind, day: string): Promise<number[]>;
  /** Réserve un slot ; `false` si un concurrent l'a pris entre-temps. */
  claimSlot(
    userId: string,
    kind: QuotaKind,
    day: string,
    slot: number,
    itemPublicId: string | null,
    origin: 'session' | 'legacy-seed' | 'visitor-transfer',
  ): Promise<boolean>;
  /** Usage du jour enregistré avant la réservation par slots (transition). */
  legacyUsed(userId: string, kind: QuotaKind, day: string): Promise<number>;
  /**
   * Réservations du jour écrites dans l'ancien emplacement
   * (`activity_journal`, clés `quota:`) avant la table dédiée : amorce
   * la transition pour ne pas remettre le quota du jour à zéro.
   */
  legacyReserved(userId: string, kind: QuotaKind, day: string): Promise<number>;
}

export type EntrainementDeps = {
  store: QuotaStore | null;
  secret: string;
  now: Date;
  rng: Rng;
  quizBank: QuizQuestion[];
  flashcardBank: Flashcard[];
};

export function defaultDeps(now: Date = new Date()): EntrainementDeps {
  return {
    store: hasSupabaseAdminKey() ? createSupabaseQuotaStore() : null,
    secret: resolveEntrainementSecret(),
    now,
    rng: Math.random,
    quizBank: quizQuestions,
    flashcardBank: flashcardsData,
  };
}

const LIMITS: Record<QuotaKind, number> = {
  quiz: FREEMIUM_QUIZ_QUESTIONS_PER_DAY,
  flashcards: FREEMIUM_FLASHCARDS_PER_DAY,
};

function quotaState(actor: Actor, kind: QuotaKind, used: number): QuotaState {
  if (actor.tier === 'full') return { used: 0, limit: null, remaining: null };
  const limit = LIMITS[kind];
  const clamped = Math.min(limit, Math.max(0, used));
  return { used: clamped, limit, remaining: Math.max(0, limit - clamped) };
}

function requireStore(deps: EntrainementDeps): QuotaStore {
  if (!deps.store) {
    // Fail-closed : sans accès base, impossible d'appliquer le quota du
    // compte gratuit ; mieux vaut une erreur explicite qu'un illimité
    // silencieux. Premium et visiteurs ne passent pas par ici.
    throw new EntrainementError(
      'server_error',
      503,
      'Quota momentanément indisponible, réessayez dans un instant.',
    );
  }
  return deps.store;
}

/**
 * Usage du jour d'un compte gratuit, après amorçage des slots depuis
 * l'historique du jour et l'éventuel usage visiteur à transférer.
 */
async function baselineUsed(
  actor: Actor,
  kind: QuotaKind,
  day: string,
  deps: EntrainementDeps,
): Promise<number> {
  if (!actor.userId) {
    return kind === 'quiz' ? actor.visitor.quizUsed : actor.visitor.flashcardsUsed;
  }
  const store = requireStore(deps);
  const limit = LIMITS[kind];
  const claimed = await store.listClaimedSlots(actor.userId, kind, day);
  const visitorUsed = kind === 'quiz' ? actor.visitor.quizUsed : actor.visitor.flashcardsUsed;
  const legacy = await store.legacyUsed(actor.userId, kind, day);
  const legacyReserved = await store.legacyReserved(actor.userId, kind, day);
  const target = Math.min(limit, Math.max(claimed.length, legacy, legacyReserved, visitorUsed));
  if (target > claimed.length) {
    const origin = visitorUsed > legacy ? 'visitor-transfer' : 'legacy-seed';
    await claimUnits(actor, kind, day, target - claimed.length, [], origin, deps);
  }
  if (visitorUsed > 0) {
    // Usage visiteur transféré (ou déjà couvert) : le cookie repart à
    // zéro pour ne pas recompter à chaque requête.
    if (kind === 'quiz') actor.visitor = { ...actor.visitor, quizUsed: 0 };
    else actor.visitor = { ...actor.visitor, flashcardsUsed: 0 };
  }
  const after = await store.listClaimedSlots(actor.userId, kind, day);
  return Math.min(limit, after.length);
}

/**
 * Réserve `count` unités pour un compte gratuit, slot par slot.
 * Retourne le nombre effectivement réservé (< count si un concurrent a
 * pris les derniers slots, ou si le plafond est atteint).
 */
async function claimUnits(
  actor: Actor,
  kind: QuotaKind,
  day: string,
  count: number,
  itemPublicIds: string[],
  origin: 'session' | 'legacy-seed' | 'visitor-transfer',
  deps: EntrainementDeps,
): Promise<number> {
  if (count <= 0 || !actor.userId) return 0;
  const store = requireStore(deps);
  const limit = LIMITS[kind];
  let claimedCount = 0;
  // Chaque échec de claim signifie qu'un concurrent a pris le slot :
  // on relit et on tente le suivant. Borné pour ne jamais boucler.
  for (let attempt = 0; attempt < count + limit + 2 && claimedCount < count; attempt += 1) {
    const claimed = new Set(await store.listClaimedSlots(actor.userId, kind, day));
    const freeSlot = Array.from({ length: limit }, (_, i) => i + 1).find(
      (slot) => !claimed.has(slot),
    );
    if (freeSlot == null) break;
    const ok = await store.claimSlot(
      actor.userId,
      kind,
      day,
      freeSlot,
      itemPublicIds[claimedCount] ?? null,
      origin,
    );
    if (ok) claimedCount += 1;
  }
  return claimedCount;
}

export async function readQuota(
  actor: Actor,
  deps: EntrainementDeps,
): Promise<EntrainementQuotaSnapshot> {
  const day = parisDayId(deps.now);
  let quizUsed = 0;
  let flashcardsUsed = 0;
  if (actor.tier === 'full') {
    // Aucune réservation en illimité ; on purge le compteur visiteur du
    // jour pour qu'une éventuelle fin de droit ne recompte pas un usage
    // déjà couvert par l'historique du compte.
    actor.visitor = { ...actor.visitor, quizUsed: 0, flashcardsUsed: 0 };
  } else {
    quizUsed = await baselineUsed(actor, 'quiz', day, deps);
    flashcardsUsed = await baselineUsed(actor, 'flashcards', day, deps);
  }
  return {
    tier: actor.tier,
    parisDay: day,
    quiz: quotaState(actor, 'quiz', quizUsed),
    flashcards: quotaState(actor, 'flashcards', flashcardsUsed),
    quizThemes: countByTheme(deps.quizBank.filter(isValidQuizQuestion)),
    quizDomains: (['DPS', 'DPG', 'Procédure pénale'] as QuizDomaine[]).map((domaine) => ({
      domaine,
      count: deps.quizBank.filter((q) => isValidQuizQuestion(q) && q.domaine === domaine).length,
    })),
    flashcardThemes: countByTheme(deps.flashcardBank),
    quizTotal: deps.quizBank.filter(isValidQuizQuestion).length,
    flashcardTotal: deps.flashcardBank.length,
  };
}

// ---------------------------------------------------------------------------
// Quiz
// ---------------------------------------------------------------------------

/** Exclut les entrées corrompues ou incomplètes de la banque. */
export function isValidQuizQuestion(q: QuizQuestion): boolean {
  if (typeof q.question !== 'string' || q.question.trim().length < 8) return false;
  if (!Array.isArray(q.options) || q.options.length < 4) return false;
  if (!q.options.every((o) => typeof o === 'string' && o.trim().length > 0)) return false;
  return (
    typeof q.correctIndex === 'number' && q.correctIndex >= 0 && q.correctIndex < q.options.length
  );
}

export type QuizSessionInput = {
  mode: QuizMode;
  theme?: number;
  domain?: QuizDomaine;
  limit: 10 | 20 | 30 | 'all';
  answerMode: QuizAnswerMode;
  /** File d'erreurs : ids opaques (ou anciens ids internes) à retravailler. */
  mistakeIds?: string[];
};

function quizByPublicId(bank: QuizQuestion[]): Map<string, QuizQuestion> {
  const map = new Map<string, QuizQuestion>();
  for (const q of bank) {
    map.set(publicItemId('quiz', q.id), q);
    // Ancienne file d'erreurs locale : ids internes acceptés en entrée,
    // jamais réémis dans un payload.
    if (!map.has(q.id)) map.set(q.id, q);
  }
  return map;
}

export async function createQuizSession(
  actor: Actor,
  input: QuizSessionInput,
  deps: EntrainementDeps,
): Promise<QuizSessionResponse> {
  const day = parisDayId(deps.now);
  const bank = deps.quizBank.filter(isValidQuizQuestion);

  let pool: QuizQuestion[];
  if (input.mistakeIds && input.mistakeIds.length > 0) {
    const byId = quizByPublicId(bank);
    const seen = new Set<string>();
    pool = [];
    for (const id of input.mistakeIds.slice(0, 60)) {
      const q = byId.get(id);
      if (q && !seen.has(q.id)) {
        seen.add(q.id);
        pool.push(q);
      }
    }
    pool = shuffleWith(pool, deps.rng);
  } else if (input.mode === 'module') {
    if (input.theme == null) {
      throw new EntrainementError('invalid_request', 400, 'Thème manquant pour ce mode.');
    }
    pool = shuffleWith(
      bank.filter((q) => q.theme === input.theme),
      deps.rng,
    );
  } else if (input.mode === 'domain') {
    if (!input.domain) {
      throw new EntrainementError('invalid_request', 400, 'Domaine manquant pour ce mode.');
    }
    pool = balancedByTheme(
      bank.filter((q) => q.domaine === input.domain),
      Number.MAX_SAFE_INTEGER,
      deps.rng,
    );
  } else {
    pool = balancedByTheme(bank, Number.MAX_SAFE_INTEGER, deps.rng);
  }

  // Règle de distribution par notion : jamais deux questions de même
  // `notion` dans une session (banque Fondamentaux). Appliquée sur le
  // pool ordonné, avant le plafond de quota et la découpe de session,
  // pour que les unités réservées correspondent aux questions servies.
  pool = dedupeByNotion(pool);

  const requested = input.limit === 'all' ? pool.length : input.limit;
  let count = Math.min(requested, pool.length);
  let usedAfter = 0;

  if (actor.tier === 'full') {
    actor.visitor = { ...actor.visitor, quizUsed: 0, flashcardsUsed: 0 };
  } else {
    const usedBefore = await baselineUsed(actor, 'quiz', day, deps);
    const remaining = Math.max(0, LIMITS.quiz - usedBefore);
    if (remaining === 0 || count === 0) {
      throw new EntrainementError(
        'quota_exhausted',
        429,
        'Quota gratuit du jour atteint pour le quiz.',
        quotaState(actor, 'quiz', usedBefore),
        day,
      );
    }
    count = Math.min(count, remaining);
    if (actor.userId) {
      const itemIds = pool.slice(0, count).map((q) => publicItemId('quiz', q.id));
      const claimed = await claimUnits(actor, 'quiz', day, count, itemIds, 'session', deps);
      if (claimed === 0) {
        throw new EntrainementError(
          'quota_exhausted',
          429,
          'Quota gratuit du jour atteint pour le quiz.',
          quotaState(actor, 'quiz', LIMITS.quiz),
          day,
        );
      }
      count = claimed;
      usedAfter = usedBefore + claimed;
    } else {
      actor.visitor = { ...actor.visitor, quizUsed: actor.visitor.quizUsed + count };
      usedAfter = actor.visitor.quizUsed;
    }
  }

  const selected = pool.slice(0, count);
  const items = selected.map((q) => {
    const order = shuffleWith(
      q.options.map((_, i) => i),
      deps.rng,
    );
    return { q, order };
  });

  const sessionToken = encodeSessionToken(
    {
      v: 1,
      kind: 'quiz',
      subject: actor.subject,
      day,
      exp: deps.now.getTime() + 24 * 60 * 60 * 1000,
      answerMode: input.answerMode,
      items: items.map(({ q, order }) => ({
        id: publicItemId('quiz', q.id),
        ...(input.answerMode === 'mcq' ? { o: order } : {}),
      })),
    },
    deps.secret,
  );

  return {
    sessionToken,
    answerMode: input.answerMode,
    questions: items.map(({ q, order }) => ({
      id: publicItemId('quiz', q.id),
      question: q.question,
      options: input.answerMode === 'mcq' ? order.map((i) => q.options[i]!) : [],
      theme: q.theme,
      domaine: q.domaine,
    })),
    quota: quotaState(actor, 'quiz', usedAfter),
    parisDay: day,
  };
}

export type QuizAnswerInput = {
  sessionToken: string;
  questionId: string;
  selectedIndex?: number;
  hardcoreText?: string;
};

export function gradeQuizAnswer(
  actor: Actor,
  input: QuizAnswerInput,
  deps: EntrainementDeps,
): QuizAnswerResponse {
  const token = decodeSessionToken(input.sessionToken, deps.secret, deps.now);
  if (!token || token.kind !== 'quiz' || token.subject !== actor.subject) {
    throw new EntrainementError('invalid_session', 401, 'Session de quiz invalide ou expirée.');
  }
  const item = token.items.find((i) => i.id === input.questionId);
  if (!item) {
    throw new EntrainementError(
      'invalid_session',
      403,
      'Cette question ne fait pas partie de la session distribuée.',
    );
  }
  const question = quizByPublicId(deps.quizBank).get(item.id);
  if (!question) {
    throw new EntrainementError('invalid_session', 403, 'Question introuvable.');
  }

  const expectedAnswer = question.options[question.correctIndex]!;
  let isCorrect: boolean;
  let correctIndex: number | null = null;

  if (token.answerMode === 'hardcore') {
    if (typeof input.hardcoreText !== 'string' || !input.hardcoreText.trim()) {
      throw new EntrainementError('invalid_request', 400, 'Réponse libre manquante.');
    }
    isCorrect = isHardcoreAnswerCorrect(input.hardcoreText.slice(0, 2000), question);
  } else {
    const order = item.o ?? question.options.map((_, i) => i);
    if (
      typeof input.selectedIndex !== 'number' ||
      !Number.isInteger(input.selectedIndex) ||
      input.selectedIndex < 0 ||
      input.selectedIndex >= order.length
    ) {
      throw new EntrainementError('invalid_request', 400, 'Choix de réponse invalide.');
    }
    correctIndex = order.indexOf(question.correctIndex);
    isCorrect = order[input.selectedIndex] === question.correctIndex;
  }

  return {
    isCorrect,
    correctIndex,
    expectedAnswer,
    explanation: question.explication ?? '',
    article: question.article ?? null,
    synthese: question.synthese ?? null,
    fondamentalSlug: question.fondamentalSlug ?? null,
    ficheSection: question.ficheSection ?? null,
  };
}

// ---------------------------------------------------------------------------
// Flashcards
// ---------------------------------------------------------------------------

/**
 * Vrai si la valeur est une non-réponse (« N/A », « N/A (mesure
 * d'enquête) », « N/A (mission institutionnelle) »…) : le filtre ne
 * rejetait avant le lot du 2026-12-23 que la chaîne exacte 'N/A', et
 * ces variantes étaient servies comme réponses (fc-f12-01, fc-f14-01).
 */
export function isNoAnswer(value: string | undefined | null): boolean {
  return /^n\/a\b/i.test((value ?? '').trim());
}

function hasRealMoral(card: Flashcard): boolean {
  return !!card.moral?.trim() && !isNoAnswer(card.moral);
}

const MM_MATERIEL_HEADER = /\*\*(?:ÉLÉMENT\s+)?MATÉRIEL\s*:\s*\*\*/;
const MM_MORAL_HEADER = /\*\*(?:ÉLÉMENT\s+)?MORAL\s*:\s*\*\*/;

/**
 * Scinde le verso fusionné `materielMoralComplet` en ses deux parties,
 * quand les deux en-têtes existent (formats « **ÉLÉMENT MATÉRIEL :** »
 * et « **MATÉRIEL :** »). Retourne `null` si la carte n'est pas
 * scindable proprement : elle reste alors jouable en mode mixte
 * uniquement, avec la facette fusionnée (lot 2026-12-23, P1-7).
 */
export function splitMaterielMoral(
  card: Flashcard,
): { materiel: string; moral: string } | null {
  const text = card.materielMoralComplet?.trim();
  if (!text) return null;
  const moralMatch = MM_MORAL_HEADER.exec(text);
  if (!moralMatch) return null;
  const materielPart = text.slice(0, moralMatch.index).trim();
  const moralPart = text.slice(moralMatch.index).trim();
  if (!MM_MATERIEL_HEADER.test(materielPart)) return null;
  // Chaque partie doit porter un contenu réel au-delà de son en-tête.
  if (materielPart.replace(MM_MATERIEL_HEADER, '').trim().length < 10) return null;
  if (moralPart.replace(MM_MORAL_HEADER, '').trim().length < 10) return null;
  return { materiel: materielPart, moral: moralPart };
}

/**
 * Verso structuré de la facette `legal`, assemblé uniquement à partir
 * des champs existants de la carte (définition courte, cadre légal,
 * peine, tentative, complicité) — aucun contenu nouveau.
 */
export function legalVerso(card: Flashcard): string | null {
  const sections: string[] = [];
  if (card.definitionCourte?.trim()) {
    sections.push(`**DÉFINITION :**\n${card.definitionCourte.trim()}`);
  }
  if (card.legal?.trim()) sections.push(`**CADRE LÉGAL :**\n${card.legal.trim()}`);
  if (card.peines?.trim() && !isNoAnswer(card.peines)) {
    sections.push(`**PEINE :**\n${card.peines.trim()}`);
  }
  if (card.tentative?.trim() && !isNoAnswer(card.tentative)) {
    sections.push(`**TENTATIVE :** ${card.tentative.trim()}`);
  }
  if (card.complicite?.trim() && !isNoAnswer(card.complicite)) {
    sections.push(`**COMPLICITÉ :** ${card.complicite.trim()}`);
  }
  return sections.length > 0 ? sections.join('\n\n') : null;
}

function cardHasPlayableFacet(card: Flashcard, mode: ContentStudyMode): boolean {
  if (card.domaine === 'Procédure pénale') return (card.materiel?.length ?? 0) > 0;
  const hasMM = !!card.materielMoralComplet?.trim();
  const splittable = hasMM && splitMaterielMoral(card) !== null;
  const hasM = (card.materiel?.length ?? 0) > 0;
  const hasMo = hasRealMoral(card);
  // Facette « legal » : notion autonome (définition + cadre légal),
  // servie telle quelle quel que soit le mode — c'est elle qui rend
  // jouables les 153 cartes `-legal`, sans élément matériel ni moral.
  // Réservée aux cartes sans verso fusionné : une carte `-mm` non
  // scindable reste une carte de mode mixte, pas une carte « legal ».
  const hasLegal = !hasMM && legalVerso(card) !== null;
  if (mode === 'materiel') return hasM || splittable || hasLegal;
  if (mode === 'moral') return hasMo || splittable || hasLegal;
  return hasMM || hasM || hasMo || hasLegal;
}

function pickFacet(card: Flashcard, mode: ContentStudyMode, rng: Rng): FlashcardFacet {
  if (card.domaine === 'Procédure pénale') return 'materiel';
  const hasMM = !!card.materielMoralComplet?.trim();
  const splittable = hasMM && splitMaterielMoral(card) !== null;
  const hasM = (card.materiel?.length ?? 0) > 0;
  const hasMo = hasRealMoral(card);
  const hasLegal = !hasMM && legalVerso(card) !== null;
  // Mode matériel/moral : la facette demandée seule. Un verso fusionné
  // n'est servi dans ces modes que s'il est scindable (la révélation ne
  // livre alors que la partie demandée) ; sinon la carte n'est pas
  // sélectionnée dans ce mode (voir cardHasPlayableFacet).
  if (mode === 'materiel') {
    if (hasM) return 'materiel';
    if (splittable) return 'materiel';
    return 'legal';
  }
  if (mode === 'moral') {
    if (hasMo) return 'moral';
    if (splittable) return 'moral';
    return 'legal';
  }
  const opts: FlashcardFacet[] = [];
  if (hasMM) opts.push('materielMoral');
  else {
    if (hasM) opts.push('materiel');
    if (hasMo) opts.push('moral');
    if (!hasM && !hasMo && hasLegal) opts.push('legal');
  }
  if (opts.length === 0) return 'legal';
  return opts[Math.floor(rng() * opts.length)]!;
}

function flashcardByPublicId(bank: Flashcard[]): Map<string, Flashcard> {
  const map = new Map<string, Flashcard>();
  for (const card of bank) {
    map.set(publicItemId('flashcard', card.id), card);
    if (!map.has(card.id)) map.set(card.id, card);
  }
  return map;
}

/** Id public d'une carte, pour les actions SM-2 existantes. */
export function flashcardPublicId(internalId: string): string {
  return publicItemId('flashcard', internalId);
}

/** Traduit un id public (ou ancien id interne) en id interne de banque. */
export function resolveFlashcardInternalId(id: string): string | null {
  return flashcardByPublicId(flashcardsData).get(id)?.id ?? null;
}

export type FlashcardsSessionInput = {
  category?: 'all' | 'atteintes-aux-biens' | 'atteintes-aux-personnes' | 'procedure-penale';
  theme?: number | 'all';
  contentMode: ContentStudyMode;
  dueOnly?: boolean;
  /** Cartes précises à retravailler (ids opaques ou anciens ids internes). */
  cardIds?: string[];
  /**
   * Planning SM-2 connu du client (local + compte fusionnés par
   * l'appelant) : n'influence que l'ordre de distribution, jamais le
   * quota ni l'accès. Clés = ids opaques ou anciens ids internes.
   */
  schedule?: Record<string, { nextReviewAt: string }>;
};

const FLASHCARD_SESSION_MAX = 20;

type PreparedFlashcardsSelection = {
  ordered: Flashcard[];
  dueIds: Set<string>;
  dueCount: number;
  freshCount: number;
  playableCount: number;
  sourceCount: number;
};

function prepareFlashcardsSelection(
  input: FlashcardsSessionInput,
  deps: EntrainementDeps,
): PreparedFlashcardsSelection {
  const bank = deps.flashcardBank;
  const byId = flashcardByPublicId(bank);

  let source: Flashcard[];
  if (input.cardIds && input.cardIds.length > 0) {
    const seen = new Set<string>();
    source = [];
    for (const id of input.cardIds.slice(0, 60)) {
      const card = byId.get(id);
      if (card && !seen.has(card.id)) {
        seen.add(card.id);
        source.push(card);
      }
    }
  } else if (input.category && input.category !== 'all') {
    source = bank.filter((c) => c.categorieSlug === input.category);
  } else if (input.theme != null && input.theme !== 'all') {
    source = bank.filter((c) => c.theme === input.theme);
  } else {
    source = [...bank];
  }

  const playable = source.filter((c) => cardHasPlayableFacet(c, input.contentMode));

  // File SM-2 : dues d'abord (plus en retard en premier), puis nouvelles
  // cartes en sélection équilibrée par thème, puis cartes pas encore dues.
  const schedule = new Map<string, string>();
  for (const [id, entry] of Object.entries(input.schedule ?? {}).slice(0, 1000)) {
    const card = byId.get(id);
    if (card && typeof entry?.nextReviewAt === 'string') {
      schedule.set(card.id, entry.nextReviewAt);
    }
  }
  const nowMs = deps.now.getTime();
  const due: Flashcard[] = [];
  const fresh: Flashcard[] = [];
  const later: Flashcard[] = [];
  for (const card of playable) {
    const next = schedule.get(card.id);
    if (!next) fresh.push(card);
    else if (new Date(next).getTime() <= nowMs) due.push(card);
    else later.push(card);
  }
  due.sort((a, b) => (schedule.get(a.id) ?? '').localeCompare(schedule.get(b.id) ?? ''));
  later.sort((a, b) => (schedule.get(a.id) ?? '').localeCompare(schedule.get(b.id) ?? ''));
  const dueIds = new Set(due.map((c) => c.id));
  const ordered = input.dueOnly
    ? due
    : [
        ...due,
        ...balancedByTheme(fresh, Number.MAX_SAFE_INTEGER, deps.rng),
        ...balancedByTheme(later, Number.MAX_SAFE_INTEGER, deps.rng),
      ];

  return {
    ordered,
    dueIds,
    dueCount: due.length,
    freshCount: fresh.length,
    playableCount: playable.length,
    sourceCount: source.length,
  };
}

/**
 * Aperçu exact de la sélection (dues, nouvelles, jouables) et du quota,
 * sans émettre de deck ni réserver d'unité : l'écran de lancement
 * annonce la taille réelle de la prochaine session.
 */
export async function previewFlashcardsSession(
  actor: Actor,
  input: FlashcardsSessionInput,
  deps: EntrainementDeps,
): Promise<FlashcardsPreviewResponse> {
  const day = parisDayId(deps.now);
  const selection = prepareFlashcardsSelection(input, deps);
  let used = 0;
  if (actor.tier === 'full') {
    actor.visitor = { ...actor.visitor, quizUsed: 0, flashcardsUsed: 0 };
  } else {
    used = await baselineUsed(actor, 'flashcards', day, deps);
  }
  return {
    dueCount: selection.dueCount,
    freshCount: selection.freshCount,
    playableCount: selection.playableCount,
    sourceCount: selection.sourceCount,
    quota: quotaState(actor, 'flashcards', used),
    parisDay: day,
  };
}

export async function createFlashcardsSession(
  actor: Actor,
  input: FlashcardsSessionInput,
  deps: EntrainementDeps,
): Promise<FlashcardsSessionResponse> {
  const day = parisDayId(deps.now);
  const { ordered, dueIds, dueCount, freshCount, playableCount, sourceCount } =
    prepareFlashcardsSelection(input, deps);

  let count = Math.min(FLASHCARD_SESSION_MAX, ordered.length);
  let usedAfter = 0;

  if (actor.tier === 'full') {
    actor.visitor = { ...actor.visitor, quizUsed: 0, flashcardsUsed: 0 };
  } else {
    const usedBefore = await baselineUsed(actor, 'flashcards', day, deps);
    const remaining = Math.max(0, LIMITS.flashcards - usedBefore);
    if (remaining === 0 || count === 0) {
      throw new EntrainementError(
        'quota_exhausted',
        429,
        'Quota gratuit du jour atteint pour les flashcards.',
        quotaState(actor, 'flashcards', usedBefore),
        day,
      );
    }
    count = Math.min(count, remaining);
    if (actor.userId) {
      const itemIds = ordered.slice(0, count).map((c) => publicItemId('flashcard', c.id));
      const claimed = await claimUnits(actor, 'flashcards', day, count, itemIds, 'session', deps);
      if (claimed === 0) {
        throw new EntrainementError(
          'quota_exhausted',
          429,
          'Quota gratuit du jour atteint pour les flashcards.',
          quotaState(actor, 'flashcards', LIMITS.flashcards),
          day,
        );
      }
      count = claimed;
      usedAfter = usedBefore + claimed;
    } else {
      actor.visitor = { ...actor.visitor, flashcardsUsed: actor.visitor.flashcardsUsed + count };
      usedAfter = actor.visitor.flashcardsUsed;
    }
  }

  const selected = ordered.slice(0, count).map((card) => ({
    card,
    facet: pickFacet(card, input.contentMode, deps.rng),
  }));

  const sessionToken = encodeSessionToken(
    {
      v: 1,
      kind: 'flashcards',
      subject: actor.subject,
      day,
      exp: deps.now.getTime() + 24 * 60 * 60 * 1000,
      items: selected.map(({ card, facet }) => ({
        id: publicItemId('flashcard', card.id),
        f: facet,
      })),
    },
    deps.secret,
  );

  return {
    sessionToken,
    cards: selected.map(({ card, facet }) => ({
      id: publicItemId('flashcard', card.id),
      theme: card.theme,
      domaine: card.domaine,
      categorieSlug: card.categorieSlug ?? null,
      nom: card.nom,
      legal: card.legal ?? '',
      facet,
      due: dueIds.has(card.id),
    })),
    quota: quotaState(actor, 'flashcards', usedAfter),
    parisDay: day,
    dueCount,
    freshCount,
    playableCount,
    sourceCount,
  };
}

export function revealFlashcard(
  actor: Actor,
  input: { sessionToken: string; cardId: string },
  deps: EntrainementDeps,
): FlashcardVersoResponse {
  const token = decodeSessionToken(input.sessionToken, deps.secret, deps.now);
  if (!token || token.kind !== 'flashcards' || token.subject !== actor.subject) {
    throw new EntrainementError(
      'invalid_session',
      401,
      'Session de flashcards invalide ou expirée.',
    );
  }
  const item = token.items.find((i) => i.id === input.cardId);
  if (!item) {
    throw new EntrainementError(
      'invalid_session',
      403,
      'Cette carte ne fait pas partie du deck distribué.',
    );
  }
  const card = flashcardByPublicId(deps.flashcardBank).get(item.id);
  if (!card) {
    throw new EntrainementError('invalid_session', 403, 'Carte introuvable.');
  }
  const facet = (item.f as FlashcardFacet | undefined) ?? 'materiel';
  const footer = card.versoFooter?.trim() ? card.versoFooter : null;
  if (facet === 'legal') {
    return { facet, lines: [], richText: legalVerso(card), versoFooter: footer };
  }
  if (facet === 'materielMoral' && card.materielMoralComplet?.trim()) {
    return {
      facet,
      lines: [],
      richText: card.materielMoralComplet,
      versoFooter: footer,
    };
  }
  if (facet === 'moral') {
    if (hasRealMoral(card)) {
      return { facet, lines: [card.moral], richText: null, versoFooter: footer };
    }
    // Verso fusionné scindable : seule la partie morale est servie.
    const split = splitMaterielMoral(card);
    if (split) return { facet, lines: [], richText: split.moral, versoFooter: footer };
    return { facet, lines: [], richText: null, versoFooter: footer };
  }
  if ((card.materiel?.length ?? 0) === 0) {
    // Verso fusionné scindable : seule la partie matérielle est servie.
    const split = splitMaterielMoral(card);
    if (split) {
      return { facet: 'materiel', lines: [], richText: split.materiel, versoFooter: footer };
    }
  }
  return {
    facet: 'materiel',
    lines: card.materiel ?? [],
    richText: null,
    versoFooter: footer,
  };
}

// ---------------------------------------------------------------------------
// Magasin Supabase (service-role) : slots quota_reservations, séparés
// du journal d'activité réelle
// ---------------------------------------------------------------------------

const JOURNAL_KIND: Record<QuotaKind, string> = {
  quiz: 'quiz_session',
  flashcards: 'flashcard_review',
};

export function createSupabaseQuotaStore(
  admin: SupabaseClient<any> = getSupabaseAdminClient() as unknown as SupabaseClient<any>,
): QuotaStore {
  const reservations = createSupabaseQuotaReservationStore(admin);
  return {
    async listClaimedSlots(userId, kind, day) {
      return reservations.listSlots(userId, kind, day);
    },

    async claimSlot(userId, kind, day, slot, itemPublicId, origin) {
      return reservations.claimSlot(userId, kind, day, slot, itemPublicId, origin);
    },

    async legacyReserved(userId, kind, day) {
      // Ancien emplacement (avant quota_reservations) : lignes quota:
      // du journal d'activité. Lecture seule, transition uniquement ;
      // ces lignes sont exclues de toute lecture d'activité réelle.
      const { data, error } = await admin
        .from('activity_journal')
        .select('idempotency_key')
        .eq('user_id', userId)
        .eq('paris_day', day)
        .eq('kind', JOURNAL_KIND[kind])
        .like('idempotency_key', `quota:${kind}:${day}:slot:%`);
      if (error) return 0;
      return data?.length ?? 0;
    },

    async legacyUsed(userId, kind, day) {
      // Fenêtre large puis filtrage au jour Paris en JS : évite tout
      // calcul de bornes UTC/DST côté requête.
      const since = new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString();
      if (kind === 'quiz') {
        const { data, error } = await admin
          .from('quiz_attempts')
          .select('total, created_at')
          .eq('user_id', userId)
          .gte('created_at', since)
          .order('created_at', { ascending: false })
          .limit(200);
        if (error) return 0;
        return (data ?? [])
          .filter(
            (row: { created_at: string | null }) =>
              row.created_at && parisDayId(new Date(row.created_at)) === day,
          )
          .reduce((sum: number, row: { total: number }) => sum + Math.max(0, row.total ?? 0), 0);
      }
      const { data, error } = await admin
        .from('flashcard_reviews')
        .select('updated_at, scope')
        .eq('user_id', userId)
        .gte('updated_at', since)
        .order('updated_at', { ascending: false })
        .limit(500);
      if (error) return 0;
      // Les révisions « Par cœur » ne consomment pas le quota flashcards.
      return (data ?? []).filter(
        (row: { updated_at: string | null; scope: string | null }) =>
          row.scope !== 'par-coeur' &&
          row.updated_at &&
          parisDayId(new Date(row.updated_at)) === day,
      ).length;
    },
  };
}

// ---------------------------------------------------------------------------
// Résolution d'acteur (routes API)
// ---------------------------------------------------------------------------

/**
 * Acteur courant : compte connecté (tier vérifié serveur : abonnement,
 * Pass annuel ou essai d'inscription = illimité) ou visiteur (quota
 * gratuit porté par le cookie signé). Le cookie visiteur est relu à
 * chaque requête et réémis par la route après traitement.
 */
export async function resolveActor(deps: EntrainementDeps): Promise<Actor> {
  const day = parisDayId(deps.now);
  const cookieStore = await cookies();
  const raw = cookieStore.get(VISITOR_COOKIE_NAME)?.value;
  const { state } = readVisitorState(raw, day, deps.secret);
  const [session, access] = await Promise.all([getSession(), getContentAccess()]);
  if (session?.user?.id) {
    return {
      subject: `user:${session.user.id}`,
      userId: session.user.id,
      tier: access.tier,
      visitor: state,
    };
  }
  return { subject: `visitor:${state.id}`, userId: null, tier: 'freemium', visitor: state };
}

export const VISITOR_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax' as const,
  path: '/',
  // Deux jours : le compteur est daté au jour Paris dans le payload, le
  // cookie ne sert qu'à conserver l'identifiant visiteur d'un jour à
  // l'autre. Aucune donnée personnelle, aucun suivi inter-sites.
  maxAge: 2 * 24 * 60 * 60,
  secure: process.env.NODE_ENV === 'production',
};

export function visitorCookieValue(actor: Actor, deps: EntrainementDeps): string {
  return encodeVisitorState(actor.visitor, deps.secret);
}

export { VISITOR_COOKIE_NAME };
