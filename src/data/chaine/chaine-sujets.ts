import type { ChaineSujetPublic, ChaineSujetPublicLibre } from './chaine-types';

/**
 * Qualification en chaîne — sujets PUBLICS (faits et questions).
 *
 * Aucun corrigé ici : pas de bonne réponse, pas d'article, pas d'élément.
 * Les faits et les libellés d'écran sont purement factuels (règle
 * anti-fuite v3 : avant résolution, rien ne nomme la famille de la
 * qualification en cours ni des suivantes — seuls les libellés d'options
 * de la question en cours nomment des qualifications, c'est la question).
 *
 * 6 micro-sujets manuscrits, chaînes cohérentes de 3 à 4 maillons, chaque
 * maillon discrimine entre des infractions voisines plausibles.
 */
export const CHAINES_SUJETS: readonly ChaineSujetPublic[] = [
  {
    id: 'temoin-appartement',
    titre: 'Un appartement, une nuit de mars',
    theme: 'Atteintes aux biens',
    intro:
      'Le 12 mars, vers 23 h, Karim B. est interpellé le lendemain des faits ci-dessous. Relevez et qualifiez fait après fait, dans l’ordre.',
    maillons: [
      {
        id: 'q1',
        faits:
          'Karim B. force avec un pied-de-biche la porte d’un appartement qu’il croit vide et s’y introduit.',
        options: ['Vol avec effraction', 'Violation de domicile', 'Dégradation d’un bien d’autrui'],
        exemple: {
          materiel: 'Introduction dans le domicile d’autrui, par effraction (le pied-de-biche sur la porte).',
          moral: 'Il sait que ce n’est pas chez lui : il croit l’appartement vide, pas qu’il y est chez lui.',
        },
      },
      {
        id: 'q2',
        faits: 'À l’intérieur, il s’empare de bijoux et d’une carte bancaire posés sur une commode.',
        options: ['Recel de chose volée', 'Vol simple', 'Vol dans un local d’habitation'],
      },
      {
        id: 'q3',
        faits:
          'La propriétaire, rentrée entre-temps, tente de le retenir par le bras dans l’entrée. Il la bouscule violemment pour s’échapper ; elle chute, sans ITT constatée à ce stade.',
        options: [
          'Violences volontaires distinctes, en plus du reste',
          'Aucune infraction distincte : les violences se rattachent au fait précédent',
          'Voies de fait sans conséquence pénale',
        ],
      },
      {
        id: 'q4',
        faits:
          'Le lendemain, il paie 45 € sans contact chez un commerçant avec la carte prise dans l’appartement. Le commerçant, de bonne foi, lui remet la marchandise.',
        options: ['Recel de chose volée', 'Abus de confiance', 'Escroquerie'],
      },
    ],
  },
  {
    id: 'violences-domicile-commun',
    titre: 'Une soirée qui dégénère au domicile commun',
    theme: 'Atteintes aux personnes',
    intro:
      'Le 4 mai, au domicile qu’il partage avec sa compagne Léa D., Yanis K. enchaîne les faits ci-dessous. Qualifiez fait après fait.',
    maillons: [
      {
        id: 'q1',
        faits:
          'Dans la soirée, il envoie à Léa D. quatre messages écrits : « Je vais te tuer, ce soir tu ne dormiras pas tranquille », répétés à chaque fois.',
        options: [
          'Menaces de mort réitérées',
          'Harcèlement moral au sein du couple',
          'Injures non publiques',
        ],
        exemple: {
          materiel:
            'Des menaces de mort matérialisées par écrit, et réitérées : quatre messages, pas une parole unique.',
        },
      },
      {
        id: 'q2',
        faits:
          'Une heure plus tard, il lui porte un coup de poing au visage. Le certificat médical fixe une ITT de 5 jours. Léa D. est sa compagne, ils vivent ensemble.',
        options: [
          'Violences volontaires ayant entraîné une ITT inférieure ou égale à 8 jours (simple contravention)',
          'Violences volontaires commises par le conjoint ayant entraîné une ITT inférieure ou égale à 8 jours',
          'Violences volontaires ayant entraîné une ITT supérieure à 8 jours',
        ],
      },
      {
        id: 'q3',
        faits: 'Pendant la dispute, il saisit le téléphone de Léa D. et le brise en le jetant au sol.',
        options: [
          'Aucune infraction distincte : c’est absorbé par les violences',
          'Vol avec violence',
          'Dégradation d’un bien appartenant à autrui',
        ],
      },
      {
        id: 'q4',
        faits:
          'Le voisin, alerté par les cris, intervient dans le couloir. Yanis K. le frappe à coups de poing ; le certificat du voisin fixe une ITT de 10 jours.',
        options: [
          'Violences volontaires ayant entraîné une ITT supérieure à 8 jours',
          'Violences volontaires commises par le conjoint ayant entraîné une ITT supérieure à 8 jours',
          'Coups et blessures involontaires',
        ],
      },
    ],
  },
  {
    id: 'voiture-de-location',
    titre: 'La voiture de location revendue',
    theme: 'Atteintes aux biens',
    intro:
      'Le 18 juin, Sonia M. loue une voiture pour une semaine, puis ne la rend jamais. Qualifiez fait après fait.',
    maillons: [
      {
        id: 'q1',
        faits:
          'Au terme de la semaine, Sonia M. ne restitue pas la voiture louée et la vend à un particulier, en gardant le prix pour elle.',
        options: ['Escroquerie', 'Abus de confiance', 'Vol'],
        exemple: {
          materiel:
            'Un détournement : la voiture, remise pour un usage déterminé et à charge de la rendre, est vendue au lieu d’être restituée.',
        },
      },
      {
        id: 'q2',
        faits:
          'L’acheteur, garagiste, savait que la voiture appartenait à l’agence de location : le prix demandé était très inférieur au marché et la carte grise n’était pas au nom de la vendeuse. Il l’a achetée quand même.',
        options: ['Abus de confiance', 'Vol', 'Recel de chose provenant d’une infraction'],
      },
      {
        id: 'q3',
        faits:
          'Pour conclure la vente, Sonia M. a présenté une carte grise qu’elle avait fabriquée sur son ordinateur, au nom d’une société fictive.',
        options: [
          'Escroquerie, qui absorbe le reste',
          'Faux et usage de faux',
          'Usurpation d’identité',
        ],
      },
    ],
  },
  {
    id: 'stupefiants-quartier',
    titre: 'Un point de deal dans le quartier',
    theme: 'Stupéfiants',
    intro:
      'Sur plusieurs semaines, les enquêteurs documentent les agissements de Driss L., 24 ans. Qualifiez fait après fait.',
    maillons: [
      {
        id: 'q1',
        faits: 'Lors d’un contrôle, Driss L. est trouvé porteur de 2 grammes de résine de cannabis destinés à sa consommation du soir, qu’il reconnaît fumer chaque jour.',
        options: [
          'Détention de stupéfiants en vue d’un trafic',
          'Usage illicite de stupéfiants',
          'Cession de stupéfiants',
        ],
      },
      {
        id: 'q2',
        faits: 'Le même soir, il donne gratuitement une partie de sa résine à un ami venu le voir, sans rien demander en échange.',
        options: [
          'Aucune infraction : il n’y a ni vente ni bénéfice',
          'Usage illicite de stupéfiants, partagé entre amis',
          'Cession de stupéfiants',
        ],
      },
      {
        id: 'q3',
        faits:
          'À son domicile, les enquêteurs découvrent douze plants de cannabis en culture sous lampe, dont il récolte les fleurs pour alimenter ses ventes.',
        options: [
          'Production illicite de stupéfiants',
          'Détention simple de stupéfiants',
          'Usage illicite de stupéfiants à grande échelle',
        ],
      },
      {
        id: 'q4',
        faits:
          'Les enquêteurs établissent qu’il a déposé 6 000 € en espèces, produit de ses ventes, sur le compte de sa sœur en lui demandant de dire qu’il s’agit d’économies familiales.',
        options: [
          'Recel de chose provenant d’une infraction',
          'Blanchiment',
          'Aucune infraction : l’argent est chez un membre de sa famille',
        ],
      },
    ],
  },
  {
    id: 'controle-routier',
    titre: 'Le contrôle routier qui s’envenime',
    theme: 'Autorité et circulation',
    intro:
      'Le 9 septembre, vers 18 h, une patrouille veut contrôler la voiture de Hugo P. Qualifiez fait après fait.',
    maillons: [
      {
        id: 'q1',
        faits:
          'À la vue des sommations réglementaires des policiers, Hugo P. refuse de s’arrêter et poursuit sa route à vive allure avant d’être intercepté deux rues plus loin.',
        options: [
          'Refus d’obtempérer à une sommation de s’arrêter',
          'Délit de fuite après accident',
          'Conduite dangereuse sans autre qualification possible',
        ],
      },
      {
        id: 'q2',
        faits:
          'Une fois le véhicule immobilisé, il déclare au policier qui s’approche : « Espèce de incapable, tu ne sais même pas faire ton travail », sans geste ni violence.',
        options: ['Rébellion', 'Outrage à personne dépositaire de l’autorité publique', 'Injure publique'],
      },
      {
        id: 'q3',
        faits:
          'Lorsque les policiers veulent le conduire au service, il se débat violemment, repousse l’un d’eux à deux mains et tente de prendre la fuite à pied.',
        options: [
          'Outrage à personne dépositaire de l’autorité publique',
          'Violences volontaires sur personne dépositaire de l’autorité publique',
          'Rébellion',
        ],
      },
      {
        id: 'q4',
        faits: 'Les vérifications établissent qu’Hugo P. n’a jamais été titulaire du permis de conduire.',
        options: [
          'Conduite d’un véhicule sans permis de conduire',
          'Défaut d’assurance du véhicule',
          'Aucune infraction distincte : le refus d’obtempérer absorbe tout',
        ],
      },
    ],
  },
  {
    id: 'apres-la-rupture',
    titre: 'Après la rupture',
    theme: 'Atteintes aux personnes',
    intro:
      'Depuis leur séparation il y a deux mois, Nadia R. subit les agissements de son ex-concubin, Walid T. Qualifiez fait après fait.',
    maillons: [
      {
        id: 'q1',
        faits:
          'Pendant trois semaines, Walid T. adresse à Nadia R. des dizaines de messages dégradants et de mises en garde, jour et nuit. Elle décrit une angoisse permanente et un arrêt de travail d’une semaine prescrit par son médecin.',
        options: [
          'Menaces de mort réitérées',
          'Harcèlement moral au sein du couple',
          'Injures réitérées sans qualification pénale',
        ],
      },
      {
        id: 'q2',
        faits:
          'Il publie ensuite sur un réseau social une photographie intime de Nadia R., prise avec son accord à l’époque, mais diffusée sans son consentement.',
        options: [
          'Atteinte à la vie privée par enregistrement d’images',
          'Diffusion d’une image à caractère sexuel sans l’accord de la personne',
          'Diffamation publique',
        ],
      },
      {
        id: 'q3',
        faits:
          'Il lui écrit enfin : « Si tu ne reviens pas vivre avec moi avant vendredi, je te tue. »',
        options: [
          'Menaces de mort simples',
          'Harcèlement moral au sein du couple, qui absorbe le message',
          'Menaces de mort avec ordre de remplir une condition',
        ],
      },
    ],
  },
] as const;

export function getChaineSujet(id: string): ChaineSujetPublic | null {
  return CHAINES_SUJETS.find((s) => s.id === id) ?? null;
}

/** Direction B : le sujet public ne contient ni options ni corrigé. */
export function toChaineSujetLibre(sujet: ChaineSujetPublic): ChaineSujetPublicLibre {
  return {
    id: sujet.id,
    titre: sujet.titre,
    theme: sujet.theme,
    intro: sujet.intro,
    maillons: sujet.maillons.map((m) => {
      const { options: _options, ...rest } = m;
      return rest;
    }),
  };
}
