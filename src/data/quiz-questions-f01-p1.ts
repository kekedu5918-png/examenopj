import type { QuizQuestion } from '@/data/types';

export const quizQuestionsF01P1: QuizQuestion[] = [
  {
    id: 'f01p1-01',
    question: 'Le meurtre est prévu par quel article du Code pénal ?',
    options: ['Art. 221-3 C.P.', 'Art. 221-1 C.P.', 'Art. 222-7 C.P.', 'Art. 221-6 C.P.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      'Art. 221-1 : donner volontairement la mort à autrui. Qualification : crime — réclusion criminelle à 30 ans.',
    hardcoreAliases: ['221-1', '221-1 cp', 'article 221-1 du code pénal', 'code pénal 221-1'],
  },
  {
    id: 'f01p1-02',
    question: "Quel élément moral distingue le meurtre de l'homicide involontaire ?",
    options: [
      'La qualité de la victime',
      "L'intention homicide (animus necandi)",
      'Oui (violences physiques ou psychiques)',
      'Une infraction autonome, distincte de l’enregistrement',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Le meurtre suppose l'animus necandi : la volonté de donner la mort. Sans intention homicide, on bascule dans l'homicide involontaire (art. 221-6 C.P.), même si les coups étaient graves.",
  },
  {
    id: 'f01p1-03',
    question: 'Le meurtre avec préméditation (art. 221-3 C.P.) est en droit pénal français :',
    options: [
      'Une infraction totalement distincte du meurtre (221-1), sans lien',
      'La qualification du meurtre aggravé par la préméditation',
      'Une contravention aggravée',
      'Un délit de provocation uniquement',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      'Art. 221-3 : réclusion criminelle à perpétuité ; qualification distincte du meurtre simple avec circonstances de préméditation.',
  },
  {
    id: 'f01p1-04',
    question: "L'empoisonnement (art. 221-5 C.P.) est une infraction :",
    options: [
      'Matérielle (mort nécessaire)',
      'Formelle (consommée dès administration de la substance mortelle)',
      'Une contravention de 5ᵉ classe (R.625-1) ou un délit (222-13 avec CA)',
      'La nature de la substance (nuisible vs de nature à entraîner la mort)',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      'Élément moral : connaissance de la nature mortelle ET intention de donner la mort (Cass. crim. 18 juin 2003).',
  },
  {
    id: 'f01p1-05',
    question: "L'homicide involontaire (221-6) suppose :",
    options: [
      'Une intention homicide éventuelle',
      'Une faute + mort + causalité certaine, sans intention de donner la mort',
      'Une contravention de 5ᵉ classe (R.625-1) ou un délit (222-13 avec CA)',
      'La nature de la substance (nuisible vs de nature à entraîner la mort)',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Art. 221-6 C.P. : une faute d'imprudence ou de négligence, un décès et un lien de causalité certain, le tout sans intention de tuer. Pas de faute, pas d'infraction : le simple accident ne suffit pas.",
  },
  {
    id: 'f01p1-06',
    question: 'Les violences ayant entraîné la mort sans intention de la donner relèvent de :',
    options: ['Art. 221-1 C.P.', 'Art. 222-7 C.P.', 'Art. 222-9 C.P.', 'Art. 223-1 C.P.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication: 'Infraction praeterintentionnelle : crime — 15 ans de réclusion.',
  },
  {
    id: 'f01p1-07',
    question: 'Les violences avec ITT pénale supérieure à 8 jours sont réprimées par :',
    options: ['Art. 222-13 C.P.', 'Art. 222-11 C.P.', 'Art. R.625-1 C.P.', 'Art. 222-7 C.P.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    hardcoreAliases: ['222-11', 'article 222-11', '222-11 cp', 'art. 222-11 c.p.'],
    explication:
      "Le seuil qui change tout : ITT pénale supérieure à 8 jours = délit de l'art. 222-11 C.P. À 8 jours ou moins, on retombe sur la contravention (R.625-1) sauf circonstance aggravante (222-13).",
  },
  {
    id: 'f01p1-08',
    question: 'Sans circonstances aggravantes, violences avec ITT ≤ 8 jours ou sans ITT peuvent constituer :',
    options: [
      'La nature de la substance (nuisible vs de nature à entraîner la mort)',
      'Une contravention de 5ᵉ classe (R.625-1) ou un délit (222-13 avec CA)',
      'Un délit systématiquement',
      'Une faute + mort + causalité certaine, sans intention de donner la mort',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Sans circonstance aggravante, des violences avec ITT ≤ 8 jours ou sans ITT relèvent de la contravention de 5e classe (art. R.625-1 C.P.). C'est la circonstance aggravante qui les fait basculer en délit (art. 222-13 C.P.).",
  },
  {
    id: 'f01p1-09',
    question: 'Le viol suppose notamment :',
    options: [
      "L'exposition de parties sexuelles imposée à la vue d'autrui, lieu accessible au public",
      'Un acte de pénétration sexuelle ou acte bucco-génital par violence, contrainte, menace ou surprise',
      "Une révélation d'informations privées",
      'Des propos ou comportements à connotation sexuelle répétés, ou une pression grave',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication: 'Arts. 222-23 et 222-23-1 — la loi de 2025 précise le rôle du consentement.',
  },
  {
    id: 'f01p1-10',
    question: "L'agression sexuelle (autre que le viol) est réprimée notamment par :",
    options: ['Art. 222-23 C.P.', 'Art. 222-27 C.P.', 'Art. 222-32 C.P.', 'Art. 225-1 C.P.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "L'agression sexuelle autre que le viol est réprimée par l'art. 222-27 C.P. (définition à l'art. 222-22) : acte de nature sexuelle imposé par violence, contrainte, menace ou surprise, mais sans pénétration — sinon, c'est le viol (222-23).",
  },
  {
    id: 'f01p1-11',
    question: "L'exhibition sexuelle (222-32) exige notamment :",
    options: [
      'Des propos ou comportements à connotation sexuelle répétés, ou une pression grave',
      "L'exposition de parties sexuelles imposée à la vue d'autrui, lieu accessible au public",
      'Une relation de travail',
      'Une abstention alors qu’il y avait possibilité d’agir sans risque disproportionné',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Art. 222-32 C.P. : exposer ses parties sexuelles en l'imposant à la vue d'autrui, dans un lieu accessible aux regards du public. Aucun contact ni pénétration requis : c'est le regard forcé qui consomme l'infraction.",
  },
  {
    id: 'f01p1-12',
    question: 'La tentative est-elle punissable pour le viol ?',
    options: ['Non', 'Oui (art. 121-5 C.P.)', 'Uniquement avec circonstances aggravantes', 'Jamais en droit pénal'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Oui : le viol est un crime, et la tentative de crime est toujours punissable dès le commencement d'exécution (art. 121-5 C.P.). Pas besoin d'attendre la pénétration pour poursuivre.",
  },
  {
    id: 'f01p1-13',
    question:
      'Les menaces de commettre un crime ou délit contre les personnes, matérialisées, sans condition, relèvent de :',
    options: ['Art. 222-18 al. 1 C.P.', 'Art. 222-17 al. 1 C.P.', 'Art. 222-17 al. 2 C.P.', 'Art. 222-32 C.P.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Menace matérialisée (écrit, image, objet…) de commettre un crime ou un délit contre les personnes, sans condition : art. 222-17 al. 1 C.P. Avec une condition (« si tu ne… »), on passe à l'art. 222-18.",
  },
  {
    id: 'f01p1-14',
    question: 'Les menaces de mort matérialisées sans condition sont prévues par :',
    options: ['Art. 222-17 al. 1', 'Art. 222-17 al. 2', 'Art. 222-18 al. 2', 'Art. 223-1'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Même logique, un cran au-dessus : la menace de mort matérialisée et sans condition relève de l'art. 222-17 al. 2 C.P. L'alinéa 1 vise les autres crimes et délits contre les personnes.",
  },
  {
    id: 'f01p1-15',
    question: 'Les menaces de mort avec condition (chantage) sont principalement réprimées par :',
    options: ['Art. 222-17 al. 2', 'Art. 222-18 al. 2', 'Art. 222-18 al. 1', 'Art. 221-5'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication: 'Art. 222-18 al. 2 : jusqu’à 5 ans et 75 000 €.',
  },
  {
    id: 'f01p1-16',
    question: "L'administration de substances nuisibles (222-15) se distingue de l'empoisonnement par :",
    options: [
      "L'absence d'intention",
      'La nature de la substance (nuisible vs de nature à entraîner la mort)',
      'Une contravention de 5ᵉ classe (R.625-1) ou un délit (222-13 avec CA)',
      'Une faute + mort + causalité certaine, sans intention de donner la mort',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Tout se joue sur la substance : nuisible pour la santé = art. 222-15 C.P. ; de nature à entraîner la mort, administrée avec l'intention de tuer = empoisonnement (art. 221-5 C.P.).",
  },
  {
    id: 'f01p1-17',
    question: 'Les blessures involontaires avec ITT supérieure à 3 mois relèvent de :',
    options: ['R.625-2', 'Art. 222-19 C.P.', 'Art. 222-20 C.P.', 'Art. 221-6 uniquement'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Blessures involontaires avec ITT supérieure à 3 mois : délit de l'art. 222-19 C.P. En dessous du seuil, on est en principe sur la contravention R.625-2, sauf violation manifestement délibérée (222-20).",
  },
  {
    id: 'f01p1-18',
    question: 'Les violences habituelles sur conjoint, concubin ou partenaire de Pacs sont prévues par :',
    options: ['Art. 222-11', 'Art. 222-14 al. 6', 'Art. 222-7', 'Art. 222-32'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Les violences habituelles au sein du couple (conjoint, concubin, partenaire de Pacs, y compris « ex ») sont définies à l'art. 222-14 al. 6 C.P., la répression variant selon le résultat (al. 2 à 5). Le mot-clé : l'habitude, la répétition.",
  },
  {
    id: 'f01p1-19',
    question: "L'ITT pénale diffère de l'ITT civile notamment car elle mesure :",
    options: [
      'Uniquement les jours de travail perdus',
      'La gêne notable dans les actes de la vie courante, appréciée par un médecin',
      "Même si les violences ne sont pas ensuite commises (infraction d'obstacle)",
      'Une faute + mort + causalité certaine, sans intention de donner la mort',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "L'ITT pénale mesure la gêne notable dans les actes de la vie courante (se laver, s'habiller, se déplacer…), appréciée par un médecin. Elle ne se confond ni avec l'arrêt de travail ni avec l'ITT civile.",
  },
  {
    id: 'f01p1-20',
    question: 'Le harcèlement sexuel (222-33) peut résulter notamment de :',
    options: [
      'Une abstention alors qu’il y avait possibilité d’agir sans risque disproportionné',
      'Des propos ou comportements à connotation sexuelle répétés, ou une pression grave',
      "L'exposition de parties sexuelles imposée à la vue d'autrui, lieu accessible au public",
      'Un défaut de permis de conduire',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      'Art. 222-33 C.P. : propos ou comportements à connotation sexuelle répétés qui portent atteinte à la dignité ou créent une situation intimidante, hostile ou offensante — ou, même en un acte unique, une pression grave pour obtenir un acte de nature sexuelle.',
  },
  {
    id: 'f01p1-21',
    question: "L'homicide routier est principalement prévu par :",
    options: ['Art. 221-6 C.P.', 'Art. 221-18 C.P.', 'Art. 222-7 C.P.', 'Art. L.234-1 C.R.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      'Loi n° 2025-622 du 09/07/2025 — distinct de l’homicide involontaire classique (221-6) sans circonstance de violence routière.',
  },
  {
    id: 'f01p1-22',
    question: 'Les blessures routières graves (ITT > 3 mois, conducteur VTM) relèvent de :',
    options: ['Art. 222-19 C.P. uniquement', 'Art. 221-19 C.P.', 'Art. 434-10 C.P.', 'Art. 222-24-1 C.P.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Blessures routières graves : conducteur de VTM, ITT supérieure à 3 mois et au moins une circonstance de violence routière (alcool, stupéfiants, grand excès de vitesse…) = art. 221-19 C.P. Sans cette circonstance, le conducteur resterait sur l'art. 222-19-1.",
  },
  {
    id: 'f01p1-23',
    question: 'Les tortures et actes de barbarie sont définis par :',
    options: ['Art. 222-7 C.P.', 'Art. 222-1 C.P.', 'Art. 223-1 C.P.', 'Art. 221-5 C.P.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      'Les tortures et actes de barbarie ouvrent la section des violences : art. 222-1 C.P. Il faut la volonté de causer une souffrance aiguë, au-delà de simples violences.',
  },
  {
    id: 'f01p1-24',
    question: 'Les violences habituelles sur mineur de 15 ans ou personne vulnérable :',
    options: ['Art. 222-14-3 C.P.', 'Art. 222-14 C.P.', 'Art. 227-3 C.P.', 'Art. 222-11 C.P.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Violences habituelles sur mineur de 15 ans ou personne particulièrement vulnérable : art. 222-14 C.P., avec une répression graduée selon le résultat (ITT, mutilation, mort). L'habitude et la qualité de la victime font la qualification.",
  },
  {
    id: 'f01p1-25',
    question: 'La participation à un groupement violent est réprimée par :',
    options: ['Art. 222-14-1 C.P.', 'Art. 222-14-2 C.P.', 'Art. 450-1 C.P.', 'Art. 222-16 C.P.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication: "Infraction d'obstacle : les violences n'ont pas besoin d'être commises.",
  },
  {
    id: 'f01p1-26',
    question: "L'embuscade (222-15-1) est constituée :",
    options: [
      'La gêne notable dans les actes de la vie courante, appréciée par un médecin',
      "Même si les violences ne sont pas ensuite commises (infraction d'obstacle)",
      'Une faute + mort + causalité certaine, sans intention de donner la mort',
      'Uniquement avec ITT supérieure à 8 jours',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "L'embuscade (art. 222-15-1 C.P.) est une infraction d'obstacle : attendre une victime désignée (policier, gendarme, pompier…) dans le but caractérisé de commettre des violences avec arme suffit, même si les violences n'ont pas lieu.",
  },
  {
    id: 'f01p1-27',
    question: 'Le viol commis par un majeur sur un mineur de 15 ans est prévu par :',
    options: ['Art. 222-23 seul', 'Art. 222-23-1 C.P.', 'Art. 222-29-2 C.P.', 'Art. 227-22 C.P.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Viol commis par un majeur sur un mineur de 15 ans : art. 222-23-1 C.P., sans qu'il soit besoin de prouver violence, contrainte, menace ou surprise (sous réserve de l'écart d'âge d'au moins cinq ans).",
  },
  {
    id: 'f01p1-28',
    question: 'Le viol incestueux sur mineur relève de :',
    options: ['Art. 222-23-1 C.P.', 'Art. 222-23-2 C.P.', 'Art. 222-29-3 C.P.', 'Art. 222-22 C.P.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Le viol incestueux sur mineur relève de l'art. 222-23-2 C.P. : il combine la minorité de la victime, un lien de parenté (direct ou indirect) et une autorité de droit ou de fait de l'auteur.",
  },
  {
    id: 'f01p1-29',
    question: "L'administration de substance en vue de viol ou d'agression sexuelle (à l'insu) :",
    options: ['Art. 222-15 C.P.', 'Art. 222-30-1 C.P.', 'Art. 221-5 C.P.', 'Art. 222-33 C.P.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication: "Infraction autonome, même si le viol ou l'agression ne sont pas commis.",
  },
  {
    id: 'f01p1-30',
    question: "L'enregistrement d'images de violences (happy slapping) est prévu par :",
    options: ['Art. 222-32 C.P.', 'Art. 222-33-3 C.P.', 'Art. 227-23 C.P.', 'Art. 434-40 C.P.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Enregistrer sciemment des images de violences (happy slapping), c'est l'art. 222-33-3 C.P. : le filmeur est poursuivi comme complice des violences filmées.",
  },
  {
    id: 'f01p1-31',
    question:
      'Les atteintes involontaires par conducteur de VTM (ITT ≤ 3 mois) SANS circonstance de violence routière relèvent de :',
    options: ['Art. 221-20 C.P.', 'Art. 222-20-1 C.P.', 'Art. R.625-2 C.P. uniquement', 'Art. 221-18 C.P.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Art. 222-20-1 C.P. : atteintes involontaires à l'intégrité par conducteur de véhicule terrestre à moteur, ITT ≤ 3 mois, sans circonstance de violence routière — délit puni de 2 ans et 30 000 €.",
  },
  {
    id: 'f01p1-32',
    question: 'Les agressions sexuelles sur personne vulnérable (avec VCMS, sans pénétration) :',
    options: ['Art. 222-27 C.P. seul', 'Art. 222-29 C.P.', 'Art. 222-32 C.P.', 'Art. 225-1 C.P.'],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Agression sexuelle (sans pénétration) imposée par violence, contrainte, menace ou surprise à une personne particulièrement vulnérable : art. 222-29 C.P., forme aggravée de l'art. 222-27.",
  },
  {
    id: 'f01p1-33',
    question:
      'Les violences sur un policier en fonction, sans ITT ou ITT ≤ 8 jours, avec qualité connue, relèvent notamment de :',
    options: [
      'R.625-1 C.P. dans tous les cas',
      'Art. 222-14-5 C.P.',
      'Art. 222-13 uniquement',
      'Contravention de 1re classe',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Violences sur un policier (ou autre membre des forces de sécurité intérieure) en fonction, qualité connue, même sans ITT ou avec ITT ≤ 8 jours : délit spécial de l'art. 222-14-5 C.P., et non la simple contravention R.625-1.",
  },
  {
    id: 'f01p1-34',
    question: 'La diffusion des images de violences (222-33-3 al. 2) est :',
    options: [
      'Confondue avec l’enregistrement',
      'Une infraction autonome, distincte de l’enregistrement',
      'Des délits (articulation selon nature et circonstances)',
      'La qualification du meurtre aggravé par la préméditation',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Filmer et diffuser, ce sont deux infractions distinctes : l'enregistrement relève de l'art. 222-33-3 al. 1 C.P., la diffusion de l'al. 2. Celui qui partage la vidéo engage sa propre responsabilité, même s'il n'a pas filmé.",
  },
  {
    id: 'f01p1-35',
    question:
      'Sans atteinte physique, le délit de violences peut exister par acte impressionnant vivement la victime (choc émotif) :',
    options: [
      "L'intention homicide (animus necandi)",
      'Oui (violences physiques ou psychiques)',
      'Uniquement si ITT > 8 jours',
      'Une infraction autonome, distincte de l’enregistrement',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication: 'Cass. crim., 18 mars 2008.',
  },
];
