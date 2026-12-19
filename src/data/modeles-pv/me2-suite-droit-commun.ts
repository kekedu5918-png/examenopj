import {
  ME2_AVIS_TIERS_ET_COMMUNICATION,
  ME2_CLOTURE_SIGNATURE,
  ME2_DROITS_PLACEMENT,
  ME2_ENTETE_DROIT,
  ME2_ENTETE_GAUCHE,
  ME2_EXAMEN_MEDICAL_SUR_DEMANDE,
  ME2_MAJEUR_PROTEGE,
  ME2_MENTION_MER,
  ME2_OBJECTIFS_ET_RAISONS,
  ME2_VISA_GAV,
  me2AssistanceAvocatGav,
  me2Margin,
  me2Ouverture,
  me2Source,
  mention,
  r,
  si,
  signature,
} from '@/data/modeles-pv/me2-shared';
import type { ModelePV } from '@/types/pv';

/**
 * Suite des modèles garde à vue / audition libre (version au 01/12/2025) :
 * reprise de garde à vue et placement à notification différée, majeur,
 * droit commun. Mentions conditionnelles encodées « Si … : » comme les
 * modèles déjà publiés (voir me2-shared.ts).
 */

/** Modèle n° 4 — Reprise de garde à vue, majeur, droit commun (p. 114). */
export const modeleMe2SuiteRepriseGavMajeur: ModelePV = {
  id: 'me2-suite-reprise-gav-majeur',
  titre: 'Reprise de garde à vue — personne majeure, droit commun',
  source: me2Source(4, 114),
  fascicule: 'ME2',
  categorie: 'gav-placement',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(
      ['Notification de placement', 'en garde à vue à'],
      ['PERSONNE MAJEURE', 'Reprise de garde à vue']
    ),
  },
  corps: [
    r(1, '--- Nous trouvant au service.'),
    r(2, '--- Agissant en matière de (cadre juridique et visa des articles).'),
    r(3, `--- ${ME2_VISA_GAV}`),
    r(4, '--- Avons mandé et constatons que se présente devant nous le (la) nommé(e) : (petite identité).'),
    r(
      5,
      '--- Lui rappelons qu’il (elle) a déjà été placé(e) en garde à vue du (jour et heure du début de la mesure initiale) au (jour et heure de la fin de la mesure initiale) et que cette mesure a duré (durée exacte de la mesure initiale).'
    ),
    r(
      6,
      `${ME2_OBJECTIFS_ET_RAISONS} un crime ou un délit puni d'une peine d'emprisonnement, en l'espèce l'infraction de (préciser) commise à (préciser lieu et date).`
    ),
    r(
      7,
      '--- Il (elle) est placé(e) en garde à vue à compter du (date et heure), moment de (à préciser : présentation au service, interpellation…), pour une durée de vingt-quatre heures, qui, en raison des faits de nature criminelle ou de nature délictuelle emportant une peine d’emprisonnement supérieure ou égale à un an, pourra être éventuellement prolongée d’un nouveau délai de vingt-quatre heures sur autorisation du magistrat, si la prolongation est l’unique moyen de parvenir à au moins un des objectifs mentionnés aux 1° à 6° de l’article 62-2 du code de procédure pénale ou de permettre, dans les cas où il n’existe pas dans le tribunal de locaux relevant de l’article 803-3, la présentation de la personne devant l’autorité judiciaire.'
    ),
    si(
      "délit puni d'une peine d'emprisonnement inférieure à un an",
      'remplacer la fin de la mention de durée par : « qui, en raison des faits de nature délictuelle emportant une peine d’emprisonnement inférieure à un an, ne pourra être prolongée. »'
    ),
    r(
      8,
      '--- L’informons que la durée de la garde à vue initiale, dont il (elle) a fait l’objet dans les conditions susmentionnées, sera imputée sur celle de la présente mesure.'
    ),
    r(
      9,
      "--- Information reçue des droits mentionnés aux articles 63-1 à 63-4-2 et 706-112-1 du code de procédure pénale, l'intéressé(e) nous déclare :"
    ),
    r(10, ME2_DROITS_PLACEMENT),
    si('interpellation en mer', `ajouter au « Je prends acte » : ${ME2_MENTION_MER}`),
    mention(
      "--- « Je vous informe que je ne fais l'objet d'aucune mesure de protection juridique ou de sauvegarde de justice. »"
    ),
    si('majeur protégé', ME2_MAJEUR_PROTEGE),
    r(11, ME2_AVIS_TIERS_ET_COMMUNICATION),
    r(12, ME2_EXAMEN_MEDICAL_SUR_DEMANDE),
    r(13, me2AssistanceAvocatGav(false)),
    r(14, ME2_CLOTURE_SIGNATURE),
    signature("L'intéressé(e)", "L'officier de police judiciaire"),
  ],
  notesPedagogiques: [
    'La reprise suppose une garde à vue antérieure pour les mêmes faits, interrompue (remise en liberté, présentation…) puis reprise : le PV rappelle les dates et heures exactes de la première mesure et sa durée exacte, car cette durée s’impute sur la nouvelle mesure — le compteur ne repart pas à zéro.',
    'Imputation : la durée déjà subie vient en déduction du délai légal total. Une reprise qui ferait dépasser le plafond applicable (vingt-quatre heures, quarante-huit avec prolongation en droit commun) est irrégulière ; calculer le terme restant avant de notifier.',
    'Notification complète et nouvelle : la reprise n’est pas un simple rappel, tous les droits des articles 63-1 à 63-4-2 et 706-112-1 sont renotifiés (silence, interprète, pièces, observations, avis à tiers, examen médical, avocat), avec remise du document énonçant les droits (art. 803-6).',
    'Distinguer de la notification sur faits distincts (art. 65) : ici les faits sont les mêmes ; si la reprise porte sur des faits nouveaux, c’est le régime des faits distincts qui s’applique, avec sa propre notification.',
    'Avis au magistrat dès le début de la reprise, comme pour tout placement ; acter l’heure de présentation, point de départ de la nouvelle tranche déduite de la durée imputée.',
  ],
};

/** Modèle n° 5 — Placement en garde à vue, notification différée des droits (p. 118). */
export const modeleMe2SuitePlacementNotificationDifferee: ModelePV = {
  id: 'me2-suite-placement-notification-differee',
  titre: 'Placement en garde à vue — notification différée des droits (état d’ivresse)',
  source: me2Source(5, 118),
  fascicule: 'ME2',
  categorie: 'gav-placement',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(
      ['Placement en garde à vue', '(notification différée des droits) de'],
      ['PERSONNE MAJEURE', 'Régime de droit commun']
    ),
  },
  corps: [
    r(1, '--- Nous trouvant (lieu).'),
    r(2, '--- Agissant en matière de (cadre juridique et visa des articles).'),
    r(3, `--- ${ME2_VISA_GAV}`),
    r(
      4,
      '--- Constatons que le (la) nommé(e) (identité succincte) est en complet état d’ivresse et qu’il (elle) n’est donc pas en capacité de comprendre la mesure dont il (elle) fait l’objet, ni l’étendue de ses droits.'
    ),
    si(
      'incapacité tenant à une autre cause que l’ivresse (état de santé, trouble du comportement…)',
      'décrire précisément l’état constaté et en quoi il rend la personne incapable de comprendre la mesure et ses droits ; la seule commodité du service ne justifie jamais le report de la notification.'
    ),
    r(5, '--- Dès lors, le (la) plaçons en garde à vue sans que cette mesure lui soit notifiée.'),
    r(
      6,
      `${ME2_OBJECTIFS_ET_RAISONS.replace(
        "Lui notifions, en langue (à préciser) qu'il (elle) comprend : que",
        'Précisons que'
      )} un crime ou un délit puni d'une peine d'emprisonnement, en l'espèce l'infraction de (préciser) commise à (préciser lieu et date).`
    ),
    r(
      7,
      '--- Il (elle) est placé(e) en garde à vue à compter du (date et heure), moment de (à préciser : interpellation, présentation au service…), pour une durée de vingt-quatre heures, qui, en raison des faits de nature criminelle ou de nature délictuelle emportant une peine d’emprisonnement supérieure ou égale à un an, pourra être éventuellement prolongée d’un nouveau délai de vingt-quatre heures sur autorisation du magistrat, si la prolongation est l’unique moyen de parvenir à au moins un des objectifs mentionnés aux 1° à 6° de l’article 62-2 du code de procédure pénale ou de permettre, dans les cas où il n’existe pas dans le tribunal de locaux relevant de l’article 803-3, la présentation de la personne devant l’autorité judiciaire.'
    ),
    si(
      "délit puni d'une peine d'emprisonnement inférieure à un an",
      'remplacer la fin de la mention de durée par : « qui, en raison des faits de nature délictuelle emportant une peine d’emprisonnement inférieure à un an, ne pourra être prolongée. »'
    ),
    r(
      8,
      '--- Indiquons que ce placement en garde à vue et les droits afférents seront notifiés, après dégrisement, à l’intéressé(e) sur procès-verbal distinct.'
    ),
    si(
      'avis au magistrat',
      'mentionner l’information du procureur de la République (ou du juge d’instruction) dès le début de la mesure, avec l’heure et le moyen de l’avis : le report de la notification à la personne ne diffère pas l’avis au magistrat.'
    ),
    si(
      'examen médical ou surveillance de l’état de la personne',
      'acter les diligences accomplies (appel au médecin, placement en cellule de dégrisement, rondes) et leurs heures.'
    ),
    r(9, '--- Dont procès-verbal.'),
    signature("L'officier de police judiciaire"),
  ],
  notesPedagogiques: [
    'Exception strictement encadrée : la notification des droits est en principe immédiate ; elle n’est différée que si la personne est hors d’état de la comprendre (ivresse complète dans le modèle). L’état constaté doit être décrit concrètement au PV, pas seulement affirmé.',
    'Le délai de garde à vue court dès le placement (moment de l’interpellation ou de la contrainte), même sans notification : le temps de dégrisement s’impute sur les vingt-quatre heures.',
    'Dès le dégrisement — et sans attendre — le placement et l’ensemble des droits sont notifiés sur PV distinct (modèle de placement de droit commun) ; tout retard supplémentaire injustifié expose la mesure à la nullité.',
    'Aucune audition sur les faits tant que les droits n’ont pas été notifiés et compris ; l’avis au magistrat, lui, reste dû dès le début de la mesure.',
    'Tracer les diligences de surveillance et, le cas échéant, l’examen médical : l’état d’ivresse ne dispense pas de veiller à la santé de la personne retenue.',
  ],
};
