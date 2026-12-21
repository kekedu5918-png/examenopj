import {
  FREEMIUM_FLASHCARDS_PER_DAY,
  FREEMIUM_QUIZ_QUESTIONS_PER_DAY,
} from '@/features/access/quota-limits';
import { getTrialStartAt, isUserInSignupTrialPeriod } from '@/features/access/trial-window';
import { getPremiumPass } from '@/features/account/controllers/get-premium-pass';
import { getSession } from '@/features/account/controllers/get-session';
import { getSubscription } from '@/features/account/controllers/get-subscription';

export { TRIAL_DAYS } from '@/features/access/trial-window';

/** Plafonds gratuits du jour (Europe/Paris), réservés à l'émission serveur. */
export { FREEMIUM_FLASHCARDS_PER_DAY, FREEMIUM_QUIZ_QUESTIONS_PER_DAY };

export type ContentAccessSnapshot = {
  tier: 'full' | 'freemium';
  /** Plafond journalier ; `null` = illimité (Premium ou semaine d’essai). */
  maxQuizQuestionsPerDay: number | null;
  maxFlashcardsPerDay: number | null;
};

/**
 * Accès contenu : abonnement Stripe actif ou Pass annuel actif → tout débloqué.
 * Sinon 7 jours complets à partir de la confirmation du compte
 * (`email_confirmed_at`, voir trial-window.ts), puis accès gratuit.
 */
export async function getContentAccess(): Promise<ContentAccessSnapshot> {
  const [subscription, pass] = await Promise.all([getSubscription(), getPremiumPass()]);
  if (subscription || pass) {
    return { tier: 'full', maxQuizQuestionsPerDay: null, maxFlashcardsPerDay: null };
  }

  const session = await getSession();
  if (isUserInSignupTrialPeriod(getTrialStartAt(session?.user))) {
    return { tier: 'full', maxQuizQuestionsPerDay: null, maxFlashcardsPerDay: null };
  }

  return {
    tier: 'freemium',
    maxQuizQuestionsPerDay: FREEMIUM_QUIZ_QUESTIONS_PER_DAY,
    maxFlashcardsPerDay: FREEMIUM_FLASHCARDS_PER_DAY,
  };
}
