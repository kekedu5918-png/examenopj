/**
 * Plafonds gratuits journaliers (jour Europe/Paris), constantes pures
 * consommables côté client comme serveur. La vérification et le comptage
 * sont exclusivement serveur (voir `features/entrainement/server.ts`) :
 * ces valeurs ne servent qu'à afficher l'offre et le quota restant renvoyé
 * par l'API, jamais à décider côté client.
 */

/** Questions de quiz distribuées par jour en gratuit (réservation à l'émission). */
export const FREEMIUM_QUIZ_QUESTIONS_PER_DAY = 5;

/** Flashcards distribuées par jour en gratuit (réservation à l'émission du deck). */
export const FREEMIUM_FLASHCARDS_PER_DAY = 5;
