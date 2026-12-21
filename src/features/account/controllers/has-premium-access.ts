import { getTrialStartAt, isUserInSignupTrialPeriod } from '@/features/access/trial-window';
import { getPremiumPass } from '@/features/account/controllers/get-premium-pass';
import { getSession } from '@/features/account/controllers/get-session';
import { getSubscription } from '@/features/account/controllers/get-subscription';

/**
 * Accès aux contenus « Premium » : abonnement Stripe (trialing / active),
 * Pass annuel actif (achat unique non remboursé, non expiré)
 * ou période d’essai gratuite à l’inscription.
 */
export async function hasPremiumAccess(): Promise<boolean> {
  const [subscription, pass] = await Promise.all([getSubscription(), getPremiumPass()]);
  if (subscription || pass) return true;

  const session = await getSession();
  return isUserInSignupTrialPeriod(getTrialStartAt(session?.user));
}
