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
  // Plan « Duolingo / Apple », Lot 0 (mesure) : boucle de mission.
  // Émis côté client, donc conditionnés au consentement comme tous les
  // événements PostHog — échantillon partiel, à lire comme tel. La
  // source fiable des complétions reste le journal d'activité serveur
  // (kind `mission_quest_completed`) ; ces événements datent la vue et
  // le démarrage, que le serveur ne voit pas.
  // ⚠️ Collision de nom assumée et documentée : l'événement PostHog
  // `mission_quest_completed` n'est PAS le kind du journal serveur du
  // même nom — ne jamais fusionner les deux sources dans un même
  // décompte (les complétions se comptent dans le journal, via
  // /api/admin/mission-metrics ; PostHog ne sert qu'aux vues,
  // démarrages et observations horodatées).
  missionViewed: 'mission_viewed',
  missionQuestStarted: 'mission_quest_started',
  missionQuestCompleted: 'mission_quest_completed',
  missionCompleted: 'mission_completed',
  sessionSummaryViewed: 'session_summary_viewed',
} as const;

export function track(event: string, properties?: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  if (localStorage.getItem(ANALYTICS_CONSENT_KEY) !== 'granted') return;
  // Chargement différé : posthog-js n'est importé qu'ici, après consentement.
  void capturePosthogEvent(event, properties);
}
