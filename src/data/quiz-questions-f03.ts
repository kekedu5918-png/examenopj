import { type QuizQuestion } from '@/data/types';

export const quizQuestionsF03: QuizQuestion[] = [
  {
    id: 'f03-q01',
    question: 'Le taux délictuel de conduite sous état alcoolique est atteint à partir de :',
    options: [
      '0,25 mg/l air / 0,50 g/l sang',
      '0,40 mg/l air / 0,80 g/l sang',
      '0,50 mg/l air / 1 g/l sang',
      '0,80 mg/l air / 1,60 g/l sang',
    ],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication: 'Art. L. 234-1 / I et V C.R. : seuil délictuel 0,40 mg/l air expiré ou 0,80 g/l de sang.',
    hardcoreAliases: [
      '0,40 mg/l et 0,80 g/l',
      '0.40 mg l air 0.80 g l sang',
      '0,40 mg/l air 0,80 g/l sang',
      'l.234-1 seuil délictuel',
    ],
  },
  {
    id: 'f03-q02',
    question: "L'état d'ivresse manifeste se distingue de la CEA notamment par :",
    options: [
      "La nécessité d'un taux d'alcoolémie au moins égal au seuil délictuel",
      'L’appréciation par signes extérieurs, sans seuil chiffré obligatoire',
      'Le fait qu’il ne soit punissable que pour les conducteurs de VTM',
      'L’appréciation par un taux mesuré obligatoirement à l’éthylomètre',
    ],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication:
      "L'ivresse manifeste (art. L. 234-1 / II et V C.R.) se constate aux signes extérieurs : élocution, équilibre, coordination, comportement. Aucun seuil chiffré n'est exigé, contrairement à la conduite sous l'empire d'un état alcoolique, qui repose sur le taux.",
  },
  {
    id: 'f03-q03',
    question: 'La conduite après usage de stupéfiants est prévue par :',
    options: ['L.234-1 C.R.', 'L.235-1 C.R.', '222-37 C.P.', 'L.3421-1 C.S.P.'],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication:
      "La conduite après usage de stupéfiants est prévue par l'art. L.235-1 C.R. : l'usage doit être établi par analyse sanguine ou salivaire. L'alcool au volant, lui, relève de l'art. L.234-1.",
  },
  {
    id: 'f03-q04',
    question: 'Le délit de fuite est principalement incriminé par :',
    options: ['223-6 C.P.', '434-10 C.P.', 'L.231-3 C.R.', '441-1 C.P.'],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication: '434-10 C.P. (complété par L.231-1 C.R.).',
    hardcoreAliases: ['434-10', 'art 434-10', 'article 434-10 code pénal', '434-10 cp délit de fuite'],
  },
  {
    id: 'f03-q05',
    question: "Le refus d'obtempérer (simple) relève de :",
    options: ['L.233-2 C.R.', 'L.233-1 C.R.', 'L.234-8 C.R.', 'L.236-1 C.R.'],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication:
      "Refus d'obtempérer simple : art. L.233-1 C.R. — ne pas s'arrêter malgré la sommation d'un agent habilité et identifiable. L'art. L.233-2 vise, lui, le refus des vérifications (permis, assurance…).",
  },
  {
    id: 'f03-q06',
    question: 'Le refus de se soumettre aux vérifications pour stupéfiants est prévu par :',
    options: ['L.233-1 C.R.', 'L.234-8 C.R.', 'L.235-3 C.R.', 'L.233-2 C.R.'],
    correctIndex: 2,
    theme: 3,
    domaine: 'DPS',
    explication: 'L.234-8 (alcool), L.235-3 (stupéfiants).',
  },
  {
    id: 'f03-q07',
    question: 'Le défaut de permis de conduire est réprimé par :',
    options: ['L.221-1 C.R.', 'L.221-2 C.R.', 'L.324-2 C.R.', 'L.413-1 C.R.'],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication:
      "Le défaut de permis de conduire est réprimé par l'art. L.221-2 C.R. : conduire sans le permis de la catégorie, ou malgré annulation, invalidation, suspension ou rétention. L'art. L.221-1 pose seulement l'obligation d'être titulaire du titre.",
  },
  {
    id: 'f03-q08',
    question: 'Le défaut d’assurance obligatoire est visé par :',
    options: ['L. 317-2 / I C.R.', 'L.324-2 C.R.', 'L.236-1 C.R.', '222-52 C.P.'],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication:
      "Circuler sans assurance obligatoire de responsabilité civile : art. L.324-2 C.R. C'est le défaut de couverture du véhicule mis en circulation qui est sanctionné.",
  },
  {
    id: 'f03-q09',
    question: 'L’incitation ou la promotion de rodéos motorisés est prévue par :',
    options: ['L.236-1 C.R.', 'L.236-2 C.R.', 'L.236-3 C.R.', 'L.233-1-1 C.R.'],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication:
      "Inciter, organiser ou promouvoir un rodéo motorisé (réseaux sociaux, appels à rassemblement…) : art. L.236-2 C.R. Le rodéo lui-même, côté conducteur, relève de l'art. L.236-1.",
  },
  {
    id: 'f03-q10',
    question:
      'Le grand excès de vitesse (dépassement d’au moins 50 km/h de la vitesse maximale autorisée) ne constitue un délit que :',
    options: [
      'Dès la première commission, quel que soit le délai écoulé depuis un éventuel précédent excès',
      'En état de récidive, la première commission relevant de la contravention de 5e classe',
      'Si le dépassement atteint au moins 70 km/h dès la première commission',
      'Lorsque le conducteur a déjà perdu des points sur son permis à cette occasion',
    ],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication:
      'Art. L. 413-1 C.R. : l’excès d’au moins 50 km/h est une contravention de 5e classe (art. R. 413-14-1 / I C.R.) qui devient un délit lorsqu’elle est commise en état de récidive (art. 132-11 C.P., délai porté à 3 ans). Peine du délit : 3 mois d’emprisonnement et 3 750 € d’amende.',
  },
  {
    id: 'f03-q11',
    question:
      'Un conducteur, interpellé avant de prendre le volant, reconnaît qu’il s’apprêtait à conduire avec un taux d’alcool délictuel. La tentative de conduite sous l’empire d’un état alcoolique est-elle punissable ?',
    options: [
      'Oui, car la tentative d’un délit est toujours punissable comme le délit lui-même',
      'Oui, mais seulement lorsque le conducteur se trouve en état de récidive légale',
      'Non, car aucun texte ne prévoit la tentative pour cette infraction routière',
      'Non, car les infractions routières ne peuvent jamais faire l’objet d’une tentative',
    ],
    correctIndex: 2,
    theme: 3,
    domaine: 'DPS',
    explication:
      'La tentative d’un délit n’est punissable que si un texte spécial le prévoit. Pour la conduite sous l’empire d’un état alcoolique, aucun texte ne la prévoit : soit le conducteur conduit avec le taux délictuel et l’infraction est constituée, soit elle ne l’est pas. Le piège de la dernière option est son motif : ce n’est pas une immunité générale des infractions routières, mais l’absence de texte prévoyant la tentative pour celle-ci.',
  },
  {
    id: 'f03-q12',
    question:
      'Après un accident, le passager incite le conducteur à quitter immédiatement les lieux et lui indique comment éviter les contrôles. La complicité est-elle punissable pour le délit de fuite ?',
    options: [
      'Non, car une aide apportée au conducteur ne peut jamais constituer une complicité punissable du délit',
      'Oui, car la provocation ou les instructions données sciemment au conducteur peuvent constituer une complicité',
      'Non, car la complicité n’est punissable que pour les crimes, jamais pour un délit comme le délit de fuite',
      'Oui, mais uniquement si l’accident a causé la mort d’une personne ou des blessures très graves à autrui',
    ],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    article: 'Art. 121-6 et 121-7 C. pén.',
    explication:
      'Tu réponds oui : le délit de fuite est un délit, et la complicité par aide ou assistance, provocation ou instructions (art. 121-6 et 121-7 C.P.) y est punissable — ici, inciter le conducteur à partir et lui donner des instructions pour échapper à sa responsabilité. Le piège principal est l’idée que la complicité ne viserait que les crimes : elle est punissable pour les délits, c’est pour les contraventions qu’elle est en principe exclue.',
  },
  {
    id: 'f03-q13',
    question: 'Les délits de plaques (autre véhicule, fausses plaques…) sont visés notamment par :',
    options: [
      'L.310-1 à L.310-3 C.R.',
      'L. 317-2 / I, L. 317-3 / I, L. 317-4 / I et L. 317-4-1 / I C.R.',
      'R.317 C.R.',
      '221-18 C.P.',
    ],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication:
      "Les délits de plaques forment une série dans le code de la route : art. L.317-2, L.317-3, L.317-4 et L.317-4-1 C.R. (fausses plaques, plaques d'un autre véhicule, usage en vue de poursuites contre un tiers…).",
  },
  {
    id: 'f03-q14',
    question: 'Le refus d’obtempérer aggravé (mise en danger d’autrui) est prévu par :',
    options: ['L.233-1 C.R. uniquement', 'L.233-1-1 C.R.', 'L.235-1 C.R.', '433-6 C.P.'],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication:
      "Refus d'obtempérer avec mise en danger d'autrui (risque de mort ou de blessures graves pour les autres usagers) : forme aggravée de l'art. L.233-1-1 C.R. Sans mise en danger, on reste sur le refus simple de l'art. L.233-1.",
  },
  {
    id: 'f03-q15',
    question: 'Le rodéo motorisé (conduite répétant des manœuvres dangereuses) est défini à :',
    options: ['L.235-3 C.R.', 'L.236-1 C.R.', 'L.236-2 C.R.', '434-10 C.P.'],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication:
      "Le rodéo motorisé est défini à l'art. L.236-1 C.R. : répéter de façon intentionnelle des manœuvres constituant des violations d'obligations particulières de sécurité ou de prudence du code de la route, exposant à un danger pour la sécurité des usagers ou troublant la tranquillité publique ; peine simple : 1 an d'emprisonnement et 15 000 € d'amende.",
  },
  {
    id: 'f03-q16',
    question: 'L’homicide routier est prévu par :',
    options: ['221-16 C.P.', '221-18 C.P.', '223-1 C.P.', 'L.231-1 C.R.'],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication: 'Art. 221-18 C.P. (loi n° 2025-622).',
  },
];
