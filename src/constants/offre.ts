import { TRIAL_DAYS } from '@/features/access/trial-window';

/**
 * Textes d'offre partagés — source unique pour l'accueil, la FAQ et les
 * écrans freemium. Alignés sur les gardes d'accès réelles du code :
 *
 * - Gratuit (sans compte ou compte freemium) : les 46 fiches fondamentaux
 *   (`/fondamentaux`, aucune garde), le référentiel des 168 infractions et
 *   son mode Par cœur mot pour mot (`/infractions`, aucune garde),
 *   l'enquête Alpha (`premium: false`), quiz et flashcards plafonnés
 *   (voir `FREEMIUM_*_PER_DAY` dans `features/access/get-content-access`),
 *   l'exercice d'articulation et son corrigé Alpha
 *   (`entrainement/articulation` : exercice libre, modèles Bravo et
 *   enquête incidente servis uniquement avec le droit Premium).
 * - Essai : `TRIAL_DAYS` jours d'accès complet dès l'inscription, sans
 *   carte bancaire (`features/access/trial-window`).
 * - Rubrique méthodologie (option A, lots 1-2) : la lecture est
 *   gratuite et sans garde (`/methodologie` : parcours, plans types,
 *   découpages de temps, catalogue d'erreurs, grilles, diagnostic) ;
 *   Premium vend la boucle de feedback (exercices de production
 *   corrigés, copies annotées supplémentaires, suivi de progression).
 * - Premium (abonnement, Pass annuel ou essai en cours) : atelier
 *   rédaction de PV et rapport de synthèse (`hasPremiumAccess`),
 *   méthodologies détaillées des épreuves 1, 2 et 3 (présentation de
 *   l'épreuve 3 en accès libre, détail réservé) et enquêtes autres
 *   qu'Alpha (`getContentAccess`), modèles d'articulation Bravo et
 *   enquête incidente, quiz et flashcards illimités.
 *
 * Ne jamais annoncer ici un contenu comme Premium s'il est en accès libre,
 * ni l'inverse. Les prix affichés sur la page tarifs sont résolus par
 * `features/pricing` ; les libellés ci-dessous doivent rester identiques
 * (4,99 €/mois, Pass annuel 30 €).
 */

export const OFFRE_ESSAI_JOURS = TRIAL_DAYS;

export const OFFRE_ESSAI_LABEL = `À l’inscription, tu as ${OFFRE_ESSAI_JOURS} jours d’accès complet offerts, sans carte bancaire`;

export const OFFRE_GRATUIT_FEATURES: readonly string[] = [
  '46 fiches fondamentaux en accès libre',
  '168 infractions, mode Par cœur mot pour mot inclus',
  '5 questions de quiz et 5 flashcards par jour',
  'Enquête Alpha en exemple gratuit',
  'Articulation : exercice libre, corrigé Alpha inclus',
  'Méthodologie en lecture libre : parcours, plans, découpages, grilles et diagnostic',
  'Sans carte bancaire',
];

export const OFFRE_PREMIUM_FEATURES: readonly string[] = [
  'Atelier rédaction de PV, modèles et correction',
  'Rapport de synthèse avec correction',
  '9 enquêtes Premium d’entraînement : Bravo corrigée, 8 scénarios guidés acte par acte',
  'Examen blanc chronométré : 2 jeux complets, copie sauvegardée, corrigé après soumission',
  'Exercices de méthodologie corrigés, copies annotées et suivi de progression',
  'Articulation : modèles corrigés Bravo et enquête incidente',
  'Quiz et flashcards illimités',
];

export const OFFRE_PASS_FEATURES: readonly string[] = [
  'Tout le contenu Premium',
  'Quiz et flashcards illimités',
  '12 mois d’accès à partir de l’achat',
  'Couvre les examens du 8 janvier et de juin 2027',
];

/** Réponse FAQ « gratuit vs Premium » — même vérité que les listes ci-dessus. */
export const OFFRE_FAQ_DIFFERENCE =
  `En gratuit, tu as déjà les 46 fiches fondamentaux, les 168 infractions avec le mode Par cœur mot pour mot, l’enquête Alpha en exemple, l’exercice d’articulation avec son corrigé Alpha et la méthodologie en lecture libre (parcours, plans, découpages, grilles et diagnostic), plus 5 questions de quiz et 5 flashcards par jour. ` +
  `À l’inscription, ${OFFRE_ESSAI_JOURS} jours d’accès complet te sont offerts, sans carte bancaire. ` +
  `Premium (4,99 €/mois ou Pass annuel 30 €) débloque en plus l’atelier rédaction de PV et sa correction, le rapport de synthèse et les 9 enquêtes Premium d’entraînement (Bravo avec documents corrigés, 8 scénarios guidés acte par acte). Tu as aussi l’examen blanc chronométré (2 jeux complets, copie sauvegardée, corrigé après soumission), les exercices de méthodologie corrigés, les copies annotées et le suivi de progression, les modèles d’articulation corrigés Bravo et enquête incidente, et le quiz et les flashcards en illimité.`;
