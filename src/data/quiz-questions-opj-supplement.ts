import { type QuizQuestion } from '@/data/types';

/**
 * Banque complémentaire (haute densité examen) — les bonnes réponses sont mélangées à l’affichage
 * via `shuffleQuizQuestionOptions` dans `quiz-page-client`.
 */
export const quizQuestionsOpjSupplement: QuizQuestion[] = [
  {
    id: 'opj-s-001',
    question: 'La garde à vue d’un majeur, en procédure ordinaire, peut atteindre au maximum :',
    options: ['24 heures', '48 heures', '72 heures', '96 heures'],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      'Principe : 24 h + prolongation de 24 h (jusqu’à 48 h) ; cas spéciaux (autorité judiciaire, terrorisme, etc.) à distinguer.',
  },
  {
    id: 'opj-s-002',
    question: 'L’enquête de flagrance peut être prolongée de huit jours par :',
    options: [
      'Le procureur de la République seul',
      'Le juge des libertés et de la détention',
      'La chambre de l’instruction',
      'Le juge d’instruction',
    ],
    correctIndex: 0,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "Art. 67 C.P.P. : la prolongation de 8 jours de la flagrance est décidée par le procureur de la République, pour un crime ou un délit puni d'au moins 5 ans d'emprisonnement.",
  },
  {
    id: 'opj-s-003',
    question: 'Les droits du gardé à vue (notification) sont prévus notamment aux articles :',
    options: ['40 CPP', '63-1 à 63-3-1 CPP', '99 CPP', '803 CPP'],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "Dès le placement en garde à vue, la personne est immédiatement informée de ses droits (art. 63-1 C.P.P.) : faire prévenir un proche ou l'employeur (63-2), examen médical (63-3) et assistance d'un avocat (63-3-1).",
  },
  {
    id: 'opj-s-004',
    question: 'En flagrance, une perquisition peut être effectuée :',
    options: [
      'Uniquement entre 6 h et 21 h',
      'À toute heure sans dérogation préalable',
      'Uniquement avec ordonnance du juge d’instruction',
      'Uniquement avec assentiment du procureur',
    ],
    correctIndex: 0,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      'Art. 59 C.P.P. : les perquisitions au domicile ont lieu entre 6 h et 21 h, y compris en flagrance, sauf exceptions prévues par la loi ou autorisation du JLD dans les cas dérogatoires.',
  },
  {
    id: 'opj-s-005',
    question: 'L’audition d’un témoin en enquête préliminaire hors garde à vue est prévue notamment par :',
    options: ['L’article 62 C.P.P.', 'L’article 78 C.P.P.', 'L’article 118 C.P.P.', 'L’article 170 C.P.P.'],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "En enquête préliminaire, l'audition des témoins et des personnes susceptibles de fournir des renseignements repose sur l'article 78 C.P.P. L'article 62 vise, lui, l'enquête de flagrance.",
  },
  {
    id: 'opj-s-006',
    question: 'Le vol (élément matériel principal) exige notamment :',
    options: [
      'Un détournement de biens ou fonds remis à titre de confiance',
      'Une soustraction frauduleuse d’un bien appartenant à autrui',
      'La tromperie suivie de remise d’un bien ou d’un avantage',
      'Un préjudice moral de la victime',
    ],
    correctIndex: 1,
    theme: 2,
    domaine: 'DPS',
    explication:
      "L'article 311-1 C. pén. définit le vol comme la soustraction frauduleuse de la chose d'autrui : ni violence ni menace ne sont requises, contrairement au vol aggravé ou à l'extorsion.",
  },
  {
    id: 'opj-s-007',
    question: 'L’escroquerie sanctionne :',
    options: [
      'Une soustraction frauduleuse d’un bien appartenant à autrui',
      'La tromperie suivie de remise d’un bien ou d’un avantage',
      'Un détournement de biens ou fonds remis à titre de confiance',
      'La simple rétention de loyers',
    ],
    correctIndex: 1,
    theme: 2,
    domaine: 'DPS',
    explication:
      "L'escroquerie (art. 313-1 C. pén.) suppose une tromperie — fausse qualité, abus de qualité vraie ou manœuvres frauduleuses — qui détermine la victime à remettre un bien, des fonds ou un avantage.",
  },
  {
    id: 'opj-s-008',
    question: 'L’abus de confiance suppose notamment :',
    options: [
      'Une soustraction frauduleuse d’un bien appartenant à autrui',
      'Un détournement de biens ou fonds remis à titre de confiance',
      'Un trouble à la tranquillité publique',
      'La tromperie suivie de remise d’un bien ou d’un avantage',
    ],
    correctIndex: 1,
    theme: 2,
    domaine: 'DPS',
    explication:
      "L'abus de confiance (art. 314-1 C. pén.) est le détournement de fonds ou de biens remis à charge de les rendre, de les représenter ou d'en faire un usage déterminé.",
  },
  {
    id: 'opj-s-009',
    question: 'Le recel est le fait de :',
    options: [
      'Un détournement de biens ou fonds remis à titre de confiance',
      'Recevoir ou donner tout ou partie du prix d’un crime ou d’un délit',
      'Détruire un objet sans vol préalable',
      'Des infractions contre les biens du code pénal (selon les circonstances)',
    ],
    correctIndex: 1,
    theme: 2,
    domaine: 'DPS',
    explication:
      "Le recel (art. 321-1 C. pén.) consiste à dissimuler, détenir ou transmettre une chose provenant d'un crime ou d'un délit, ou à bénéficier sciemment de son produit, en connaissance de son origine frauduleuse.",
  },
  {
    id: 'opj-s-010',
    question:
      'Les violences volontaires ayant entraîné une incapacité totale de travail (ITT) supérieure à huit jours relèvent typiquement :',
    options: [
      'Des contraventions de 4e classe',
      'Des délits (articulation selon nature et circonstances)',
      'La qualification du meurtre aggravé par la préméditation',
      'Une infraction autonome, distincte de l’enregistrement',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Des violences volontaires ayant entraîné une ITT supérieure à huit jours constituent un délit (art. 222-11 C. pén.) ; en deçà de ce seuil, sans circonstance aggravante, il s'agit d'une contravention.",
  },
  {
    id: 'opj-s-011',
    question: 'La non-assistance à personne en péril (art. 223-6 al. 2 C.P.) suppose notamment :',
    options: [
      'Des propos ou comportements à connotation sexuelle répétés, ou une pression grave',
      'Une abstention alors qu’il y avait possibilité d’agir sans risque disproportionné',
      'Une relation contractuelle avec la victime',
      "L'exposition de parties sexuelles imposée à la vue d'autrui, lieu accessible au public",
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "L'article 223-6 al. 2 C. pén. punit l'abstention volontaire de porter assistance à une personne en péril alors qu'on pouvait agir, personnellement ou en provoquant un secours, sans risque pour soi ou pour les tiers.",
  },
  {
    id: 'opj-s-012',
    question: 'L’outrage à personne dépositaire de l’autorité publique (schéma type) vise :',
    options: [
      'Présumé non capable de discernement : aucune peine ne peut être prononcée contre lui',
      'Des propos ou écrits non publics portant atteinte à la dignité liée à la fonction',
      'Une résistance par violence à une personne agissant pour l’exécution des lois',
      'Uniquement lors d’une manifestation interdite',
    ],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "L'outrage (art. 433-5 C. pén.) vise les paroles, gestes, menaces, écrits ou images non rendus publics, adressés à une personne dépositaire de l'autorité publique dans l'exercice ou à l'occasion de ses fonctions et de nature à porter atteinte à sa dignité ou au respect dû à sa fonction.",
  },
  {
    id: 'opj-s-013',
    question: 'La rébellion se caractérise par :',
    options: [
      'Des propos ou écrits non publics portant atteinte à la dignité liée à la fonction',
      'Une résistance par violence à une personne agissant pour l’exécution des lois',
      'Un refus de se soumettre à un éthylotest sans violence',
      'Présumé non capable de discernement : aucune peine ne peut être prononcée contre lui',
    ],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "La rébellion (art. 433-6 C. pén.) est le fait d'opposer une résistance violente à une personne dépositaire de l'autorité publique agissant pour l'exécution des lois, des ordres de l'autorité publique ou des décisions de justice.",
  },
  {
    id: 'opj-s-014',
    question: 'L’usage illicite de stupéfiants est prévu au :',
    options: [
      'Un crime (222-34 C.P.)',
      'Code de la santé publique',
      'Code de procédure pénale',
      'Oui, textes spéciaux (222-40)',
    ],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    explication:
      "L'usage illicite de stupéfiants est réprimé par l'article L. 3421-1 du code de la santé publique, et non par le code pénal, qui sanctionne le trafic.",
  },
  {
    id: 'opj-s-015',
    question: 'Le trafic de stupéfiants sanctionne en général :',
    options: [
      'La simple consommation personnelle',
      'L’import, l’export, le transport, la production, etc., de substances classées',
      'Le code de la santé publique, avec une amende forfaitaire possible',
      'L’existence d’un comportement de cession, de transport ou de détention manifestement autre qu’exclusivement personnel',
    ],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    explication:
      "Le trafic regroupe la production, la fabrication, l'importation, l'exportation, le transport, la détention, l'offre et la cession de stupéfiants (art. 222-34 à 222-39 C. pén.), par opposition à la simple consommation personnelle.",
  },
  {
    id: 'opj-s-016',
    question: 'Le délit de fuite après accident peut tenir à :',
    options: [
      'Par le code de la route, dès que l’usage est établi par les analyses, et plus lourdement si elle se cumule avec l’alcool',
      'Tout accident lorsque le conducteur refuse de s’immobiliser en faisant preuve d’intention d’échapper à ses responsabilités',
      'Uniquement les dommages matériels légers',
      'Être proportionnée au danger, documentée et conforme aux règles d’emploi — le PV doit exposer le déroulé',
    ],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication:
      "Le délit de fuite (art. L. 231-1 C. route) suppose un accident, quel qu'il soit, et la volonté du conducteur de ne pas s'arrêter pour tenter d'échapper à sa responsabilité pénale ou civile.",
  },
  {
    id: 'opj-s-017',
    question: 'La conduite sous l’empire d’un état alcoolique (seuil délictuel courant) repose sur :',
    options: [
      'L’exposition d’autrui à un risque de mort ou de blessures, avec une peine aggravée',
      'Un taux d’alcoolémie dans le sang ≥ 0,80 g/L (repère classique du code de la route)',
      'Un taux quelconque dès qu’on conduit',
      'L’appréciation par signes extérieurs, sans seuil chiffré obligatoire',
    ],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication: 'Vérifier le texte en vigueur et les seuils exacts (air expiré / sang).',
  },
  {
    id: 'opj-s-018',
    question: 'Une perquisition en enquête préliminaire sur personne non mise en examen requiert généralement :',
    options: [
      'Les personnes en fuite ou résidant à l’étranger dans les hypothèses légales',
      'L’assentiment de la personne ou une autorisation judiciaire selon les cas',
      'Sa comparution volontaire à une date fixée devant le juge d’instruction',
      'Une simple notification par écrit au préfet',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "En enquête préliminaire, la perquisition au domicile requiert l'assentiment exprès de l'occupant ; à défaut, elle ne peut avoir lieu que sur autorisation écrite et motivée du juge des libertés et de la détention dans les cas prévus par l'article 76 al. 4 C.P.P.",
  },
  {
    id: 'opj-s-019',
    question: 'Les nullités d’intérêt privé en instruction doivent souvent être soulevées :',
    options: [
      'Une riposte nécessaire, simultanée ou immédiate, proportionnée à l’agression',
      'Dans le délai fixé par le code (forclusion possible pour certaines nullités)',
      'Uniquement en appel de la décision définitive',
      'La compétence d’enquête et de jugement, les délais et les modes d’instruction',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "En instruction, les requêtes en nullité d'intérêt privé sont enfermées dans des délais de forclusion (art. 173-1 C.P.P.) : passé ce délai, la partie ne peut plus invoquer l'irrégularité des actes antérieurs.",
  },
  {
    id: 'opj-s-020',
    question: 'La prescription de l’action publique pour un délit est en principe de :',
    options: ['1 an', '3 ans', '6 ans', '20 ans'],
    correctIndex: 2,
    theme: 9,
    domaine: 'DPG',
    explication:
      "L'action publique se prescrit par six années révolues en matière de délit (art. 8 C.P.P.), contre vingt ans pour les crimes et un an pour les contraventions.",
  },
  {
    id: 'opj-s-021',
    question: 'La tentative d’un délit est punissable :',
    options: ['Toujours', 'Seulement si un texte spécial le prévoit', 'Jamais', 'Uniquement en cas de récidive'],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "Selon l'article 121-5 C. pén., la tentative est toujours punissable pour les crimes, punissable pour les délits seulement si la loi le prévoit expressément, et jamais pour les contraventions.",
  },
  {
    id: 'opj-s-022',
    question: 'Le concours idéal d’infractions (schéma classique) correspond à :',
    options: [
      'Une tentative punissable si les autres conditions sont réunies',
      'Un acte matériel unique réalisant plusieurs infractions',
      'Uniquement si le texte incriminant la tentative l’exprès prévoit',
      'Une infraction continuée sans point de départ',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "Il y a concours idéal lorsqu'un même fait matériel réalise plusieurs infractions : il ne donne lieu qu'à une seule déclaration de culpabilité, sous la qualification la plus grave.",
  },
  {
    id: 'opj-s-023',
    question: 'En procédure pénale, l’action publique vise principalement :',
    options: [
      'La personne ne comprend pas suffisamment la langue utilisée',
      'La répression de l’infraction au nom de la société',
      '12 heures renouvelable une fois (24h max)',
      'Le contentieux administratif',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "L'action publique (art. 1er C.P.P.) a pour objet l'application des peines : elle est exercée au nom de la société par le ministère public, à distinguer de l'action civile en réparation.",
  },
  {
    id: 'opj-s-024',
    question: 'L’OPJ peut (cadre général) placer en garde à vue :',
    options: [
      'Sa comparution volontaire à une date fixée devant le juge d’instruction',
      'Lorsque les conditions légales sont réunies et qu’il est habilité',
      'Uniquement avec avis du juge d’instruction',
      'La personne ne comprend pas suffisamment la langue utilisée',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "L'OPJ habilité peut placer en garde à vue une personne contre laquelle il existe des raisons plausibles de soupçonner une infraction punie d'emprisonnement, si la mesure est l'unique moyen d'atteindre un des objectifs de l'article 62-2 C.P.P., sous le contrôle du procureur.",
  },
  {
    id: 'opj-s-025',
    question: 'Le faux et l’usage de faux (schéma) suppose :',
    options: [
      'Présumé non capable de discernement : aucune peine ne peut être prononcée contre lui',
      'Altérer frauduleusement la vérité dans un écrit ou support et éventuellement l’utiliser',
      'Des propos ou écrits non publics portant atteinte à la dignité liée à la fonction',
      'Uniquement des documents délivrés par l’Étranger',
    ],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "Le faux (art. 441-1 C. pén.) est l'altération frauduleuse de la vérité dans un écrit ou tout autre support d'expression de la pensée, de nature à causer un préjudice ; son usage est réprimé par l'article 441-2.",
  },
  {
    id: 'opj-s-026',
    question: 'L’association de malfaiteurs vise un groupement en vue de commettre des infractions punies d’au moins :',
    options: ['1 an de prison', '2 ans', '5 ans', '10 ans'],
    correctIndex: 2,
    theme: 6,
    domaine: 'DPS',
    explication:
      "L'association de malfaiteurs (art. 450-1 C. pén.) est le groupement formé ou l'entente établie en vue de préparer un ou plusieurs crimes ou délits punis d'au moins cinq ans d'emprisonnement.",
  },
  {
    id: 'opj-s-027',
    question: 'Le mandat de dépôt (art. 122 al. 8 C.P.P.) est décerné par :',
    options: [
      'Au juge d’instruction, par réquisitoire introductif ; c’est lui qui décide ensuite d’une éventuelle mise en examen',
      'Le juge des libertés et de la détention, en exécution de l’ordonnance de placement en détention provisoire (art. 145)',
      'Le juge d’instruction, qui le décerne lui-même',
      'Non, elle suppose notamment une infraction punie d’au moins deux ans d’emprisonnement (cadre légal à vérifier au moment de l’examen)',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      'Art. 122 al. 8 et 135 C.P.P. : le mandat de dépôt est l’ordre du JLD au chef d’établissement pénitentiaire ; le JI demande le placement, il ne décerne pas le mandat.',
  },
  {
    id: 'opj-s-028',
    question: 'La légitime défense (schéma) suppose notamment :',
    options: [
      'Une provocation volontaire de l’agression',
      'Une riposte nécessaire, simultanée ou immédiate, proportionnée à l’agression',
      'Dans le délai fixé par le code (forclusion possible pour certaines nullités)',
      'La compétence d’enquête et de jugement, les délais et les modes d’instruction',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "La légitime défense (art. 122-5 C. pén.) suppose une agression injustifiée, actuelle ou imminente, et une riposte simultanée, nécessaire et proportionnée à la gravité de l'atteinte.",
  },
  {
    id: 'opj-s-029',
    question: 'Une mesure de soins sans consentement du mineur en danger engage souvent :',
    options: [
      'Uniquement le chef d’établissement scolaire',
      'Le représentant légal et, selon les cas, l’autorité judiciaire ou administrative compétente',
      'Non, la liste des obligations est limitative aux textes (art. 138 C.P.P. et prolongements)',
      'La placer en garde à vue, le procureur de la République étant avisé dès le début de la mesure',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "Pour un mineur, l'hospitalisation et les soins relèvent en principe des titulaires de l'autorité parentale ; en cas de danger ou de désaccord, l'autorité judiciaire compétente, notamment le juge des enfants, peut être saisie pour décider des mesures de protection.",
  },
  {
    id: 'opj-s-030',
    question: 'Le recours à un interprète en audition doit être mentionné au procès-verbal lorsque :',
    options: [
      'La personne parle français couramment',
      'La personne ne comprend pas suffisamment la langue utilisée',
      'Lorsque les conditions légales sont réunies et qu’il est habilité',
      'La répression de l’infraction au nom de la société',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "Si la personne entendue ne comprend pas suffisamment le français, elle a droit à l'assistance d'un interprète, et cette assistance ainsi que l'identité de l'interprète sont mentionnées au procès-verbal.",
  },
  {
    id: 'opj-s-031',
    question: 'La destruction, dégradation ou détérioration volontaire d’un bien d’autrui relève typiquement :',
    options: [
      'Recevoir ou donner tout ou partie du prix d’un crime ou d’un délit',
      'Des infractions contre les biens du code pénal (selon les circonstances)',
      'Un détournement de biens ou fonds remis à titre de confiance',
      'Du défaut de permis',
    ],
    correctIndex: 1,
    theme: 2,
    domaine: 'DPS',
    explication:
      "La destruction, la dégradation ou la détérioration volontaire d'un bien appartenant à autrui est réprimée par l'article 322-1 C. pén., la gravité variant selon le dommage et les circonstances.",
  },
  {
    id: 'opj-s-032',
    question: 'Une contrainte à des éléments de preuve par menaces ou violences sur une partie peut constituer :',
    options: [
      'Obligatoire : la peine maximale encourue est réduite de moitié',
      'Une infraction d’atteinte à la liberté des débats selon les cas',
      'Une résistance par violence à une personne agissant pour l’exécution des lois',
      'Une mesure d’enquête autorisée',
    ],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "User de menaces ou de pressions pour déterminer une partie, une victime ou un témoin à faire une fausse déposition ou à s'abstenir de déposer constitue la subornation de témoin (art. 434-15 C. pén.).",
  },
  {
    id: 'opj-s-033',
    question: 'Le principe du contradictoire en matière pénale impose que les parties puissent :',
    options: [
      'Des perquisitions ou mesures coercitives lorsque la loi exige un contrôle judiciaire préalable',
      'Prendre connaissance des moyens et pièces essentielles selon les garanties du procès équitable',
      'Ignorer les auditions adverse',
      'La placer en garde à vue, le procureur de la République étant avisé dès le début de la mesure',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "Le principe du contradictoire, composante du procès équitable (article préliminaire C.P.P.), garantit à chaque partie la connaissance des pièces et moyens de l'autre et la possibilité de les discuter.",
  },
  {
    id: 'opj-s-034',
    question: 'En matière de stupéfiants, la qualification de trafic se distingue de l’usage notamment par :',
    options: [
      'La seule quantité consommée sur place',
      'L’existence d’un comportement de cession, de transport ou de détention manifestement autre qu’exclusivement personnel',
      'La présence d’un éthylotest positif',
      'Le défaut de permis B',
    ],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    explication:
      "L'usage vise la consommation personnelle (art. L. 3421-1 C. santé pub.) ; dès qu'il y a cession, offre, transport ou détention en vue d'un trafic, on bascule dans les infractions de trafic des articles 222-37 et suivants C. pén.",
  },
  {
    id: 'opj-s-035',
    question: 'La confrontation (principe) permet :',
    options: [
      'De remplacer une expertise médicale',
      'De mettre face à face des personnes dont les dépositions doivent être comparées',
      'Le juge des libertés et de la détention, saisi sur réquisitions ou observations',
      'Le juge d’instruction par ordonnance de renvoi devant la juridiction compétente',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      'La confrontation met face à face des personnes dont les déclarations divergent ou doivent être comparées, afin de faire préciser ou contester leurs dépositions ; elle est relatée par procès-verbal.',
  },
];
