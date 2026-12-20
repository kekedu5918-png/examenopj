import { createHash, createHmac, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';

import 'server-only';

/**
 * Jetons signés de l'entraînement serveur (HMAC-SHA256, aucun état en base).
 *
 * - Jeton de session : lie les items distribués (questions/cartes, ordre
 *   des propositions, facette) au sujet (compte connecté ou visiteur) et
 *   au jour Europe/Paris. La correction/révélation exige un jeton valide :
 *   impossible de demander la réponse d'un item non distribué, ni de
 *   rejouer le jeton d'un autre sujet. Rejouer son propre jeton ne donne
 *   accès qu'aux items déjà comptés dans son quota du jour.
 * - Cookie visiteur : compteur de quota signé (httpOnly). Honnête mais
 *   pas infaillible : effacer ses cookies ou changer de navigateur repart
 *   à zéro — c'est assumé et documenté, le quota ferme du gratuit est
 *   celui du compte connecté (base de données). Aucune empreinte, aucune
 *   IP stockée.
 *
 * Secret : `ENTRAINEMENT_QUOTA_SECRET` si défini, sinon clé dérivée de la
 * clé service-role Supabase déjà présente en production (jamais exposée,
 * dérivation par étiquette). Sans aucun secret (dev local sans env), un
 * secret éphémère par processus est généré : jetons et cookies cessent
 * d'être valides au redémarrage, ce qui est sans conséquence en dev.
 */

const VISITOR_COOKIE = 'opj-entrainement-visiteur';
export const VISITOR_COOKIE_NAME = VISITOR_COOKIE;

let ephemeralSecret: string | null = null;

export function resolveEntrainementSecret(
  env: Record<string, string | undefined> = process.env,
): string {
  const explicit = env.ENTRAINEMENT_QUOTA_SECRET?.trim();
  if (explicit) return explicit;
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_SECRET_KEY;
  if (serviceKey) {
    return createHmac('sha256', serviceKey)
      .update('examenopj:entrainement-quota:v1')
      .digest('hex');
  }
  if (!ephemeralSecret) ephemeralSecret = randomBytes(32).toString('hex');
  return ephemeralSecret;
}

function sign(payloadB64: string, secret: string): string {
  return createHmac('sha256', secret).update(payloadB64).digest('base64url');
}

export function encodeSigned<T>(payload: T, secret: string): string {
  const body = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  return `${body}.${sign(body, secret)}`;
}

export function decodeSigned<T>(token: string | null | undefined, secret: string): T | null {
  if (!token || typeof token !== 'string') return null;
  const dot = token.lastIndexOf('.');
  if (dot <= 0) return null;
  const body = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  const expected = sign(body, secret);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    return JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as T;
  } catch {
    return null;
  }
}

/** Identifiant public opaque et stable d'un item de la banque. */
export function publicItemId(kind: 'quiz' | 'flashcard', internalId: string): string {
  return createHash('sha256').update(`examenopj:${kind}:${internalId}`).digest('hex').slice(0, 16);
}

// ---------------------------------------------------------------------------
// Cookie visiteur (quota gratuit sans compte)
// ---------------------------------------------------------------------------

export type VisitorQuotaState = {
  v: 1;
  /** Identifiant visiteur aléatoire (aucune donnée personnelle). */
  id: string;
  /** Jour Europe/Paris du compteur. */
  day: string;
  quizUsed: number;
  flashcardsUsed: number;
};

export function newVisitorState(day: string): VisitorQuotaState {
  return { v: 1, id: randomUUID(), day, quizUsed: 0, flashcardsUsed: 0 };
}

/**
 * Lit le cookie visiteur ; absent, illisible, falsifié ou d'un autre jour
 * → nouvel état vierge pour le jour courant (le compteur repart à zéro à
 * minuit Europe/Paris, comme pour les comptes).
 */
export function readVisitorState(
  cookieValue: string | null | undefined,
  day: string,
  secret: string,
): { state: VisitorQuotaState; isNew: boolean } {
  const decoded = decodeSigned<VisitorQuotaState>(cookieValue, secret);
  if (
    decoded &&
    decoded.v === 1 &&
    typeof decoded.id === 'string' &&
    decoded.id.length >= 8 &&
    decoded.day === day &&
    Number.isInteger(decoded.quizUsed) &&
    Number.isInteger(decoded.flashcardsUsed) &&
    decoded.quizUsed >= 0 &&
    decoded.flashcardsUsed >= 0
  ) {
    return { state: decoded, isNew: false };
  }
  // Même visiteur, nouveau jour : on conserve l'identifiant, compteurs à zéro.
  if (decoded && decoded.v === 1 && typeof decoded.id === 'string' && decoded.id.length >= 8) {
    return {
      state: { v: 1, id: decoded.id, day, quizUsed: 0, flashcardsUsed: 0 },
      isNew: false,
    };
  }
  return { state: newVisitorState(day), isNew: true };
}

export function encodeVisitorState(state: VisitorQuotaState, secret: string): string {
  return encodeSigned(state, secret);
}

// ---------------------------------------------------------------------------
// Jeton de session (items distribués)
// ---------------------------------------------------------------------------

export type SessionTokenPayload = {
  v: 1;
  kind: 'quiz' | 'flashcards';
  /** `user:<uuid>` ou `visitor:<uuid>` — lié au sujet, non transférable. */
  subject: string;
  /** Jour Europe/Paris d'émission. */
  day: string;
  /** Expiration (epoch ms) : fin de journée Paris + marge de session. */
  exp: number;
  /**
   * Items distribués. Quiz : `o` = ordre des propositions envoyées
   * (indices d'origine), absent en réponse libre. Flashcards : `f` =
   * facette interrogée. `id` est l'identifiant public opaque (hash) :
   * le jeton est signé mais lisible (base64url, pas chiffré), il ne
   * contient donc ni réponse, ni explication, ni code interne.
   */
  items: Array<{ id: string; o?: number[]; f?: string }>;
  answerMode?: 'mcq' | 'hardcore';
};

export function encodeSessionToken(payload: SessionTokenPayload, secret: string): string {
  return encodeSigned(payload, secret);
}

export function decodeSessionToken(
  token: string | null | undefined,
  secret: string,
  now: Date = new Date(),
): SessionTokenPayload | null {
  const decoded = decodeSigned<SessionTokenPayload>(token, secret);
  if (!decoded || decoded.v !== 1) return null;
  if (decoded.kind !== 'quiz' && decoded.kind !== 'flashcards') return null;
  if (typeof decoded.subject !== 'string' || !decoded.subject) return null;
  if (!Array.isArray(decoded.items) || decoded.items.length === 0) return null;
  if (typeof decoded.exp !== 'number' || decoded.exp <= now.getTime()) return null;
  return decoded;
}
