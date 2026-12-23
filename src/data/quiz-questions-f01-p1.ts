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
      'La gravité des blessures infligées à la victime',
      'La préméditation de l’acte homicide',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    article: 'Art. 221-6 C. pén.',
    explication:
      "Le meurtre suppose l'animus necandi : la volonté de donner la mort. Sans intention homicide, on bascule dans l'homicide involontaire (art. 221-6 C.P.), même si les coups étaient graves.",
  },
  {
    id: 'f01p1-03',
    question: 'Le meurtre commis avec préméditation (art. 221-3 C.P.) constitue :',
    options: [
      'Un meurtre simple (art. 221-1) dont la peine est seulement majorée par la préméditation',
      'La qualification du meurtre aggravé par la préméditation, punie de la réclusion à perpétuité',
      'Un meurtre aggravé (art. 221-4) au même titre que le meurtre commis sur un mineur de quinze ans',
      'Une tentative de meurtre dès lors que le dessein de tuer a été formé avant le passage à l’acte',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      'L’art. 221-3 fait du meurtre avec préméditation une qualification distincte, l’assassinat, punie de la réclusion criminelle à perpétuité, alors que le meurtre simple (art. 221-1) est puni de 30 ans. Le piège principal est l’art. 221-4 : il aggrave lui aussi le meurtre, mais pour d’autres circonstances (victime mineure de quinze ans, personne vulnérable, dépositaire de l’autorité publique…), pas pour la préméditation, qui relève du seul art. 221-3 (la préméditation elle-même est définie à l’art. 132-72).',
  },
  {
    id: 'f01p1-04',
    question: 'L’empoisonnement (art. 221-5 C.P.) est une infraction :',
    options: [
      'Matérielle (la mort de la victime est nécessaire)',
      'Formelle (consommée dès l’administration de la substance mortelle)',
      'D’habitude (une répétition des administrations est nécessaire)',
      'Continue (elle se prolonge tant que la substance continue d’agir)',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      'Tu dois retenir que l’empoisonnement est une infraction formelle : elle est consommée dès l’administration d’une substance de nature à entraîner la mort, avec l’intention de tuer, même si la victime survit. Le piège principal est l’infraction matérielle : pour un meurtre, la mort est nécessaire, mais pas pour l’empoisonnement, où le résultat n’a pas à se produire.',
  },
  {
    id: 'f01p1-05',
    question: "L'homicide involontaire (221-6) suppose :",
    options: [
      'Une intention homicide éventuelle',
      'Une faute + mort + causalité certaine, sans intention de donner la mort',
      "Un simple accident mortel, même sans aucune faute de l'auteur des faits",
      'Une faute + mort + causalité certaine, avec intention de donner la mort',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    article: 'Art. 221-6 C. pén.',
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
      "Le seuil qui change tout : ITT pénale supérieure à 8 jours = délit de l'art. 222-11 C.P. À 8 jours ou moins, on retombe sur la contravention (R.625-1 ; sans ITT, R.624-1) sauf circonstance aggravante (222-13).",
  },
  {
    id: 'f01p1-08',
    question: 'Violences volontaires sans ITT ou avec ITT ≤ 8 jours : quelle est la bonne échelle, sans circonstance aggravante ?',
    options: [
      'Contravention de 5e classe dans les deux cas (art. R.625-1)',
      'Sans ITT : 4e classe (R.624-1) ; ITT ≤ 8 jours : 5e classe (R.625-1)',
      'Délit dans les deux cas (art. 222-13), même sans circonstance aggravante',
      'Contravention de 4e classe dans les deux cas (art. R.624-1)',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    article: 'Art. 222-13 et 222-14 C. pén.',
    explication:
      "Hors circonstances aggravantes (art. 222-13 et 222-14 C.P.) : sans ITT, contravention de 4e classe (art. R.624-1 C.P.) ; avec une ITT de 8 jours au plus, contravention de 5e classe (art. R.625-1 C.P.). C'est la circonstance aggravante de l'art. 222-13 qui fait basculer ces violences en délit (3 ans / 45 000 €).",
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
    explication: 'Le viol (art. 222-23 du code pénal) suppose un acte de pénétration sexuelle ou un acte bucco-génital commis sur autrui par violence, contrainte, menace ou surprise. Piège : sans pénétration ni acte bucco-génital, on bascule vers l’agression sexuelle (art. 222-22 du code pénal), et la loi de 2025 a précisé le rôle du consentement dans la définition.',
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
    question:
      'Un individu expose ses parties sexuelles devant des passants dans un parc, sans aucun contact avec eux. L’exhibition sexuelle (art. 222-32 C.P.) est constituée parce que :',
    options: [
      'L’exposition de parties sexuelles est consentie par les personnes présentes, dans un lieu accessible au public',
      'L’exposition de parties sexuelles est imposée à la vue d’autrui, dans un lieu accessible au public',
      'L’exposition de parties sexuelles est imposée à la vue d’autrui, dans un lieu privé fermé à tout regard',
      'Un contact sexuel est imposé à la victime, sans exposition de parties sexuelles au regard d’autrui',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    article: 'Art. 222-32 C. pén.',
    explication:
      'Art. 222-32 C.P. : exposer ses parties sexuelles en l’imposant à la vue d’autrui, dans un lieu accessible aux regards du public. Aucun contact n’est requis. Le piège de l’exposition imposée dans un lieu privé fermé est faux : sans lieu accessible aux regards du public, l’infraction n’est pas constituée.',
  },
  {
    id: 'f01p1-12',
    question:
      'Interpellé alors qu’il tentait, par violence, d’imposer une pénétration sexuelle à sa victime, un individu est interrompu par des passants avant toute pénétration. Que peut-on retenir contre lui ?',
    options: [
      'Aucune infraction sexuelle : sans pénétration, le viol n’est ni commis ni tenté',
      'Une tentative de viol : la tentative de crime est punissable dès le commencement d’exécution',
      'Une agression sexuelle simple, la tentative de viol n’étant pas prévue par la loi',
      'Une tentative de viol seulement si des circonstances aggravantes sont établies',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    article: 'Art. 121-5 C. pén.',
    explication:
      'Le viol est un crime, et la tentative de crime est toujours punissable dès le commencement d’exécution (art. 121-5 C.P.) : ici, l’acte tendait directement à la pénétration et n’a été interrompu que par l’intervention des passants. Le piège principal est l’agression sexuelle : elle suppose un acte sexuel sans pénétration ; quand l’acte entrepris vise la pénétration elle-même, c’est la tentative de viol qui est caractérisée, sans qu’il soit besoin d’attendre la consommation ni de circonstances aggravantes.',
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
    question: 'L’administration de substances nuisibles (222-15) se distingue de l’empoisonnement par :',
    options: [
      'La gravité du résultat atteint (mort pour l’une, atteinte à la santé pour l’autre)',
      'La nature de la substance (nuisible vs de nature à entraîner la mort)',
      'La voie d’administration utilisée (ingestion pour l’une, injection pour l’autre)',
      'La quantité de substance administrée (forte pour l’une, réduite pour l’autre)',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    article: 'Art. 222-15 C. pén.',
    explication:
      'Tout se joue sur la substance : nuisible pour la santé, c’est l’art. 222-15 C.P. ; de nature à entraîner la mort et administrée avec l’intention de tuer, c’est l’empoisonnement (art. 221-5 C.P.). Le piège principal est le résultat : l’administration de substances nuisibles peut elle aussi entraîner une ITT, une mutilation, voire la mort, avec des peines qui suivent le résultat — ce n’est donc pas le critère qui distingue les deux infractions.',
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
      "La durée d'hospitalisation de la victime, mesurée en jours pleins",
      'La douleur ressentie par la victime, évaluée selon son seul ressenti',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "L'ITT pénale mesure la gêne notable dans les actes de la vie courante (se laver, s'habiller, se déplacer…), appréciée par un médecin. Elle ne se confond ni avec l'arrêt de travail ni avec l'ITT civile.",
  },
  {
    id: 'f01p1-20',
    question:
      'Un salarié multiplie, depuis plusieurs semaines, les remarques à connotation sexuelle envers une collègue, qui s’en dit humiliée. Ces faits peuvent constituer un harcèlement sexuel (art. 222-33 C.P.) parce qu’il s’agit de :',
    options: [
      'Des propos répétés, sans connotation sexuelle, qui dégradent les conditions de travail de la victime',
      'Des propos ou comportements à connotation sexuelle répétés, ou d’une pression grave pour obtenir un acte sexuel',
      'Un acte sexuel imposé par surprise à la victime, sans propos ni comportement préalable répété',
      'L’exhibition d’une partie sexuelle du corps, imposée à la vue de la victime dans un lieu public',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    article: 'Art. 222-33 C. pén.',
    explication:
      'Tu retiens le harcèlement sexuel de l’art. 222-33 C.P. : des propos ou comportements à connotation sexuelle répétés qui portent atteinte à la dignité ou créent une situation intimidante, hostile ou offensante — ou, même en un acte unique, une pression grave pour obtenir un acte de nature sexuelle. Le piège principal est la première option : des propos répétés sans connotation sexuelle qui dégradent les conditions de travail relèvent du harcèlement moral, pas du harcèlement sexuel.',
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
    question:
      'Un homme est interpellé de nuit près d’un commissariat : caché, armé, il guettait un policier désigné qu’il voulait agresser, mais aucune violence n’a encore été commise. L’embuscade (art. 222-15-1 C. pén.) est-elle constituée ?',
    options: [
      'Non : elle suppose que les violences projetées soient ensuite effectivement commises par leur auteur',
      'Oui : attendre une victime désignée dans le but caractérisé de commettre des violences avec arme suffit',
      'Non : elle suppose en plus que les violences commises aient entraîné une ITT supérieure à huit jours',
      'Non : elle ne vise que les particuliers, à l’exclusion des policiers, gendarmes et sapeurs-pompiers',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      'L’embuscade est une infraction d’obstacle : l’attente d’une victime désignée, dans le but caractérisé de commettre des violences avec arme, suffit, même si les violences n’ont jamais lieu. Le piège principal affirme l’inverse : exiger des violences effectives, c’est confondre l’embuscade avec l’infraction de violences qu’elle vise précisément à prévenir.',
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
      "Violences sur un policier (ou autre membre des forces de sécurité intérieure) en fonction, qualité connue, même sans ITT ou avec ITT ≤ 8 jours : délit spécial de l'art. 222-14-5 C.P., et non la simple contravention (R.624-1 sans ITT, R.625-1 si ITT ≤ 8 jours).",
  },
  {
    id: 'f01p1-34',
    question: 'La diffusion des images de violences (222-33-3 al. 2) est :',
    options: [
      'Confondue avec l’enregistrement',
      'Une infraction autonome, distincte de l’enregistrement',
      'Une simple contravention, sans emprisonnement encouru',
      'Punissable uniquement si l’auteur a aussi filmé les violences',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    article: 'Art. 222-33-3 C. pén.',
    explication:
      "Filmer et diffuser, ce sont deux infractions distinctes : l'enregistrement relève de l'art. 222-33-3 al. 1 C.P., la diffusion de l'al. 2. Celui qui partage la vidéo engage sa propre responsabilité, même s'il n'a pas filmé.",
  },
  {
    id: 'f01p1-35',
    question:
      'Sans aucun contact physique, un individu braque une arme factice sur une passante qui, vivement impressionnée, s’évanouit et se voit prescrire une incapacité totale de travail. Des violences peuvent-elles être retenues ?',
    options: [
      'Non : sans atteinte physique portée à la victime, aucune violence ne peut être retenue',
      'Oui : un acte qui impressionne vivement la victime peut constituer des violences, même sans atteinte physique',
      'Oui, mais seulement si l’incapacité totale de travail constatée est supérieure à huit jours',
      'Oui, mais seulement si l’arme utilisée contre la victime est une arme réelle et chargée',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      'Oui : la Cour de cassation admet que des violences peuvent résulter d’un acte de nature à impressionner vivement la victime et à lui causer un choc émotif, sans atteinte physique (Cass. crim., 18 mars 2008). Le piège principal est le seuil de huit jours d’ITT : il module la qualification et la peine des violences, il ne conditionne pas leur existence — des violences sans ITT ou avec une ITT inférieure ou égale à huit jours restent punissables.',
  },
];
