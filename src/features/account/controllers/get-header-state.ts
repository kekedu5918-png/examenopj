import type { HeaderState } from '@/components/layout/header-state';
import { NEUTRAL_HEADER_STATE } from '@/components/layout/header-state';
import { getTrialEndingReminder, getTrialStartAt, isUserInSignupTrialPeriod } from '@/features/access/trial-window';
import { getPremiumPass } from '@/features/account/controllers/get-premium-pass';
import { getSession } from '@/features/account/controllers/get-session';
import { getSubscription } from '@/features/account/controllers/get-subscription';
import { getUserStreakCurrent, getUserXpTotal } from '@/lib/learningPath';

/**
 * État personnalisé de l'en-tête pour le visiteur courant.
 *
 * C'était exactement le calcul de l'ancien `Header` serveur ; il ne doit
 * plus jamais être exécuté pendant le rendu d'une page publique (il lit la
 * session et forçait `private, no-store` sur tout le HTML). Il n'est appelé
 * que par `/api/header-state`, dont la réponse est `private, no-store`.
 * Série et XP sont des données réelles du compte ; en cas d'échec de
 * lecture, XP vaut null et la pilule n'est pas affichée plutôt qu'un
 * chiffre inventé.
 */
export async function getHeaderState(): Promise<HeaderState> {
  const session = await getSession();
  if (!session) return NEUTRAL_HEADER_STATE;

  const [subscription, pass] = await Promise.all([getSubscription(), getPremiumPass()]);
  const premium = !!subscription || !!pass || isUserInSignupTrialPeriod(getTrialStartAt(session?.user));
  const trialReminder =
    session && !subscription && !pass ? getTrialEndingReminder(getTrialStartAt(session.user)) : null;
  const [streak, xp] = await Promise.all([
    getUserStreakCurrent(session.user.id).catch(() => 0),
    getUserXpTotal(session.user.id).catch(() => null),
  ]);

  return {
    homeHref: '/account',
    isLoggedIn: true,
    isPremium: premium,
    trialReminder,
    streak,
    xp,
  };
}
