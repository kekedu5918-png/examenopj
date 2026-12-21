import { signOut } from '@/app/(auth)/auth-actions';
import { getTrialEndingReminder, getTrialStartAt, isUserInSignupTrialPeriod } from '@/features/access/trial-window';
import { getPremiumPass } from '@/features/account/controllers/get-premium-pass';
import { getSession } from '@/features/account/controllers/get-session';
import { getSubscription } from '@/features/account/controllers/get-subscription';
import { getDaysUntilExam } from '@/lib/exam-countdown';
import { getUserStreakCurrent, getUserXpTotal } from '@/lib/learningPath';

import { SiteHeaderClient } from './SiteHeaderClient';

/**
 * Chrome global H : sidebar desktop, barre flottante mobile et en-tête
 * série / XP / J- examen. Série et XP sont des données réelles du compte
 * (learning_path) ; en cas d'échec de lecture, XP vaut null et la pilule
 * n'est pas affichée plutôt qu'un chiffre inventé.
 */
export async function Header() {
  const session = await getSession();
  const [subscription, pass] = await Promise.all([getSubscription(), getPremiumPass()]);
  const premium = !!subscription || !!pass || isUserInSignupTrialPeriod(getTrialStartAt(session?.user));
  const trialReminder =
    session && !subscription && !pass ? getTrialEndingReminder(getTrialStartAt(session.user)) : null;
  const [initialStreak, initialXp] = session
    ? await Promise.all([
        getUserStreakCurrent(session.user.id).catch(() => 0),
        getUserXpTotal(session.user.id).catch(() => null),
      ])
    : [0, null];

  return (
    <SiteHeaderClient
      homeHref={session ? '/account' : '/'}
      isLoggedIn={!!session}
      isPremium={premium}
      signOut={signOut}
      trialReminder={trialReminder}
      initialStreak={initialStreak}
      initialXp={initialXp}
      daysUntilExam={getDaysUntilExam()}
    />
  );
}
