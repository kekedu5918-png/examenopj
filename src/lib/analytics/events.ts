import { ANALYTICS_CONSENT_KEY } from '@/lib/analytics/consent';
import { capturePosthogEvent } from '@/lib/analytics/posthog-init';

export { ANALYTICS_CONSENT_KEY } from '@/lib/analytics/consent';

/** 10 événements funnel / produit (PostHog). */
export const AnalyticsEvents = {
  pricingViewed: 'pricing_viewed',
  checkoutStart: 'checkout_start',
  signupStart: 'signup_start',
  loginSuccess: 'login_success',
  quizSessionStart: 'quiz_session_start',
  flashcardSessionStart: 'flashcard_session_start',
  learningPathView: 'learning_path_view',
  paymentSuccess: 'payment_success',
  paymentFailed: 'payment_failed',
  onboardingComplete: 'onboarding_complete',
  learningPathStepCompleted: 'learning_path_step_completed',
  learningPathModuleCompleted: 'learning_path_module_completed',
  // Lot « plan sincère » : re-test des erreurs (chantier 1) et session de
  // demain fondée sur preuve (chantier 2). Mêmes grandeurs calculables
  // depuis le registre local persisté (`retest.ts`, `tomorrow-session.ts`).
  retestMarked: 'retest_marked',
  retestCorrected: 'retest_corrected',
  tomorrowSessionProposed: 'tomorrow_session_proposed',
  tomorrowSessionAccepted: 'tomorrow_session_accepted',
  tomorrowSessionRefused: 'tomorrow_session_refused',
  tomorrowSessionCompleted: 'tomorrow_session_completed',
} as const;

export function track(event: string, properties?: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  if (localStorage.getItem(ANALYTICS_CONSENT_KEY) !== 'granted') return;
  // Chargement différé : posthog-js n'est importé qu'ici, après consentement.
  void capturePosthogEvent(event, properties);
}
