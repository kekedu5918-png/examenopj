/** Clé localStorage — valeur `granted` | `denied` | absent (choix non exprimé). */
export const ANALYTICS_CONSENT_KEY = 'examenopj_analytics_consent';

/**
 * Événement de réouverture du panneau de consentement, émis par le lien
 * « Gérer les cookies » du pied de page : le consentement promis
 * « révocable à tout moment » dans les mentions légales doit pouvoir
 * être modifié ou retiré sans effacer le stockage du navigateur.
 */
export const OPEN_COOKIE_CONSENT_EVENT = 'examenopj:open-cookie-consent';

/** Demande la réouverture du panneau de consentement cookies. */
export function requestCookieConsentOpen(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(OPEN_COOKIE_CONSENT_EVENT));
}
