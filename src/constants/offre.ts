import { TRIAL_DAYS } from '@/features/access/trial-window';

/**
 * Textes d'offre partagés — source unique pour l'accueil, la FAQ et les
 * écrans freemium. Alignés sur les gardes d'accès réelles du code :
 *
 * - Gratuit (sans compte ou compte freemium) : les 46 fiches fondamentaux
 *   (`/fondamentaux`, aucune garde), le référentiel des 165 infractions et
 *   son mode Par cœur mot pour mot (`/infractions`, aucune garde),
 *   l'enquête Alpha (`premium: false`), quiz et flashcards plafonnés
 *   (voir `FREEMIUM_*_PER_DAY` dans `features/access/get-content-access`).
 * - Essai : `TRIAL_DAYS` jours d'accès complet dès l'inscription, sans
 *   carte bancaire (`features/access/trial-window`).
 * - Premium (abonnement, Pass annuel ou essai en cours) : atelier
 *   rédaction de PV et rapport de synthèse (`hasPremiumAccess`),
 *   méthodologies détaillées des épreuves 1 et 2 et enquêtes autres
 *   qu'Alpha (`getContentAccess`), quiz et flashcards illimités.
 *
 * Ne jamais annoncer ici un contenu comme Premium s'il est en accès libre,
 * ni l'inverse. Les prix affichés sur la page tarifs sont résolus par
 * `features/pricing` ; les libellés ci-dessous doivent rester identiques
 * (4,99 €/mois, Pass annuel 30 €).
 */

export const OFFRE_ESSAI_JOURS = TRIAL_DAYS;

export const OFFRE_ESSAI_LABEL = `Essai ${OFFRE_ESSAI_JOURS} jours d’accès complet offert à l’inscription, sans carte bancaire`;

export const OFFRE_GRATUIT_FEATURES: readonly string[] = [
  '46 fiches fondamentaux en accès libre',
  '165 infractions, mode Par cœur mot pour mot inclus',
  '5 questions de quiz et 5 flashcards par jour',
  'Enquête Alpha en exemple gratuit',
  'Sans carte bancaire',
];

export const OFFRE_PREMIUM_FEATURES: readonly string[] = [
  'Atelier rédaction de PV, modèles et correction',
  'Rapport de synthèse avec correction',
  '9 enquêtes complètes Premium, corrigées, Alpha gratuite',
  'Examen blanc chronométré, 3 épreuves corrigées',
  'Méthodologies détaillées des épreuves 1 et 2',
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
  `L’accès gratuit donne déjà les 46 fiches fondamentaux, les 165 infractions avec le mode Par cœur mot pour mot, l’enquête Alpha en exemple, ainsi que 5 questions de quiz et 5 flashcards par jour. ` +
  `À l’inscription, ${OFFRE_ESSAI_JOURS} jours d’accès complet sont offerts, sans carte bancaire. ` +
  `Premium (4,99 €/mois ou Pass annuel 30 €) débloque ensuite l’atelier rédaction de PV et sa correction, le rapport de synthèse, les 9 enquêtes complètes Premium, corrigées, l’examen blanc chronométré des 3 épreuves, les méthodologies détaillées des épreuves 1 et 2, et le quiz comme les flashcards en illimité.`;
