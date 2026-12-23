/**
 * État personnalisé de l'en-tête global, chargé côté client.
 *
 * Le HTML public ne contient JAMAIS ces données : le shell de l'en-tête est
 * rendu avec l'état neutre ci-dessous (identique pour tous, donc cacheable),
 * puis `Header` interroge `/api/header-state` (réponse `private, no-store`)
 * après chargement et remplace l'état neutre par l'état du visiteur.
 */

export type HeaderTrialReminder = { daysLeft: number; endsAtIso: string };

export type HeaderState = {
  homeHref: string;
  isLoggedIn: boolean;
  isPremium: boolean;
  trialReminder: HeaderTrialReminder | null;
  /** Série réelle du compte ; 0 tant que l'état personnalisé n'est pas chargé. */
  streak: number;
  /** XP réel du compte ; null = pilule masquée (aucun chiffre inventé). */
  xp: number | null;
};

/** État neutre du premier rendu : visiteur anonyme, aucun chiffre personnel. */
export const NEUTRAL_HEADER_STATE: HeaderState = {
  homeHref: '/',
  isLoggedIn: false,
  isPremium: false,
  trialReminder: null,
  streak: 0,
  xp: null,
};

/**
 * Valide la réponse de `/api/header-state` avant de l'appliquer.
 * Toute réponse malformée est rejetée : l'en-tête reste sur l'état neutre
 * plutôt que d'afficher des données incohérentes.
 */
export function parseHeaderState(value: unknown): HeaderState | null {
  if (typeof value !== 'object' || value === null) return null;
  const v = value as Record<string, unknown>;
  if (typeof v.homeHref !== 'string' || !v.homeHref.startsWith('/')) return null;
  if (typeof v.isLoggedIn !== 'boolean' || typeof v.isPremium !== 'boolean') return null;
  if (typeof v.streak !== 'number' || !Number.isFinite(v.streak) || v.streak < 0) return null;
  if (v.xp !== null && (typeof v.xp !== 'number' || !Number.isFinite(v.xp) || v.xp < 0)) return null;
  let trialReminder: HeaderTrialReminder | null = null;
  if (v.trialReminder !== null) {
    if (typeof v.trialReminder !== 'object' || v.trialReminder === null) return null;
    const t = v.trialReminder as Record<string, unknown>;
    if (typeof t.daysLeft !== 'number' || typeof t.endsAtIso !== 'string') return null;
    trialReminder = { daysLeft: t.daysLeft, endsAtIso: t.endsAtIso };
  }
  return {
    homeHref: v.homeHref,
    isLoggedIn: v.isLoggedIn,
    isPremium: v.isPremium,
    trialReminder,
    streak: v.streak,
    xp: v.xp as number | null,
  };
}
