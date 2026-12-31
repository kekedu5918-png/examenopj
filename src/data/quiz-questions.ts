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
import { quizQuestionsFondamentauxG1 } from '@/data/quiz-questions-fondamentaux-g1';
import { quizQuestionsFondamentauxG2 } from '@/data/quiz-questions-fondamentaux-g2';
import { quizQuestionsFondamentauxG3 } from '@/data/quiz-questions-fondamentaux-g3';
import { quizQuestionsFondamentauxG4 } from '@/data/quiz-questions-fondamentaux-g4';
import { QUIZ_QUESTIONS_HISTORIQUES_LIENS } from '@/data/quiz-questions-historiques-liens';
import { quizQuestionsOpjSupplement } from '@/data/quiz-questions-opj-supplement';
import { quizQuestionsRenfort } from '@/data/quiz-questions-renfort';
import { SYNTHESE_APPEL_OPPOSITION, SYNTHESE_MANDATS, SYNTHESE_PERQUISITIONS, SYNTHESE_PRESCRIPTIONS, SYNTHESE_TENTATIVE } from '@/data/quiz-syntheses';
import { type QuizQuestion } from '@/data/types';

import 'server-only';

const quizQuestionsRaw: QuizQuestion[] = [
  // Banque Fondamentaux (lot exceptionnel 2026-12-30) : questions par
  // fiche `/fondamentaux/*`, `theme` = numéro de chapitre (jusqu'à 46),
  // chacune portant `fondamentalSlug`, `ficheSection` et `notion`.
  ...quizQuestionsFondamentauxG1,
  ...quizQuestionsFondamentauxG2,
  ...quizQuestionsFondamentauxG3,
  ...quizQuestionsFondamentauxG4,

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
      'Crimes, délits et fautes disciplinaires',
      'Crimes, délits, contraventions',
      'Félonies, délits, infractions',
      'Crimes, délits et infractions mineures',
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
    synthese: SYNTHESE_TENTATIVE,
    article: 'Art. 121-5 C. pén.',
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
    synthese: SYNTHESE_TENTATIVE,
    explication: 'La tentative (art. 121-5 du code pénal) suppose un commencement d’exécution et l’absence de désistement volontaire. Elle est toujours punissable en matière de crime ; pour les délits, seulement si un texte spécial le prévoit ; pour les contraventions, jamais. Piège : croire que la tentative de délit est punissable de façon générale — sans texte spécial, elle ne l’est pas.',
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
    synthese: SYNTHESE_PRESCRIPTIONS,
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
    synthese: SYNTHESE_PRESCRIPTIONS,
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
    synthese: SYNTHESE_PRESCRIPTIONS,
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
    article: 'Art. 132-71 C. pén.',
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
    article: 'Art. 132-72 C. pén.',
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
    article: 'Art. 132-73 C. pén.',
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
    article: 'Art. 132-71-1 C. pén.',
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
    article: 'Art. 132-2 C. pén.',
    explication: 'Le concours réel d’infractions (art. 132-2 du code pénal) suppose plusieurs faits distincts, commis avant toute condamnation définitive, chacun constituant une infraction ; les peines s’appliquent alors selon les art. 132-3 et 132-4 du code pénal. Piège : ne pas confondre avec le concours idéal, où un même fait unique reçoit plusieurs qualifications.',
  },
  {
    id: 'f12-01',
    question: 'Combien de types de mandats de justice existe-t-il ?',
    options: ['3', '4', '5', '6'],
    correctIndex: 2,
    theme: 12,
    domaine: 'Procédure pénale',
    synthese: SYNTHESE_MANDATS,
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
    article: 'Art. 63 C.P.P.',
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
      'Écrit, public, contradictoire',
      'Oral, secret, non contradictoire',
      'Écrit, secret, non contradictoire',
      'Par écrit, secret et contradictoire',
    ],
    correctIndex: 2,
    theme: 12,
    domaine: 'Procédure pénale',
    article: 'Art. 11 C.P.P.',
    explication:
      "L'instruction préparatoire présente classiquement trois caractères : elle est écrite, secrète (art. 11 C.P.P.) et non contradictoire, même si les droits des parties y ont été progressivement renforcés.",
  },
  {
    id: 'f14-01',
    question: 'La CRPC signifie :',
    options: [
      'Comparution sur reconnaissance préalable de culpabilité',
      'Commission de recours pénal et civil pour les condamnés',
      'Comparution rapide de procédure correctionnelle',
      'Comparution sur reconnaissance postérieure de culpabilité',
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
      'Au préfet du département',
      'Au président du tribunal judiciaire',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    article: 'Art. 40-1 C.P.P.',
    explication:
      "Le principe de l'opportunité des poursuites appartient au procureur de la République (art. 40-1 C.P.P.), qui décide de poursuivre, de mettre en œuvre une alternative ou de classer sans suite.",
  },
  {
    id: 'f14-03',
    question: 'La mission de la police judiciaire est de :',
    options: [
      "Maintenir l'ordre public",
      'Constater les infractions, rassembler les preuves, rechercher les auteurs',
      'Juger les infractions et prononcer les peines à la place du tribunal',
      'Constater les infractions, juger les auteurs, prononcer les peines encourues',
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
    question: 'L’article 802 du CPP concerne :',
    options: [
      'Les nullités textuelles, prévues expressément par un texte',
      'L’annulation automatique de tout acte entaché d’une irrégularité',
      'Le grief : pas de nullité sans grief pour la partie concernée',
      'Le retrait des pièces annulées du dossier d’information',
    ],
    correctIndex: 2,
    theme: 15,
    domaine: 'Procédure pénale',
    article: 'Art. 802 C.P.P.',
    explication:
      'Art. 802 C.P.P. : la juridiction ne peut prononcer la nullité que si l’irrégularité a porté atteinte aux intérêts de la partie qu’elle concerne — principe du « grief ». Le piège du retrait des pièces annulées est faux : il relève de l’art. 174 C.P.P., pas de l’art. 802.',
  },
  {
    id: 'f11-01',
    question:
      'En enquête de flagrance, une prolongation de huit jours supplémentaires (après les huit premiers jours sans discontinuité) est possible lorsque :',
    options: [
      "Pour tout délit puni d'emprisonnement, dès lors que le procureur de la République l'autorise par écrit",
      'Uniquement si l’infraction est un crime ou un délit puni d’au moins 5 ans d’emprisonnement et si les investigations ne peuvent être différées',
      'Uniquement sur réquisition écrite du juge d’instruction, sans autre condition',
      'Uniquement si l’infraction est un crime ou un délit puni d’au moins 3 ans d’emprisonnement et si les investigations ne peuvent être différées',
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
      'Tout délit puni d’au moins 1 an d’emprisonnement ou la recherche de biens passibles de confiscation, sur décision écrite et motivée du JLD saisi par le procureur de la République',
      'Un crime, un délit puni d’au moins 3 ans d’emprisonnement ou la recherche de biens confiscables (art. 131-21 C. pén.), sous décision écrite et motivée (art. 76 al. 4 C.P.P.)',
      'Tout crime uniquement, ou la recherche de biens passibles de confiscation, sur réquisitions écrites et motivées du procureur de la République adressées au JLD avant la perquisition',
      'Un délit puni d’au moins 5 ans d’emprisonnement ou la recherche de biens passibles de confiscation, sur autorisation orale du JLD confirmée ensuite par une décision écrite',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    synthese: SYNTHESE_PERQUISITIONS,
    article: 'Art. 76 C.P.P.',
    explication:
      'Sans assentiment de l’occupant, la perquisition en enquête préliminaire suppose une décision écrite et motivée du JLD, limitée aux crimes, aux délits punis d’au moins trois ans d’emprisonnement et à la recherche de biens confiscables (art. 76 al. 4 C.P.P.). Le piège principal est le seuil d’1 an : il est trop bas ; retiens le seuil de 3 ans, et que l’autorisation du JLD est toujours écrite et motivée, jamais orale.',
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
    synthese: SYNTHESE_MANDATS,
    article: 'Art. 122 C.P.P.',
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
    article: 'Art. 521 C.P.P.',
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
    article: 'Art. 381 C.P.P.',
    explication:
      "Les délits sont jugés par le tribunal correctionnel (art. 381 C.P.P.), sauf compétence spéciale d'une autre juridiction.",
  },
  {
    id: 'f13-03',
    question: 'La cour criminelle départementale (CCD) juge notamment certains crimes punis :',
    options: [
      'De la réclusion criminelle à perpétuité avec jurés',
      'De 15 à 20 ans d’emprisonnement, par cinq magistrats professionnels sans jurés',
      'De contraventions de 5ᵉ classe uniquement, jugées sans magistrat professionnel',
      'De 20 à 30 ans d’emprisonnement, par cinq magistrats professionnels sans jurés',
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
    synthese: SYNTHESE_APPEL_OPPOSITION,
    article: 'Art. 498 C.P.P.',
    explication: 'Art. 498 C.P.P. : dix jours à compter du prononcé (sauf dispositions spéciales).',
  },
  {
    id: 'f13-05',
    question: 'Le pourvoi en cassation en matière répressive contrôle :',
    options: [
      'Le fond des faits, comme un second procès complet devant la Cour',
      'La légalité des décisions, pas l’appréciation souveraine des juges du fond sur les faits',
      'Uniquement la peine, jamais la procédure',
      'La légalité des décisions et, au besoin, la réappréciation complète des faits établis par les juges du fond',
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
      "À un jugement contradictoire, même lorsqu'il a été rendu en présence du condamné",
      'Contradictoire à signifier, prononcé en présence du condamné',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    synthese: SYNTHESE_APPEL_OPPOSITION,
    article: 'Art. 489 C.P.P.',
    explication:
      'Art. 489 C.P.P. : opposition au jugement par défaut, dans le délai (dix jours à la signification en droit commun).',
  },
  {
    id: 'f02-01',
    question:
      'Un individu prend le vélo d’un passant et s’enfuit avec, pour le garder. Pour le vol (élément matériel), il faut notamment une soustraction frauduleuse d’un bien :',
    options: [
      'Appartenant à l’auteur lui-même, qui le reprend après l’avoir prêté à un tiers pour un usage précis et limité',
      'Appartenant à autrui, que l’auteur soustrait frauduleusement pour se l’approprier sans l’accord de son propriétaire',
      'Appartenant à autrui, mais remis volontairement à l’auteur, qui décide ensuite de le conserver définitivement pour lui',
      'Sans propriétaire identifié, trouvé par l’auteur sur la voie publique et conservé par lui sans aucune déclaration',
    ],
    correctIndex: 1,
    theme: 2,
    domaine: 'DPS',
    explication:
      'Tu retiens le vol : la soustraction frauduleuse d’une chose appartenant à autrui, avec l’intention de se l’approprier. Le piège principal est la remise volontaire suivie d’une conservation : quand le bien a été remis volontairement à l’auteur, qui le détourne ensuite, il n’y a pas de soustraction et l’on bascule vers l’abus de confiance.',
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
    article: 'Art. 313-1 C. pén.',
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
    article: 'Art. 314-1 C. pén.',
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
    article: 'Art. 321-1 C. pén.',
    explication:
      "Le recel (art. 321-1 C. pén.) exige la connaissance de l'origine frauduleuse de la chose, provenant d'un crime ou d'un délit, et un comportement de dissimulation, détention, transmission ou bénéfice du produit.",
  },
  {
    id: 'f02-05',
    question: 'Le vol peut notamment être aggravé lorsque :',
    options: [
      'Les faits sont commis de nuit sans autre circonstance',
      'Il est commis avec violence, contrainte, menace, effraction ou en état de réunion (selon les textes applicables)',
      "Le préjudice subi par la victime est faible et le gain retiré par l'auteur des faits minime",
      "Il est commis en plein jour, dans un lieu public ouvert à la circulation, sans violence, menace ni effraction d'aucune sorte",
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
      'Elle protège surtout les relations contractuelles et ne s’applique pas aux procédures pénales françaises en cours',
      'Elle protège notamment le droit à la vie, la liberté et la vie privée, et s’impose aux juridictions françaises',
      'Elle protège surtout le droit de propriété des entreprises et ne concerne que le contentieux commercial européen',
      'Elle protège notamment les droits des seuls ressortissants européens et reste étrangère aux autres justiciables',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      'La Convention européenne des droits de l’homme garantit notamment le droit à la vie, l’interdiction de la torture, le droit à la liberté et à la sécurité, le procès équitable et le respect de la vie privée, et elle s’impose aux juridictions françaises, y compris en matière répressive. Le piège qui la limite aux relations contractuelles est donc faux : elle s’applique pleinement aux procédures pénales.',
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
      'À tout moment et sans motif particulier, dès lors que le policier agit dans une zone de sécurité prioritaire délimitée par arrêté du préfet compétent',
      'Lorsque la personne se trouve, sans autre élément, dans un lieu public ouvert à la circulation des piétons',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    article: 'Art. 78-2 C.P.P.',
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
    article: 'Art. 78-3 C.P.P.',
    explication:
      "La rétention pour vérification d'identité (art. 78-3 C.P.P.) ne peut excéder quatre heures, le temps strictement nécessaire à l'établissement de l'identité.",
  },
  {
    id: 'f08-05',
    question: 'La Déclaration des droits de l’homme et du citoyen de 1789, dans le bloc de constitutionnalité :',
    options: [
      'Ne produit aucun effet en matière pénale, la répression relevant de la seule loi ordinaire',
      'Consacre des principes invocables devant les juridictions : légalité et proportionnalité des peines',
      'S’impose au législateur mais ne peut jamais être invoquée par un justiciable devant un juge',
      'Ne concerne que les droits civils et politiques, sans lien avec la procédure pénale',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      'Intégrée au bloc de constitutionnalité, la Déclaration de 1789 consacre des principes que les justiciables invoquent devant les juridictions : la légalité des délits et des peines et leur proportionnalité (art. 8), ainsi que la présomption d’innocence (art. 9). Le piège principal est l’idée d’un texte seulement décoratif ou réservé au législateur : ces principes ont une valeur constitutionnelle pleine et servent concrètement de fondement au contrôle des lois pénales et des procédures.',
  },
  {
    id: 'f10-06',
    question: 'La récidive légale (au sens du code pénal) :',
    options: [
      'Ne suppose jamais de condamnation antérieure : la seule répétition des faits suffit à la caractériser',
      'Suppose notamment une condamnation antérieure définitive dans les conditions et délais fixés par la loi pour certaines infractions',
      "S’applique dès que deux infractions identiques sont commises le même jour, sans qu'aucune condamnation intermédiaire ne soit intervenue",
      'Est la même chose qu’une simple circonstance atténuante',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    explication: 'Vérifier toujours le texte applicable (nature de l’infraction, délai entre les faits, etc.).',
  },
  {
    id: 'f10-07',
    question:
      'Condamné pour un délit, un commerçant se voit interdire d’exercer son activité professionnelle pendant cinq ans, en plus de son emprisonnement. Comment se qualifie cette interdiction ?',
    options: [
      'Une peine principale, car elle remplace l’emprisonnement prononcé contre le commerçant',
      'Une peine complémentaire, car elle s’ajoute à la peine principale prévue par la loi',
      'Une mesure de sûreté, car elle vise seulement à prévenir une nouvelle infraction future',
      'Une sanction-réparation, car elle répare directement le préjudice subi par la victime',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    article: 'Art. 131-10 C. pén.',
    explication:
      'Les peines complémentaires (art. 131-10 du code pénal) s’ajoutent à la peine principale lorsque la loi le prévoit : interdiction d’exercer une activité professionnelle ou sociale, fermeture d’établissement, confiscation, stage… Le piège de la mesure de sûreté est faux : l’interdiction prononcée par la juridiction de jugement, en plus de l’emprisonnement et parce qu’un texte la prévoit pour ce délit, est une peine complémentaire.',
  },
  {
    id: 'f10-08',
    question: 'Dans un concours idéal d’infractions, une même action :',
    options: [
      'Donne toujours plusieurs peines additives sans limite',
      'Réalise plusieurs infractions mais n’en constitue juridiquement qu’une seule pour l’application des peines (cumul juridique avec maximum légal le plus élevé)',
      'Donne toujours lieu à autant de peines distinctes que de qualifications retenues, cumulables sans limite légale',
      'Suppose plusieurs actions matérielles distinctes, commises à des moments différents, chacune donnant lieu à une peine propre et entièrement distincte des autres peines prononcées',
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
    question:
      'Un juge doit fixer la peine d’un prévenu dont la personnalité est difficile, pour des faits commis dans des circonstances particulières. Que lui permet la personnalisation de la peine ?',
    options: [
      'Fixer la peine au maximum légal, dès lors que la personnalité de l’auteur lui paraît la justifier',
      'Adapter la peine à l’auteur et aux circonstances des faits, dans les limites fixées par la loi',
      'Dépasser le maximum légal, si la personnalité de l’auteur et les circonstances le justifient',
      'Tenir compte des seules circonstances des faits, à l’exclusion de la personnalité de leur auteur',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    article: 'Art. 132-24 C. pén.',
    explication:
      'La personnalisation permet au juge d’adapter la peine à la personnalité de l’auteur et aux circonstances de l’infraction, mais toujours dans les limites fixées par la loi (art. 132-24 du code pénal). Le piège principal l’autorise à dépasser le maximum légal : la personnalisation joue à l’intérieur des peines encourues, jamais au-delà.',
  },
];

/** Questions transversales « cours » (synthèse) — à enrichir. */
const quizQuestionsCoursSynth: QuizQuestion[] = [
  {
    id: 'cours-01',
    question:
      'L’officier de police judiciaire peut-il, en toute hypothèse, procéder seul à tous les actes de son ressort ?',
    options: [
      'Oui, sans limite : son habilitation couvre tous les actes, même sans formalité particulière',
      'Non : certaines formalités (garde à vue, perquisitions au domicile, etc.) relèvent de cadres et niveaux d’habilitation précis',
      'Non : seul le juge d’instruction peut agir',
      "Non : seul le procureur de la République peut accomplir, sans aucune exception, l'ensemble des actes relevant de l’enquête en cours",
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
      "Sanctionner la personne soupçonnée et lui faire exécuter par avance une partie de la peine qu'elle encourt",
      'Permettre les vérifications d’identité et les palpations de sûreté uniquement',
      'Faciliter l’enquête (auditions, confrontations, etc.) dans le respect des droits de la personne',
      'Permettre l’exécution immédiate d’une peine d’emprisonnement avant tout jugement définitif',
    ],
    correctIndex: 2,
    theme: 11,
    domaine: 'Procédure pénale',
    article: 'Art. 62-2 C.P.P.',
    explication:
      "La garde à vue est une mesure d'enquête, non une sanction : elle permet les auditions, confrontations et vérifications nécessaires à la manifestation de la vérité, dans le respect des droits de la personne (art. 62-2 C.P.P.).",
  },
  {
    id: 'cours-03',
    question: 'Une perquisition au domicile hors consentement nécessite en principe :',
    options: [
      'Uniquement l’accord du chef de service',
      'Une décision judiciaire (sauf cas légaux particuliers prévus par le CPP, ex. flagrance)',
      'La seule présence de deux témoins majeurs choisis par les enquêteurs',
      'L’autorisation écrite du procureur de la République, en toute hypothèse et sans exception',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    article: 'Art. 76 C.P.P.',
    explication:
      "Hors flagrance et hors assentiment exprès de l'occupant, la perquisition au domicile nécessite une autorisation judiciaire, en principe celle du juge des libertés et de la détention en enquête préliminaire (art. 76 C.P.P.).",
  },
  {
    id: 'cours-04',
    question: 'L’action civile peut être exercée :',
    options: [
      'Devant le juge civil uniquement, la juridiction répressive ne pouvant jamais allouer de réparation',
      'Devant la juridiction répressive saisie de l’action publique, ou séparément devant le juge civil',
      'Devant le juge civil uniquement, après une condamnation pénale devenue définitive au préalable',
      'Devant la juridiction répressive uniquement, le juge civil étant incompétent pour ce dommage',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    article: 'Art. 2 et 3 C.P.P.',
    explication:
      'L’action civile en réparation du dommage causé par l’infraction peut être exercée devant la juridiction répressive saisie de l’action publique ou séparément devant le juge civil (art. 2 et 3 du code de procédure pénale). Le piège de la condamnation définitive préalable est faux : la victime n’a pas à attendre une condamnation pour agir, elle choisit sa voie.',
  },
  {
    id: 'cours-05',
    question: 'Le parquet exerce :',
    options: [
      'Un pouvoir de jugement dans tous les dossiers transmis par les services',
      'L’action publique et peut renoncer à l’action publique dans les cas prévus par la loi',
      'Le pouvoir de prononcer les peines et de statuer sur la culpabilité des personnes poursuivies',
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
      "La seule motivation psychologique de l'auteur au moment des faits",
      'Le comportement (acte ou omission) et ses circonstances factuelles décrites par la loi',
      'La faute ou l’intention de l’auteur, appréciée au moment de la commission des faits',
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
      "La seule intention de commettre l'infraction, manifestée par des propos mais sans début d'exécution",
      'Des débuts d’exécution manqués sans lien avec l’infraction',
      'Un début d’exécution de l’infraction lorsque la loi la sanctionne (exceptions pour infractions purement formelles)',
      'Un acte préparatoire éloigné des faits, dès lors que l’intention de l’auteur est établie',
    ],
    correctIndex: 2,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 121-5 C. pén.',
    explication:
      "La tentative punissable (art. 121-5 C. pén.) suppose un commencement d'exécution, suspendu ou ayant manqué son effet en raison de circonstances indépendantes de la volonté de l'auteur, dans les cas où la loi la réprime.",
  },
  {
    id: 'cours-08',
    question: 'En procédure, une nullité « substantielle » vise surtout :',
    options: [
      'Les fautes de forme sans incidence sur les droits des parties',
      'Les atteintes aux droits de la défense ou aux principes fondamentaux du procès',
      'Les simples erreurs matérielles de date relevées dans un procès-verbal',
      'Toute irrégularité de forme, même sans atteinte aux droits d’une partie au procès',
    ],
    correctIndex: 1,
    theme: 15,
    domaine: 'Procédure pénale',
    article: 'Art. 802 C.P.P.',
    explication:
      "Une nullité substantielle sanctionne la violation d'une formalité essentielle, notamment lorsqu'elle porte atteinte aux droits de la défense ; hors nullités textuelles, le prononcé suppose en principe un grief (art. 802 C.P.P.).",
  },
  {
    id: 'cours-09',
    question: 'La distinction crime / délit est déterminante notamment pour :',
    options: [
      'La juridiction de jugement et la peine encourue, sans effet sur l’instruction',
      'La compétence d’enquête et de jugement, les délais et les modes d’instruction',
      'Les délais de prescription et la peine encourue, sans effet sur la juridiction saisie',
      'La durée de la garde à vue et les pouvoirs de l’OPJ, sans effet sur le jugement',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      'La distinction crime / délit détermine notamment la juridiction de jugement (cour d’assises ou tribunal correctionnel), le caractère obligatoire ou facultatif de l’instruction et les délais de prescription. Le piège principal est de la réduire à la juridiction et à la peine : elle commande aussi le mode d’instruction — obligatoire pour les crimes, facultative pour les délits — et les délais applicables.',
  },
  {
    id: 'cours-10',
    question: 'Une victime qui se constitue partie civile :',
    options: [
      'Elle devient partie au procès pénal et peut demander réparation de son préjudice',
      'Elle devient partie au procès pénal, mais ne peut demander que le prononcé d’une peine',
      'Elle reste un simple témoin, dont les demandes sont transmises par le ministère public',
      'Elle se substitue au ministère public et décide seule de l’exercice de l’action publique',
    ],
    correctIndex: 0,
    theme: 14,
    domaine: 'Procédure pénale',
    article: 'Art. 2 C.P.P.',
    explication:
      'En se constituant partie civile, la victime devient partie au procès pénal et peut demander réparation du préjudice résultant directement de l’infraction devant la juridiction répressive (art. 2 du code de procédure pénale). Le piège de la substitution au ministère public est faux : l’action publique reste exercée par le parquet, la partie civile défend son indemnisation.',
  },
  {
    id: 'cours-11',
    question: 'La provocation d’une infraction, lorsqu’elle est punissable, sanctionne plutôt :',
    options: [
      'La seule pensée criminelle, même restée sans aucun acte extérieur',
      'Les actes d’incitation à commettre une infraction (selon les conditions de la loi)',
      'Les faits matériels accomplis par l’auteur principal lors de l’exécution de l’infraction',
      'Les erreurs de qualification',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 121-7 C. pén.',
    explication:
      "La provocation punissable vise les actes d'incitation à commettre une infraction : comme mode de complicité, par dons, promesses, menaces, abus d'autorité ou instructions (art. 121-7 C. pén.), ou comme infraction autonome lorsque la loi le prévoit.",
  },
  {
    id: 'cours-12',
    question:
      'Une personne placée en garde à vue demande à s’entretenir avec un avocat et à garder le silence. À quoi sert alors son audition par l’officier de police judiciaire ?',
    options: [
      'À recueillir sa déclaration en se passant de l’avocat, dès lors qu’elle a été informée de ses droits',
      'À recueillir sa déclaration dans le respect du droit au silence et de l’assistance d’un avocat',
      'À lui faire reconnaître les faits avant l’arrivée de l’avocat, pour gagner du temps sur la mesure',
      'À procéder, à l’occasion de l’audition, à la perquisition complète de son domicile personnel',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    article: 'Art. 63-1 et 63-4-1 C.P.P.',
    explication:
      'L’audition du gardé à vue recueille ses déclarations après notification de ses droits, notamment le droit de se taire et l’assistance d’un avocat (art. 63-1 et 63-4-1 du code de procédure pénale) : demander un avocat ou garder le silence ne supprime pas l’audition, il l’encadre. Le piège principal s’en passe dès l’information des droits donnée : l’assistance de l’avocat est un droit effectif, pas une simple information.',
  },
  {
    id: 'cours-13',
    question: 'En garde à vue, l’information des droits fondamentaux doit en principe intervenir :',
    options: [
      'Après la première audition, dès que la personne a pu s’exprimer librement sur l’ensemble des faits',
      'Dès le début de la mesure, de façon compréhensible, avant toute audition utile',
      'Au moment de la décision de prolongation, avant l’expiration du premier délai de vingt-quatre heures',
      'Avant la présentation devant le magistrat, une fois les auditions sur les faits entièrement terminées',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      'Les droits (nature des faits, droit au silence, avocat, etc.) doivent être notifiés dès le début de la mesure : c’est un maillon critique des procès-verbaux et des contrôles de régularité, et le défaut de notification des droits en garde à vue expose la procédure à la nullité. Le piège de l’information après la première audition est faux : une audition menée avant cette information serait irrégulière.',
  },
  {
    id: 'cours-14',
    question: 'Le procès-verbal doit permettre en priorité de :',
    options: [
      'Se substituer à la décision du magistrat en tranchant par avance la qualification définitive des faits reprochés à la personne mise en cause',
      'Reconstituer les faits constatés, les personnes, les lieux, les heures et les suites données, de manière fidèle et vérifiable',
      'Relater uniquement les déclarations recueillies et les conclusions juridiques tirées par l’enquêteur de service',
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
      'Informer la personne des suites pénales encourues et de la peine maximale applicable',
      'Assurer que la personne comprend la nature de la mesure et les droits applicables (loyauté et lisibilité)',
      'Recueillir le consentement écrit de la personne à la mesure qui lui est notifiée',
      'Clore l’acte d’enquête et rendre la mesure définitive à l’égard de la personne',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      'La notification d’une mesure garantit que la personne en comprend la nature, les motifs et les droits qui s’y attachent ; elle conditionne la loyauté de la procédure et l’exercice effectif des droits. Le piège principal est le consentement : notifier n’est pas recueillir un accord — la mesure s’impose à la personne, mais elle doit la comprendre pour pouvoir exercer ses droits.',
  },
  {
    id: 'cours-16',
    question:
      'Lors d’une course-poursuite après un refus d’obtempérer, le conducteur met gravement en danger les piétons présents. Quelle conduite l’équipage doit-il adopter ?',
    options: [
      'Poursuivre le véhicule jusqu’à son interception, quel que soit le danger pour les tiers présents',
      'Adapter la poursuite au danger, la suspendre si elle devient trop risquée et rendre compte',
      'Interrompre aussitôt toute poursuite, le refus d’obtempérer ne justifiant jamais de suivi',
      'Employer immédiatement les moyens d’interception les plus contraignants dont il dispose',
    ],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    explication:
      'La réponse doit rester proportionnée au danger, être documentée et conforme aux règles d’emploi : le procès-verbal expose le déroulé et le compte rendu est fait. Le piège de la poursuite à tout prix est faux : quand le danger pour les tiers devient majeur, poursuivre coûte que coûte n’est pas attendu, pas plus que l’abandon systématique dès le premier refus.',
  },
  {
    id: 'cours-17',
    question: 'Un enregistrement audiovisuel d’audition ou d’interpellation s’inscrit surtout dans une logique de :',
    options: [
      'Remplacement intégral du procès-verbal d’audition, qui n’a alors plus à être rédigé ni signé par les enquêteurs',
      'Traçabilité et loyauté des opérations, dans le respect du cadre procédural et des droits de la personne',
      'Preuve unique et définitive des faits, dispensant de toute audition contradictoire ultérieure de la personne entendue',
      'Diffusion aux parties et au public, pour garantir la transparence complète de l’enquête en cours de réalisation',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      'Tu retiens la traçabilité et la loyauté : l’enregistrement audiovisuel sécurise le déroulement des auditions ou interpellations qu’il concerne, dans le respect du cadre procédural et des droits de la personne. Le piège principal est la substitution au procès-verbal : l’enregistrement ne le remplace pas, le procès-verbal continue de relater les opérations et reste l’acte de référence.',
  },
  {
    id: 'cours-18',
    question:
      'Tu as besoin des relevés d’un compte bancaire pour ton enquête. Quelle forme doit prendre ta réquisition adressée à la banque ?',
    options: [
      'Une demande orale suffit, la banque étant un professionnel habitué à répondre aux services d’enquête',
      'Une réquisition écrite, motivée et limitée aux nécessités de l’enquête, mentionnant l’autorité de saisine',
      'Une réquisition écrite, qui peut viser tous les documents du tiers sans lien précis avec les faits',
      'Une demande orale, confirmée ensuite par écrit, sans qu’aucune copie soit conservée au dossier de procédure',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    article: 'Art. 60-1 C.P.P.',
    explication:
      'La réquisition à un tiers (art. 60-1, 77-1-1 ou 99-3 du code de procédure pénale selon le cadre) est écrite, précise les documents ou informations demandés et reste circonscrite aux nécessités de l’enquête. Le piège principal vise tous les documents sans lien avec les faits : une réquisition trop large dépasse son objet et expose l’acte à la nullité.',
  },
  {
    id: 'cours-19',
    question: 'Le rapport de synthèse d’enquête sert principalement à :',
    options: [
      'Présenter la seule version des faits retenue par la victime, pour appuyer sa constitution de partie civile',
      'Offrir une vision structurée des faits, des investigations et des pièces pour le parquet / la juridiction',
      'Résumer les dépositions des témoins, sans mentionner les investigations menées ni les pièces recueillies',
      'Fixer définitivement la qualification des faits et la peine que la juridiction devra prononcer à l’audience',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      'Le rapport de synthèse présente de façon structurée les faits, les investigations menées et les pièces du dossier, pour permettre au parquet ou à la juridiction d’apprécier les suites à donner. Le piège du résumé des seules dépositions est faux : le rapport couvre aussi les investigations et les pièces, pas uniquement ce que les témoins ont déclaré.',
  },
  {
    id: 'cours-20',
    question:
      'En cours d’enquête, tu hésites entre une qualification criminelle et une qualification délictuelle pour des faits de violences. Que fais-tu ?',
    options: [
      'Tu retiens seul la qualification la plus sévère et tu poursuis l’enquête sans en référer au magistrat',
      'Tu rends compte au parquet ou au magistrat instructeur en transmettant les éléments factuels décisifs',
      'Tu retiens seul la qualification la plus favorable au mis en cause et tu clos le dossier en l’état',
      'Tu saisis la juridiction de jugement pour qu’elle tranche elle-même la qualification à retenir',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication:
      'En cas de doute sur la qualification ou la compétence, tu rends compte sans délai au procureur de la République ou au magistrat instructeur, en lui transmettant les éléments factuels décisifs : la décision d’orientation lui appartient. Le piège principal est de trancher seul, dans un sens ou dans l’autre : l’OPJ constate et qualifie provisoirement pour les besoins de l’enquête, mais il ne décide ni de la qualification définitive ni des suites, et il ne saisit pas lui-même une juridiction de jugement.',
  },
  {
    id: 'cours-21',
    question: 'La saisie de données « en volumétrie » impose notamment :',
    options: [
      'Un cadrage large : saisir l’ensemble du support, l’exploitation étant triée ensuite selon les besoins de l’enquête',
      'Un cadrage précis (périmètre, moyens, traçabilité) et une exploitation compatible avec les droits et la finalité de l’enquête',
      'Une copie intégrale du support saisi, sans traçabilité particulière des opérations d’exploitation réalisées',
      'Une exploitation limitée aux seuls fichiers nommés dans la décision, sans aucune extension aux données liées aux faits',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      'La saisie de données informatiques doit être précisément cadrée — périmètre, moyens, copie et traçabilité — et son exploitation limitée à la finalité de l’enquête, dans le respect des droits des personnes concernées. Le piège principal est le cadrage large avec tri après coup : saisir tout le support pour ne trier qu’ensuite inverse la logique, le périmètre doit être défini et tracé avant l’exploitation.',
  },
  {
    id: 'cours-22',
    question: 'Un témoin entendu librement (hors statut de gardé à vue) :',
    options: [
      'A systématiquement droit à un avocat pendant l’audition',
      'Doit décliner son identité et dire la vérité, sans avocat systématique ; ses droits diffèrent de ceux du gardé à vue',
      'Ne peut jamais être confrontée aux autres personnes entendues ni aux victimes des faits',
      "Peut garder le silence sur les faits et refuser de répondre à l'ensemble des questions qui lui sont posées par les enquêteurs",
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "Le témoin entendu par l'OPJ doit décliner son identité et déposer ; il ne prête pas serment à ce stade et n'a pas d'avocat systématique, contrairement au gardé à vue.",
  },
  {
    id: 'cours-23',
    question: 'La « COPJ » (convocation par officier de police judiciaire) s’inscrit dans la chaîne :',
    options: [
      'De classement sans suite : elle met fin aux poursuites et dispense la personne de comparaître devant un juge',
      'De mise en mouvement / poursuite : informer et contraindre la personne à se présenter devant la juridiction compétente',
      'De clôture de l’enquête : elle fige définitivement les investigations, sans aucune audience devant une juridiction',
      'De garde à vue différée : elle place la personne sous contrainte jusqu’à sa présentation devant la juridiction saisie',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      'Tu retiens la chaîne des poursuites : la convocation par officier de police judiciaire informe la personne des faits qui lui sont reprochés et la contraint à se présenter devant la juridiction compétente, à la date fixée. Le piège principal est le classement sans suite : lui met fin aux poursuites, alors que la COPJ fait exactement l’inverse, elle lance la phase de jugement.',
  },
  {
    id: 'cours-24',
    question:
      'Au cours d’une enquête, un acte a été accompli en méconnaissant une formalité prévue par le code. Quelle conséquence peut en tirer le juge saisi du dossier ?',
    options: [
      'Aucune : une irrégularité d’enquête reste toujours sans effet sur la suite de la procédure pénale',
      'Une nullité de l’acte, selon la nature de l’irrégularité et le grief causé aux droits de la défense',
      'Une nullité automatique de toute la procédure, même si l’irrégularité n’a causé aucun grief à personne',
      'Une régularisation tacite de l’acte, dès lors que les poursuites ont été engagées contre la personne',
    ],
    correctIndex: 1,
    theme: 15,
    domaine: 'Procédure pénale',
    article: 'Art. 802 C.P.P.',
    explication:
      'Un acte d’enquête irrégulier peut entraîner la nullité de l’acte et des actes subséquents, selon la nature de l’irrégularité et l’existence d’un grief pour les droits de la défense (art. 802 du code de procédure pénale). Le piège principal rend la nullité automatique : hors nullités d’ordre public, pas de nullité sans grief démontré.',
  },
  {
    id: 'cours-25',
    question: 'La qualification provisoire dans un PV d’enquête doit :',
    options: [
      "Être définitive et figée dès la rédaction du tout premier procès-verbal d'enquête établi par le service",
      'Reposer sur les faits constatés et laisser place à la saisine du parquet pour affinements',
      'Lier définitivement le parquet et la juridiction de jugement saisis du dossier',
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
    question:
      'Un mineur de quinze ans est placé en garde à vue pour un vol aggravé. Quelle vigilance procédurale s’impose ?',
    options: [
      'Tu appliques exactement les mêmes formalités qu’à un majeur, l’âge ne changeant rien à la procédure',
      'Tu informes les titulaires de l’autorité parentale et tu garantis l’assistance d’un avocat et l’enregistrement audiovisuel',
      'Tu entends le mineur sans avocat pour aller plus vite, ses parents étant simplement informés à la fin',
      'Tu renonces à tout examen médical et à tout avis au parquet, le mineur étant traité comme un majeur',
    ],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPS',
    explication:
      'La procédure s’adapte à l’âge et à la vulnérabilité du mineur : information des titulaires de l’autorité parentale, assistance d’un avocat dès le début de la garde à vue, examen médical d’office et enregistrement audiovisuel obligatoire des auditions. Le piège principal est d’appliquer le régime du majeur : pour un mineur, ces garanties renforcées ne sont pas facultatives, et leur omission expose la procédure à la nullité.',
  },
  {
    id: 'cours-27',
    question: 'Les infractions en série ou les personnes vulnérables dans un même dossier commandent :',
    options: [
      'Le regroupement des faits par auteur présumé, en laissant de côté la chronologie des faits',
      'Une structuration des faits (personnes / lots / chronologie) pour préparer qualification et défendabilité des actes',
      'La transmission rapide du dossier au magistrat, sans tri préalable des faits ni des victimes',
      'La qualification unique des faits, retenue dès le premier acte pour l’ensemble du dossier',
    ],
    correctIndex: 1,
    theme: 1,
    domaine: 'DPS',
    explication:
      'Face à des infractions en série ou des victimes vulnérables, structurer le dossier par personnes, faits et chronologie permet des qualifications précises et des actes d’enquête défendables devant le magistrat. Le piège principal est la qualification unique dès le premier acte : en série, chaque fait et chaque victime doivent être individualisés, sinon les qualifications se mélangent et les actes deviennent fragiles.',
  },
  {
    id: 'cours-28',
    question: 'Pour l’épreuve d’articulation, le fil conducteur attendu est en général :',
    options: [
      "Une liste d'articles du code, sans lien avec les faits ni avec les actes d'enquête réalisés",
      'Faits → qualification(s) → cadre procédural → actes réalisés ou à réaliser → suites judiciaires pertinentes',
      'Qualification(s) → faits constatés → peines encourues → identité des personnes mises en cause',
      'La copie d’un modèle sans adaptation au sujet',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "L'articulation attendue enchaîne les faits, leur qualification, le cadre procédural, les actes d'enquête réalisés ou à réaliser, puis les suites judiciaires envisagées.",
  },
];

/**
 * Rattachement des questions historiques (lot correctif immédiat
 * 2026-12-31, audit points 4 et 8) : toute question sans
 * `fondamentalSlug` reçoit le slug et la `notion` de la table
 * `QUIZ_QUESTIONS_HISTORIQUES_LIENS`. Les questions déjà rattachées
 * (banque Fondamentaux) ne sont jamais réécrites.
 */
function rattacherQuestionsHistoriques(questions: QuizQuestion[]): QuizQuestion[] {
  return questions.map((question) => {
    if (question.fondamentalSlug) return question;
    const lien = QUIZ_QUESTIONS_HISTORIQUES_LIENS[question.id];
    return lien
      ? { ...question, fondamentalSlug: lien.fondamentalSlug, notion: lien.notion }
      : question;
  });
}

export const quizQuestions: QuizQuestion[] = rattacherQuestionsHistoriques([
  ...excludeCadreLegalQuizQuestions(quizQuestionsRaw),
  ...quizQuestionsCoursSynth,
  ...quizQuestionsRenfort,
]);
