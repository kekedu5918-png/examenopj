/**
 * Synthèse ME2 — Garde à vue et audition libre.
 * Source unique : fascicule officiel ME2 « La garde à vue et l'audition libre »,
 * version au 01/12/2025 (fiches thématiques p. 3–90, aide procédurale p. 93–294).
 * Chaque règle est tracée au fascicule ; rien n'est extrapolé. Les lacunes du
 * fascicule (enregistrement majeur, quanta repos/alimentation) sont signalées
 * comme telles dans `limitesFascicule`.
 */

export type Me2Droit = {
  droit: string;
  article: string;
  delai: string;
  autorite: string;
  sanction: string;
  essentiel: string;
  detail: string;
};

export type Me2AutoTestItem = {
  id: string;
  question: string;
  reponse: string;
  source: string;
};

export const ME2_SOURCE =
  'Support officiel — La garde à vue et l’audition libre, version au 01/12/2025';

export const ME2_STATS = [
  { valeur: '24 h', label: 'GAV droit commun, prolongeable 24 h si peine ≥ 1 an' },
  { valeur: '96 h', label: 'Plafond criminalité organisée (706-88)' },
  { valeur: '2 h', label: 'Carence avocat avant 1re audition' },
  { valeur: '3 h', label: 'Diligences avis tiers et examen médical' },
] as const;

export const ME2_OBJECTIFS_62_2 = [
  'Permettre l’exécution des investigations impliquant la présence ou la participation de la personne',
  'Garantir la présentation de la personne devant le procureur pour qu’il apprécie les suites de l’enquête',
  'Empêcher que la personne ne modifie les preuves ou indices matériels',
  'Empêcher que la personne ne fasse pression sur les témoins, victimes, leur famille ou leurs proches',
  'Empêcher que la personne ne se concerte avec ses coauteurs ou complices',
  'Garantir la mise en œuvre des mesures destinées à faire cesser le crime ou le délit',
] as const;

export const ME2_PLACEMENT = {
  essentiel:
    'Mesure de contrainte (art. 62-2 CPP) décidée par l’OPJ d’office ou sur instruction du magistrat, sous contrôle de l’autorité judiciaire.',
  conditions: [
    'Raisons plausibles de soupçonner un crime ou un délit puni d’emprisonnement (jamais une contravention, jamais un délit puni seulement d’amende).',
    'Unique moyen de parvenir à au moins un des 6 objectifs de l’art. 62-2 — un seul suffit, ils ne sont pas cumulatifs.',
    'Le ou les motifs sont visés au PV de notification, au PV d’avis au procureur et au PV de déroulement et fin (art. 64).',
  ],
  avisMagistrat:
    'Avis au procureur dès le début de la mesure, par tout moyen (électronique privilégié) : identité, heure de placement, motif(s) 62-2, qualification. Retard non justifié par une circonstance insurmontable = grief nécessaire. Le procureur peut substituer les motifs ou modifier la qualification — la nouvelle qualification est re-notifiée.',
  pointDepart:
    'Le délai court dès la privation de liberté (appréhension ou début de la contrainte pour les mêmes faits, art. 63/III). Audition libre immédiatement suivie d’une GAV : le compteur part du début de l’audition. S’imputent notamment : retenue douanière, rétention dépistage alcool/stupéfiants, ivresse publique, vérification d’identité. Ne s’imputent pas : rétentions judiciaires et mesures en haute mer.',
  casLimites: [
    'Témoin (art. 62) : pas de GAV ; retenue sous contrainte 4 h maximum si les nécessités de l’enquête l’exigent. Devenu suspect sous contrainte → GAV uniquement.',
    'Appréhension art. 73 : la GAV n’est jamais systématique, même si les conditions sont réunies.',
    'Comparution forcée art. 78 : jamais d’entrée de force dans un domicile ; témoin ou infraction sans emprisonnement → jamais de GAV malgré la contrainte.',
  ],
} as const;

export const ME2_COMPARATIF_GAV_AL: Array<Record<string, string>> = [
  {
    Critère: 'Contrainte',
    'Garde à vue': 'Oui, mesure de contrainte',
    'Audition libre': 'Non, la personne peut partir à tout moment',
  },
  {
    Critère: 'Infractions',
    'Garde à vue': 'Crime ou délit puni d’emprisonnement',
    'Audition libre': 'Contravention, délit ou crime',
  },
  {
    Critère: 'Durée',
    'Garde à vue': '24 h, prolongations selon régime',
    'Audition libre': 'Illimitée (liberté de quitter les locaux)',
  },
  {
    Critère: 'Avocat',
    'Garde à vue': 'Dès le début, avis sans délai, carence 2 h',
    'Audition libre': 'Seulement crime/délit puni d’emprisonnement, aucun délai de carence légal',
  },
  {
    Critère: 'Avis tiers / médecin',
    'Garde à vue': 'Oui, diligences sous 3 h',
    'Audition libre': 'Non (sauf représentant légal du mineur)',
  },
  {
    Critère: 'Silence',
    'Garde à vue': 'Notifié au placement',
    'Audition libre': 'Notifié avant l’audition',
  },
];

export const ME2_DUREES: Array<Record<string, string>> = [
  {
    Régime: 'Droit commun majeur',
    Durée: '24 h + 24 h',
    Autorité: 'Procureur ou JI, décision écrite et motivée',
    Condition: 'Prolongation si peine encourue ≥ 1 an ; présentation préalable facultative',
  },
  {
    Régime: 'Criminalité organisée (706-73 sauf 21°)',
    Durée: 'Jusqu’à 96 h (2 × 24 h ou 1 × 48 h au-delà de 48 h)',
    Autorité: 'JLD sur requête du procureur, ou JI',
    Condition: 'Exceptionnel, nécessités de l’enquête ; présentation préalable obligatoire (sauf 2e prolongation de 24 h)',
  },
  {
    Régime: 'Passeur stupéfiants « in corpore »',
    Durée: 'Jusqu’à 120 h (+ 24 h exceptionnelle)',
    Autorité: 'JLD / JI (régime 706-88-2)',
    Condition: 'Stupéfiants dans le corps établis ; examen médical avant la 96e heure',
  },
  {
    Régime: 'Terrorisme (706-73 11°)',
    Durée: 'Jusqu’à 144 h (+ 24 h renouvelable une fois)',
    Autorité: 'JLD, présentation obligatoire à chaque demande',
    Condition: 'Risque sérieux d’imminence d’action terroriste ou coopération internationale impérative ; jamais pour un mineur',
  },
  {
    Régime: 'Retenue mineur 10–13 ans',
    Durée: '12 h max + 12 h exceptionnelle',
    Autorité: 'Procureur ou JI, accord préalable',
    Condition: 'Crime/délit ≥ 5 ans, à titre exceptionnel ; présentation obligatoire pour prolonger',
  },
  {
    Régime: 'GAV mineur 13–16 ans',
    Durée: '24 h + 24 h',
    Autorité: 'Magistrat, présentation préalable obligatoire',
    Condition: 'Prolongation seulement si peine encourue ≥ 5 ans',
  },
  {
    Régime: 'GAV mineur 16–18 ans',
    Durée: '24 h + 24 h ; dérogatoire CDO possible jusqu’à 96 h',
    Autorité: 'Magistrat, présentation préalable obligatoire',
    Condition: 'Prolongation si peine ≥ 1 an ; CDO seulement avec coauteur/complice majeur',
  },
];

export const ME2_TIMELINE = [
  { moment: 'H0', texte: 'Privation de liberté : le compteur démarre. Notification immédiate des droits, avis au procureur dès le début.' },
  { moment: 'Sans délai', texte: 'Avis à l’avocat dès la demande. Carence de 2 h avant la première audition sur les faits.' },
  { moment: '3 h', texte: 'Diligences pour l’avis au tiers/employeur/consulat et pour l’examen médical demandé.' },
  { moment: '24 h', texte: 'Fin du droit commun. Prolongation possible si peine ≥ 1 an (≥ 5 ans pour un mineur de 13–16 ans).' },
  { moment: '48 h', texte: 'Plafond droit commun. Au-delà : criminalité organisée uniquement, décision du JLD.' },
  { moment: '96 h', texte: 'Plafond criminalité organisée. Terrorisme et passeur « in corpore » peuvent aller plus loin, à titre exceptionnel.' },
] as const;

export const ME2_DROITS: Me2Droit[] = [
  {
    droit: 'Avocat',
    article: '63-3-1 à 63-4-4',
    delai: 'Avis sans délai ; carence 2 h avant la 1re audition',
    autorite: 'OPJ avise ; bâtonnier si avocat injoignable ou absent après 2 h',
    sanction: 'Aucune condamnation sur le seul fondement de déclarations sans possibilité d’assistance',
    essentiel: 'Entretien confidentiel 30 min, assistance aux auditions et confrontations, droit rappelé à chaque prolongation.',
    detail:
      'Choix libre ou commis d’office ; renonciation expresse et non équivoque au PV, révocable à tout moment. L’avocat prend des notes, n’intervient pas pendant l’audition, pose ses questions à l’issue ; observations écrites jointes au PV. Pas d’assistance aux perquisitions. Report possible : 12 h par le procureur/JI, +12 h par le JLD si peine ≥ 5 ans (entretien jamais reportable en droit commun) ; jusqu’à 48 h en criminalité organisée, 72 h stupéfiants/terrorisme, jamais pour la retenue 10–13 ans.',
  },
  {
    droit: 'Faire prévenir un tiers, l’employeur, le consulat',
    article: '63-2 I',
    delai: 'Diligences sous 3 h dès la demande',
    autorite: 'OPJ saisit le procureur en cas de report ; JLD/JI au-delà de 48 h',
    sanction: 'Nullité seulement si atteinte effective aux droits',
    essentiel: 'Bénéficiaires cumulables : proche désigné + employeur + autorités consulaires si nationalité étrangère.',
    detail:
      'Report ou refus seulement si indispensable pour les preuves ou pour prévenir une atteinte grave à la vie, la liberté ou l’intégrité physique. L’avis consulaire ne peut plus être reporté au-delà de la 48e heure. En régime dérogatoire, demande réitérable à partir de la 96e heure (terrorisme, passeur).',
  },
  {
    droit: 'Communiquer avec un tiers',
    article: '63-2 II',
    delai: 'Pendant la mesure, 30 min maximum',
    autorite: 'OPJ autorise et fixe les modalités',
    sanction: '—',
    essentiel: 'Une seule personne, si compatible avec les objectifs 62-2 et sans risque de permettre une infraction.',
    detail:
      'Écrit, téléphone ou entretien, sous contrôle. Impossible si le tiers est celui dont l’avis a été interdit. Opposition impossible au-delà de la 48e heure pour les autorités consulaires.',
  },
  {
    droit: 'Examen médical',
    article: '63-3',
    delai: 'Diligences sous 3 h dès la demande ; nouvel examen en prolongation',
    autorite: 'Médecin désigné par le magistrat ou l’OPJ',
    sanction: 'Maintien malgré incompatibilité médicale = nullité',
    essentiel: 'Aptitude au maintien + constatations utiles ; certificat au dossier, consultable par la personne et son avocat.',
    detail:
      'Demandé par la personne, la famille prévenue, le magistrat ou l’OPJ d’office. Pas de détermination d’ITT dans cet examen. Téléconsultation seulement pour l’examen de prolongation, avec exclusions (mineur, majeur protégé, violences, grossesse, vulnérabilité…). Examens obligatoires : début de la 49e heure en criminalité organisée, 97e et 121e heures en terrorisme, avant 96 h pour le passeur, dès le début pour les mineurs de moins de 16 ans.',
  },
  {
    droit: 'Interprète et langue comprise',
    article: '63-1, 803-5, 803-6',
    delai: 'Notification immédiate dans une langue comprise',
    autorite: 'OPJ ; autorisation du magistrat pour la distance au-delà de 48 h',
    sanction: 'Atteinte aux droits si notification incomprise non justifiée',
    essentiel: 'Déclaration écrite des droits remise et conservable pendant toute la mesure.',
    detail:
      'Interprétariat à distance : majeur uniquement, 48 premières heures, au-delà seulement impossibilité de déplacement + autorisation du magistrat ; exclu pour les mineurs et majeurs protégés. Surdité : interprète en langue des signes ou dispositif technique.',
  },
  {
    droit: 'Silence',
    article: '63-1',
    delai: 'Notifié au placement, exerçable à tout moment',
    autorite: '—',
    sanction: '—',
    essentiel: 'Déclarer, répondre ou se taire. Le silence ne met fin ni à l’audition ni à la garde à vue.',
    detail:
      'Pas de re-notification à chaque audition. Exception : l’identité (état civil, filiation, domicile) doit être déclinée. Les questions peuvent continuer, actées même sans réponse.',
  },
  {
    droit: 'Accès à certaines pièces',
    article: '63-4-1',
    delai: 'Au plus tard avant la prolongation',
    autorite: 'Report possible sur décision du procureur ou du JLD',
    sanction: '—',
    essentiel: 'Liste limitative : PV de notification, certificat médical, ses PV d’audition et de confrontation.',
    detail:
      'Même liste pour la personne et son avocat. Notes autorisées pour l’avocat, pas de copie. Pas d’accès au dossier entier. Sert notamment à préparer les observations sur la prolongation.',
  },
  {
    droit: 'Observations sur la prolongation',
    article: '63-1, 63-4-1',
    delai: 'Avant la décision de prolongation',
    autorite: 'Procureur, JLD ou JI selon le régime',
    sanction: '—',
    essentiel: 'Demander la fin de la mesure, oralement si présenté, sinon par PV transmis avant la décision.',
    detail:
      'Les enquêteurs sollicitent les observations à l’issue de la dernière audition et actent le refus éventuel.',
  },
  {
    droit: 'Information sur les suites',
    article: '63-8, 77-2',
    delai: 'À la levée ; demande d’accès au dossier après 1 an',
    autorite: 'Magistrat pour le défèrement',
    sanction: '—',
    essentiel: 'Liberté ou défèrement. Si liberté sans décision sur l’action publique : information art. 77-2.',
    detail:
      'Après 1 an, la personne peut demander par LRAR ou déclaration au greffe à prendre connaissance du dossier et formuler des observations.',
  },
];

export const ME2_CONTROLE = [
  'Contrôle du procureur (art. 62-3) : nécessité et proportionnalité pendant toute la mesure, levée d’initiative si elle n’est plus nécessaire. En commission rogatoire, contrôle du juge d’instruction (art. 154).',
  'JLD : prolongations au-delà de 48 h en criminalité organisée, second report d’avocat, maintien du report d’avis au tiers au-delà de 48 h.',
  'PV récapitulatif art. 64 : motifs, auditions, repos, alimentation, début et fin, demandes de droits et suites données, fouille éventuelle. Registre spécial visé régulièrement par le procureur.',
  'Visite des locaux de garde à vue par le procureur au moins une fois par an (art. 41).',
] as const;

export const ME2_FOUILLE = [
  'Palpation de sécurité sur les vêtements, par une personne du même sexe, mesures strictement nécessaires ; fouille intégrale administrative et déshabillage complet prohibés.',
  'Fouille intégrale judiciaire (art. 63-7) : indispensable à l’enquête, décision de l’OPJ, palpation et détection électronique impossibles, local fermé, même sexe. Assimilée à une perquisition : en préliminaire, assentiment manuscrit, sauf autorisation JLD si peine ≥ 3 ans.',
  'Vidéosurveillance de cellule : décision motivée, 24 h maximum renouvelable avec autorisation judiciaire, conservation 48 h après la fin (7 jours sur demande), exclue pour la retenue mineur 10–13 ans.',
  'Objets nécessaires à la dignité en audition (lunettes, appareil auditif) : appréciation de l’enquêteur, refus motivé par rapport administratif.',
] as const;

export const ME2_MINEURS: Array<Record<string, string>> = [
  {
    Âge: '10–13 ans',
    Mesure: 'Retenue exceptionnelle, 12 h + 12 h',
    Avocat: 'Obligatoire, aucun report',
    Médecin: 'Obligatoire dès le début et à la prolongation',
    Seuil: 'Crime/délit ≥ 5 ans',
  },
  {
    Âge: '13–16 ans',
    Mesure: 'GAV 24 h + 24 h',
    Avocat: 'Obligatoire, report 24 h maximum',
    Médecin: 'Obligatoire dès le début et à la prolongation',
    Seuil: 'Prolongation si peine ≥ 5 ans',
  },
  {
    Âge: '16–18 ans',
    Mesure: 'GAV 24 h + 24 h, CDO possible jusqu’à 96 h',
    Avocat: 'Obligatoire, report 24 h maximum',
    Médecin: 'Sur demande (d’office si représentants injoignables)',
    Seuil: 'Prolongation si peine ≥ 1 an ; CDO avec majeur coauteur/complice',
  },
];

export const ME2_MINEURS_DETAIL = [
  'Notification en termes simples et accessibles ; représentants légaux informés des mêmes éléments, report possible sur décision du magistrat.',
  'Accompagnement aux auditions par les représentants ou un adulte approprié, sauf exceptions (intérêt supérieur, impossibilité, compromission de la procédure) ; audition possible après 2 h d’attente dès l’avis.',
  'Enregistrement audiovisuel obligatoire en retenue et en GAV mineur ; aucune condamnation sur le seul fondement de déclarations contestées non enregistrées.',
  'Détention séparée des majeurs, protection de la vie privée, santé et liberté de conviction.',
  'Terrorisme 144 h et passeur 120 h : jamais applicables aux mineurs.',
  'Audition libre du mineur possible à tout âge, même avant 13 ans ; avocat obligatoire si crime ou délit puni d’emprisonnement.',
] as const;

export const ME2_AUDITION_LIBRE = {
  essentiel:
    'Suspect entendu sans contrainte (art. 61-1) : il peut quitter les locaux à tout moment, la durée est illimitée. Menottes ou montée forcée en véhicule = contrainte, audition libre impossible.',
  droits: [
    'Qualification, date et lieu présumés des faits',
    'Droit de quitter les locaux à tout moment',
    'Interprète le cas échéant',
    'Déclarer, répondre ou se taire',
    'Avocat si crime ou délit puni d’emprisonnement (à peine de nullité de l’audition)',
    'Accès à ses PV d’audition et de confrontation antérieurs, dans le même cas',
    'Conseils juridiques gratuits en structure d’accès au droit, le cas échéant',
  ],
  avocat:
    'Aucun délai de carence légal : la personne peut venir accompagnée ou partir. Avocat absent dans un délai raisonnable : convocation ultérieure ou renonciation expresse au PV. Entretien confidentiel un temps suffisant avant l’audition, questions à l’issue, observations écrites annexées.',
  bascule:
    'GAV dans le prolongement immédiat : le délai de GAV court dès le début de l’audition libre. Audition libre éloignée dans le temps : sa durée ne s’impute pas. Témoin retenu sous contrainte devenu suspect : GAV uniquement.',
} as const;

export const ME2_FAITS_DISTINCTS =
  'Audition en GAV sur des faits distincts (art. 65) : possible seulement pour une infraction punie d’emprisonnement. Avis immédiat au procureur des soupçons et de la qualification, à peine de nullité de l’acte et des actes subséquents. Droits notifiés : qualification, interprète, silence et avocat ; pas de re-notification avis tiers, communication ni médecin.';

export const ME2_MAJEUR_PROTEGE =
  'Majeur protégé en GAV : question systématique sur la mesure de protection, avis au tuteur, curateur ou mandataire spécial sous 6 h, en plus de l’avis au tiers ; non-respect = cause de nullité (art. 706-112-1). Il peut désigner l’avocat et demander l’examen médical si la personne ne l’a pas fait.';

export const ME2_PIEGES = [
  'Les 3 h ne concernent pas l’avocat : avis sans délai, carence 2 h. Les 3 h visent l’avis au tiers et l’examen médical.',
  'Un seul objectif 62-2 suffit ; les viser tous sans motivation concrète expose à la nullité.',
  'Délit puni d’emprisonnement inférieur à 1 an : GAV de 24 h non prolongeable.',
  'Mineur de 13–16 ans : prolongation possible si peine ≥ 5 ans, présentation obligatoire au magistrat.',
  'Extension à un nouveau chef sans avis immédiat au procureur : nullité des auditions sur les nouveaux faits.',
  'Audition libre : l’avocat n’existe que si crime ou délit puni d’emprisonnement, et sans délai de carence.',
] as const;

export const ME2_AUTOTEST: Me2AutoTestItem[] = [
  {
    id: 'objectifs',
    question: 'Combien d’objectifs de l’art. 62-2 faut-il viser pour placer en GAV ?',
    reponse: 'Au moins un des 6, et la GAV doit être l’unique moyen de l’atteindre.',
    source: 'garde à vue et audition libre p. 5',
  },
  {
    id: 'carence-avocat',
    question: 'Délai avant la première audition après l’avis à l’avocat ?',
    reponse: '2 h de carence dès l’avis ; avis lui-même sans délai. Les 3 h visent tiers et médecin.',
    source: 'garde à vue et audition libre p. 27–30',
  },
  {
    id: 'prolongation-seuil',
    question: 'Seuil de peine pour prolonger une GAV de droit commun ?',
    reponse: 'Crime ou délit puni d’emprisonnement ≥ 1 an, décision écrite et motivée du procureur ou du JI.',
    source: 'garde à vue et audition libre p. 8–9',
  },
  {
    id: 'mineur-13-16',
    question: 'Mineur de 14 ans : prolongation possible ?',
    reponse: 'Oui, 24 h supplémentaires si peine encourue ≥ 5 ans, présentation préalable obligatoire au magistrat.',
    source: 'garde à vue et audition libre p. 55–57',
  },
  {
    id: 'retenue-10-13',
    question: 'Enfant de 11 ans : quelle mesure, quelle durée ?',
    reponse: 'Retenue exceptionnelle, accord préalable du magistrat, 12 h maximum + 12 h, crime/délit ≥ 5 ans, avocat et médecin obligatoires.',
    source: 'garde à vue et audition libre p. 55–56',
  },
  {
    id: 'cdo-plafond',
    question: 'Plafond en criminalité organisée et autorité au-delà de 48 h ?',
    reponse: '96 h maximum ; JLD sur requête du procureur (ou JI), présentation préalable obligatoire sauf 2e prolongation de 24 h.',
    source: 'garde à vue et audition libre p. 68',
  },
  {
    id: 'terrorisme-mineur',
    question: 'GAV terrorisme de 144 h pour un mineur de 17 ans ?',
    reponse: 'Non, la prolongation exceptionnelle terrorisme ne s’applique jamais aux mineurs.',
    source: 'garde à vue et audition libre p. 57, 68',
  },
  {
    id: 'audition-libre-avocat',
    question: 'Audition libre pour une contravention : droit à l’avocat ?',
    reponse: 'Non. L’avocat en audition libre suppose un crime ou un délit puni d’emprisonnement, à peine de nullité.',
    source: 'garde à vue et audition libre p. 78–81',
  },
  {
    id: 'bascule-al-gav',
    question: 'Audition libre suivie immédiatement d’une GAV : point de départ du délai ?',
    reponse: 'Le début de l’audition libre.',
    source: 'garde à vue et audition libre p. 6, 73–75',
  },
  {
    id: 'faits-distincts',
    question: 'Audition en GAV sur des faits distincts punis seulement d’amende ?',
    reponse: 'Impossible : art. 65 réservé aux infractions punies d’emprisonnement, avec avis immédiat au procureur à peine de nullité.',
    source: 'garde à vue et audition libre p. 12–13',
  },
  {
    id: 'report-avocat',
    question: 'Report de l’avocat en droit commun : durées et autorités ?',
    reponse: '12 h par le procureur ou le JI, +12 h par le JLD si peine ≥ 5 ans ; l’entretien de 30 min n’est jamais reportable.',
    source: 'garde à vue et audition libre p. 33–34',
  },
  {
    id: 'avis-tiers-report',
    question: 'Report de l’avis au tiers au-delà de 48 h : qui décide, quelle exception ?',
    reponse: 'Le JLD ou le JI ; l’avis aux autorités consulaires ne peut plus être reporté au-delà de la 48e heure.',
    source: 'garde à vue et audition libre p. 17',
  },
];

export const ME2_CAS_ORAL = [
  {
    cas: '« Je place en GAV pour un vol simple, peine encourue 3 ans. Puis-je prolonger ? »',
    reponse: 'Oui : peine ≥ 1 an, autorisation écrite et motivée du procureur, objectif 62-2 toujours d’actualité, droits de prolongation notifiés.',
  },
  {
    cas: '« Le gardé à vue demande un avocat à 10 h, je veux l’entendre à 11 h. »',
    reponse: 'Non sur les faits : carence de 2 h dès l’avis à l’avocat, sauf renonciation expresse ou audition immédiate autorisée par le procureur dans les conditions strictes de l’art. 63-4-2-1.',
  },
  {
    cas: '« Mineur de 15 ans, délit puni de 3 ans : je prolonge ? »',
    reponse: 'Non : entre 13 et 16 ans, la prolongation exige une peine encourue d’au moins 5 ans.',
  },
  {
    cas: '« Suspect convoqué, il veut partir au bout de 20 minutes d’audition libre. »',
    reponse: 'Il le peut à tout moment. Si les conditions sont réunies et que sa présence reste indispensable, bascule en GAV, délai décompté dès le début de l’audition.',
  },
] as const;

export const ME2_LIMITES_FASCICULE = [
  'Enregistrement audiovisuel du majeur en cas de crime : mentionné au tableau, régime non développé dans garde à vue et audition libre.',
  'Repos, alimentation, hygiène : obligations de dignité sans quanta chiffrés dans le support officiel.',
  'Défèrement et alternatives aux poursuites : mentions seulement, à compléter avec cadres et actes de police judiciaire/action publique et action civile.',
] as const;

export const ME2_LIENS = [
  { href: '/fondamentaux/garde-a-vue', label: 'Fiche fondamentaux — La garde à vue' },
  { href: '/fondamentaux/auditions', label: 'Fiche fondamentaux — Auditions et statuts' },
  { href: '/fondamentaux/mineurs-cjpm', label: 'Fiche fondamentaux — Mineurs et CJPM' },
  { href: '/entrainement/redaction-pv?sujet=pv-gav-placement', label: 'Atelier PV — notification de garde à vue' },
  { href: '/entrainement/quiz', label: 'Quiz d’entraînement' },
] as const;
