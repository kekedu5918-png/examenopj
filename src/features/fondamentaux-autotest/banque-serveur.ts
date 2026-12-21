import { AUTOTEST_BANQUE_PARTIES_4_6 } from './banque-serveur-parties-4-6';

import 'server-only';

/**
 * Banque serveur de l'auto-test des fiches fondamentaux (parties 1 à 6) :
 * 4 questions par fiche. Parties 1 à 3 orientées rédaction d'épreuve 2
 * (articulation, mentions, pièges de nullité) ; parties 4 à 6 dans
 * `banque-serveur-parties-4-6.ts`, synthétisées depuis chaque fiche.
 *
 * Cette banque ne doit jamais être importée par un composant client :
 * les réponses et explications ne quittent le serveur qu'après la
 * réponse du candidat, via la route de correction. Questions rédigées
 * en synthèse à partir des cours de procédure de Kevin, sans reprise
 * de texte de cours.
 */

export type AutotestQuestionServeur = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explication: string;
  article: string;
};

type Q = [question: string, options: string[], correctIndex: number, explication: string, article: string];

function fiche(slug: string, questions: Q[]): [string, AutotestQuestionServeur[]] {
  return [
    slug,
    questions.map(([question, options, correctIndex, explication, article], i) => ({
      id: `${slug}-${i + 1}`,
      question,
      options,
      correctIndex,
      explication,
      article,
    })),
  ];
}

export const AUTOTEST_BANQUE: ReadonlyMap<string, AutotestQuestionServeur[]> = new Map([
  fiche('enquete-flagrance', [
    [
      'Dans le PV de constatation qui ouvre une flagrance, quelle mention fait courir le délai de huit jours ?',
      [
        "L'heure d'arrivée au service",
        "L'heure de la constatation judiciaire de l'infraction",
        "L'heure de l'avis au procureur",
        "L'heure de l'interpellation",
      ],
      1,
      "Le délai de flagrance court à compter de la constatation judiciaire : cette heure doit être unique et cohérente dans toutes les cartouches du dossier.",
      'Art. 53 C.P.P.',
    ],
    [
      'Quelle rédaction motive correctement le cadre de flagrance ?',
      [
        '« Nous nous transportons en flagrance sur les lieux. »',
        '« L\'individu nous paraît suspect, nous agissons en flagrance. »',
        'Le rattachement des faits constatés à l\'un des quatre cas, avec les indices apparents décrits concrètement',
        'La seule mention de la peine encourue',
      ],
      2,
      "La flagrance se démontre : cas de l'article 53 identifié, indices apparents et particuliers décrits, infraction punie d'emprisonnement. La formule vague expose les actes suivants à la nullité.",
      'Art. 53 et 67 C.P.P.',
    ],
    [
      'Une contravention vient d\'être commise sous vos yeux. Pouvez-vous ouvrir une enquête de flagrance ?',
      [
        'Oui, si la constatation est immédiate',
        'Oui, avec l\'autorisation du procureur',
        'Non : la flagrance suppose une infraction punie d\'emprisonnement',
        'Non, sauf en cas de clameur publique',
      ],
      2,
      "L'article 67 réserve le régime de la flagrance aux crimes et délits punis d'emprisonnement ; la contravention en est exclue, même constatée en train de se commettre.",
      'Art. 67 C.P.P.',
    ],
    [
      'Au neuvième jour, l\'enquête de flagrance peut se poursuivre si…',
      [
        'Le procureur l\'autorise oralement',
        'La prolongation est décidée par le procureur, pour une infraction punie d\'au moins cinq ans d\'emprisonnement et des actes urgents restent à accomplir',
        'L\'OPJ le mentionne au PV de synthèse',
        'La personne mise en cause y consent',
      ],
      1,
      "Prolongation de huit jours au plus, décidée par le procureur, réservée aux infractions punies d'au moins cinq ans et subordonnée à des actes urgents ; au-delà de seize jours, bascule obligatoire en préliminaire.",
      'Art. 53 C.P.P.',
    ],
  ]),
  fiche('enquete-preliminaire', [
    [
      'En enquête préliminaire, la perquisition au domicile d\'un suspect exige en principe…',
      [
        'La seule présence de deux témoins',
        'L\'assentiment exprès et écrit de l\'occupant, recueilli avant l\'acte',
        'L\'avis préalable au procureur, sans autre formalité',
        'Une ordonnance du juge d\'instruction',
      ],
      1,
      "Sans assentiment écrit préalable, la perquisition préliminaire est irrégulière, sauf autorisation du juge des libertés et de la détention dans les cas prévus par la loi.",
      'Art. 76 C.P.P.',
    ],
    [
      'Une réquisition de remise de documents en enquête préliminaire suppose…',
      [
        'Aucune autorisation, comme en flagrance',
        'L\'autorisation préalable du procureur de la République',
        'L\'assentiment de la personne concernée',
        'Une commission rogatoire',
      ],
      1,
      "En préliminaire, les réquisitions des articles 77-1 et suivants requièrent l'autorisation préalable du procureur ; l'autorisation doit précéder l'envoi et être tracée au dossier.",
      'Art. 77-1 et 77-1-1 C.P.P.',
    ],
    [
      'Le suspect refuse son assentiment à la perquisition. Que rédigez-vous ?',
      [
        'Vous passez outre en mentionnant le refus',
        'Vous consignez le refus tel quel et saisissez le procureur pour la suite',
        'Vous basculez d\'office en flagrance',
        'Vous faites signer l\'assentiment par un témoin',
      ],
      1,
      "Le refus consigné justifie le recours au magistrat (autorisation du juge des libertés et de la détention si les conditions sont réunies) ; il ne se contourne pas.",
      'Art. 76 C.P.P.',
    ],
    [
      'Quelle mention commande le calcul de la durée maximale de l\'enquête préliminaire ?',
      [
        'La date de la plainte',
        'La date du premier acte coercitif ou d\'audition à l\'encontre de la personne',
        'La date de transmission au procureur',
        'La date d\'ouverture du dossier au service',
      ],
      1,
      "La durée de l'article 75-3 se calcule à compter du premier acte d'audition libre, de garde à vue ou de perquisition à l'encontre de la personne : cette date doit être identifiable au dossier.",
      'Art. 75-3 C.P.P.',
    ],
  ]),
  fiche('information-judiciaire', [
    [
      'Sur commission rogatoire, un fait nouveau sans lien avec les actes délégués est découvert. Vous…',
      [
        'L\'instruisez immédiatement dans la même procédure',
        'Le consignez et en avisez le juge d\'instruction, sans l\'instruire d\'initiative',
        'Ouvrez une enquête de flagrance dans le même dossier',
        'Le mentionnez seulement au rapport final',
      ],
      1,
      "L'OPJ délégataire reste dans le périmètre de la commission rogatoire ; les découvertes incidentes sont consignées et signalées au juge, qui décide de la suite.",
      'Art. 151 C.P.P.',
    ],
    [
      'Des indices graves ou concordants apparaissent contre une personne entendue comme témoin. Que faites-vous ?',
      [
        'Vous terminez l\'audition puis avisez le juge',
        'Vous poursuivez en notifiant les droits du suspect libre',
        'Vous stoppez l\'audition et avisez le juge d\'instruction',
        'Vous la placez en garde à vue',
      ],
      2,
      "L'article 105 interdit d'entendre comme témoin une personne contre laquelle il existe des indices graves ou concordants : violation sanctionnée par une nullité d'ordre public.",
      'Art. 105 C.P.P.',
    ],
    [
      'Qui peut exécuter une commission rogatoire ?',
      [
        'Tout agent de police judiciaire du service',
        'Un officier de police judiciaire, jamais un APJ seul',
        'Un assistant d\'enquête habilité',
        'Le procureur de la République',
      ],
      1,
      "La délégation ne peut bénéficier qu'à un OPJ ; la subdélégation à un APJ seul est interdite et expose les actes à la nullité.",
      'Art. 151 et 152 C.P.P.',
    ],
    [
      'Le juge d\'instruction instruit…',
      [
        'À charge uniquement, le parquet instruisant à décharge',
        'À charge et à décharge',
        'À décharge uniquement',
        'Selon les réquisitions du procureur',
      ],
      1,
      "L'article 81 impose au juge d'instruction d'instruire à charge et à décharge ; vos PV d'exécution doivent donc rapporter aussi les éléments favorables.",
      'Art. 81 C.P.P.',
    ],
  ]),
  fiche('police-judiciaire-statut', [
    [
      'Qui peut décider un placement en garde à vue ?',
      [
        'Un APJ, sous le contrôle de l\'OPJ',
        'Un OPJ uniquement',
        'Tout policier ayant procédé à l\'interpellation',
        'Le procureur, sur demande de l\'APJ',
      ],
      1,
      "Le placement en garde à vue est un acte réservé à l'OPJ ; un PV de placement signé par un APJ, même « pour l'OPJ », est irrégulier.",
      'Art. 62-2 et 63 C.P.P.',
    ],
    [
      'Vous agissez hors de votre ressort habituel en flagrance. Quelle mention protège vos actes ?',
      [
        'La mention du grade du chef de service',
        'Le fondement de l\'extension de compétence et l\'avis au procureur du lieu d\'intervention',
        'L\'assentiment de la personne interpellée',
        'La signature de deux témoins',
      ],
      1,
      "L'extension de compétence de l'article 18 suppose, selon le cas, l'avis ou l'assistance du procureur territorialement compétent : cet avis se trace au PV.",
      'Art. 18 C.P.P.',
    ],
    [
      'Qui dirige la police judiciaire dans le ressort du tribunal ?',
      [
        'Le préfet',
        'Le juge d\'instruction',
        'Le procureur de la République, sous le contrôle de la chambre de l\'instruction',
        'Le directeur départemental de la police',
      ],
      2,
      "Direction par le procureur (art. 12), contrôle par la chambre de l'instruction (art. 13) : c'est à ce magistrat que l'OPJ rend compte en enquête.",
      'Art. 12 et 13 C.P.P.',
    ],
    [
      'Un APJ constate une infraction en flagrance. Son PV doit montrer…',
      [
        'Qu\'il a placé l\'auteur en garde à vue',
        'Qu\'il a rendu compte sans délai à l\'OPJ',
        'Qu\'il a perquisitionné le domicile',
        'Qu\'il a requis un expert',
      ],
      1,
      "L'APJ assiste l'OPJ et lui rend compte sans délai de ses constatations ; la transmission se mentionne, elle ne se suppose pas.",
      'Art. 20 C.P.P.',
    ],
  ]),
  fiche('auditions', [
    [
      'Avant la première question sur les faits, le suspect entendu en audition libre doit recevoir…',
      [
        'La seule qualification des faits',
        'Les droits de l\'article 61-1 : qualification, droit de partir, avocat, droit au silence',
        'Les droits de la garde à vue, par précaution',
        'Aucune notification, puisqu\'il est libre',
      ],
      1,
      "L'audition libre du suspect suppose la notification préalable des droits de l'article 61-1 ; sans elle, les déclarations sont fragiles.",
      'Art. 61-1 C.P.P.',
    ],
    [
      'En cours d\'audition libre, les indices deviennent tels qu\'une contrainte s\'impose. Vous…',
      [
        'Poursuivez l\'audition libre jusqu\'à son terme',
        'Basculez en garde à vue avec notification complète, en datant le basculement',
        'Faites signer une prolongation d\'audition libre',
        'Interrompez sans rien mentionner',
      ],
      1,
      "Dès que la personne est de fait retenue, le statut doit suivre : placement en garde à vue, droits notifiés, heure du basculement écrite — c'est la mention clé du PV.",
      'Art. 61-1 et 62-2 C.P.P.',
    ],
    [
      'Quelle rédaction des déclarations est attendue au PV d\'audition ?',
      [
        'Un résumé à la troisième personne rédigé par l\'enquêteur',
        'Des questions et réponses fidèles, réponses à la première personne, silences et refus consignés',
        'Les seules réponses utiles à la qualification',
        'Une synthèse signée sans relecture',
      ],
      1,
      "Fidélité des questions et réponses, relecture mentionnée, signature ou refus de signer : c'est ce qui donne sa valeur probante au PV.",
      'Art. 429 C.P.P.',
    ],
    [
      'La personne entendue librement refuse de répondre. Vous écrivez…',
      [
        'Rien, pour ne pas charger le PV',
        'Le refus tel quel, sans combler le silence',
        '« Refus suspect de répondre »',
        'Vous la placez systématiquement en garde à vue',
      ],
      1,
      "Le droit au silence s'exerce sans commentaire de l'enquêteur : le refus se consigne, il ne s'interprète pas dans le PV.",
      'Art. 61-1 C.P.P.',
    ],
  ]),
  fiche('controle-identite', [
    [
      'Quelle mention fonde valablement un contrôle d\'identité d\'initiative ?',
      [
        '« Contrôle d\'identité de routine »',
        'Les éléments objectifs rattachés à une hypothèse de l\'article 78-2',
        'L\'ordre verbal du chef de patrouille',
        'Le comportement « suspect » sans autre précision',
      ],
      1,
      "Sans hypothèse légale motivée par des éléments objectifs et extérieurs, tout ce qui suit le contrôle est contaminé.",
      'Art. 78-2 C.P.P.',
    ],
    [
      'L\'identité ne peut être établie sur place. La retenue pour vérification dure au maximum…',
      ['Deux heures', 'Quatre heures', 'Six heures', 'Vingt-quatre heures'],
      1,
      "Présentation à l'OPJ, retenue de quatre heures maximum, avis au procureur et diligences consignées : les heures de début et de fin font la régularité.",
      'Art. 78-3 C.P.P.',
    ],
    [
      'Le contrôle repose sur une réquisition du procureur. Au PV, vous…',
      [
        'Mentionnez « sur réquisition » sans autre précision',
        'Citez ou joignez la réquisition avec ses lieux et sa période',
        'Demandez l\'assentiment de la personne contrôlée',
        'Attendez la fin du contrôle pour la demander',
      ],
      1,
      "La réquisition délimite lieux et période : le PV doit permettre de vérifier que le contrôle entre dans ce périmètre.",
      'Art. 78-2 C.P.P.',
    ],
    [
      'Pendant la vérification d\'identité, une infraction apparaît. Vous…',
      [
        'Prolongez la retenue de quatre heures supplémentaires',
        'Rédigez la bascule vers le cadre d\'enquête adapté, avec son fondement',
        'Libérez puis réinterpellez immédiatement',
        'Poursuivez la vérification jusqu\'à son terme',
      ],
      1,
      "La bascule de cadre se rédige : nouveau fondement, nouveau statut de la personne, heures — elle ne se devine pas à la lecture du dossier.",
      'Art. 78-3 et 53 C.P.P.',
    ],
  ]),
  fiche('garde-a-vue', [
    [
      'L\'heure de début de la garde à vue est…',
      [
        'L\'heure d\'arrivée au service',
        'L\'heure de l\'interpellation',
        'L\'heure de notification des droits',
        'L\'heure de l\'avis au procureur',
      ],
      1,
      "La durée légale court dès l'interpellation ; un écart inexpliqué entre interpellation, placement et notification est le grief classique.",
      'Art. 63 C.P.P.',
    ],
    [
      'Le placement suppose la réunion de trois conditions. Laquelle n\'en fait pas partie ?',
      [
        'Une infraction punie d\'emprisonnement',
        'Des raisons plausibles de soupçonner la personne',
        'L\'un des six objectifs légaux',
        'L\'autorisation préalable du procureur',
      ],
      3,
      "Le procureur est avisé dès le placement, il ne l'autorise pas au préalable : décision de l'OPJ, avis immédiat, contrôle du magistrat ensuite.",
      'Art. 62-2 et 63 C.P.P.',
    ],
    [
      'Le gardé à vue demande un avocat à 10 h, l\'entretien a lieu à 14 h. Votre PV doit montrer…',
      [
        'La seule heure de l\'entretien',
        'L\'heure de la demande, celle des diligences et celle de l\'entretien',
        'Que le retard est « normal »',
        'Rien, si l\'avocat ne proteste pas',
      ],
      1,
      "Chaque droit se trace : demande, diligences, exécution. Un retard imputable à l'enquête doit être justifié par des circonstances insurmontables écrites au moment même.",
      'Art. 63-1 et 63-3-1 C.P.P.',
    ],
    [
      'La prolongation de la garde à vue au-delà de vingt-quatre heures exige…',
      [
        'La décision motivée de l\'OPJ',
        'L\'autorisation écrite et motivée du procureur',
        'L\'assentiment de la personne',
        'Une ordonnance du juge d\'instruction dans tous les cas',
      ],
      1,
      "Prolongation autorisée par le procureur, après présentation de la personne sauf exception motivée ; l'autorisation précède l'expiration de la première période.",
      'Art. 63 C.P.P.',
    ],
  ]),
  fiche('perquisition', [
    [
      'En droit commun, une perquisition ne peut commencer…',
      [
        'Avant 8 h ni après 20 h',
        'Avant 6 h ni après 21 h',
        'La nuit, sauf assentiment de l\'occupant',
        'Avant 7 h ni après 22 h',
      ],
      1,
      "Heures légales de l'article 59 : début entre 6 h et 21 h, sauf exceptions fondées et écrites. L'heure de début est la première mention vérifiée.",
      'Art. 59 C.P.P.',
    ],
    [
      'L\'occupant est absent et aucun représentant ne peut assister. La perquisition en flagrance suppose…',
      [
        'L\'attente de son retour, sans exception',
        'La présence de deux témoins',
        'L\'autorisation du procureur par téléphone',
        'La présence d\'un serrurier assermenté',
      ],
      1,
      "Présence de la personne, à défaut de son représentant ou de deux témoins : leurs identités figurent au PV.",
      'Art. 57 C.P.P.',
    ],
    [
      'Chaque objet saisi doit être…',
      [
        'Photographié puis restitué sur place',
        'Décrit, numéroté, placé sous scellé et porté à l\'inventaire',
        'Conservé au bureau de l\'enquêteur',
        'Mentionné globalement : « divers objets saisis »',
      ],
      1,
      "Description, numéro de scellé, inventaire annexé et copie remise : la chaîne de conservation commence dans ce PV.",
      'Art. 56 C.P.P.',
    ],
    [
      'Quel ordre de rédaction le PV de perquisition doit-il suivre ?',
      [
        'Les découvertes importantes d\'abord',
        'L\'ordre réel des pièces visitées et des découvertes',
        'L\'ordre alphabétique des objets',
        'L\'ordre des qualifications retenues',
      ],
      1,
      "Le PV suit le déroulement réel des opérations, sans reconstitution après coup : fondement, présentation, pièces, saisies, clôture signée.",
      'Art. 56 et 57 C.P.P.',
    ],
  ]),
  fiche('requisition-commission-rogatoire', [
    [
      'Une réquisition de vidéoprotection régulière demande…',
      [
        'Tous documents utiles à l\'enquête',
        'La seule remise des enregistrements, dans un périmètre délimité',
        'L\'identification des personnes filmées par l\'exploitant',
        'L\'accès permanent aux caméras',
      ],
      1,
      "Le dépassement du périmètre autorisé est une nullité textuelle : c'est le texte même de votre réquisition qui la caractérise.",
      'Art. 60-1 et 77-1-1 C.P.P.',
    ],
    [
      'En flagrance, une réquisition technique à un laboratoire suppose…',
      [
        'L\'autorisation préalable du procureur',
        'Aucune autorisation préalable, le cadre de flagrance étant mentionné',
        'Une ordonnance du juge des libertés et de la détention',
        'L\'assentiment du mis en cause',
      ],
      1,
      "Flagrance : réquisitions techniques libres, sauf mesures réservées au juge des libertés et de la détention. Préliminaire : autorisation préalable du procureur.",
      'Art. 60 et 77-1 C.P.P.',
    ],
    [
      'La commission rogatoire se distingue de la réquisition parce qu\'elle…',
      [
        'Est toujours plus rapide',
        'Délègue à l\'OPJ les actes du juge d\'instruction, dans un périmètre énuméré',
        'Dispense de tout PV',
        'Peut être exécutée par un APJ seul',
      ],
      1,
      "Réquisition : je demande un acte technique dans mon enquête. Commission rogatoire : le juge me délègue ses actes dans son instruction.",
      'Art. 151 C.P.P.',
    ],
    [
      'Quelle mention ne doit jamais manquer sur une réquisition ?',
      [
        'Le numéro de téléphone personnel de l\'enquêteur',
        'La base légale exacte et l\'objet délimité',
        'La qualification définitive des faits',
        'Le nom du futur juge de jugement',
      ],
      1,
      "Requérant et qualité, base légale, cadre, objet délimité, autorisation quand elle est requise : le formalisme fait la validité.",
      'Art. 60-1 C.P.P.',
    ],
  ]),
  fiche('action-publique-opportunite', [
    [
      'Qui décide de l\'opportunité des poursuites à l\'issue de l\'enquête ?',
      [
        'L\'OPJ, dans son rapport de synthèse',
        'Le procureur de la République',
        'La victime, si elle a porté plainte',
        'Le juge des libertés et de la détention',
      ],
      1,
      "Vous proposez une qualification et transmettez les éléments à charge et à décharge ; la décision d'orientation appartient au parquet.",
      'Art. 40-1 C.P.P.',
    ],
    [
      'La constitution de partie civile devant le juge pénal peut…',
      [
        'Éteindre l\'action publique',
        'Déclencher l\'action publique si le procureur ne l\'a pas mise en œuvre',
        'Remplacer la plainte simple dans tous les cas',
        'Imposer une peine au tribunal',
      ],
      1,
      "C'est la voie de contournement du classement sans suite : elle se consigne au dossier avec l'information de la victime.",
      'Art. 1er et 85 C.P.P.',
    ],
    [
      'L\'exécution d\'une composition pénale a pour effet…',
      [
        'De suspendre la prescription',
        'D\'éteindre l\'action publique',
        'De valoir condamnation inscrite au casier',
        'D\'ouvrir un droit d\'appel pour la victime',
      ],
      1,
      "Alternative validée et exécutée : l'action publique est éteinte, sans jugement de condamnation.",
      'Art. 41-2 C.P.P.',
    ],
    [
      'Quelle conclusion de rapport de synthèse est fautive ?',
      [
        '« Qualification proposée : vol aggravé, éléments à charge et à décharge ci-dessus. »',
        '« Il convient de poursuivre l\'intéressé devant le tribunal correctionnel. »',
        '« Victime informée des suites, plainte jointe. »',
        '« Garanties de représentation : domicile stable, emploi. »',
      ],
      1,
      "Conclure à la poursuite usurpe l'opportunité du parquet ; le rapport transmet des éléments et propose une qualification, il ne décide pas.",
      'Art. 40-1 C.P.P.',
    ],
  ]),
  fiche('assises-appel', [
    [
      'Devant la cour d\'assises, ce qui n\'est pas au dossier…',
      [
        'Peut être complété oralement par l\'enquêteur',
        'N\'existe pas : seuls comptent les actes écrits, datés et signés',
        'Est présumé en faveur de l\'accusation',
        'Est versé par le président d\'office',
      ],
      1,
      "Le dossier est relu par des juges qui n'y étaient pas : notifications, délais, scellés et auditions fidèles font la procédure d'audience.",
      'Art. 427 et 429 C.P.P.',
    ],
    [
      'Les dates de notification des actes servent d\'abord à…',
      [
        'Calculer la durée de l\'enquête',
        'Faire courir les délais d\'appel et de pourvoi',
        'Fixer la date d\'audience',
        'Déterminer la compétence territoriale',
      ],
      1,
      "Une notification mal datée fragilise tous les délais de recours qui en dépendent.",
      'Art. 498 et 568 C.P.P.',
    ],
    [
      'Avant l\'examen des faits, la défense plaidera d\'abord…',
      [
        'La personnalité de l\'accusé',
        'Les nullités de la procédure, à partir de vos mentions',
        'La clémence du jury',
        'L\'absence de partie civile',
      ],
      1,
      "Cadre, droits, délais, signatures : c'est sur vos PV que se plaident les nullités, avant le fond.",
      'Art. 171 et 802 C.P.P.',
    ],
    [
      'La chaîne de conservation des scellés doit être…',
      [
        'Reconstituée avant l\'audience',
        'Ininterrompue, du prélèvement à la présentation à l\'audience',
        'Limitée aux pièces à conviction principales',
        'Assurée par la seule étiquette du scellé',
      ],
      1,
      "Chaque mouvement de scellé se trace ; une rupture inexpliquée nourrit le doute sur la pièce elle-même.",
      'Art. 56 et 97 C.P.P.',
    ],
  ]),
  fiche('jld-mandats', [
    [
      'Avant d\'exécuter un mandat d\'arrêt, la vérification indispensable porte sur…',
      [
        'Les antécédents de la personne',
        'L\'identité exacte de la personne visée',
        'Son domicile fiscal',
        'L\'avis de la famille',
      ],
      1,
      "Exécuter un mandat sur un homonyme est la faute que le PV ne peut pas rattraper : identité vérifiée et mentionnée avant l'exécution.",
      'Art. 122 et 123 C.P.P.',
    ],
    [
      'Le PV d\'exécution d\'un mandat doit permettre de vérifier…',
      [
        'La culpabilité de la personne',
        'Les heures d\'interpellation, de notification et de présentation au juge',
        'La durée totale de l\'enquête',
        'Le nombre d\'agents mobilisés',
      ],
      1,
      "Le juge statue sur la régularité de la privation de liberté à partir de votre chronologie, pas de votre conclusion.",
      'Art. 125 et 133 C.P.P.',
    ],
    [
      'Un manquement au contrôle judiciaire est constaté. Votre rédaction doit être…',
      [
        'Appréciative : « semble ne pas respecter ses obligations »',
        'Factuelle et datée, transmise sans délai au juge',
        'Différée au rapport mensuel',
        'Limitée à un avertissement oral',
      ],
      1,
      "Constatation factuelle, datée, localisée, transmise sans délai : la qualification du manquement appartient au juge.",
      'Art. 138 et 141-2 C.P.P.',
    ],
    [
      'Le mandat de dépôt est délivré par…',
      [
        'Le procureur de la République',
        'Le juge des libertés et de la détention ou la juridiction de jugement',
        'L\'OPJ en charge de l\'enquête',
        'Le directeur de l\'établissement pénitentiaire',
      ],
      1,
      "Titre de détention délivré par un juge ; votre rôle est l'exécution tracée et la présentation dans les délais.",
      'Art. 122 et 145 C.P.P.',
    ],
  ]),
  fiche('juridictions-jugement', [
    [
      'Le choix entre comparution immédiate, convocation ou instruction dépend d\'abord…',
      [
        'De la charge de travail du service',
        'Des charges établies et des garanties de représentation que votre dossier démontre',
        'De la seule gravité abstraite des faits',
        'De l\'avis de la victime',
      ],
      1,
      "Le rapport de synthèse doit permettre au parquet d'orienter sans vous rappeler : charges, qualification, garanties, victime.",
      'Art. 393 et 394 C.P.P.',
    ],
    [
      'La reconnaissance des faits par le mis en cause conditionne notamment…',
      [
        'La garde à vue',
        'La composition pénale et la comparution sur reconnaissance préalable de culpabilité',
        'Le contrôle d\'identité',
        'La perquisition en flagrance',
      ],
      1,
      "Elle se consigne mot pour mot au PV d'audition : sans reconnaissance tracée, ces orientations sont fermées.",
      'Art. 41-2 et 495-7 C.P.P.',
    ],
    [
      'Quelle mention est indispensable pour chiffrer les droits de la victime ?',
      [
        'Son adresse électronique',
        'Le préjudice décrit et chiffré, avec sa plainte',
        'Le nom de son assureur',
        'Sa profession',
      ],
      1,
      "Préjudice, plainte et demande de réparation conditionnent alternatives, composition pénale et décision sur l'action civile.",
      'Art. 2 et 41-1 C.P.P.',
    ],
    [
      'Un rapport de synthèse inutilisable pour le parquet est celui qui…',
      [
        'Propose une qualification motivée',
        'Ne dit ni les charges ni les garanties de représentation',
        'Mentionne les éléments à décharge',
        'Joint l\'inventaire des scellés',
      ],
      1,
      "L'épreuve sanctionne le dossier inutilisable autant que l'acte irrégulier : orienter suppose charges et garanties établies.",
      'Art. 40-1 C.P.P.',
    ],
  ]),
  fiche('mise-en-examen-instruction', [
    [
      'Entendre un mis en examen sur les faits, hors commission rogatoire et sans avocat, expose à…',
      [
        'Une simple remarque du juge',
        'Une nullité d\'ordre public',
        'Un rappel à la loi',
        'Aucune sanction si les faits sont avoués',
      ],
      1,
      "Sous instruction, l'audition sur les faits appartient au juge ; le PV d'audition sauvage est l'irrégularité majeure.",
      'Art. 105 et 114 C.P.P.',
    ],
    [
      'Le statut qui permet contrôle judiciaire et détention provisoire est…',
      [
        'Témoin',
        'Témoin assisté',
        'Mis en examen',
        'Partie civile',
      ],
      2,
      "Indices graves ou concordants : mise en examen, avocat obligatoire, mesures de contrainte possibles. Le témoin assisté y échappe.",
      'Art. 80-1 et 113-1 C.P.P.',
    ],
    [
      'Votre constatation d\'un pointage de contrôle judiciaire doit écrire…',
      [
        '« Semble respecter ses obligations »',
        '« Présent au service le… à… h…, identité vérifiée »',
        '« Bon comportement général »',
        'Rien si la personne est ponctuelle',
      ],
      1,
      "Factuel, daté, localisé : l'appréciation du respect des obligations appartient au juge, pas au PV de constatation.",
      'Art. 138 C.P.P.',
    ],
    [
      'Une demande de mise en liberté vous est remise. Vous…',
      [
        'La transmettez avec sa date de réception, sans délai',
        'Attendez la fin de la commission rogatoire',
        'La joignez au prochain rapport de synthèse',
        'Demandez l\'avis du procureur avant transmission',
      ],
      0,
      "Les délais de décision courent à compter de la demande : sa date de réception et sa transmission immédiate sont des mentions de régularité.",
      'Art. 148 C.P.P.',
    ],
  ]),
  fiche('nullites-procedure', [
    [
      'La plupart des nullités supposent, outre l\'irrégularité…',
      [
        'La mauvaise foi de l\'enquêteur',
        'Une atteinte aux intérêts de la partie concernée',
        'L\'absence d\'aveux',
        'Un délai de procédure dépassé',
      ],
      1,
      "Le grief de l'article 802 : votre rédaction doit montrer que le droit a été effectivement offert ou exercé.",
      'Art. 802 C.P.P.',
    ],
    [
      'Quelle mention protège réellement la notification des droits ?',
      [
        '« Droits notifiés conformément à la loi »',
        'L\'heure, le contenu notifié et les diligences qui suivent',
        'La signature du chef de service',
        'La mention « sans incident »',
      ],
      1,
      "La formule de style ne prouve rien ; la mention précise et datée de ce qui a été dit et fait protège l'acte.",
      'Art. 63-1 C.P.P.',
    ],
    [
      'Un retard de notification dû à une circonstance insurmontable doit être…',
      [
        'Reconstruit au moment du rapport final',
        'Écrit au moment du retard, avec ses causes concrètes',
        'Mentionné oralement au procureur',
        'Passé sous silence si le retard est court',
      ],
      1,
      "La justification contemporaine vaut preuve ; la reconstruction après coup nourrit le grief.",
      'Art. 63-1 et 802 C.P.P.',
    ],
    [
      'Une rature non paraphée sur un PV a pour effet pratique…',
      [
        'Aucun, si le texte reste lisible',
        'De nourrir le doute sur l\'ensemble de l\'acte',
        'D\'annuler automatiquement toute la procédure',
        'De valoir aveu de l\'enquêteur',
      ],
      1,
      "Renvois et ratures paraphés par l'auteur et la personne entendue : la forme du PV fait sa crédibilité.",
      'Art. 429 C.P.P.',
    ],
  ]),
  fiche('parquet-instruction', [
    [
      'En enquête, les instructions du procureur prescrivant des actes doivent être…',
      [
        'Orales pour aller plus vite',
        'Écrites et versées au dossier',
        'Transmises par la hiérarchie policière',
        'Mentionnées seulement au rapport final',
      ],
      1,
      "L'article 39-3 impose des instructions écrites versées au dossier ; les instructions orales reçues se rapportent fidèlement avec leur heure.",
      'Art. 39-3 C.P.P.',
    ],
    [
      '« Le parquet avisé » sans autre précision est une mention insuffisante parce qu\'elle ne prouve pas…',
      [
        'La gravité des faits',
        'L\'identité du magistrat avisé ni l\'heure de l\'avis',
        'La compétence territoriale',
        'La qualification retenue',
      ],
      1,
      "Nom du magistrat et heure à chaque étape : c'est ce qui prouve l'avis et le contrôle effectif du parquet.",
      'Art. 19 et 63 C.P.P.',
    ],
    [
      'Une autorisation d\'acte obtenue oralement puis mentionnée après coup dans le PV est fautive parce que…',
      [
        'Le téléphone est interdit en procédure',
        'L\'autorisation doit précéder l\'acte et l\'articulation doit le montrer',
        'Le procureur ne peut jamais autoriser un acte',
        'Il faut toujours une ordonnance du juge d\'instruction',
      ],
      1,
      "Demande écrite, autorisation datée, acte ensuite : l'ordre des pièces est la preuve de la régularité.",
      'Art. 77-1 C.P.P.',
    ],
    [
      'Dès l\'ouverture d\'une information judiciaire, l\'OPJ n\'agit plus que…',
      [
        'Sur instructions du procureur',
        'Sur commission rogatoire du juge d\'instruction',
        'En flagrance permanente',
        'Sur réquisition de la partie civile',
      ],
      1,
      "La direction passe du procureur au juge indépendant ; hors commission rogatoire, l'OPJ signale mais n'instruit pas.",
      'Art. 151 C.P.P.',
    ],
  ]),
  ...AUTOTEST_BANQUE_PARTIES_4_6,
]);

export const AUTOTEST_SLUGS: readonly string[] = [...AUTOTEST_BANQUE.keys()];
