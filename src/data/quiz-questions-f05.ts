import { type QuizQuestion } from '@/data/types';

export const quizQuestionsF05: QuizQuestion[] = [
  {
    id: 'f05-q01',
    question: "L'usage illicite de stupéfiants est prévu par :",
    options: ['L.3421-4 C.S.P.', 'L.3421-1 C.S.P.', 'L.5132-7 C.S.P.', 'L.235-1 C.R.'],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    explication:
      "L'usage illicite de stupéfiants relève du code de la santé publique : art. L.3421-1 C.S.P. Le code pénal, lui, réprime le trafic (art. 222-34 et suivants).",
  },
  {
    id: 'f05-q02',
    question: 'La provocation à l’usage ou au trafic (y compris présentation favorable) relève de :',
    options: ['227-18 C.P.', 'L.3421-4 C.S.P.', 'L.3421-1 C.S.P.', 'L.5132-7 C.S.P.'],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    explication:
      "Provoquer à l'usage ou au trafic de stupéfiants, ou présenter ces infractions sous un jour favorable, même sans remise de produit : art. L.3421-4 C.S.P.",
  },
  {
    id: 'f05-q03',
    question: 'Faciliter sciemment l’usage illicite (ex. prêt de lieu de consommation) est notamment défini à :',
    options: ['222-37 al.2 C.P.', 'L.3421-1 C.S.P.', '222-39 C.P.', '227-18 C.P.'],
    correctIndex: 0,
    theme: 5,
    domaine: 'DPS',
    explication: 'usage et trafic de stupéfiants : facilitation d’usage — *222-37 al. 2 C.P.*',
  },
  {
    id: 'f05-q04',
    question: 'La cession à une personne déterminée en vue de sa consommation personnelle relève plutôt de :',
    options: ['222-37 al.1 C.P.', '222-39 al.1 C.P.', '222-34 C.P.', 'L.3421-4 C.S.P.'],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    explication:
      "Céder des stupéfiants à une personne déterminée pour sa consommation personnelle, c'est l'art. 222-39 al. 1 C.P. : la « petite » cession orientée consommation, distincte du trafic général de l'art. 222-37.",
  },
  {
    id: 'f05-q05',
    question: 'Le transport ou la détention illicites « généralistes » de stupéfiants sont à :',
    options: ['222-36 C.P.', '222-37 al.1 C.P.', '222-39 C.P.', 'L.3421-1 C.S.P.'],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    explication:
      "Transport, détention, offre, cession, acquisition ou emploi illicites de stupéfiants : c'est le texte « fourre-tout » du trafic, l'art. 222-37 al. 1 C.P.",
  },
  {
    id: 'f05-q06',
    question: 'L’offre ou la cession en vue de la consommation personnelle du destinataire est :',
    options: ['222-34 C.P.', '222-39 al.1 C.P.', '222-35 C.P.', '227-22 C.P.'],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    explication:
      "Offre ou cession en vue de la consommation personnelle du destinataire : art. 222-39 al. 1 C.P. Le critère, c'est la destination du produit — la consommation personnelle de celui qui le reçoit.",
  },
  {
    id: 'f05-q07',
    question: 'La production ou fabrication illicite de stupéfiants est punie par :',
    options: ['222-33 C.P.', '222-35 al.1 C.P.', '222-41 C.P.', 'L.5132-7 C.S.P.'],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    explication:
      "Produire ou fabriquer illicitement des stupéfiants : art. 222-35 al. 1 C.P. On est en amont de la chaîne, avant l'importation (222-36) et la distribution (222-37).",
  },
  {
    id: 'f05-q08',
    question: 'L’importation ou exportation illicite relève de :',
    options: ['222-37 C.P.', '222-36 al.1 C.P.', '222-38 C.P.', '222-39 C.P.'],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    explication:
      "Importer ou exporter illicitement des stupéfiants, c'est-à-dire leur faire franchir la frontière : art. 222-36 al. 1 C.P.",
  },
  {
    id: 'f05-q09',
    question: 'Le blanchiment du produit du trafic est défini à :',
    options: ['222-34 C.P.', '222-38 al.1 C.P.', '324-1 C.P.', '441-1 C.P.'],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    explication:
      "Le blanchiment du produit du trafic de stupéfiants a son texte spécial : art. 222-38 al. 1 C.P. (faciliter la justification mensongère de l'origine des biens, ou concourir à leur placement, dissimulation ou conversion), distinct du blanchiment général de l'art. 324-1.",
  },
  {
    id: 'f05-q10',
    question: 'La tentative est-elle, en principe, punissable pour 222-37 al.1 C.P. ?',
    options: [
      'Non, aucun texte ne le prévoit ici',
      'Oui, selon le seul article 121-5 C.P.',
      'Oui, textes spéciaux (222-40)',
      'Uniquement pour les mineurs',
    ],
    correctIndex: 2,
    theme: 5,
    domaine: 'DPS',
    article: 'Art. 222-40 C. pén.',
    explication:
      "Oui : un texte spécial, l'art. 222-40 C.P., rend la tentative punissable pour les délits de trafic, dont l'art. 222-37 al. 1. Sans ce texte, la tentative de délit ne serait pas punissable.",
  },
  {
    id: 'f05-q11',
    question: 'La notion juridique de stupéfiant renvoie notamment aux listes arrêtées sous :',
    options: ['L.5132-7 C.S.P.', 'L.3421-1 C.S.P.', 'L.3421-4 C.S.P.', '515-9 C.civ.'],
    correctIndex: 0,
    theme: 5,
    domaine: 'DPS',
    explication:
      "Est un stupéfiant la substance ou plante classée comme telle par arrêté pris en application de l'art. L.5132-7 C.S.P. : c'est la liste officielle qui fait foi, pas l'effet ressenti.",
  },
  {
    id: 'f05-q12',
    question:
      'Un individu dirige et organise un groupement structuré qui se livre à un trafic de stupéfiants. Quelle peine encourt-il pour ce seul rôle (art. 222-34 C.P.) ?',
    options: [
      '10 ans d’emprisonnement et 7 500 000 € d’amende',
      'La réclusion criminelle à perpétuité',
      '30 ans de réclusion criminelle',
      '20 ans de réclusion criminelle',
    ],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    article: 'Art. 222-34 C. pén.',
    explication:
      'Diriger ou organiser un groupement ayant pour objet le trafic de stupéfiants est un crime (art. 222-34 C.P.), puni de la réclusion criminelle à perpétuité : c’est le sommet de l’échelle du trafic. Le piège des 10 ans et 7 500 000 € est faux : c’est la peine du trafic lui-même (art. 222-37 C.P.), pas celle de sa direction ou de son organisation.',
  },
  {
    id: 'f05-q13',
    question: 'L’article 222-39 C.P. vise principalement :',
    options: [
      'La direction d’un groupement formé en vue du trafic de stupéfiants',
      'Les cessions ou offres à une personne en vue de sa consommation personnelle',
      'Le trafic de stupéfiants : transport, détention, offre ou cession illicites',
      'L’usage simple de stupéfiants, réprimé par le code de la santé publique',
    ],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    article: 'Art. 222-39 C. pén.',
    explication:
      'L’art. 222-39 al. 1 C.P. vise l’offre ou la cession de stupéfiants à une personne déterminée en vue de sa consommation personnelle — le deal de proximité, puni de 5 ans d’emprisonnement et 75 000 € d’amende. Le piège principal est le trafic général de l’art. 222-37 (transport, détention, offre, cession illicites) : ce qui distingue le 222-39, c’est la destination du produit, la consommation personnelle du destinataire ; la direction d’un groupement relève, elle, de l’art. 222-34, et l’usage simple du code de la santé publique.',
  },
  {
    id: 'f05-q14',
    question: 'Les infractions 222-34 à 222-40 relèvent notamment de la procédure :',
    options: ['CP / PI', '706-73 CPP (criminalité organisée)', '495-4 CPP', '806-0-16 CPP'],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    explication: 'Référence habituelle : liste 706-73 CPP (criminalité organisée).',
  },
  {
    id: 'f05-q15',
    question: 'Faciliter l’usage illicite (ordonnances de complaisance, etc.) peut relever de :',
    options: ['222-37 al.2 C.P.', '222-35 C.P.', 'L.3421-1 C.S.P.', '227-3 C.P.'],
    correctIndex: 0,
    theme: 5,
    domaine: 'DPS',
    explication:
      "Faciliter l'usage illicite de stupéfiants (ordonnances de complaisance, fourniture de moyens…) relève de l'art. 222-37 al. 2 C.P., pendant « aide à l'usage » du trafic de l'alinéa 1.",
  },
  {
    id: 'f05-q16',
    question: 'La complicité sur les infractions de trafic est régie par :',
    options: ['121-6 et 121-7 C.P.', '122-5 C.P.', '113-1 C.P.', '132-71 C.P.'],
    correctIndex: 0,
    theme: 5,
    domaine: 'DPS',
    explication:
      'Pas de régime spécial : la complicité des infractions de trafic obéit au droit commun des art. 121-6 et 121-7 C.P. (aide ou assistance, provocation, instructions).',
  },
  {
    id: 'f05-q17',
    question: 'La direction ou l’organisation d’un trafic de stupéfiants est un :',
    options: [
      'Un délit : le transport, la détention, l’offre ou la cession illicites de stupéfiants',
      'Un crime (art. 222-34 C.P.)',
      'Un délit : la cession ou l’offre en vue d’une consommation personnelle',
      'Un délit : l’usage illicite de stupéfiants',
    ],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    article: 'Art. 222-34 C. pén.',
    explication:
      'Art. 222-34 C.P. : diriger ou organiser un groupement ayant pour objet un trafic de stupéfiants est un crime, puni de la réclusion criminelle à perpétuité et d’une amende. Le piège principal est l’art. 222-37 : il réprime le transport, la détention, l’offre ou la cession illicites, qui restent des délits — c’est la direction ou l’organisation du groupement qui fait basculer dans le criminel.',
  },
  {
    id: 'f05-q18',
    question: 'L’article 222-34 C.P. se distingue notamment de l’association de malfaiteurs (450-1) car :',
    options: [
      '222-34 suppose le trafic déjà commis par le groupement',
      '222-34 ne sanctionne que l’usage personnel',
      'L’association suppose toujours un crime puni de 10 ans',
      'Les deux infractions ont le même champ identique',
    ],
    correctIndex: 0,
    theme: 5,
    domaine: 'DPS',
    explication:
      'L’association peut exister avant réalisation du trafic ; 222-34 vise la direction d’un groupement dont l’objet est le trafic effectif.',
  },
  {
    id: 'f05-q19',
    question: 'L’importation ou l’exportation illicite de stupéfiants relève de :',
    options: ['222-37 al.1 C.P. uniquement', '222-36 al.1 C.P.', 'L.3421-1 C.S.P. seulement', '441-1 C.P.'],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    explication:
      '222-36 al.1 C.P. : importation ; exportation plus rare. Transport/détention entre personnes : 222-37.',
  },
];
