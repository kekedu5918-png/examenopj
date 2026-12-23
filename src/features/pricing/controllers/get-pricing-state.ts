import { getPremiumPass } from '@/features/account/controllers/get-premium-pass';
import { getSession } from '@/features/account/controllers/get-session';
import { getSubscription } from '@/features/account/controllers/get-subscription';
import { NEUTRAL_PRICING_STATE, type PricingState } from '@/features/pricing/pricing-state';

export type { PricingState };

/**
 * État tarifaire personnalisé du visiteur (connexion, Pass, abonnement).
 *
 * C'était le calcul de l'ancienne page `/pricing` serveur ; il ne doit
 * plus être exécuté pendant son rendu (il lit la session et forçait
 * `private, no-store` sur une page de contenu public). Il n'est appelé
 * que par `/api/pricing-state`, dont la réponse est `private, no-store`.
 * Tout échec de lecture retombe sur l'état neutre anonyme.
 */
export async function getPricingState(): Promise<PricingState> {
  let session = null;
  try {
    session = await getSession();
  } catch (e) {
    console.error('[pricing-state] getSession', e);
  }
  if (!session) return NEUTRAL_PRICING_STATE;

  const [pass, subscription] = await Promise.all([
    getPremiumPass().catch(() => null),
    getSubscription().catch(() => null),
  ]);

  return {
    isLoggedIn: true,
    passActiveUntil: pass?.access_until ?? null,
    subscriptionActive: !!subscription,
  };
}
