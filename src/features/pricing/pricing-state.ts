/**
 * État tarifaire personnalisé, chargé côté client (module neutre,
 * importable des deux côtés — même organisation que
 * `components/layout/header-state.ts`).
 *
 * Le HTML public de `/pricing` ne contient JAMAIS ces données : la page
 * est rendue avec l'état neutre ci-dessous (identique pour tous, donc
 * cacheable en ISR), puis le client interroge `/api/pricing-state`
 * (réponse `private, no-store`) et applique l'état du visiteur.
 */

export type PricingState = {
  isLoggedIn: boolean;
  /** Date de fin du Pass annuel actif (`access_until`), sinon null. */
  passActiveUntil: string | null;
  subscriptionActive: boolean;
};

/** État neutre du premier rendu : visiteur anonyme, rien d'actif. */
export const NEUTRAL_PRICING_STATE: PricingState = {
  isLoggedIn: false,
  passActiveUntil: null,
  subscriptionActive: false,
};

/**
 * Valide la réponse de `/api/pricing-state` avant de l'appliquer.
 * Toute réponse malformée est rejetée : la page reste sur l'état
 * neutre plutôt que d'afficher des données incohérentes.
 */
export function parsePricingState(value: unknown): PricingState | null {
  if (typeof value !== 'object' || value === null) return null;
  const v = value as Record<string, unknown>;
  if (typeof v.isLoggedIn !== 'boolean' || typeof v.subscriptionActive !== 'boolean') return null;
  return {
    isLoggedIn: v.isLoggedIn,
    passActiveUntil: typeof v.passActiveUntil === 'string' ? v.passActiveUntil : null,
    subscriptionActive: v.subscriptionActive,
  };
}
