/**
 * Trame de référence du rapport de synthèse — source unique.
 *
 * Support de formation de Kevin : « A14_04_Rapp_synth_1024 » (modèle rempli,
 * affaire POTIN / DESVIGNES, Clermont-Ferrand). C'est LA structure enseignée
 * pour l'épreuve 2 : méthodologie publique, atelier Premium, sujets
 * d'entraînement et correction IA s'y réfèrent tous.
 *
 * La même trame figure aussi dans le panneau-modèle sous la référence du
 * support « B7_02_RAPP_SYNT_1024 » (affaire VERT / VILLA, enquête Bravo) :
 * les deux codes désignent la même structure en 16 points de passage.
 * Les exemplaires remplis de la trame sont les rapports des enquêtes
 * Alpha (`alpha-rapport-transcription.ts`, affaire POTIN / DESVIGNES) et
 * Bravo (`bravo-rapport-transcription.ts`, affaire VERT / VILLA).
 *
 * Les phrases types ci-dessous sont celles du modèle, mot pour mot pour
 * les formules imposées ; les passages entre crochets sont à adapter au
 * dossier traité.
 */
export const TRAME_RAPPORT_REFERENCE = 'A14_04_Rapp_synth_1024' as const;

/** Référence du même modèle dans le support de l'enquête Bravo. */
export const TRAME_RAPPORT_REFERENCE_BRAVO = 'B7_02_RAPP_SYNT_1024' as const;

/** Phrase d'accroche imposée (point 9 de la trame). */
export const PHRASE_ACCROCHE_RAPPORT =
  "J'ai l'honneur de vous rendre compte des résultats de l'enquête diligentée en [cadre d'enquête] avec l'assistance de [assistants du service], et pour laquelle vous avez été constamment informé.";

/** Phrase type de qualification de la CONCLUSION (point 12 de la trame). */
export const PHRASE_CONCLUSION_QUALIFICATION_RAPPORT =
  'Des éléments rassemblés au cours de cette enquête, il ressort que le nommé [NOM Prénom] pourrait être poursuivi pour [qualification complète], faits prévus par les articles […] du code pénal et réprimés par l’article […] du code pénal.';

/** Phrase type de suites de la CONCLUSION (point 13 de la trame). */
export const PHRASE_CONCLUSION_SUITES_RAPPORT =
  'A l’issue de la garde à vue qui s’est déroulée sans incident, et conformément à vos instructions, [NOM Prénom] était remis en liberté et convoqué à l’audience du tribunal correctionnel de [ville] en date du [date] à [heure] heures.';

/** Phrase type pour une mesure prise avec l'accord du parquet (dans L'ENQUETE). */
export const PHRASE_SUITE_ACCORD_RAPPORT = 'Suite à votre accord, […] était restitué(e) à la victime.';

/** Mention de transmission (point 4 de la trame). */
export const MENTION_VOIE_HIERARCHIQUE = 'S/couvert de la voie hiérarchique';

/** Forme type de la rubrique ETAT CIVIL DES MIS EN CAUSE (point 15). */
export const FORME_ETAT_CIVIL_RAPPORT =
  '[NOM Prénom], né le [date] [âge] à [lieu de naissance] ([département]) de [père] et de [mère], [profession], demeurant [adresse complète].';

/** Répartition type des exemplaires (point 16, DESTINATAIRES). */
export const DESTINATAIRES_RAPPORT = [
  'Deux exemplaires au parquet de [ville]',
  'Un exemplaire à la direction territoriale de police judiciaire',
  'Un exemplaire aux archives du service',
] as const;

export type TramePoint = {
  numero: number;
  titre: string;
  detail: string;
};

/** Les 16 points de passage de la trame A14_04, dans l'ordre du modèle. */
export const TRAME_RAPPORT_POINTS: readonly TramePoint[] = [
  {
    numero: 1,
    titre: 'En-tête institutionnel',
    detail: 'République française / Ministère de l’Intérieur / DIPN / service rédacteur.',
  },
  {
    numero: 2,
    titre: 'Titre « RAPPORT DE SYNTHESE » + lieu et date',
    detail: 'Titre souligné, lieu et date de rédaction à droite.',
  },
  {
    numero: 3,
    titre: 'Bloc rédacteur → destinataire',
    detail:
      'Grade, prénom et nom du rédacteur, service — « à » — Monsieur le procureur de la République près le Tribunal Judiciaire de [ville].',
  },
  { numero: 4, titre: '« S/couvert de la voie hiérarchique »', detail: 'Mention de transmission, sans exception.' },
  {
    numero: 5,
    titre: 'OBJET',
    detail: 'Qualification en capitales, date, lieu, victime : « OBJET : VOL … commis le … à … au préjudice de … ».',
  },
  { numero: 6, titre: 'AFFAIRE', detail: '« AFFAIRE : C/ [NOM Prénom du mis en cause] ».' },
  {
    numero: 7,
    titre: 'REFERENCE',
    detail: 'Origine de la saisine ou instructions reçues : « - Initiative du service. », « - Vos instructions téléphoniques. »…',
  },
  {
    numero: 8,
    titre: 'P. JOINTES',
    detail:
      'Numéro de procédure, nombre de procès-verbaux et leurs annexes, copie, scellés transmis au Greffe.',
  },
  {
    numero: 9,
    titre: 'Phrase d’accroche',
    detail: PHRASE_ACCROCHE_RAPPORT,
  },
  {
    numero: 10,
    titre: 'LES FAITS',
    detail: 'Saisine, faits, victime, lieu : date et heure, identité et qualité de la victime, acte initial.',
  },
  {
    numero: 11,
    titre: 'L’ENQUETE',
    detail:
      'Récit chronologique et synthétique des actes et de leurs résultats, y compris négatifs, au passé, un paragraphe par temps fort. Les mesures prises avec l’accord du parquet s’écrivent « Suite à votre accord, … ».',
  },
  {
    numero: 12,
    titre: 'CONCLUSION — qualification',
    detail: PHRASE_CONCLUSION_QUALIFICATION_RAPPORT,
  },
  {
    numero: 13,
    titre: 'CONCLUSION — suites',
    detail: PHRASE_CONCLUSION_SUITES_RAPPORT,
  },
  { numero: 14, titre: 'Signature', detail: 'Le grade du rédacteur, sans nom signé dans le modèle.' },
  {
    numero: 15,
    titre: 'ETAT CIVIL DES MIS EN CAUSE',
    detail: FORME_ETAT_CIVIL_RAPPORT,
  },
  {
    numero: 16,
    titre: 'VU ET TRANSMIS + DESTINATAIRES',
    detail:
      '« VU ET TRANSMIS — Le Commandant de Police [nom du chef de service] », puis la répartition des exemplaires : deux au parquet, un à la direction territoriale de police judiciaire, un aux archives du service.',
  },
] as const;

/**
 * Rubriques de la `structureAttendue` des sujets d'entraînement : la trame
 * A14_04, dans l'ordre, pour un rapport adressé au procureur de la
 * République.
 */
export const STRUCTURE_RAPPORT_A14: readonly string[] = [
  'En-tête institutionnel (République française, Ministère de l’Intérieur, service) et titre « RAPPORT DE SYNTHESE », lieu et date de rédaction',
  'Bloc rédacteur (grade, nom, service) adressé à Monsieur le procureur de la République près le Tribunal Judiciaire, « S/couvert de la voie hiérarchique »',
  'OBJET : qualification en capitales, date, lieu, victime',
  'AFFAIRE : C/ [mis en cause]',
  'REFERENCE : origine de la saisine / instructions reçues',
  'P. JOINTES : numéro de procédure, nombre de procès-verbaux et annexes, copie, scellés transmis au Greffe',
  'Phrase d’accroche : « J’ai l’honneur de vous rendre compte des résultats de l’enquête diligentée… »',
  'LES FAITS : saisine, faits, victime, lieu',
  'L’ENQUETE : récit chronologique et synthétique des actes et de leurs résultats, y compris négatifs',
  'CONCLUSION — qualification : « Des éléments rassemblés au cours de cette enquête, il ressort que le nommé… pourrait être poursuivi pour…, faits prévus par les articles… et réprimés par l’article… »',
  'CONCLUSION — suites : « conformément à vos instructions… » (et « Suite à votre accord… » pour les mesures prises avec l’accord du parquet)',
  'Signature (grade du rédacteur)',
  'ETAT CIVIL DES MIS EN CAUSE : naissance, âge, filiation, profession, domicile',
  'VU ET TRANSMIS (chef de service)',
  'DESTINATAIRES : deux exemplaires au parquet, un à la direction territoriale, un aux archives du service',
];

/**
 * Variante de la trame pour un rapport adressé au juge d'instruction
 * (commission rogatoire) : même structure, destinataire et mentions
 * adaptés.
 */
export const STRUCTURE_RAPPORT_A14_JUGE_INSTRUCTION: readonly string[] = [
  'En-tête institutionnel (République française, Ministère de l’Intérieur, service) et titre « RAPPORT DE SYNTHESE », lieu et date de rédaction',
  'Bloc rédacteur (grade, nom, service) adressé à Monsieur le juge d’instruction près le Tribunal Judiciaire, « S/couvert de la voie hiérarchique »',
  'OBJET : qualification en capitales, date, lieu, victime',
  'AFFAIRE : C/ [mis en cause] (information ouverte contre X le cas échéant)',
  'REFERENCE : commission rogatoire du juge d’instruction (date et référence)',
  'P. JOINTES : numéro de procédure, nombre de procès-verbaux et annexes, copie, scellés transmis au Greffe',
  'Phrase d’accroche : « J’ai l’honneur de vous rendre compte des résultats de l’enquête diligentée en exécution de votre commission rogatoire… »',
  'LES FAITS : saisine, faits, victime, lieu, et premières investigations en flagrance',
  'L’ENQUETE : récit chronologique et synthétique des actes accomplis sur commission rogatoire et de leurs résultats, y compris négatifs',
  'CONCLUSION — qualification : « Des éléments rassemblés au cours de cette enquête, il ressort que le nommé… pourrait être poursuivi pour…, faits prévus par les articles… et réprimés par l’article… »',
  'CONCLUSION — suites : suites données conformément aux instructions du juge d’instruction et diligences restant à accomplir',
  'Signature (grade du rédacteur)',
  'ETAT CIVIL DES MIS EN CAUSE : naissance, âge, filiation, profession, domicile',
  'VU ET TRANSMIS (chef de service)',
  'DESTINATAIRES : exemplaires au juge d’instruction, à la direction territoriale et aux archives du service',
];

/**
 * Bloc de contrôle injecté dans le prompt de la correction IA : la copie
 * est notée sur la conformité à la trame A14_04 et à ses formules
 * imposées, pas sur une structuration générique.
 */
export const TRAME_A14_CONTROLE_CORRECTION = [
  `Structure de référence : la trame ${TRAME_RAPPORT_REFERENCE} du rapport de synthèse (16 points de passage), dans cet ordre :`,
  ...STRUCTURE_RAPPORT_A14.map((rubrique) => `- ${rubrique}`),
  'Contrôle explicite des formules imposées (à vérifier mot pour mot, aux adaptations du dossier près) :',
  `- Accroche : « ${PHRASE_ACCROCHE_RAPPORT} »`,
  `- Qualification : « ${PHRASE_CONCLUSION_QUALIFICATION_RAPPORT} »`,
  `- Suites : la conclusion donne les suites « conformément à vos instructions » ; toute mesure prise avec l’accord du parquet est introduite par « Suite à votre accord, … ».`,
  '- État civil complet de chaque mis en cause : naissance, âge, filiation, profession, domicile.',
  '- Clôture complète : signature (grade), VU ET TRANSMIS par le chef de service, DESTINATAIRES avec la répartition des exemplaires.',
  'Variante commission rogatoire : le destinataire est le juge d’instruction, la REFERENCE cite la commission rogatoire et les suites suivent ses instructions.',
].join('\n');
