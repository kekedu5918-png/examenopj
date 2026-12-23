import { type QuizQuestion } from '@/data/types';

export const quizQuestionsF06: QuizQuestion[] = [
  {
    id: 'f06-q01',
    question: 'L’abandon de famille suppose un défaut de paiement supérieur à :',
    options: ['1 mois', '2 mois', '3 mois', '6 mois'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    article: 'Art. 227-3 C. pén.',
    explication: 'L’abandon de famille (art. 227-3 du code pénal) suppose le défaut de paiement, pendant plus de deux mois, d’une pension, contribution ou prestation due en vertu d’une décision de justice ou d’une convention homologuée. Piège : le délai court au-delà de deux mois sans paiement intégral, et l’auteur doit avoir connaissance de son obligation — ce n’est pas un simple retard de quelques semaines.',
  },
  {
    id: 'f06-q02',
    question: 'Le non-respect d’ordonnance de protection (JAF) est réprimé par :',
    options: ['227-2 C.P.', '227-4-2 C.P.', '515-11 C.civ.', '434-1 C.P.'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "Violer les obligations ou interdictions d'une ordonnance de protection rendue par le juge aux affaires familiales (ne pas approcher, quitter le domicile…) : art. 227-4-2 C.P.",
  },
  {
    id: 'f06-q03',
    question: 'Le défaut de notification de changement de domicile au créancier (515-13-1) est :',
    options: ['227-4-1 C.P.', '227-4-3 C.P.', '323-1 C.P.', '226-10 C.P.'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "Dans le cadre d'une ordonnance de protection, ne pas notifier son changement de domicile au créancier de la pension : art. 227-4-3 C.P., voisin immédiat du non-respect de l'ordonnance elle-même (227-4-2).",
  },
  {
    id: 'f06-q04',
    question: 'La non-représentation d’enfant mineur est à :',
    options: ['227-4 C.P.', '227-5 C.P.', '227-7 C.P.', '371-1 C.civ.'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "Refuser de représenter un enfant mineur à la personne qui a le droit de le réclamer : art. 227-5 C.P. C'est le refus de remettre l'enfant, pas son enlèvement.",
  },
  {
    id: 'f06-q05',
    question: 'Le défaut de notification de transfert de domicile est prévu par :',
    options: ['227-5 C.P.', '227-6 C.P.', '227-8 C.P.', '373 C.civ.'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "Ne pas notifier, dans le délai d'un mois, le transfert de domicile de l'enfant aux personnes pouvant exercer un droit de visite ou d'hébergement : art. 227-6 C.P.",
  },
  {
    id: 'f06-q06',
    question: 'La soustraction d’enfant par ascendant est incriminée par :',
    options: ['227-6 C.P.', '227-7 C.P.', '227-9 C.P.', '223-5 C.P.'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "Soustraction d'enfant par un ascendant (parent, grand-parent…) des mains de ceux qui exercent l'autorité parentale ou auxquels l'enfant a été confié : art. 227-7 C.P.",
  },
  {
    id: 'f06-q07',
    question: 'La soustraction par non-ascendant sans fraude ni violence correspond à :',
    options: ['227-7 C.P.', '227-8 C.P.', '227-15 C.P.', '222-33 C.P.'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "Soustraction d'enfant par un non-ascendant, sans fraude ni violence : art. 227-8 C.P. La qualité de l'auteur change le texte : ascendant = 227-7, tiers = 227-8.",
  },
  {
    id: 'f06-q08',
    question: 'La privation d’aliments ou de soins à mineur de 15 ans est à :',
    options: ['223-3 C.P.', '227-15 C.P.', '227-22 C.P.', '222-39 C.P.'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "Priver un mineur de 15 ans d'aliments ou de soins au point de compromettre sa santé : art. 227-15 C.P. C'est la mise en péril de l'enfant par privation qui est sanctionnée.",
  },
  {
    id: 'f06-q09',
    question:
      'La soustraction d’un parent à ses obligations légales envers son enfant mineur (moins de 18 ans, sans motif légitime) est :',
    options: ['227-1 C.P.', '227-17 C.P.', '227-3 C.P.', '223-15 C.P.'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication: 'Art. 227-17 C.P. (soustraction aux obligations légales).',
  },
  {
    id: 'f06-q10',
    question: 'La corruption de mineur est prévue par :',
    options: ['227-20 C.P.', '227-22 C.P.', '227-25 C.P.', '222-39 C.P.'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "La corruption de mineur est prévue par l'art. 227-22 C.P. : favoriser la corruption d'un mineur ou assister sciemment à des réunions comportant des exhibitions ou relations sexuelles auxquelles un mineur participe ou assiste.",
  },
  {
    id: 'f06-q11',
    question: 'Les propositions sexuelles à un mineur de 15 ans par voie électronique relèvent de :',
    options: ['227-22-2 C.P.', '227-22-1 C.P.', '227-25 C.P.', '433-5 C.P.'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication: 'Article 227-22-1 C.P. (et non 227-22-2).',
  },
  {
    id: 'f06-q12',
    question: 'Les images pédopornographiques de mineurs sont principalement visées par :',
    options: ['227-21 C.P.', '227-23 C.P.', '441-7 C.P.', '324-2 C.R.'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "Images ou représentations à caractère pornographique de mineurs (captation, détention, diffusion, offre, consultation habituelle…) : le texte central est l'art. 227-23 C.P.",
  },
  {
    id: 'f06-q13',
    question: 'Les atteintes sexuelles sur mineur de 15 ans sans violence (cas visés) sont à :',
    options: ['227-22 C.P.', '227-25 C.P.', '227-27 C.P.', '435-1 C.P.'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "Atteinte sexuelle d'un majeur sur un mineur de 15 ans, sans violence, contrainte, menace ni surprise : art. 227-25 C.P. Avec violence, contrainte, menace ou surprise, on basculerait en agression sexuelle ou viol.",
  },
  {
    id: 'f06-q14',
    question: 'Les atteintes sexuelles sur mineur de 15 à 18 ans avec abus d’autorité sont :',
    options: ['227-25 uniquement', '227-27 C.P.', '227-19 C.P.', '435-12 C.P.'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "Atteinte sexuelle sur un mineur de plus de 15 ans commise par une personne abusant de l'autorité que lui confèrent ses fonctions : art. 227-27 C.P. L'abus d'autorité remplace ici le critère d'âge.",
  },
  {
    id: 'f06-q15',
    question: 'La diffusion de messages dangereux pour mineurs (violence, terrorisme, porno…) est :',
    options: ['227-24 C.P.', '227-28 C.P.', '433-10 C.P.', 'L.3421-4 C.P.'],
    correctIndex: 0,
    theme: 6,
    domaine: 'DPS',
    explication:
      "Fabriquer, transporter ou diffuser un message à caractère violent, terroriste, pornographique ou de nature à porter gravement atteinte à la dignité humaine, susceptible d'être vu par un mineur : art. 227-24 C.P.",
  },
  {
    id: 'f06-q16',
    question: 'La provocation à commettre des faits de 227-23 est à :',
    options: ['227-28-2 C.P.', '227-28-3 C.P.', '450-1 C.P.', '441-4 C.P.'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "Provoquer à commettre les faits d'images pédopornographiques de l'art. 227-23, c'est la provocation à la pédopornographie de l'art. 227-28-3 C.P.",
  },
  {
    id: 'f06-q17',
    question: 'La provocation directe d’un mineur à l’usage illicite de stupéfiants relève de :',
    options: ['L.3421-4 C.S.P.', '227-18 al.1 C.P.', '222-39 C.P.', '441-7 C.P.'],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication: 'atteintes aux mineurs et à la famille : *227-18 al. 1 C.P.*',
  },
  {
    id: 'f06-q18',
    question: 'La provocation directe du mineur au transport ou à la cession illicite de stupéfiants est :',
    options: ['227-18-1 al.1 C.P.', '222-36 C.P.', '227-19 C.P.', 'L.3421-1 C.S.P.'],
    correctIndex: 0,
    theme: 6,
    domaine: 'DPS',
    explication: 'atteintes aux mineurs et à la famille : *227-18-1 al. 1 C.P.*',
  },
  {
    id: 'f06-q19',
    question:
      'Deux textes punissent la provocation à l’usage de stupéfiants : l’art. L. 3421-4 du code de la santé publique et l’art. 227-18 du code pénal. Qu’exige ce dernier texte de plus ?',
    options: [
      'Une provocation générale, sans qu’il soit besoin de viser une personne déterminée ou déterminable',
      'Une présentation des stupéfiants sous un jour favorable, sans provocation à en consommer soi-même',
      'Une provocation directe, adressée à un mineur, à l’usage illicite de stupéfiants prohibés',
      'Une provocation directe, adressée à un mineur, mais commise uniquement par un écrit diffusé',
    ],
    correctIndex: 2,
    theme: 6,
    domaine: 'DPS',
    article: 'Art. 227-18 C. pén.',
    explication:
      'L’art. 227-18 du code pénal exige une provocation directe d’un mineur à l’usage illicite de stupéfiants ; l’art. L. 3421-4 du code de la santé publique vise, lui, la provocation en général et la présentation sous un jour favorable. Le piège principal reprend ce régime général : la cible mineure et le caractère direct de la provocation font toute la différence entre les deux textes.',
  },
];
