/**
 * Banque QCM — fichiers TS versionnés (voir `docs/CONTENT_SOURCES.md`).
 * Serveur uniquement : réponses et explications ne doivent jamais entrer
 * dans un bundle client ; la distribution passe par
 * `features/entrainement/server.ts` (DTO sans réponse, correction après
 * réponse). `server-only` fait échouer le build en cas d'import client.
 */
import { excludeCadreLegalQuizQuestions } from '@/data/quiz-exclude-cadre-legal';
import { quizQuestionsF01P1 } from '@/data/quiz-questions-f01-p1';
import { quizQuestionsF03 } from '@/data/quiz-questions-f03';
import { quizQuestionsF04 } from '@/data/quiz-questions-f04';
import { quizQuestionsF05 } from '@/data/quiz-questions-f05';
import { quizQuestionsF06 } from '@/data/quiz-questions-f06';
import { quizQuestionsF07 } from '@/data/quiz-questions-f07';
import { quizQuestionsFasciculesTheorie } from '@/data/quiz-questions-fascicules-theorie';
import { quizQuestionsOpjSupplement } from '@/data/quiz-questions-opj-supplement';
import { quizQuestionsRenfort } from '@/data/quiz-questions-renfort';
import { type QuizQuestion } from '@/data/types';

import 'server-only';

const quizQuestionsRaw: QuizQuestion[] = [
  ...quizQuestionsF01P1,

  ...quizQuestionsOpjSupplement,

  ...quizQuestionsFasciculesTheorie,
  ...quizQuestionsF03,
  ...quizQuestionsF04,
  ...quizQuestionsF05,
  ...quizQuestionsF06,
  ...quizQuestionsF07,
  {
    id: 'f09-01',
    question: 'La classification tripartite des infractions comprend :',
    options: [
      'L’article 121-7 du Code pénal',
      'Crimes, délits, contraventions',
      'Félonies, délits, infractions',
      'Article 122-5 du Code pénal',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 111-1 C. pén.',
    explication:
      'Art. 111-1 C. pén. : « les infractions pénales sont classées, suivant leur gravité, en crimes, délits et contraventions. »',
  },
  {
    id: 'f09-02',
    question: 'La tentative est prévue par quel article ?',
    options: ['Art. 121-4 CP', 'Art. 121-5 CP', 'Art. 121-6 CP', 'Art. 121-7 CP'],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "Art. 121-5 CP : constituée par un commencement d'exécution, suspendue ou manquant son effet par des circonstances indépendantes de la volonté de l'auteur.",
  },
  {
    id: 'f09-03',
    question: "La complicité est prévue par l'article 121-7 CP et réprimée par :",
    options: ['Art. 121-4 CP', 'Art. 121-5 CP', 'Art. 121-6 CP', 'Art. 121-8 CP'],
    correctIndex: 2,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 121-6 et 121-7 C. pén.',
    explication:
      "Art. 121-6 : « le complice de l'infraction est puni comme auteur ». Art. 121-7 : définition (aide ou assistance, instructions, provocation par dons/menaces, etc.).",
  },
  {
    id: 'f09-04',
    question: 'La tentative est punissable pour les contraventions :',
    options: ['Toujours', 'Si le texte le prévoit', 'Jamais', 'Uniquement en récidive'],
    correctIndex: 2,
    theme: 9,
    domaine: 'DPG',
    explication: 'Crimes : toujours. Délits : si le texte le prévoit. Contraventions : jamais.',
  },
  {
    id: 'f09-05',
    question: 'La légitime défense est prévue par :',
    options: ['Art. 122-4 CP', 'Art. 122-5 CP', 'Art. 122-7 CP', 'Art. 122-9 CP'],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 122-5 C. pén.',
    explication:
      "Art. 122-5 C. pén. — riposte nécessaire, simultanée et proportionnée à l'agression. Al. 2 : la défense des biens exclut l'homicide volontaire.",
  },
  {
    id: 'f09-06',
    question: "L'état de nécessité est prévu par :",
    options: ['Art. 122-4 CP', 'Art. 122-5 CP', 'Art. 122-7 CP', 'Art. 122-9 CP'],
    correctIndex: 2,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 122-7 C. pén.',
    explication:
      "L'état de nécessité est prévu par l'article 122-7 C. pén. : n'est pas pénalement responsable la personne qui accomplit un acte nécessaire à la sauvegarde d'elle-même, d'autrui ou d'un bien face à un danger actuel ou imminent, sauf disproportion.",
  },
  {
    id: 'f09-07',
    question: "La prescription de l'action publique pour un CRIME est de :",
    options: ['6 ans', '10 ans', '20 ans', '30 ans'],
    correctIndex: 2,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 7 C.P.P.',
    explication:
      "Art. 7 C.P.P. — 20 ans en principe ; 30 ans pour les crimes contre l'humanité, certains crimes de guerre, le trafic de stupéfiants en bande organisée ; imprescriptibilité pour les crimes contre l'humanité (art. 7 al. 2).",
  },
  {
    id: 'f09-08',
    question: "La prescription de l'action publique pour un DÉLIT est de :",
    options: ['1 an', '3 ans', '6 ans', '10 ans'],
    correctIndex: 2,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 8 C.P.P.',
    explication:
      "L'action publique se prescrit par six années révolues en matière de délit (art. 8 C.P.P.), à compter du jour où l'infraction a été commise, sous réserve des actes interruptifs.",
  },
  {
    id: 'f09-09',
    question: "La prescription de l'action publique pour une CONTRAVENTION est de :",
    options: ['6 mois', '1 an', '3 ans', '6 ans'],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 9 C.P.P.',
    explication: "L'action publique se prescrit par une année révolue en matière de contravention (art. 9 C.P.P.).",
  },
  {
    id: 'f09-10',
    question: "L'ordre de la loi et le commandement de l'autorité légitime sont prévus par :",
    options: ['Art. 122-4 CP', 'Art. 122-5 CP', 'Art. 122-7 CP', 'Art. 122-1 CP'],
    correctIndex: 0,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 122-4 C. pén.',
    explication:
      "Art. 122-4 C. pén. — l'acte est justifié si prescrit ou autorisé par la loi, ou commandé par l'autorité légitime, sauf ordre manifestement illégal.",
  },
  {
    id: 'f10-01',
    question: "La bande organisée est définie à l'article :",
    options: ['Art. 132-71 CP', 'Art. 132-72 CP', 'Art. 132-73 CP', 'Art. 132-75 CP'],
    correctIndex: 0,
    theme: 10,
    domaine: 'DPG',
    explication:
      "La bande organisée est définie par l'article 132-71 C. pén. comme tout groupement formé ou toute entente établie en vue de la préparation, caractérisée par un ou plusieurs faits matériels, d'une ou plusieurs infractions.",
  },
  {
    id: 'f10-02',
    question: "La préméditation est définie à l'article :",
    options: ['Art. 132-71 CP', 'Art. 132-72 CP', 'Art. 132-73 CP', 'Art. 132-74 CP'],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    explication:
      "La préméditation est définie par l'article 132-72 C. pén. comme le dessein formé avant l'action de commettre un crime ou un délit déterminé.",
  },
  {
    id: 'f10-03',
    question: "L'effraction est définie à l'article :",
    options: ['Art. 132-72 CP', 'Art. 132-73 CP', 'Art. 132-74 CP', 'Art. 132-75 CP'],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    explication:
      "L'effraction est définie par l'article 132-73 C. pén. : le forcement, la dégradation ou la destruction de tout dispositif de fermeture, ou le passage par une ouverture non destinée à l'entrée.",
  },
  {
    id: 'f10-04',
    question: "Le guet-apens est défini à l'article :",
    options: ['Art. 132-71 CP', 'Art. 132-71-1 CP', 'Art. 132-72 CP', 'Art. 132-72-1 CP'],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    explication:
      "Le guet-apens est défini par l'article 132-71-1 C. pén. comme le fait d'attendre, pendant un temps plus ou moins long, dans un ou plusieurs lieux, un individu pour exercer contre lui des violences ou commettre un crime ou un délit.",
  },
  {
    id: 'f10-05',
    question: "Le concours réel d'infractions est prévu par l'article :",
    options: ['Art. 132-1 CP', 'Art. 132-2 CP', 'Art. 132-8 CP', 'Art. 132-10 CP'],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    explication: 'Art. 132-2 CP, avec application des art. 132-3 et 132-4 CP.',
  },
  {
    id: 'f12-01',
    question: 'Combien de types de mandats de justice existe-t-il ?',
    options: ['3', '4', '5', '6'],
    correctIndex: 2,
    theme: 12,
    domaine: 'Procédure pénale',
    article: 'Art. 122 et s. C.P.P.',
    explication: '5 mandats : recherche, comparution, amener, arrêt, dépôt (art. 122 à 136 C.P.P.).',
  },
  {
    id: 'f12-02',
    question: 'Le JLD signifie :',
    options: [
      'Juge de la liberté et du droit',
      'Juge des libertés et de la détention',
      'Juge de la loi et de la détention',
      'Juge de la liberté et de la décision',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "Le JLD est le juge des libertés et de la détention : magistrat du siège chargé notamment de la détention provisoire, des prolongations de garde à vue dans les cas spéciaux et de certaines autorisations d'actes d'enquête attentatoires aux libertés.",
  },
  {
    id: 'f12-03',
    question: 'La durée maximale initiale de la garde à vue pour un majeur est de :',
    options: ['12 heures', '24 heures', '48 heures', '96 heures'],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "La garde à vue d'un majeur dure au maximum vingt-quatre heures à titre initial (art. 63 C.P.P.), prolongeable de vingt-quatre heures par le procureur si les conditions légales sont réunies.",
  },
  {
    id: 'f12-04',
    question: 'La durée de la retenue pour un mineur de 10 à 13 ans est de :',
    options: [
      '12 heures non renouvelable',
      '12 heures renouvelable une fois (24h max)',
      '24 heures non renouvelable',
      '24 heures renouvelable une fois',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "12h + 12h maximum, pour un crime ou délit puni d'au moins 5 ans d'emprisonnement, avec accord préalable du magistrat.",
  },
  {
    id: 'f12-05',
    question: "Les 3 caractères de l'instruction préparatoire sont :",
    options: [
      'Le procureur de la République seul',
      'Oral, secret, non contradictoire',
      'Écrit, secret, non contradictoire',
      'Juge des libertés et de la détention',
    ],
    correctIndex: 2,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "L'instruction préparatoire présente classiquement trois caractères : elle est écrite, secrète (art. 11 C.P.P.) et non contradictoire, même si les droits des parties y ont été progressivement renforcés.",
  },
  {
    id: 'f14-01',
    question: 'La CRPC signifie :',
    options: [
      'Comparution sur reconnaissance préalable de culpabilité',
      'La constitution de partie civile dans les formes prévues par le C.P.P.',
      'Comparution rapide de procédure correctionnelle',
      'Constater les infractions, rassembler les preuves, rechercher les auteurs',
    ],
    correctIndex: 0,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      'La CRPC est la comparution sur reconnaissance préalable de culpabilité (art. 495-7 et s. C.P.P.) : le procureur propose une peine à la personne qui reconnaît les faits, peine ensuite homologuée par le juge.',
  },
  {
    id: 'f14-02',
    question: "Le principe de l'opportunité des poursuites appartient à :",
    options: [
      "Au juge d'instruction",
      'Au procureur de la République',
      'Comparution sur reconnaissance préalable de culpabilité',
      'La constitution de partie civile dans les formes prévues par le C.P.P.',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "Le principe de l'opportunité des poursuites appartient au procureur de la République (art. 40-1 C.P.P.), qui décide de poursuivre, de mettre en œuvre une alternative ou de classer sans suite.",
  },
  {
    id: 'f14-03',
    question: 'La mission de la police judiciaire est de :',
    options: [
      "Maintenir l'ordre public",
      'Constater les infractions, rassembler les preuves, rechercher les auteurs',
      'Au ministère public, sous le contrôle du juge pour certains cas spécifiques',
      'La constitution de partie civile dans les formes prévues par le C.P.P.',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      'Art. 14 du CPP : constater les infractions à la loi pénale, en rassembler les preuves et en rechercher les auteurs.',
  },
  {
    id: 'f15-01',
    question: "L'article qui fonde les nullités substantielles est :",
    options: ['Art. 170 CPP', 'Art. 171 CPP', 'Art. 174 CPP', 'Art. 802 CPP'],
    correctIndex: 1,
    theme: 15,
    domaine: 'Procédure pénale',
    article: 'Art. 171 C.P.P.',
    explication:
      "Art. 171 C.P.P. : « il y a nullité lorsque la méconnaissance d'une formalité substantielle prévue par le présent code ou toute autre disposition de procédure pénale a porté atteinte aux intérêts de la partie qu'elle concerne. »",
  },
  {
    id: 'f15-02',
    question: "L'article 802 du CPP concerne :",
    options: [
      'Peut être relevée d’office, sans démonstration de grief',
      'Les nullités substantielles',
      'Le grief (pas de nullité sans grief)',
      'Retirées du dossier et classées au greffe de la cour d’appel',
    ],
    correctIndex: 2,
    theme: 15,
    domaine: 'Procédure pénale',
    article: 'Art. 802 C.P.P.',
    explication:
      "Art. 802 C.P.P. : la juridiction ne peut prononcer la nullité que si l'irrégularité a porté atteinte aux intérêts de la partie qu'elle concerne — principe du « grief ».",
  },
  {
    id: 'f11-01',
    question:
      'En enquête de flagrance, une prolongation de huit jours supplémentaires (après les huit premiers jours sans discontinuité) est possible lorsque :',
    options: [
      'L’OPJ, par réquisition de l’article 60-1 C.P.P. adressée notamment aux établissements bancaires, sans autorisation préalable du procureur',
      'Uniquement si l’infraction est un crime ou un délit puni d’au moins 5 ans d’emprisonnement et si les investigations ne peuvent être différées',
      'Uniquement sur réquisition écrite du juge d’instruction, sans autre condition',
      'Non : certaines formalités (garde à vue, perquisitions au domicile, etc.) relèvent de cadres et niveaux d’habilitation précis',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      'Prolongation exceptionnelle : crime ou délit puni d’au moins cinq ans et investigations non différables ; la chaîne flagrancielle suppose par ailleurs une continuité des opérations.',
  },
  {
    id: 'f11-02',
    question:
      'En enquête préliminaire, une perquisition au domicile SANS assentiment de l’occupant peut être autorisée par le JLD lorsque :',
    options: [
      'Tout délit est concerné, sans autre condition',
      'Il s’agit d’un crime, d’un délit puni d’au moins 3 ans d’emprisonnement ou de la recherche de biens passibles de confiscation (art. 131-21 C. pén.), sous décision écrite et motivée (art. 76 al. 4 C.P.P.)',
      'Uniquement en présence de deux témoins, sans magistrat',
      'Uniquement entre 21 h et 6 h',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "Sans assentiment de l'occupant, la perquisition en enquête préliminaire suppose une décision écrite et motivée du JLD, limitée aux crimes, aux délits punis d'au moins trois ans d'emprisonnement et à la recherche de biens confiscables (art. 76 al. 4 C.P.P.).",
  },
  {
    id: 'f11-03',
    question: 'Le mandat de recherche (art. 122 C.P.P.) impose notamment, lorsque la personne est trouvée :',
    options: [
      'De la conduire devant le juge d’instruction pour simple identification, sans GAV',
      'De la placer en garde à vue dès qu’elle est trouvée (art. 122 al. 2 C.P.P.)',
      'De la relâcher si elle se présente spontanément',
      'De confier la mesure uniquement au maire',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "Le mandat de recherche (art. 122 C.P.P.) est l'ordre donné à la force publique de rechercher la personne et de la placer en garde à vue dès qu'elle est trouvée, en vue de sa présentation au juge d'instruction.",
  },
  {
    id: 'f13-01',
    question: 'Les contraventions sont en principe jugées par :',
    options: ['Le tribunal correctionnel', 'Le tribunal de police', "La cour d'assises", 'Le tribunal administratif'],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication:
      'Les contraventions sont jugées par le tribunal de police (art. 521 C.P.P.), juridiction de droit commun en matière contraventionnelle.',
  },
  {
    id: 'f13-02',
    question: 'Les délits sont en principe jugés par :',
    options: [
      'Le tribunal de police',
      'Le tribunal correctionnel',
      "La cour d'assises seulement",
      'La cour d’appel en premier ressort',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication:
      "Les délits sont jugés par le tribunal correctionnel (art. 381 C.P.P.), sauf compétence spéciale d'une autre juridiction.",
  },
  {
    id: 'f13-03',
    question: 'La cour criminelle départementale (CCD) juge notamment certains crimes punis :',
    options: [
      'De la réclusion criminelle à perpétuité avec jurés',
      'De 15 à 20 ans d’emprisonnement, par cinq magistrats professionnels sans jurés',
      'Le juge de l’application des peines (J.A.P.) et les services pénitentiaires',
      'L’appel dans le délai légal à compter du prononcé (sauf cas spéciaux)',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication:
      'Repère : Cour criminelle départementale, art. 380-16 et s. C.P.P. (périmètre à compléter selon le texte en vigueur).',
  },
  {
    id: 'f13-04',
    question: "En droit commun, le délai pour interjeter appel d'un jugement pénal est en principe de :",
    options: ['5 jours', '10 jours', '1 mois', '2 mois'],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication: 'Art. 498 C.P.P. : dix jours à compter du prononcé (sauf dispositions spéciales).',
  },
  {
    id: 'f13-05',
    question: 'Le pourvoi en cassation en matière répressive contrôle :',
    options: [
      'De 15 à 20 ans d’emprisonnement, par cinq magistrats professionnels sans jurés',
      'La légalité des décisions, pas l’appréciation souveraine des juges du fond sur les faits',
      'Uniquement la peine, jamais la procédure',
      'Rendre compte clairement au parquet / au magistrat instructeur avec les éléments factuels décisifs',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication:
      "La Cour de cassation est juge du droit : elle contrôle la légalité des décisions et la régularité de la procédure, sans réexaminer l'appréciation souveraine des faits par les juges du fond.",
  },
  {
    id: 'f13-06',
    question: "L'opposition s'adresse en principe à un jugement :",
    options: [
      'Contradictoire avec avocat obligatoire',
      'Par défaut (prononcé en l’absence du condamné), dans le délai légal',
      'Le juge de l’application des peines (J.A.P.) et les services pénitentiaires',
      'De 15 à 20 ans d’emprisonnement, par cinq magistrats professionnels sans jurés',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication:
      'Art. 489 C.P.P. : opposition au jugement par défaut, dans le délai (dix jours à la signification en droit commun).',
  },
  {
    id: 'f02-01',
    question: "Pour le vol (élément matériel), il faut notamment une soustraction frauduleuse d'un bien :",
    options: [
      'Appartenant à l’auteur',
      'Appartenant à autrui',
      'Sans valeur patrimoniale',
      'Uniquement s’il est meuble',
    ],
    correctIndex: 1,
    theme: 2,
    domaine: 'DPS',
    explication:
      'Le vol suppose la soustraction d’une chose (meuble en principe) qui appartient à une autre personne, avec l’intention de s’en approprier.',
  },
  {
    id: 'f02-02',
    question: "L'escroquerie suppose notamment :",
    options: [
      'Le détournement, au préjudice d’autrui, de fonds, valeurs ou biens remis à titre de dépôt ou de location',
      'Une manoeuvre frauduleuse ou une tromperie ayant amené autrui à une remise ou à un acte portant préjudice',
      'La seule possession matérielle d’un objet volé',
      'Il est commis avec violence, contrainte, menace, effraction ou en état de réunion (selon les textes applicables)',
    ],
    correctIndex: 1,
    theme: 2,
    domaine: 'DPS',
    explication:
      'Art. 313-1 C. pén. : escroquerie par tromperie ou manoeuvre frauduleuse ayant ainsi amené une personne à remettre des fonds ou un bien.',
  },
  {
    id: 'f02-03',
    question: "L'abus de confiance pénal vise surtout :",
    options: [
      'Le simple retard de paiement entre commerçants',
      'Le détournement, au préjudice d’autrui, de fonds, valeurs ou biens remis à titre de dépôt ou de location',
      'Une manoeuvre frauduleuse ou une tromperie ayant amené autrui à une remise ou à un acte portant préjudice',
      'Il est commis avec violence, contrainte, menace, effraction ou en état de réunion (selon les textes applicables)',
    ],
    correctIndex: 1,
    theme: 2,
    domaine: 'DPS',
    explication:
      'Art. 314-1 C. pén. : abus de confiance ; bien distinct de l’escroquerie (absence typique de la même chaîne causale).',
  },
  {
    id: 'f02-04',
    question: 'Le recel pénal suppose notamment :',
    options: [
      'Il est commis avec violence, contrainte, menace, effraction ou en état de réunion (selon les textes applicables)',
      'La conscience de l’origine criminelle du bien (crime ou délit) et un comportement de recel (détention, transport…)',
      'Un prêt consenti à un tiers sans contrepartie',
      'Une manoeuvre frauduleuse ou une tromperie ayant amené autrui à une remise ou à un acte portant préjudice',
    ],
    correctIndex: 1,
    theme: 2,
    domaine: 'DPS',
    explication:
      "Le recel (art. 321-1 C. pén.) exige la connaissance de l'origine frauduleuse de la chose, provenant d'un crime ou d'un délit, et un comportement de dissimulation, détention, transmission ou bénéfice du produit.",
  },
  {
    id: 'f02-05',
    question: 'Le vol peut notamment être aggravé lorsque :',
    options: [
      'Les faits sont commis de nuit sans autre circonstance',
      'Il est commis avec violence, contrainte, menace, effraction ou en état de réunion (selon les textes applicables)',
      'La conscience de l’origine criminelle du bien (crime ou délit) et un comportement de recel (détention, transport…)',
      'Une manoeuvre frauduleuse ou une tromperie ayant amené autrui à une remise ou à un acte portant préjudice',
    ],
    correctIndex: 1,
    theme: 2,
    domaine: 'DPS',
    explication:
      'Viser les circonstances du code (violences, effraction, réunion, arme, etc.) plutôt qu’une règle unique « de nuit ».',
  },
  {
    id: 'f08-01',
    question: 'La Convention européenne des droits de l’homme (CEDH) :',
    options: [
      'Ne s’applique qu’au droit civil contractuel',
      'Protège notamment le droit à la vie, à la liberté et à la sécurité, le respect de la vie privée et familiale ; les juridictions françaises en tiennent compte',
      'Lorsqu’il existe des raisons plausibles de soupçonner que la personne a commis ou tenté une infraction, ou peut fournir des renseignements utiles',
      'Le contrôle d’identité ne suppose pas la rétention de la personne ; la vérification peut conduire à une rétention encadrée (quatre heures max)',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      "La Convention européenne des droits de l'homme garantit notamment le droit à la vie, l'interdiction de la torture, le droit à la liberté et à la sécurité, le procès équitable et le respect de la vie privée ; elle s'impose aux juridictions françaises.",
  },
  {
    id: 'f08-02',
    question:
      'En matière d’atteinte aux libertés par l’autorité publique, le principe de proportionnalité impose notamment :',
    options: [
      'De la légalité des délits et des peines (DDHC et jurisprudence CEDH / Conseil constitutionnel)',
      'Que l’ingérence soit adaptée au but poursuivi et n’aille pas au-delà du nécessaire',
      'Elle doit être prévue par la loi, poursuivre un but légitime et être nécessaire et proportionnée',
      'De privilégier systématiquement le secret absolu de l’enquête',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      "Toute ingérence de l'autorité publique dans les libertés doit être prévue par la loi, poursuivre un but légitime et rester proportionnée, c'est-à-dire adaptée et limitée à ce qui est nécessaire.",
  },
  {
    id: 'f08-03',
    question:
      'Le contrôle d’identité à l’initiative des policiers (art. 78-2 al. 2 à 6 C.P.P.) peut notamment intervenir :',
    options: [
      'Sur la seule base de l’apparence physique ou de supposées origines',
      'Lorsqu’il existe des raisons plausibles de soupçonner que la personne a commis ou tenté une infraction, ou peut fournir des renseignements utiles',
      'Le contrôle d’identité ne suppose pas la rétention de la personne ; la vérification peut conduire à une rétention encadrée (quatre heures max)',
      'Protège notamment le droit à la vie, à la liberté et à la sécurité, le respect de la vie privée et familiale ; les juridictions françaises en tiennent compte',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      "Le contrôle d'identité d'initiative (art. 78-2 C.P.P.) suppose des raisons plausibles de soupçonner que la personne a commis ou tenté de commettre une infraction, s'y prépare, ou peut fournir des renseignements utiles à l'enquête.",
  },
  {
    id: 'f08-04',
    question: 'La rétention pour vérification d’identité (art. 78-3 C.P.P.) est en principe limitée à :',
    options: [
      '24 heures renouvelables',
      'Quatre heures au maximum',
      'Une durée illimitée jusqu’à identification',
      'Douze heures uniquement le week-end',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      "La rétention pour vérification d'identité (art. 78-3 C.P.P.) ne peut excéder quatre heures, le temps strictement nécessaire à l'établissement de l'identité.",
  },
  {
    id: 'f08-05',
    question: 'La Déclaration des droits de l’homme et du citoyen de 1789 et la Constitution :',
    options: [
      'N’ont aucun lien avec la répression pénale',
      'Consacrent des principes (légalité, proportionnalité des peines, garanties fondamentales) invoqués devant les juridictions',
      'Parce que la police du maire vise surtout l’ordre public local, distincte du procès pénal devant les juridictions répressives',
      'Le respect du droit au respect de la vie privée ; les ingérences doivent être prévues par la loi et proportionnées',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      "La Déclaration de 1789, intégrée au bloc de constitutionnalité, consacre notamment la légalité des délits et des peines et leur proportionnalité (art. 8) ainsi que la présomption d'innocence (art. 9).",
  },
  {
    id: 'f10-06',
    question: 'La récidive légale (au sens du code pénal) :',
    options: [
      'Une confusion méthodologique lourde : l’une atténue la peine si elle est retenue, l’autre peut exclure l’imputabilité',
      'Suppose notamment une condamnation antérieure définitive dans les conditions et délais fixés par la loi pour certaines infractions',
      'Une mesure visant la dangerosité ou la réinsertion sans être une peine au sens strict (ex. suivi socio-judiciaire, rétention de sûreté selon textes)',
      'Est la même chose qu’une simple circonstance atténuante',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    explication: 'Vérifier toujours le texte applicable (nature de l’infraction, délai entre les faits, etc.).',
  },
  {
    id: 'f10-07',
    question: 'Une peine complémentaire peut notamment consister à :',
    options: [
      'Réalise plusieurs infractions mais n’en constitue juridiquement qu’une seule pour l’application des peines (cumul juridique avec maximum légal le plus élevé)',
      'Interdiction d’exercer une activité professionnelle ou sociale, fermeture d’établissement, confiscation, obligation d’accomplir un stage… selon les cas prévus par la loi',
      'Augmenter automatiquement la peine d’un tiers sans juge',
      'Une mesure visant la dangerosité ou la réinsertion sans être une peine au sens strict (ex. suivi socio-judiciaire, rétention de sûreté selon textes)',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    explication:
      "Les peines complémentaires (art. 131-10 C. pén.) s'ajoutent à la peine principale lorsque la loi le prévoit : interdiction d'exercer une activité, fermeture d'établissement, confiscation, stage, etc.",
  },
  {
    id: 'f10-08',
    question: 'Dans un concours idéal d’infractions, une même action :',
    options: [
      'Donne toujours plusieurs peines additives sans limite',
      'Réalise plusieurs infractions mais n’en constitue juridiquement qu’une seule pour l’application des peines (cumul juridique avec maximum légal le plus élevé)',
      'Une mesure visant la dangerosité ou la réinsertion sans être une peine au sens strict (ex. suivi socio-judiciaire, rétention de sûreté selon textes)',
      'Interdiction d’exercer une activité professionnelle ou sociale, fermeture d’établissement, confiscation, obligation d’accomplir un stage… selon les cas prévus par la loi',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    article:
      'Notion jurisprudentielle (Cass. crim., 3 mars 1960) ; à distinguer du concours réel (art. 132-2 C. pén.).',
    explication:
      'Concours idéal : une seule action matérielle relève de plusieurs qualifications. La jurisprudence retient une seule peine — la plus élevée parmi celles encourues. À ne pas confondre avec le concours réel (art. 132-2 C. pén.), qui suppose plusieurs actions distinctes.',
  },
  {
    id: 'f10-09',
    question: 'La personnalisation de la peine permet au juge notamment de :',
    options: [
      'Fixer la peine sans tenir compte de la personnalité de l’auteur ni des circonstances',
      'Adapter la peine à l’auteur et aux circonstances des faits dans les limites légales (art. 132-24 C. pén.)',
      'Absorption au profit de l’infraction la plus sévère (concours idéal), sous contrôle de la légalité des peines',
      'Une confusion méthodologique lourde : l’une atténue la peine si elle est retenue, l’autre peut exclure l’imputabilité',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    explication:
      "La personnalisation de la peine permet au juge d'adapter la peine à la personnalité de l'auteur et aux circonstances de l'infraction, dans les limites fixées par la loi (art. 132-24 C. pén.).",
  },
];

/** Questions transversales « cours » (synthèse) — à enrichir. */
const quizQuestionsCoursSynth: QuizQuestion[] = [
  {
    id: 'cours-01',
    question:
      'L’officier de police judiciaire peut-il, en toute hypothèse, procéder seul à tous les actes de son ressort ?',
    options: [
      'Reconstituer les faits constatés, les personnes, les lieux, les heures et les suites données, de manière fidèle et vérifiable',
      'Non : certaines formalités (garde à vue, perquisitions au domicile, etc.) relèvent de cadres et niveaux d’habilitation précis',
      'Non : seul le juge d’instruction peut agir',
      'Un cadrage précis (périmètre, moyens, traçabilité) et une exploitation compatible avec les droits et la finalité de l’enquête',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      'Les actes de PJ sont encadrés par le CPP (durées, contrôles, habilitation magistrat selon les actes).',
  },
  {
    id: 'cours-02',
    question: 'La garde à vue vise principalement à :',
    options: [
      'Lorsque l’acte dépasse ses pouvoirs propres et que le texte exige l’accord préalable du parquet',
      'Permettre les vérifications d’identité et les palpations de sûreté uniquement',
      'Faciliter l’enquête (auditions, confrontations, etc.) dans le respect des droits de la personne',
      'Présence du bâtonnier ou de son délégué et respect du secret professionnel (art. 56-1 C.P.P.)',
    ],
    correctIndex: 2,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "La garde à vue est une mesure d'enquête, non une sanction : elle permet les auditions, confrontations et vérifications nécessaires à la manifestation de la vérité, dans le respect des droits de la personne (art. 62-2 C.P.P.).",
  },
  {
    id: 'cours-03',
    question: 'Une perquisition au domicile hors consentement nécessite en principe :',
    options: [
      'Uniquement l’accord du chef de service',
      'Une décision judiciaire (sauf cas légaux particuliers prévus par le CPP, ex. flagrance)',
      'Traçabilité et loyauté des opérations, avec respect du cadre procédural et des droits',
      'Respecter les règles spécifiques du CJPM (représentants légaux, avocat, magistrat, durées…)',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "Hors flagrance et hors assentiment exprès de l'occupant, la perquisition au domicile nécessite une autorisation judiciaire, en principe celle du juge des libertés et de la détention en enquête préliminaire (art. 76 C.P.P.).",
  },
  {
    id: 'cours-04',
    question: 'L’action civile peut être exercée :',
    options: [
      'Devant n’importe quel tribunal administratif',
      'Devant la juridiction répressive saisie, avec le ministère public ou devant le juge civil si fixation des indemnités',
      'De mise en mouvement / poursuite : informer et contraindre la personne à se présenter devant la juridiction compétente',
      'Dès la mise en mouvement ou le refus de poursuite : le ministère public orchestre l’action publique au nom de la société',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "L'action civile en réparation du dommage causé par l'infraction peut être exercée devant la juridiction répressive saisie de l'action publique ou séparément devant le juge civil (art. 2 et 3 C.P.P.).",
  },
  {
    id: 'cours-05',
    question: 'Le parquet exerce :',
    options: [
      'Le ministère public (procureur de la République et hiérarchie) dans le cadre légal',
      'L’action publique et peut renoncer à l’action publique dans les cas prévus par la loi',
      'Reposer sur les faits constatés et laisser place à la saisine du parquet pour affinements',
      'La direction opérationnelle des services de sécurité intérieure',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "Le ministère public exerce l'action publique au nom de la société ; celle-ci étant d'ordre public, il ne peut y renoncer ni transiger, sauf exceptions légales, tout en conservant l'opportunité des poursuites.",
  },
  {
    id: 'cours-06',
    question: 'Un élément constitutif « matériel » correspond à :',
    options: [
      'La motivation psychologique uniquement',
      'Les actes d’incitation à commettre une infraction (selon les conditions de la loi)',
      'Le comportement (acte ou omission) et ses circonstances factuelles décrites par la loi',
      'La compétence d’enquête et de jugement, les délais et les modes d’instruction',
    ],
    correctIndex: 2,
    theme: 9,
    domaine: 'DPG',
    explication:
      "L'élément matériel est le comportement incriminé par la loi — acte positif ou omission — avec ses circonstances factuelles ; il se distingue de l'élément moral, qui vise l'intention ou la faute de l'auteur.",
  },
  {
    id: 'cours-07',
    question: 'La tentative punissable suppose notamment :',
    options: [
      'Non, la circulaire n’a pas valeur normative pénale ; l’incrimination vient de la loi (ou texte assimilé habilité)',
      'Des débuts d’exécution manqués sans lien avec l’infraction',
      'Un début d’exécution de l’infraction lorsque la loi la sanctionne (exceptions pour infractions purement formelles)',
      'L’irresponsabilité pénale peut être retenue et conduire à une mesure de sûreté ou un suivi adapté selon les cas',
    ],
    correctIndex: 2,
    theme: 9,
    domaine: 'DPG',
    explication:
      "La tentative punissable (art. 121-5 C. pén.) suppose un commencement d'exécution, suspendu ou ayant manqué son effet en raison de circonstances indépendantes de la volonté de l'auteur, dans les cas où la loi la réprime.",
  },
  {
    id: 'cours-08',
    question: 'En procédure, une nullité « substantielle » vise surtout :',
    options: [
      'Les fautes de forme sans incidence sur les droits des parties',
      'Les atteintes aux droits de la défense ou aux principes fondamentaux du procès',
      'Prévue expressément par la loi, qui prescrit la formalité à peine de nullité',
      'Un mois si la personne mise en examen est détenue, trois mois dans les autres cas',
    ],
    correctIndex: 1,
    theme: 15,
    domaine: 'Procédure pénale',
    explication:
      "Une nullité substantielle sanctionne la violation d'une formalité essentielle, notamment lorsqu'elle porte atteinte aux droits de la défense ; hors nullités textuelles, le prononcé suppose en principe un grief (art. 802 C.P.P.).",
  },
  {
    id: 'cours-09',
    question: 'La distinction crime / délit est déterminante notamment pour :',
    options: [
      'Dans le délai fixé par le code (forclusion possible pour certaines nullités)',
      'La compétence d’enquête et de jugement, les délais et les modes d’instruction',
      'Une riposte nécessaire, simultanée ou immédiate, proportionnée à l’agression',
      'Le salaire du greffier',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "La distinction crime / délit détermine notamment la juridiction de jugement (cour d'assises ou tribunal correctionnel), le caractère obligatoire ou facultatif de l'instruction et les délais de prescription.",
  },
  {
    id: 'cours-10',
    question: 'Une victime qui se constitue partie civile :',
    options: [
      'Devient partie au pénal et peut demander réparation du préjudice devant la juridiction répressive',
      'Le procureur général, sans exclure les contrôles disciplinaires (chambre de l’instruction, etc.)',
      'Est obligatoirement représentée par le ministère public',
      'L’action publique (répression) poussée par le parquet et éventuellement l’action civile (indemnisation)',
    ],
    correctIndex: 0,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "En se constituant partie civile, la victime devient partie au procès pénal et peut demander réparation du préjudice résultant directement de l'infraction devant la juridiction répressive (art. 2 C.P.P.).",
  },
  {
    id: 'cours-11',
    question: 'La provocation d’une infraction, lorsqu’elle est punissable, sanctionne plutôt :',
    options: [
      'Le comportement (acte ou omission) et ses circonstances factuelles décrites par la loi',
      'Les actes d’incitation à commettre une infraction (selon les conditions de la loi)',
      'La compétence d’enquête et de jugement, les délais et les modes d’instruction',
      'Les erreurs de qualification',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "La provocation punissable vise les actes d'incitation à commettre une infraction : comme mode de complicité, par dons, promesses, menaces, abus d'autorité ou instructions (art. 121-7 C. pén.), ou comme infraction autonome lorsque la loi le prévoit.",
  },
  {
    id: 'cours-12',
    question: 'L’audition de la personne gardée à vue permet notamment de :',
    options: [
      'Parce que le cadre juridique, les autorités compétentes et les garanties diffèrent selon l’infraction invoquée',
      'Recueillir sa déclaration dans le respect du droit au silence et de l’assistance d’un avocat selon le cadre légal',
      'Doit décliner son identité et dire la vérité, sans avocat systématique ; ses droits diffèrent de ceux du gardé à vue',
      'Effectuer une perquisition systématique sans lien',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "L'audition du gardé à vue recueille ses déclarations après notification de ses droits, notamment le droit de se taire et l'assistance d'un avocat (art. 63-1 et 63-4-1 C.P.P.).",
  },
  {
    id: 'cours-13',
    question: 'En garde à vue, l’information des droits fondamentaux doit en principe intervenir :',
    options: [
      'Respecter la spécialité de la mesure et documenter le lien avec les faits visés',
      'Dès le début de la mesure, de façon compréhensible, avant toute audition utile',
      'Elle peut quitter les lieux à tout moment puisqu’elle n’est pas privée de liberté',
      'Seulement avant comparution devant le JLD',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      'Les droits (nature des faits, droit au silence, avocat, etc.) doivent être informés au début — c’est un maillon critique des PV et des contrôles de régularité.',
  },
  {
    id: 'cours-14',
    question: 'Le procès-verbal doit permettre en priorité de :',
    options: [
      'Non : certaines formalités (garde à vue, perquisitions au domicile, etc.) relèvent de cadres et niveaux d’habilitation précis',
      'Reconstituer les faits constatés, les personnes, les lieux, les heures et les suites données, de manière fidèle et vérifiable',
      'Un cadrage précis (périmètre, moyens, traçabilité) et une exploitation compatible avec les droits et la finalité de l’enquête',
      'Synthétiser uniquement l’avis personnel de l’OPJ',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "Le procès-verbal doit relater fidèlement et de manière vérifiable les faits constatés, les personnes, lieux, dates et heures, ainsi que les opérations effectuées et leurs suites : c'est la trace écrite qui fonde la procédure.",
  },
  {
    id: 'cours-15',
    question: 'La notification d’une convocation ou d’une mesure (GAV, perquisition…) doit viser surtout à :',
    options: [
      'Être écrite, motivée et circonscrite aux nécessités de l’enquête, avec mention de l’autorité de saisine',
      'Assurer que la personne comprend la nature de la mesure et les droits applicables (loyauté et lisibilité)',
      'Dispenser le magistrat de statuer',
      'Le juge des libertés et de la détention, par décision écrite et motivée dans les cas prévus par la loi',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "La notification d'une mesure garantit que la personne en comprend la nature, les motifs et les droits qui s'y attachent ; elle conditionne la loyauté de la procédure et l'exercice effectif des droits.",
  },
  {
    id: 'cours-16',
    question: 'Face à un refus de obtempérer en course-poursuite, la réponse opérationnelle doit :',
    options: [
      'Par le code de la route, dès que l’usage est établi par les analyses, et plus lourdement si elle se cumule avec l’alcool',
      'Être proportionnée au danger, documentée et conforme aux règles d’emploi — le PV doit exposer le déroulé',
      'Tout accident lorsque le conducteur refuse de s’immobiliser en faisant preuve d’intention d’échapper à ses responsabilités',
      'Être décidée unilatéralement sans rendu compte au parquet',
    ],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication:
      'Proportionnalité et obligation de compte-rendu : attendus majeurs à l’examen et en contrôle de mission.',
  },
  {
    id: 'cours-17',
    question: 'Un enregistrement audiovisuel d’audition ou d’interpellation s’inscrit surtout dans une logique de :',
    options: [
      'Substitution totale au procès-verbal',
      'Traçabilité et loyauté des opérations, avec respect du cadre procédural et des droits',
      'Une décision judiciaire (sauf cas légaux particuliers prévus par le CPP, ex. flagrance)',
      'Vers l’enquête préliminaire ou une autre forme prévue par le dossier et le parquet',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "L'enregistrement audiovisuel assure la traçabilité et la loyauté des auditions ou interpellations qu'il concerne, sans se substituer au procès-verbal qui en relate le déroulement.",
  },
  {
    id: 'cours-18',
    question: 'La réquisition adressée à un tiers (opérateur, hébergeur, banque…) doit en principe :',
    options: [
      'Le juge des libertés et de la détention, par décision écrite et motivée dans les cas prévus par la loi',
      'Être écrite, motivée et circonscrite aux nécessités de l’enquête, avec mention de l’autorité de saisine',
      'Assurer que la personne comprend la nature de la mesure et les droits applicables (loyauté et lisibilité)',
      'Dispenser de conserver une copie au dossier',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "La réquisition à un tiers (art. 60-1, 77-1-1 ou 99-3 C.P.P. selon le cadre) est écrite, précise les documents ou informations demandés et reste circonscrite aux nécessités de l'enquête.",
  },
  {
    id: 'cours-19',
    question: 'Le rapport de synthèse d’enquête sert principalement à :',
    options: [
      'Remplacer tous les PV intermédiaires',
      'Offrir une vision structurée des faits, des investigations et des pièces pour le parquet / la juridiction',
      'La constatation des infractions, la recherche des preuves et des auteurs, et la transmission à la justice',
      'Transmettre sans retard les éléments utiles au procureur de la République pour apprécier la suite à donner',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "Le rapport de synthèse présente de façon structurée les faits, les investigations menées et les pièces du dossier, pour permettre au parquet ou à la juridiction d'apprécier les suites à donner.",
  },
  {
    id: 'cours-20',
    question: 'En cas de doute sur la compétence (crime / délit / juridiction), la bonne pratique est de :',
    options: [
      'Qualifier seul sans en informer le magistrat',
      'Rendre compte clairement au parquet / au magistrat instructeur avec les éléments factuels décisifs',
      'Oui, en principe la cour d’assises est compétente pour les crimes devant un jury (sauf dévolution légale)',
      'La légalité des décisions, pas l’appréciation souveraine des juges du fond sur les faits',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication:
      "En cas de doute sur la qualification ou la compétence, l'OPJ rend compte sans délai au procureur ou au magistrat instructeur en lui transmettant les éléments factuels décisifs, la décision d'orientation appartenant au magistrat.",
  },
  {
    id: 'cours-21',
    question: 'La saisie de données « en volumétrie » impose notamment :',
    options: [
      'Non : certaines formalités (garde à vue, perquisitions au domicile, etc.) relèvent de cadres et niveaux d’habilitation précis',
      'Un cadrage précis (périmètre, moyens, traçabilité) et une exploitation compatible avec les droits et la finalité de l’enquête',
      'La destruction immédiate des supports',
      'Reconstituer les faits constatés, les personnes, les lieux, les heures et les suites données, de manière fidèle et vérifiable',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "La saisie de données informatiques doit être précisément cadrée — périmètre, moyens, copie et traçabilité — et son exploitation limitée à la finalité de l'enquête, dans le respect des droits des personnes concernées.",
  },
  {
    id: 'cours-22',
    question: 'Un témoin entendu librement (hors statut de gardé à vue) :',
    options: [
      'A systématiquement droit à un avocat pendant l’audition',
      'Doit décliner son identité et dire la vérité, sans avocat systématique ; ses droits diffèrent de ceux du gardé à vue',
      'Elle est illicite : le contrôle sur la « seule apparence » ou le profilage ethnique viole les garanties fondamentales',
      'Recueillir sa déclaration dans le respect du droit au silence et de l’assistance d’un avocat selon le cadre légal',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "Le témoin entendu par l'OPJ doit décliner son identité et déposer ; il ne prête pas serment à ce stade et n'a pas d'avocat systématique, contrairement au gardé à vue.",
  },
  {
    id: 'cours-23',
    question: 'La « COPJ » (comparution / convocation) s’inscrit dans la chaîne :',
    options: [
      'Devant la juridiction répressive saisie, avec le ministère public ou devant le juge civil si fixation des indemnités',
      'De mise en mouvement / poursuite : informer et contraindre la personne à se présenter devant la juridiction compétente',
      'Faits → qualification(s) → cadre procédural → actes réalisés ou à réaliser → suites judiciaires pertinentes',
      'Remplaçant toujours la garde à vue',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      'Comprendre la logique procédurale compte autant que mémoriser une étiquette — l’examen teste la mise en séquence des actes.',
  },
  {
    id: 'cours-24',
    question: 'Un acte d’enquête irrégulier peut :',
    options: [
      'Être toujours sans effet quelle que soit la gravité',
      'Entraîner une exclusion de preuve ou une nullité selon les règles de fond et de procédure (à analyser cas par cas)',
      'Être systematiquement régularisé tacitement',
      'Ne jamais être examiné par les juges',
    ],
    correctIndex: 1,
    theme: 15,
    domaine: 'Procédure pénale',
    explication:
      "Un acte d'enquête irrégulier peut entraîner la nullité de l'acte et des actes subséquents, selon la nature de l'irrégularité et l'existence d'un grief pour les droits de la défense (art. 802 C.P.P.).",
  },
  {
    id: 'cours-25',
    question: 'La qualification provisoire dans un PV d’enquête doit :',
    options: [
      'Non, ces voies sont régies par des articles précis du C.P.P. (alternatives aux poursuites)',
      'Reposer sur les faits constatés et laisser place à la saisine du parquet pour affinements',
      'Elle met en mouvement l’action publique dans les cas où la loi l’exige pour poursuivre',
      'Remplacer le rôle du magistrat dans tous les cas',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      'La qualification portée au procès-verbal est provisoire : elle repose sur les faits constatés et ne lie ni le procureur, qui apprécie les poursuites, ni la juridiction, qui peut requalifier.',
  },
  {
    id: 'cours-26',
    question: 'Lorsqu’un mineur est concerné par l’enquête, la vigilance procédurale impose :',
    options: [
      'Les mêmes formalités qu’un majeur dans tous les cas',
      'Adapter auditions, présence des titulaires de l’autorité parentale ou représentants légaux selon le cadre applicable et la sensibilité des faits',
      'D’écarter toute expertise médicale',
      'De ne jamais rendre compte au parquet',
    ],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      "Lorsqu'un mineur est concerné, la procédure s'adapte à son âge et à sa vulnérabilité : information des titulaires de l'autorité parentale, assistance d'un avocat et garanties renforcées selon le cadre applicable.",
  },
  {
    id: 'cours-27',
    question: 'Les infractions en série ou les personnes vulnérables dans un même dossier commandent :',
    options: [
      'La fusion automatique de toutes les procédures sans décision',
      'Une structuration des faits (personnes / lots / chronologie) pour préparer qualification et défendabilité des actes',
      'L’abandon des scellés',
      'L’absence de rapport de synthèse',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      "Face à des infractions en série ou des victimes vulnérables, structurer le dossier par personnes, faits et chronologie permet des qualifications précises et des actes d'enquête défendables devant le magistrat.",
  },
  {
    id: 'cours-28',
    question: 'Pour l’épreuve d’articulation, le fil conducteur attendu est en général :',
    options: [
      'Transmettre sans retard les éléments utiles au procureur de la République pour apprécier la suite à donner',
      'Faits → qualification(s) → cadre procédural → actes réalisés ou à réaliser → suites judiciaires pertinentes',
      'La constatation des infractions, la recherche des preuves et des auteurs, et la transmission à la justice',
      'La copie d’un modèle sans adaptation au sujet',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "L'articulation attendue enchaîne les faits, leur qualification, le cadre procédural, les actes d'enquête réalisés ou à réaliser, puis les suites judiciaires envisagées.",
  },
];

export const quizQuestions: QuizQuestion[] = [
  ...excludeCadreLegalQuizQuestions(quizQuestionsRaw),
  ...quizQuestionsCoursSynth,
  ...quizQuestionsRenfort,
];
