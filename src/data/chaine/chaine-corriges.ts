import type { ChaineCorrigeSujet } from './chaine-types';

import 'server-only';

/**
 * Qualification en chaîne — CORRIGÉS, module `server-only`.
 *
 * Même discipline que les corrigés d'examen blanc et les copies
 * annotées : ce module ne doit jamais entrer dans un bundle client.
 * Il n'est lu que par la route `/api/chaine/corrige`, qui ne livre le
 * corrigé que d'UN maillon, après la réponse du candidat à ce maillon.
 * Le test de non-fuite (`chaine.test.ts`) verrouille les deux
 * invariants : présence de `server-only` et absence de tout champ de
 * corrigé dans le sujet public.
 *
 * Corrigés manuscrits, vérifiés contre les fiches infractions du site
 * (éléments, distinctions entre voisines, articles). Ordre de la
 * méthode pour chaque maillon : matériel → moral → légal (PRQC :
 * Prévu – Réprimé – Qualification – Classification). Aucune peine au
 * premier plan : elle reste dans la fiche, accessible par le lien.
 */
export const CHAINES_CORRIGES: readonly ChaineCorrigeSujet[] = [
  {
    sujetId: 'temoin-appartement',
    maillons: [
      {
        qualification: 'Violation de domicile',
        article: 'art. 226-4 du code pénal',
        classification: 'délit',
        materiel: 'Introduction dans le domicile d’autrui, par effraction : le pied-de-biche forcé sur la porte.',
        moral: 'Conscience d’entrer dans le domicile d’autrui : il croit l’appartement vide, il ne se croit pas chez lui.',
        prqc: 'Prévu et Réprimé par l’art. 226-4 du code pénal · Qualification : violation de domicile · Classification : délit.',
        distracteurPrincipal: 'Dégradation d’un bien d’autrui',
        refutation:
          'La porte forcée n’est pas retenue seule : absorbée par l’effraction, elle servira au maillon suivant.',
        bonneOption: 1,
        fiche: 'Violation de domicile',
        pointKey: 'chaine:violation-de-domicile',
        pointLabel: 'Violation de domicile',
      },
      {
        qualification: 'Vol dans un local d’habitation',
        article: 'art. 311-1 et 311-4 du code pénal',
        classification: 'délit',
        materiel: 'Soustraction frauduleuse de la chose d’autrui : les bijoux et la carte, appréhendés dans un local d’habitation.',
        moral: 'Intention de se comporter en propriétaire des biens soustraits.',
        prqc: 'Prévu par l’art. 311-1 du code pénal et Réprimé par l’art. 311-4 du code pénal · Qualification : vol dans un local d’habitation · Classification : délit.',
        distracteurPrincipal: 'Recel de chose volée',
        refutation:
          'Pas de recel : le recel suppose de détenir la chose provenant de l’infraction d’un autre, or c’est lui qui soustrait (fiche « Vol », tableau « Distinguer »).',
        bonneOption: 2,
        fiche: 'Vol',
        pointKey: 'chaine:vol-local-habitation',
        pointLabel: 'Vol dans un local d’habitation',
      },
      {
        qualification: 'Aucune infraction distincte : violences absorbées par le vol aggravé',
        article: 'art. 311-4 du code pénal',
        classification: 'délit',
        materiel: 'Des violences exercées immédiatement après la soustraction, pour assurer la fuite de l’auteur du vol.',
        moral: 'La volonté de fuir avec le butin : les violences sont l’instrument de la fuite, pas un projet distinct.',
        prqc: 'Prévu et Réprimé par l’art. 311-4 du code pénal · Qualification : vol aggravé par les violences commises pour assurer la fuite · Classification : délit.',
        distracteurPrincipal: 'Violences volontaires distinctes, en plus du reste',
        refutation:
          'La fiche « Vol » le verrouille : la violence transforme la qualification dès qu’elle survient avant, pendant ou après la soustraction pour faciliter la fuite — elle ne se cumule pas en infraction distincte.',
        bonneOption: 1,
        fiche: 'Vol',
        pointKey: 'chaine:vol-violences-fuite',
        pointLabel: 'Violences absorbées par le vol aggravé',
      },
      {
        qualification: 'Escroquerie',
        article: 'art. 313-1 du code pénal',
        classification: 'délit',
        materiel: 'Emploi d’un moyen frauduleux — présenter comme sienne une carte dérobée — qui trompe le commerçant et le détermine à remettre la marchandise.',
        moral: 'Intention frauduleuse : il sait que la carte n’est pas la sienne et que le paiement repose sur cette apparence.',
        prqc: 'Prévu et Réprimé par l’art. 313-1 du code pénal · Qualification : escroquerie · Classification : délit.',
        distracteurPrincipal: 'Recel de chose volée',
        refutation:
          'Pas de simple détention d’une chose volée : il obtient une remise nouvelle du commerçant trompé, ce qui est le schéma de l’escroquerie (fiche « Escroquerie », tableau « Distinguer »).',
        bonneOption: 2,
        fiche: 'Escroquerie',
        pointKey: 'chaine:escroquerie',
        pointLabel: 'Escroquerie',
      },
    ],
  },
  {
    sujetId: 'violences-domicile-commun',
    maillons: [
      {
        qualification: 'Menaces de mort réitérées',
        article: 'art. 222-17, alinéa 2, du code pénal',
        classification: 'délit',
        materiel: 'Des menaces de mort matérialisées par écrit et réitérées : quatre messages de même teneur dans la soirée.',
        moral: 'Volonté d’intimider la victime par la perspective annoncée de sa mort.',
        prqc: 'Prévu et Réprimé par l’art. 222-17, alinéa 2, du code pénal · Qualification : menaces de mort réitérées · Classification : délit.',
        distracteurPrincipal: 'Harcèlement moral au sein du couple',
        refutation:
          'Pas de harcèlement retenu ici : le fait isolé de la soirée est une menace de mort écrite et réitérée, qui a son texte propre (art. 222-17) ; le harcèlement suppose des propos ou comportements répétés dégradant les conditions de vie, discutés sur la durée.',
        bonneOption: 0,
        fiche: 'Menaces de mort — sans condition',
        pointKey: 'chaine:menaces-de-mort-reiterees',
        pointLabel: 'Menaces de mort réitérées',
      },
      {
        qualification: 'Violences volontaires commises par le conjoint ayant entraîné une ITT inférieure ou égale à 8 jours',
        article: 'art. 222-13 du code pénal',
        classification: 'délit',
        materiel: 'Un coup de poing volontaire ayant entraîné une ITT de 5 jours, donc inférieure ou égale à 8 jours.',
        moral: 'Volonté de porter atteinte à l’intégrité physique de la victime.',
        prqc: 'Prévu et Réprimé par l’art. 222-13 du code pénal · Qualification : violences volontaires commises par le conjoint ayant entraîné une ITT inférieure ou égale à 8 jours · Classification : délit.',
        distracteurPrincipal: 'Violences volontaires ayant entraîné une ITT inférieure ou égale à 8 jours (simple contravention)',
        refutation:
          'La même ITT resterait une contravention entre inconnus ; la qualité de conjoint de la victime est la circonstance de l’art. 222-13 qui en fait un délit.',
        bonneOption: 1,
        fiche: 'Violences ayant entraîné une ITT ≤ 8 jours ou sans ITT',
        pointKey: 'chaine:violences-conjoint-itt',
        pointLabel: 'Violences par conjoint, ITT ≤ 8 jours',
      },
      {
        qualification: 'Dégradation d’un bien appartenant à autrui',
        article: 'art. 322-1 du code pénal',
        classification: 'délit',
        materiel: 'Destruction volontaire du téléphone de la victime, jeté au sol et brisé.',
        moral: 'Volonté de détruire le bien d’autrui : le geste vise le téléphone, pas la personne.',
        prqc: 'Prévu et Réprimé par l’art. 322-1 du code pénal · Qualification : dégradation d’un bien appartenant à autrui · Classification : délit.',
        distracteurPrincipal: 'Aucune infraction distincte (absorption)',
        refutation:
          'Rien n’absorbe ce geste : il ne sert ni la soustraction ni la fuite, il détruit le bien d’autrui et répond de son texte propre (art. 322-1).',
        bonneOption: 2,
        fiche: 'Destruction/dégradation/détérioration — dommage important',
        pointKey: 'chaine:degradation',
        pointLabel: 'Dégradation d’un bien d’autrui',
      },
      {
        qualification: 'Violences volontaires ayant entraîné une ITT supérieure à 8 jours',
        article: 'art. 222-11 du code pénal',
        classification: 'délit',
        materiel: 'Des coups de poing volontaires ayant entraîné une ITT de 10 jours, donc supérieure à 8 jours.',
        moral: 'Volonté de porter atteinte à l’intégrité physique du voisin intervenu.',
        prqc: 'Prévu et Réprimé par l’art. 222-11 du code pénal · Qualification : violences volontaires ayant entraîné une ITT supérieure à 8 jours · Classification : délit.',
        distracteurPrincipal: 'Violences volontaires commises par le conjoint ayant entraîné une ITT supérieure à 8 jours',
        refutation:
          'La circonstance « conjoint » ne suit pas l’auteur partout : elle tient à la qualité de la victime, et le voisin n’est pas son conjoint — reste le seuil d’ITT de l’art. 222-11.',
        bonneOption: 0,
        fiche: 'Violences ayant entraîné une ITT supérieure à 8 jours',
        pointKey: 'chaine:violences-itt-superieure',
        pointLabel: 'Violences volontaires, ITT > 8 jours',
      },
    ],
  },
  {
    sujetId: 'voiture-de-location',
    maillons: [
      {
        qualification: 'Abus de confiance',
        article: 'art. 314-1 du code pénal',
        classification: 'délit',
        materiel: 'Détournement d’un bien remis à titre précaire : la voiture, louée à charge de la rendre, est vendue au lieu d’être restituée.',
        moral: 'Conscience de détourner le bien de l’usage convenu, au préjudice du propriétaire.',
        prqc: 'Prévu et Réprimé par l’art. 314-1 du code pénal · Qualification : abus de confiance · Classification : délit.',
        distracteurPrincipal: 'Escroquerie',
        refutation:
          'Aucune manœuvre n’a déterminé la remise initiale : la location était licite au départ, le détournement vient après — c’est le critère qui sépare l’abus de confiance de l’escroquerie (fiche « Escroquerie », tableau « Distinguer »).',
        bonneOption: 1,
        fiche: 'Abus de confiance',
        pointKey: 'chaine:abus-de-confiance',
        pointLabel: 'Abus de confiance',
      },
      {
        qualification: 'Recel de chose provenant d’une infraction',
        article: 'art. 321-1 du code pénal',
        classification: 'délit',
        materiel: 'Acquisition et détention d’une chose provenant d’une infraction, en connaissance de cause : prix anormalement bas et carte grise à un autre nom.',
        moral: 'Connaissance de l’origine frauduleuse de la chose au moment de l’achat.',
        prqc: 'Prévu et Réprimé par l’art. 321-1 du code pénal · Qualification : recel de chose provenant d’une infraction · Classification : délit.',
        distracteurPrincipal: 'Abus de confiance',
        refutation:
          'L’acheteur n’a rien reçu à titre précaire à charge de rendre : il détient sciemment le produit de l’infraction d’autrui, ce qui est la définition même du recel (art. 321-1).',
        bonneOption: 2,
        fiche: 'Recel',
        pointKey: 'chaine:recel',
        pointLabel: 'Recel',
      },
      {
        qualification: 'Faux et usage de faux',
        article: 'art. 441-1 du code pénal',
        classification: 'délit',
        materiel: 'Fabrication d’une carte grise — un document ayant des effets de droit — par altération frauduleuse de la vérité, puis son usage pour conclure la vente.',
        moral: 'Intention de nuire : le document fabriqué sert à tromper l’acheteur et l’administration sur la propriété du véhicule.',
        prqc: 'Prévu et Réprimé par l’art. 441-1 du code pénal · Qualification : faux et usage de faux · Classification : délit.',
        distracteurPrincipal: 'Escroquerie, qui absorbe le reste',
        refutation:
          'Le faux ne s’absorbe pas dans l’escroquerie qu’il prépare : la fabrication du document est une infraction distincte, consommée dès sa confection (art. 441-1).',
        bonneOption: 1,
        fiche: 'Faux et l’usage de faux',
        pointKey: 'chaine:faux-usage-de-faux',
        pointLabel: 'Faux et usage de faux',
      },
    ],
  },
  {
    sujetId: 'stupefiants-quartier',
    maillons: [
      {
        qualification: 'Usage illicite de stupéfiants',
        article: 'art. L. 3421-1 du code de la santé publique',
        classification: 'délit',
        materiel: 'Détention d’une petite quantité de cannabis destinée à sa consommation personnelle, reconnue comme quotidienne.',
        moral: 'Conscience de consommer un produit classé comme stupéfiant.',
        prqc: 'Prévu et Réprimé par l’art. L. 3421-1 du code de la santé publique · Qualification : usage illicite de stupéfiants · Classification : délit.',
        distracteurPrincipal: 'Détention de stupéfiants en vue d’un trafic',
        refutation:
          'Rien n’indique un trafic à ce stade : 2 grammes pour sa consommation du soir — la détention n’est ici que le support de l’usage, réprimé par l’art. L. 3421-1 du code de la santé publique.',
        bonneOption: 1,
        fiche: 'Usage illicite de stupéfiants',
        pointKey: 'chaine:usage-stupefiants',
        pointLabel: 'Usage illicite de stupéfiants',
      },
      {
        qualification: 'Cession de stupéfiants',
        article: 'art. 222-39 du code pénal',
        classification: 'délit',
        materiel: 'Remise d’un produit stupéfiant à un tiers : la cession est caractérisée par le transfert, même sans contrepartie.',
        moral: 'Volonté de remettre le produit à autrui en sachant sa nature stupéfiante.',
        prqc: 'Prévu et Réprimé par l’art. 222-39 du code pénal · Qualification : cession de stupéfiants · Classification : délit.',
        distracteurPrincipal: 'Aucune infraction : il n’y a ni vente ni bénéfice',
        refutation:
          'La gratuité n’efface pas la cession : l’art. 222-39 du code pénal réprime la cession ou l’offre illicites de stupéfiants, sans exiger ni prix ni bénéfice.',
        bonneOption: 2,
        fiche: 'Cession ou l’offre illicite de stupéfiants en vue d’une consommation personnelle',
        pointKey: 'chaine:cession-stupefiants',
        pointLabel: 'Cession de stupéfiants',
      },
      {
        qualification: 'Production illicite de stupéfiants',
        article: 'art. 222-35 du code pénal',
        classification: 'crime',
        materiel: 'Culture organisée de douze plants de cannabis sous lampe, avec récolte destinée à alimenter des ventes : une production, pas une simple détention.',
        moral: 'Volonté de produire un stupéfiant en vue de sa diffusion.',
        prqc: 'Prévu et Réprimé par l’art. 222-35 du code pénal · Qualification : production illicite de stupéfiants · Classification : crime.',
        distracteurPrincipal: 'Détention simple de stupéfiants',
        refutation:
          'Il ne fait pas que détenir un produit fini : il le fabrique par la culture, et la production illicite a son texte et sa classification propres (art. 222-35 du code pénal).',
        bonneOption: 0,
        fiche: 'Production ou la fabrication illicites de stupéfiants',
        pointKey: 'chaine:production-stupefiants',
        pointLabel: 'Production illicite de stupéfiants',
      },
      {
        qualification: 'Blanchiment',
        article: 'art. 324-1 du code pénal',
        classification: 'délit',
        materiel: 'Dissimulation de l’origine de 6 000 € en espèces provenant du trafic, par dépôt sur le compte d’un tiers avec une fausse justification (« économies familiales »).',
        moral: 'Connaissance de l’origine délictueuse des fonds et volonté d’en masquer la provenance.',
        prqc: 'Prévu et Réprimé par l’art. 324-1 du code pénal · Qualification : blanchiment · Classification : délit.',
        distracteurPrincipal: 'Recel de chose provenant d’une infraction',
        refutation:
          'Le recel vise la détention de la chose issue de l’infraction ; ici, l’opération sert à dissimuler l’origine des fonds et à les réinjecter sous une apparence licite — c’est le blanchiment (art. 324-1).',
        bonneOption: 1,
        fiche: 'Blanchiment',
        pointKey: 'chaine:blanchiment',
        pointLabel: 'Blanchiment',
      },
    ],
  },
  {
    sujetId: 'controle-routier',
    maillons: [
      {
        qualification: 'Refus d’obtempérer à une sommation de s’arrêter',
        article: 'art. L. 233-1 du code de la route',
        classification: 'délit',
        materiel: 'Refus de s’arrêter malgré les sommations réglementaires d’agents chargés de constater les infractions au code de la route, suivi d’une poursuite de route à vive allure.',
        moral: 'Refus délibéré : il a vu les sommations et choisi de ne pas s’y soumettre.',
        prqc: 'Prévu et Réprimé par l’art. L. 233-1 du code de la route · Qualification : refus d’obtempérer à une sommation de s’arrêter · Classification : délit.',
        distracteurPrincipal: 'Délit de fuite après accident',
        refutation:
          'Le délit de fuite suppose un accident préalable dont l’auteur s’échappe ; il n’y a ici aucun accident, seulement le refus de s’arrêter au contrôle (art. L. 233-1 du code de la route).',
        bonneOption: 0,
        fiche: 'Refus d’obtempérer',
        pointKey: 'chaine:refus-obtemperer',
        pointLabel: 'Refus d’obtempérer',
      },
      {
        qualification: 'Outrage à personne dépositaire de l’autorité publique',
        article: 'art. 433-5 du code pénal',
        classification: 'délit',
        materiel: 'Paroles adressées directement à un policier dans l’exercice de ses fonctions, de nature à porter atteinte à sa dignité ou au respect dû à sa fonction.',
        moral: 'Volonté d’outrager l’agent, connu comme tel.',
        prqc: 'Prévu et Réprimé par l’art. 433-5 du code pénal · Qualification : outrage à personne dépositaire de l’autorité publique · Classification : délit.',
        distracteurPrincipal: 'Injure publique',
        refutation:
          'L’injure vise un particulier ; ici les paroles s’adressent à un policier dans l’exercice de ses fonctions et portent atteinte au respect dû à sa fonction — c’est l’outrage (art. 433-5).',
        bonneOption: 1,
        fiche: 'Outrage',
        pointKey: 'chaine:outrage',
        pointLabel: 'Outrage',
      },
      {
        qualification: 'Rébellion',
        article: 'art. 433-6 du code pénal',
        classification: 'délit',
        materiel: 'Résistance violente à des personnes dépositaires de l’autorité publique agissant pour l’exécution des lois : il se débat, repousse un agent à deux mains et tente de fuir.',
        moral: 'Volonté de faire obstacle par la violence à l’action des agents.',
        prqc: 'Prévu et Réprimé par l’art. 433-6 du code pénal · Qualification : rébellion · Classification : délit.',
        distracteurPrincipal: 'Violences volontaires sur personne dépositaire de l’autorité publique',
        refutation:
          'Les violences des violences volontaires visent à blesser ; ici la force ne sert qu’à résister et à fuir, sans volonté de porter atteinte à l’intégrité de l’agent — c’est la résistance violente de la rébellion (art. 433-6).',
        bonneOption: 2,
        fiche: 'Rébellion',
        pointKey: 'chaine:rebellion',
        pointLabel: 'Rébellion',
      },
      {
        qualification: 'Conduite d’un véhicule sans permis de conduire',
        article: 'art. L. 221-2 du code de la route',
        classification: 'délit',
        materiel: 'Conduite d’un véhicule pour lequel le permis est exigé, sans jamais avoir été titulaire du permis de conduire.',
        moral: 'Conscience de conduire sans le titre requis.',
        prqc: 'Prévu et Réprimé par l’art. L. 221-2 du code de la route · Qualification : conduite d’un véhicule sans permis de conduire · Classification : délit.',
        distracteurPrincipal: 'Aucune infraction distincte : le refus d’obtempérer absorbe tout',
        refutation:
          'Le refus d’obtempérer sanctionne la fuite devant le contrôle, pas l’absence de permis, qui est un fait distinct et permanent (art. L. 221-2 du code de la route).',
        bonneOption: 0,
        fiche: 'Défaut de permis de conduire',
        pointKey: 'chaine:conduite-sans-permis',
        pointLabel: 'Conduite sans permis',
      },
    ],
  },
  {
    sujetId: 'apres-la-rupture',
    maillons: [
      {
        qualification: 'Harcèlement moral au sein du couple',
        article: 'art. 222-33-2-2 du code pénal',
        classification: 'délit',
        materiel: 'Propos et comportements répétés — des dizaines de messages, jour et nuit, pendant trois semaines — ayant pour effet une dégradation des conditions de vie de la victime, attestée par l’arrêt de travail.',
        moral: 'Volonté de nuire à son ex-concubine par la répétition des messages dégradants.',
        prqc: 'Prévu et Réprimé par l’art. 222-33-2-2 du code pénal · Qualification : harcèlement moral au sein du couple · Classification : délit.',
        distracteurPrincipal: 'Injures réitérées sans qualification pénale',
        refutation:
          'Ce ne sont pas de simples injures sans lendemain : la répétition pendant trois semaines et l’altération attestée des conditions de vie de la victime caractérisent le harcèlement (art. 222-33-2-2).',
        bonneOption: 1,
        fiche: null,
        pointKey: 'chaine:harcelement-couple',
        pointLabel: 'Harcèlement moral au sein du couple',
      },
      {
        qualification: 'Diffusion d’une image à caractère sexuel sans l’accord de la personne',
        article: 'art. 226-2-1 du code pénal',
        classification: 'délit',
        materiel: 'Transmission au public, sur un réseau social, d’une photographie intime de la victime sans son accord, peu important que l’image ait été prise avec son consentement initial.',
        moral: 'Volonté de diffuser l’image en sachant l’absence d’accord de la personne représentée.',
        prqc: 'Prévu et Réprimé par l’art. 226-2-1 du code pénal · Qualification : diffusion d’une image à caractère sexuel sans l’accord de la personne · Classification : délit.',
        distracteurPrincipal: 'Atteinte à la vie privée par enregistrement d’images',
        refutation:
          'L’enregistrement avait été consenti ; ce qui est puni ici, c’est la diffusion sans accord, qui a son texte propre (art. 226-2-1) distinct de la captation de l’art. 226-1.',
        bonneOption: 1,
        fiche: 'Diffusion, sans l’accord de la personne concernée, d’un enregistrement ou document portant sur des paroles ou images à caractère sexuel',
        pointKey: 'chaine:diffusion-image-sexuelle',
        pointLabel: 'Diffusion d’image sexuelle sans accord',
      },
      {
        qualification: 'Menaces de mort avec ordre de remplir une condition',
        article: 'art. 222-18, alinéa 2, du code pénal',
        classification: 'délit',
        materiel: 'Une menace de mort assortie d’un ordre : revenir vivre avec lui avant vendredi, faute de quoi il la tuera.',
        moral: 'Volonté de contraindre la victime par la peur de sa mort annoncée.',
        prqc: 'Prévu et Réprimé par l’art. 222-18, alinéa 2, du code pénal · Qualification : menaces de mort avec ordre de remplir une condition · Classification : délit.',
        distracteurPrincipal: 'Harcèlement moral au sein du couple, qui absorbe le message',
        refutation:
          'Ce message ne prolonge pas seulement le harcèlement : il ajoute une menace de mort conditionnée à un ordre, infraction distincte et plus grave (art. 222-18, alinéa 2), qui ne s’y absorbe pas.',
        bonneOption: 2,
        fiche: 'Menaces de mort — avec condition',
        pointKey: 'chaine:menaces-mort-condition',
        pointLabel: 'Menaces de mort avec condition',
      },
    ],
  },
];

export function getChaineCorrige(sujetId: string): ChaineCorrigeSujet | null {
  return CHAINES_CORRIGES.find((c) => c.sujetId === sujetId) ?? null;
}
