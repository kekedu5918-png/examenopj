import { SYNTHESE_MANDATS, SYNTHESE_PERQUISITIONS, SYNTHESE_PRESCRIPTIONS, SYNTHESE_TENTATIVE } from '@/data/quiz-syntheses';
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
    article: 'Art. 67 C.P.P.',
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
    article: 'Art. 63-1 C.P.P.',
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
    synthese: SYNTHESE_PERQUISITIONS,
    article: 'Art. 59 C.P.P.',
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
    article: 'Art. 78 C.P.P.',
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
    article: 'Art. 311-1 C. pén.',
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
    article: 'Art. 313-1 C. pén.',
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
    article: 'Art. 314-1 C. pén.',
    explication:
      "L'abus de confiance (art. 314-1 C. pén.) est le détournement de fonds ou de biens remis à charge de les rendre, de les représenter ou d'en faire un usage déterminé.",
  },
  {
    id: 'opj-s-009',
    question:
      'Un homme achète, pour un prix dérisoire, un téléphone qu’il sait provenir d’un cambriolage commis la veille. Son comportement constitue un recel, c’est-à-dire le fait de :',
    options: [
      'Détourner un bien qui lui a été remis à charge de le rendre ou d’en faire un usage déterminé',
      'Dissimuler, détenir ou transmettre une chose en sachant qu’elle provient d’un crime ou d’un délit',
      'Faciliter la justification mensongère de l’origine de biens provenant d’un crime ou d’un délit',
      'Soustraire frauduleusement une chose appartenant à autrui pour se l’approprier contre son gré',
    ],
    correctIndex: 1,
    theme: 2,
    domaine: 'DPS',
    article: 'Art. 321-1 C. pén.',
    explication:
      'Tu retiens le recel de l’art. 321-1 C.P. : dissimuler, détenir ou transmettre une chose en sachant qu’elle provient d’un crime ou d’un délit — ou bénéficier, en connaissance de cause, du produit de cette infraction. Le piège principal est le blanchiment : lui vise la justification mensongère de l’origine des biens, alors que le receleur, lui, détient la chose d’origine frauduleuse en le sachant.',
  },
  {
    id: 'opj-s-010',
    question:
      'Les violences volontaires ayant entraîné une incapacité totale de travail (ITT) supérieure à huit jours relèvent typiquement :',
    options: [
      'Des contraventions de 4e classe',
      'Des délits (articulation selon nature et circonstances)',
      "Des contraventions, quel que soit le nombre de jours d'ITT constatés",
      'Des crimes, dès lors que l’ITT constatée dépasse huit jours',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    article: 'Art. 222-11 C. pén.',
    explication:
      "Des violences volontaires ayant entraîné une ITT supérieure à huit jours constituent un délit (art. 222-11 C. pén.) ; en deçà de ce seuil, sans circonstance aggravante, il s'agit d'une contravention.",
  },
  {
    id: 'opj-s-011',
    question:
      'Un passant voit une personne en train de se noyer. Il peut alerter les secours sans aucun danger pour lui, mais il s’éloigne sans rien faire. La non-assistance à personne en péril (art. 223-6 al. 2 C.P.) est constituée, car il s’agit :',
    options: [
      'D’une abstention alors même que l’action présentait un risque grave pour soi ou pour les tiers',
      'D’une abstention alors qu’il y avait possibilité d’agir sans risque disproportionné',
      'D’une abstention alors qu’il existait un contrat préalable entre l’auteur et la victime en péril',
      'D’une abstention alors que l’auteur avait lui-même provoqué le péril auquel la victime était exposée',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    article: 'Art. 223-6 C. pén.',
    explication:
      'L’article 223-6 al. 2 C.P. punit l’abstention volontaire de porter assistance à une personne en péril alors que tu pouvais agir, personnellement ou en provoquant un secours, sans risque pour toi ou pour les tiers. Le piège de l’abstention malgré un risque grave est l’inverse du texte : s’il y avait un risque grave pour toi, l’infraction n’est pas constituée.',
  },
  {
    id: 'opj-s-012',
    question: 'L’outrage à personne dépositaire de l’autorité publique (schéma type) vise :',
    options: [
      "Uniquement les magistrats de l'ordre judiciaire en exercice",
      'Des propos ou écrits non publics portant atteinte à la dignité liée à la fonction',
      'Des propos ou écrits rendus publics portant atteinte à la dignité liée à la fonction',
      'Uniquement lors d’une manifestation interdite',
    ],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    article: 'Art. 433-5 C. pén.',
    explication:
      "L'outrage (art. 433-5 C. pén.) vise les paroles, gestes, menaces, écrits ou images non rendus publics, adressés à une personne dépositaire de l'autorité publique dans l'exercice ou à l'occasion de ses fonctions et de nature à porter atteinte à sa dignité ou au respect dû à sa fonction.",
  },
  {
    id: 'opj-s-013',
    question: 'La rébellion se caractérise par :',
    options: [
      "Un simple refus d'obtempérer, sans violence ni voie de fait",
      'Une résistance par violence à une personne agissant pour l’exécution des lois',
      'Un refus de se soumettre à un éthylotest sans violence',
      'Une résistance passive, sans violence, à une personne agissant pour l’exécution des lois',
    ],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    article: 'Art. 433-6 C. pén.',
    explication:
      "La rébellion (art. 433-6 C. pén.) est le fait d'opposer une résistance violente à une personne dépositaire de l'autorité publique agissant pour l'exécution des lois, des ordres de l'autorité publique ou des décisions de justice.",
  },
  {
    id: 'opj-s-014',
    question: 'L’usage illicite de stupéfiants est prévu au :',
    options: [
      'Le code du travail',
      'Code de la santé publique',
      'Code de procédure pénale',
      'Le code pénal (art. 222-37)',
    ],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    explication:
      "L'usage illicite de stupéfiants est réprimé par l'article L. 3421-1 du code de la santé publique, et non par le code pénal, qui sanctionne le trafic.",
  },
  {
    id: 'opj-s-015',
    question:
      'Un individu est interpellé alors qu’il transporte, pour le compte d’un réseau de revente, une importante quantité de résine de cannabis. Le trafic de stupéfiants sanctionne en général :',
    options: [
      'La simple consommation personnelle de substances classées comme stupéfiants par la loi en vigueur',
      'L’importation, l’exportation, le transport, la production ou la cession de substances classées',
      'La détention d’une faible quantité destinée exclusivement à la consommation personnelle de l’usager',
      'La prescription, par un médecin, de substances classées délivrées dans un cadre strictement thérapeutique',
    ],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    article: 'Art. 222-34 à 222-39 C. pén.',
    explication:
      'Tu retiens le trafic de stupéfiants (art. 222-34 à 222-39 C.P.) : production, fabrication, importation, exportation, transport, détention, offre et cession de substances classées. Le piège principal est la détention d’une faible quantité pour un usage exclusivement personnel : elle relève de l’usage, pas du trafic, qui suppose une logique de circulation ou de revente.',
  },
  {
    id: 'opj-s-016',
    question:
      'Au volant, un conducteur accroche un cycliste, constate les dégâts, puis repart aussitôt sans s’arrêter pour ne pas être identifié. Le délit de fuite est-il constitué ?',
    options: [
      'Non : il suppose un accident ayant causé des blessures graves ou la mort de la victime',
      'Oui : tout accident suffit, dès lors qu’il a cherché à échapper à sa responsabilité en ne s’arrêtant pas',
      'Non : il suppose uniquement des dommages matériels, à l’exclusion de tout accident corporel',
      'Non : il suppose un refus de présenter ses papiers lors d’un contrôle routier après l’accident',
    ],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication:
      'Le délit de fuite (art. L. 231-1 du code de la route) suppose un accident, quelle que soit sa gravité, et la volonté de ne pas s’arrêter pour échapper à sa responsabilité pénale ou civile : les dégâts, même légers, suffisent donc ici. Le piège principal limite le délit aux accidents graves : aucun seuil de gravité n’est exigé par le texte.',
  },
  {
    id: 'opj-s-017',
    question: 'La conduite sous l’empire d’un état alcoolique (seuil délictuel courant) repose sur :',
    options: [
      'Un taux d’alcoolémie dans le sang ≥ 0,50 g/L (repère du seuil contraventionnel du code de la route)',
      'Un taux d’alcoolémie dans le sang ≥ 0,80 g/L (repère classique du code de la route)',
      'Un taux d’alcoolémie dans le sang ≥ 1,20 g/L, seuil à partir duquel l’ivresse est dite manifeste',
      'Une alcoolémie positive quelconque, dès lors qu’elle s’accompagne de signes extérieurs d’ivresse',
    ],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication:
      'Le seuil délictuel est de 0,80 g/L dans le sang (0,40 mg/L dans l’air expiré, art. L. 234-1 du code de la route). Le piège du 0,50 g/L est faux : c’est le seuil de l’infraction contraventionnelle, pas celui du délit.',
  },
  {
    id: 'opj-s-018',
    question:
      'En enquête préliminaire, une perquisition au domicile d’une personne non mise en examen suppose en principe :',
    options: [
      'La seule autorisation du procureur de la République, sans assentiment de l’occupant des lieux',
      'L’assentiment exprès de l’occupant ou, à défaut, l’autorisation du juge des libertés et de la détention',
      'L’autorisation du juge d’instruction, seul compétent pour ordonner une perquisition domiciliaire',
      'L’assentiment du maire de la commune, en sa qualité d’officier de police judiciaire du lieu',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    synthese: SYNTHESE_PERQUISITIONS,
    article: 'Art. 76 C.P.P.',
    explication:
      'En enquête préliminaire, la perquisition au domicile requiert l’assentiment exprès de l’occupant ; à défaut, elle ne peut avoir lieu que sur autorisation écrite et motivée du juge des libertés et de la détention, dans les cas prévus par l’art. 76 al. 4 C.P.P. Le piège principal est l’autorisation du seul procureur : elle ne suffit pas en préliminaire — c’est en flagrance que la perquisition peut se passer d’assentiment, et le juge d’instruction n’intervient, lui, que dans le cadre d’une information judiciaire.',
  },
  {
    id: 'opj-s-019',
    question: 'Les nullités d’intérêt privé en instruction doivent souvent être soulevées :',
    options: [
      'À tout moment jusqu’au jugement définitif, sans aucune condition de délai',
      'Dans le délai fixé par le code (forclusion possible pour certaines nullités)',
      'Uniquement avant l’ouverture de l’information, dès la première comparution',
      'Seulement après l’ordonnance de renvoi, devant la juridiction de jugement',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 173-1 C.P.P.',
    explication:
      'En instruction, les requêtes en nullité d’intérêt privé sont enfermées dans des délais de forclusion (art. 173-1 C.P.P.) : passé ce délai, tu ne peux plus invoquer l’irrégularité des actes antérieurs. Le piège principal est l’absence de délai : croire que la nullité peut être soulevée à tout moment jusqu’au jugement, alors que la forclusion éteint justement cette possibilité.',
  },
  {
    id: 'opj-s-020',
    question: 'La prescription de l’action publique pour un délit est en principe de :',
    options: ['1 an', '3 ans', '6 ans', '20 ans'],
    correctIndex: 2,
    theme: 9,
    domaine: 'DPG',
    synthese: SYNTHESE_PRESCRIPTIONS,
    article: 'Art. 8 C.P.P.',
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
    synthese: SYNTHESE_TENTATIVE,
    article: 'Art. 121-5 C. pén.',
    explication:
      "Selon l'article 121-5 C. pén., la tentative est toujours punissable pour les crimes, punissable pour les délits seulement si la loi le prévoit expressément, et jamais pour les contraventions.",
  },
  {
    id: 'opj-s-022',
    question: 'Le concours idéal d’infractions (schéma classique) correspond à :',
    options: [
      'Plusieurs faits distincts commis successivement par le même auteur',
      'Un acte matériel unique réalisant plusieurs infractions',
      'Un même acte donnant lieu à plusieurs déclarations de culpabilité',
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
      "L'indemnisation de la victime par l'auteur des faits poursuivis",
      'La répression de l’infraction au nom de la société',
      'L’exercice des poursuites au seul profit de la partie civile',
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
    question:
      'Tu disposes de raisons plausibles de soupçonner qu’un homme a commis un vol puni d’emprisonnement, et son audition sous contrainte est l’unique moyen de faire avancer l’enquête. Peux-tu le placer en garde à vue ?',
    options: [
      'Non : le placement en garde à vue exige toujours l’autorisation préalable du juge des libertés et de la détention',
      'Oui : en tant qu’OPJ habilité, tu peux décider le placement, sous le contrôle du procureur de la République',
      'Non : le placement en garde à vue ne peut être décidé que par le juge d’instruction saisi des faits',
      'Oui, mais seulement après l’accord écrit préalable du procureur de la République sur le placement',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    article: 'Art. 62-2 C.P.P.',
    explication:
      'L’OPJ habilité peut placer en garde à vue une personne contre laquelle il existe des raisons plausibles de soupçonner une infraction punie d’emprisonnement, si la mesure est l’unique moyen d’atteindre l’un des objectifs de l’art. 62-2 C.P.P. ; le procureur contrôle la mesure mais n’a pas à l’autoriser au préalable. Le piège principal est l’autorisation préalable du JLD : le JLD n’intervient que pour certaines prolongations dérogatoires, pas pour le placement initial, qui relève de l’OPJ (art. 63 C.P.P.).',
  },
  {
    id: 'opj-s-025',
    question:
      'Un individu modifie délibérément la date d’un certificat pour obtenir un avantage indu. Le faux et l’usage de faux supposent :',
    options: [
      'Une simple erreur matérielle commise de bonne foi dans un document',
      'Altérer frauduleusement la vérité dans un écrit ou support et éventuellement l’utiliser',
      'Altérer la vérité dans un écrit, sans intention frauduleuse mais avec un préjudice',
      'Modifier un écrit officiel, le seul support pouvant faire l’objet d’un faux',
    ],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    article: 'Art. 441-1 C. pén.',
    explication:
      'Le faux (art. 441-1 C. pén.) est l’altération frauduleuse de la vérité dans un écrit ou tout autre support d’expression de la pensée, de nature à causer un préjudice ; son usage est réprimé par l’article 441-2. Le piège principal est l’altération sans intention frauduleuse : sans l’intention de nuire ou de favoriser quelqu’un, il n’y a pas de faux, même si le document est inexact et cause un préjudice.',
  },
  {
    id: 'opj-s-026',
    question: 'L’association de malfaiteurs vise un groupement en vue de commettre des infractions punies d’au moins :',
    options: ['1 an de prison', '2 ans', '5 ans', '10 ans'],
    correctIndex: 2,
    theme: 6,
    domaine: 'DPS',
    article: 'Art. 450-1 C. pén.',
    explication:
      "L'association de malfaiteurs (art. 450-1 C. pén.) est le groupement formé ou l'entente établie en vue de préparer un ou plusieurs crimes ou délits punis d'au moins cinq ans d'emprisonnement.",
  },
  {
    id: 'opj-s-027',
    question: 'Le mandat de dépôt (art. 122 al. 8 C.P.P.) est décerné par :',
    options: [
      'Par le procureur de la République, dès la découverte de la personne recherchée en fuite',
      'Le juge des libertés et de la détention, en exécution de l’ordonnance de placement en détention provisoire (art. 145)',
      'Le juge d’instruction, qui le décerne lui-même',
      'Le président de la chambre de l’instruction, en exécution de l’ordonnance de placement en détention provisoire rendue par le juge d’instruction',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    synthese: SYNTHESE_MANDATS,
    explication:
      'Art. 122 al. 8 et 135 C.P.P. : le mandat de dépôt est l’ordre du JLD au chef d’établissement pénitentiaire ; le JI demande le placement, il ne décerne pas le mandat.',
  },
  {
    id: 'opj-s-028',
    question: 'La légitime défense (schéma) suppose notamment :',
    options: [
      'Une provocation volontaire de l’agression',
      'Une riposte nécessaire, simultanée ou immédiate, proportionnée à l’agression',
      "L'absence de tout moyen de fuite offert à la personne agressée",
      'Une riposte différée, exercée après la fin de l’agression pour sanctionner son auteur',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 122-5 C. pén.',
    explication:
      "La légitime défense (art. 122-5 C. pén.) suppose une agression injustifiée, actuelle ou imminente, et une riposte simultanée, nécessaire et proportionnée à la gravité de l'atteinte.",
  },
  {
    id: 'opj-s-029',
    question:
      'Un mineur en danger doit recevoir des soins auxquels il s’oppose. Qui est en principe associé à la décision ?',
    options: [
      'Le représentant légal seul, sans qu’aucune autorité puisse intervenir en cas de danger pour le mineur',
      'Le représentant légal et, selon les cas, l’autorité judiciaire ou administrative compétente',
      'L’autorité judiciaire ou administrative compétente seule, à l’exclusion de tout rôle du représentant légal',
      'Le chef de l’établissement scolaire du mineur, avec l’accord du directeur de l’établissement de santé',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      'Pour un mineur, l’hospitalisation et les soins relèvent en principe des titulaires de l’autorité parentale ; en cas de danger ou de désaccord, l’autorité judiciaire compétente, notamment le juge des enfants, peut être saisie pour décider des mesures de protection. Le piège du représentant légal seul est faux : en cas de danger, une autorité peut intervenir.',
  },
  {
    id: 'opj-s-030',
    question: 'Le recours à un interprète en audition doit être mentionné au procès-verbal lorsque :',
    options: [
      'La personne parle français couramment',
      'La personne ne comprend pas suffisamment la langue utilisée',
      "Uniquement lorsque l'audition se déroule devant la cour d'assises",
      'La personne est étrangère, même si elle maîtrise parfaitement le français',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "Si la personne entendue ne comprend pas suffisamment le français, elle a droit à l'assistance d'un interprète, et cette assistance ainsi que l'identité de l'interprète sont mentionnées au procès-verbal.",
  },
  {
    id: 'opj-s-031',
    question:
      'Un individu casse volontairement la vitrine d’un commerce, sans rien emporter. Ces faits relèvent typiquement :',
    options: [
      'D’un vol aggravé par effraction, la vitrine ayant été brisée pour pénétrer',
      'Des infractions contre les biens du code pénal (selon les circonstances)',
      'D’un abus de confiance, le bien ayant été détérioré après sa remise volontaire',
      'D’une escroquerie, le commerçant ayant été trompé sur l’état de son bien',
    ],
    correctIndex: 1,
    theme: 2,
    domaine: 'DPS',
    article: 'Art. 322-1 C. pén.',
    explication:
      'La destruction, la dégradation ou la détérioration volontaire d’un bien appartenant à autrui est réprimée par l’article 322-1 C. pén., la gravité variant selon le dommage et les circonstances. Le piège principal est le vol avec effraction : il suppose une soustraction frauduleuse ; ici, rien n’a été emporté, tu restes donc sur la dégradation volontaire.',
  },
  {
    id: 'opj-s-032',
    question:
      'Un individu promet de l’argent à un témoin pour qu’il déclare ne rien avoir vu lors de son audition. Quelle qualification ces faits peuvent-ils recevoir ?',
    options: [
      'Le faux témoignage, car l’auteur a lui-même déposé de façon mensongère sous serment',
      'La subornation de témoin, car il a déterminé un témoin à s’abstenir de déposer',
      'L’entrave à l’exercice de la justice, car il a fait obstacle au déroulement de l’enquête',
      'La non-dénonciation de crime, car il s’est abstenu de révéler les faits à la justice',
    ],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    article: 'Art. 434-15 C. pén.',
    explication:
      'C’est la subornation de témoin (art. 434-15 du code pénal) : user de promesses ou de pressions pour déterminer un témoin à faire une fausse déposition ou à s’abstenir de déposer. Le piège principal, le faux témoignage, suppose que l’auteur ait lui-même déposé mensongèrement sous serment : ici, il ne dépose pas, il pousse un autre à se taire.',
  },
  {
    id: 'opj-s-033',
    question: 'Le principe du contradictoire en matière pénale impose que les parties puissent :',
    options: [
      'Prendre connaissance des pièces du dossier seulement après le prononcé de la décision définitive',
      'Prendre connaissance des moyens et pièces essentielles selon les garanties du procès équitable',
      'Discuter les pièces de l’adversaire seulement par écrit, sans jamais pouvoir les contester à l’audience',
      'Renoncer à l’assistance d’un avocat en échange d’un accès complet et anticipé au dossier d’enquête',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      'Tu retiens le principe du contradictoire, composante du procès équitable (article préliminaire C.P.P.) : chaque partie doit connaître les pièces et les moyens de l’autre et pouvoir les discuter avant la décision. Le piège principal est la première option : un accès seulement après la décision définitive rendrait toute discussion inutile, c’est exactement l’inverse du contradictoire.',
  },
  {
    id: 'opj-s-034',
    question:
      'Lors d’une interpellation, un individu détient des sachets de stupéfiants conditionnés pour la revente, une balance de précision et une somme en espèces. Qu’est-ce qui fait basculer les faits de l’usage vers le trafic ?',
    options: [
      'La quantité importante de produit détenue, à elle seule, sans aucun autre indice de revente',
      'L’existence d’un comportement de cession, de transport ou de détention manifestement autre qu’exclusivement personnel',
      'La consommation du produit en présence de tiers, même sans cession ni revente à leur profit',
      'La détention du produit en vue d’une consommation personnelle étalée sur une longue période',
    ],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    article: 'Art. 222-37 C. pén.',
    explication:
      'L’usage vise la consommation personnelle (art. L. 3421-1 du code de la santé publique) ; dès qu’il y a cession, offre, transport ou détention en vue d’un trafic, tu bascules dans les infractions des art. 222-37 et suivants du code pénal. Le piège principal est la quantité seule : elle est un indice parmi d’autres, mais ce sont les éléments de revente — conditionnement, balance, espèces — qui caractérisent ici le trafic.',
  },
  {
    id: 'opj-s-035',
    question:
      'Le mis en cause et le témoin donnent deux versions contradictoires des faits. L’enquêteur organise une confrontation (principe) pour :',
    options: [
      'Recueillir séparément leurs dépositions, sans jamais les entendre en présence l’un de l’autre',
      'Mettre face à face des personnes dont les dépositions doivent être comparées',
      'Comparer les déclarations recueillies avec les conclusions de l’expertise ordonnée par le magistrat',
      'Présenter au seul témoin les pièces saisies, afin qu’il confirme les déclarations du mis en cause',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      'La confrontation met face à face des personnes dont les déclarations divergent ou doivent être comparées, afin de faire préciser ou contester leurs dépositions ; elle est relatée par procès-verbal. Le piège de la comparaison avec l’expertise est faux : confronter des personnes entre elles n’a rien à voir avec une expertise, qui est l’avis d’un technicien sur une question technique.',
  },
];
