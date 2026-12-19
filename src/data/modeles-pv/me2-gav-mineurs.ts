import {
  annexe,
  ME2_ANNEXE_MEDICALE,
  ME2_AVIS_TIERS_ET_COMMUNICATION,
  ME2_CLOTURE_SIGNATURE,
  ME2_DROITS_PLACEMENT,
  ME2_DROITS_SPECIFIQUES_MINEUR,
  ME2_ENTETE_DROIT,
  ME2_ENTETE_GAUCHE,
  ME2_EXAMEN_MEDICAL_OBLIGATOIRE_MINEUR,
  ME2_EXAMEN_MEDICAL_SUR_DEMANDE,
  ME2_MENTION_MER,
  ME2_OBJECTIFS_ET_RAISONS,
  ME2_VISA_GAV_MINEUR,
  me2AssistanceAvocatGav,
  me2Margin,
  me2Ouverture,
  me2RecapDeroulement,
  me2Source,
  mention,
  p,
  r,
  si,
  signature,
} from '@/data/modeles-pv/me2-shared';
import type { ModelePV, PVBloc } from '@/types/pv';

/**
 * Modèles mineurs ME2 : le fascicule décline, pour chaque tranche d'âge,
 * trois PV successifs (placement, prolongation, déroulement et fin).
 * Ils sont regroupés ici en un seul modèle consultable, phases séparées.
 */
type MineurOpts = {
  id: string;
  titre: string;
  source: string;
  objet: string[];
  regime: string[];
  visa: string;
  /** Qualification + seuil + durée + prolongeabilité, notifiés au placement. */
  placement: string;
  /** Formules conditionnelles de seuil au placement. */
  placementConditionnelles: PVBloc[];
  droitsVisa: string;
  examenMedical: string;
  /** Notification de prolongation (condition, autorité, durée). */
  prolongation: string;
  prolongationMedecin: string;
  /** Sort à la fin de la mesure. */
  finSort: string;
  notes: string[];
};

function modeleMineur(o: MineurOpts): ModelePV {
  return {
    id: o.id,
    titre: o.titre,
    source: o.source,
    fascicule: 'ME2',
    categorie: 'gav-mineur',
    isPremium: true,
    cartouche: {
      enteteGauche: ME2_ENTETE_GAUCHE,
      enteteDroit: ME2_ENTETE_DROIT,
      marginGauche: me2Margin(o.objet, o.regime),
    },
    corps: [
      p('--- PLACEMENT (notification du placement et des droits) ---'),
      ...me2Ouverture(o.visa),
      r(5, `${ME2_OBJECTIFS_ET_RAISONS} ${o.placement}`),
      ...o.placementConditionnelles,
      r(6, `--- Information reçue des droits mentionnés ${o.droitsVisa}, l'intéressé(e) nous déclare :`),
      r(7, ME2_DROITS_PLACEMENT),
      si('interpellation en mer', `ajouter au « Je prends acte » : ${ME2_MENTION_MER}`),
      r(8, ME2_DROITS_SPECIFIQUES_MINEUR),
      r(9, ME2_AVIS_TIERS_ET_COMMUNICATION),
      r(10, o.examenMedical),
      r(11, me2AssistanceAvocatGav(true)),
      r(12, ME2_CLOTURE_SIGNATURE),
      signature("L'intéressé(e)", "L'officier de police judiciaire"),
      p('--- PROLONGATION (notification de prolongation) ---'),
      r(
        13,
        '--- Gardé(e) à vue / retenu(e) dans les locaux prévus à cet effet depuis le (date et heure de début de la mesure). Lui notifions, en langue (à préciser) qu’il (elle) comprend :'
      ),
      r(14, o.prolongation),
      r(
        15,
        "--- Rappel effectué des droits mentionnés aux articles 63-3 à 63-4-3 du code de procédure pénale et L. 413-10 du code de la justice pénale des mineurs, l'intéressé(e) nous déclare : « Je prends acte que mes observations tendant à mettre un terme à la mesure dont je fais l'objet ont été présentées au magistrat compétent lorsqu'il a eu à se prononcer sur la prolongation de celle-ci, mais que ce dernier ne leur a pas accordé de suite favorable. » / ou « Je n'ai pas présenté au magistrat compétent d'observations tendant à mettre un terme à la mesure dont je fais l'objet lorsqu'il a eu à se prononcer sur la prolongation de celle-ci. »"
      ),
      r(16, o.prolongationMedecin),
      r(
        17,
        "--- « Vous me rappelez que je dois être assisté(e) d'un avocat de mon choix ou, à défaut, commis d'office ; je prends acte que ce droit comprend la possibilité de m'entretenir avec un avocat dès le début de cette mesure de prolongation et de bénéficier de sa présence lors de mes auditions et confrontations, mais également lors des reconstitutions d'infraction et des présentations pour identification à victime ou témoin. »"
      ),
      r(
        18,
        "--- « Je désire bénéficier de l'assistance d'un avocat. Mon avocat est (préciser identité et coordonnées). Si l'avocat désigné ne peut être contacté, ou s'il déclare ne pas pouvoir se présenter dans un délai de deux heures à compter de l'avis qui lui sera adressé, ou s'il ne s'est pas présenté après l'expiration de ce délai, je prends acte que le bâtonnier sera saisi afin qu'un avocat soit commis d'office. » / ou « Je n'ai pas d'avocat particulier et souhaite un avocat commis d'office. » / ou « Pour le moment, je ne désire pas bénéficier de l'assistance d'un avocat ; je prends acte que je peux revenir sur ma décision à tout moment. Mes représentants légaux pourront le désigner ou demander qu'il m'en soit commis un d'office ; à défaut, le procureur de la République, le juge d'instruction ou l'officier de police judiciaire informera par tout moyen et sans délai le bâtonnier afin qu'il commette un avocat d'office. »"
      ),
      r(19, ME2_CLOTURE_SIGNATURE),
      signature("L'intéressé(e)", "L'officier de police judiciaire"),
      annexe(
        '--- De même suite, annexons au présent : copie de la demande de prolongation ; la décision / autorisation écrite de prolongation du magistrat. Dont acte.'
      ),
      p('--- DÉROULEMENT ET FIN (notification de déroulement et fin) ---'),
      r(
        20,
        '--- Gardé(e) à vue / retenu(e) dans les locaux prévus à cet effet depuis le (date et heure de début de la mesure). Cette mesure étant l’unique moyen de parvenir à l’un au moins des objectifs prévus par l’article 62-2 1° à 6° du code de procédure pénale, en l’espèce : (visa du ou des objectifs), et au vu d’une ou de plusieurs raisons plausibles de soupçonner qu’il (elle) a commis ou tenté de commettre un crime ou un délit puni d’une peine d’emprisonnement, en l’espèce l’infraction de (préciser) commise à (préciser lieu et date).'
      ),
      r(21, o.finSort),
      si(
        'prolongation décidée / autorisée',
        'lui rappeler que le magistrat compétent a décidé / autorisé la prolongation de la mesure du (préciser) au (préciser) (durée).'
      ),
      r(
        22,
        "--- Lui rappelons qu'il (elle) a été entendu(e) du (préciser) au (préciser) en présence de son avocat ; qu'il (elle) a été laissé(e) au repos le reste du temps ; que le (date et heure), il (elle) a pu s'alimenter ; que dès le début de la mesure, (prénom, NOM) a été informé(e) de ses droits."
      ),
      ...me2RecapDeroulement({ mineur: true }),
      r(23, ME2_CLOTURE_SIGNATURE),
      signature("L'intéressé(e)", "L'officier de police judiciaire"),
      annexe(ME2_ANNEXE_MEDICALE),
      mention(
        '--- Le cours garde à vue et audition libre décline ce modèle en trois procès-verbaux distincts (placement, prolongation, déroulement et fin) : en procédure, rédiger un PV par phase, chacun daté, signé et numéroté.'
      ),
    ],
    notesPedagogiques: o.notes,
  };
}

const NOTES_MINEUR_COMMUNES = [
  "Avocat obligatoire pour le mineur : il « doit être assisté ». Si ni le mineur ni ses représentants légaux ne désignent d'avocat, le magistrat ou l'OPJ informe par tout moyen et sans délai le bâtonnier pour commission d'office — l'audition sans avocat est le grief central.",
  "Avis aux représentants légaux (et à la personne ou au service auquel le mineur est confié) dès que le magistrat est avisé, sauf avis contraire de celui-ci ; ils sont aussi informés des droits du mineur et peuvent désigner l'avocat.",
  "Droit à l'accompagnement aux auditions par les représentants légaux ou un adulte approprié, sous conditions (identifiables et joignables, présence non contraire aux intérêts du mineur et ne compromettant pas la procédure).",
  'Vie privée, détention séparée des majeurs, préservation de la santé et liberté de religion ou de conviction : droits spécifiques à notifier expressément au mineur.',
  "Avis à tiers / employeur / autorités consulaires dans les trois heures et communication de trente minutes au plus (art. 63-2) : mêmes délais que pour le majeur, en plus de l'avis obligatoire aux représentants légaux.",
];

/** ME2 n° 6 — Retenue d'un mineur de 10 à 13 ans (p. 121). */
export const modeleMe2RetenueMineur10a13: ModelePV = modeleMineur({
  id: 'me2-06-retenue-mineur-10-13',
  titre: 'Retenue d’un mineur de 10 à 13 ans — placement, prolongation, déroulement et fin',
  source: me2Source(6, 121),
  objet: ['Notification de placement', 'en retenue à'],
  regime: ['PERSONNE MINEURE', '10-13 ans', 'Régime de droit commun'],
  visa: 'Vu les articles 62-2 à 63-4-3 du code de procédure pénale et les dispositions des articles L. 413-1 à L. 413-5, L. 413-12 et suivants, R. 413-1 et R. 413-2 du code de la justice pénale des mineurs.',
  placement:
    "un crime ou un délit puni d'au moins cinq ans d'emprisonnement, en l'espèce l'infraction de (préciser) commise à (préciser lieu et date), qu'avec l'accord préalable et sous le contrôle de (références du magistrat), il (elle) est placé(e) en retenue à compter du (date et heure), moment de (à préciser), pour une durée déterminée par le magistrat et qui ne peut excéder douze heures ; cette mesure est strictement limitée au temps nécessaire à sa déposition et à sa présentation devant le magistrat compétent ou à sa remise à ses représentants légaux ou à la personne ou au service auquel il (elle) est confié(e) ; à titre exceptionnel, la retenue pourra être prolongée par décision motivée du magistrat pour une durée qui ne pourra excéder douze heures, après présentation devant lui, sauf si les circonstances rendent cette présentation impossible.",
  placementConditionnelles: [],
  droitsVisa:
    'aux articles 63-1 à 63-4-4 du code de procédure pénale et L. 413-1 à L. 413-5, R. 413-1 et R. 413-2 du code de la justice pénale des mineurs',
  examenMedical: ME2_EXAMEN_MEDICAL_OBLIGATOIRE_MINEUR,
  prolongation:
    "--- Que, par décision motivée de (références du magistrat) et après sa présentation devant ce magistrat, la retenue dont il (elle) fait l'objet est prolongée à compter du (préciser date et heure) pour une durée qui ne peut excéder douze heures.",
  prolongationMedecin:
    "--- « Je prends acte qu'un médecin, désigné dès le début de la mesure par le magistrat compétent, va m'examiner sans délai ; sauf circonstance insurmontable, l'appel au médecin se fera dans les trois heures à compter du moment de la demande. »",
  finSort:
    "--- Lui notifions, en langue française qu'il (elle) comprend : qu'il est mis fin à cette mesure de retenue le (date et heure de fin de la retenue) et que, conformément aux instructions de (références du magistrat), il (elle) est remis(e) à (prénom, NOM), son (représentant légal / personne ou service auquel il est confié) / ou il (elle) est conduit(e) devant ce magistrat.",
  notes: [
    "Seuil d'entrée : crime ou délit puni d'au moins cinq ans d'emprisonnement. En dessous, pas de retenue possible pour un mineur de 10 à 13 ans.",
    'Accord préalable et contrôle du magistrat obligatoires dès le placement ; durée fixée par le magistrat, douze heures au plus, strictement limitée au temps nécessaire à la déposition, à la présentation ou à la remise.',
    'Prolongation seulement à titre exceptionnel : douze heures au plus, décision motivée, après présentation devant le magistrat sauf si les circonstances rendent cette présentation impossible (à acter).',
    'Examen médical obligatoire, médecin désigné dès le début de la mesure par le magistrat ; nouvel examen en cas de prolongation.',
    ...NOTES_MINEUR_COMMUNES,
  ],
});

/** ME2 n° 7 — Garde à vue d'un mineur de 13 à 16 ans (p. 133). */
export const modeleMe2GavMineur13a16: ModelePV = modeleMineur({
  id: 'me2-07-gav-mineur-13-16',
  titre: 'Garde à vue d’un mineur de 13 à 16 ans — placement, prolongation, déroulement et fin',
  source: me2Source(7, 133),
  objet: ['Notification de placement', 'en garde à vue à'],
  regime: ['PERSONNE MINEURE', '13-16 ans', 'Régime de droit commun'],
  visa: ME2_VISA_GAV_MINEUR,
  placement:
    "un crime ou un délit puni d'une peine d'emprisonnement, en l'espèce l'infraction de (préciser) commise à (préciser lieu et date), qu'il (elle) est placé(e) en garde à vue à compter du (date et heure), moment de (à préciser), pour une durée de vingt-quatre heures.",
  placementConditionnelles: [
    si(
      "délit puni d'une peine d'emprisonnement inférieure à cinq ans",
      'ajouter : « qui, en raison des faits de nature délictuelle n’emportant pas une peine d’emprisonnement égale ou supérieure à cinq ans, ne pourra être prolongée. »'
    ),
    si(
      "crime ou délit puni d'une peine d'emprisonnement supérieure ou égale à cinq ans",
      "ajouter : « qui pourra être éventuellement prolongée d'un nouveau délai de vingt-quatre heures maximum, après présentation devant le magistrat, si la prolongation est l'unique moyen de parvenir à au moins un des objectifs mentionnés aux 1° à 6° de l'article 62-2 du code de procédure pénale ou de permettre, faute de locaux relevant de l'article 803-3, la présentation devant l'autorité judiciaire. »"
    ),
  ],
  droitsVisa:
    'aux articles 63-1 à 63-4-3 du code de procédure pénale et L. 413-6 à L. 413-9, R. 413-1 et R. 413-2 du code de la justice pénale des mineurs',
  examenMedical: ME2_EXAMEN_MEDICAL_OBLIGATOIRE_MINEUR,
  prolongation:
    "--- Que la prolongation de cette mesure étant l'unique moyen de parvenir à l'un au moins des objectifs prévus par l'article 62-2 1° à 6° du code de procédure pénale, en l'espèce : (visa du ou des objectifs), ou de permettre, dans les cas où il n'existe pas dans le tribunal de locaux relevant de l'article 803-3, la présentation de la personne devant l'autorité judiciaire, et au vu d'une ou de plusieurs raisons plausibles de soupçonner qu'il (elle) a commis ou tenté de commettre un crime ou un délit puni d'une peine d'au moins cinq ans d'emprisonnement, en l'espèce l'infraction de (préciser) commise à (préciser lieu et date), et après sa présentation devant (préciser références du magistrat), ce magistrat nous a délivré une autorisation écrite de prolongation de garde à vue d'un nouveau délai de vingt-quatre heures ; cette autorisation est enregistrée sous le numéro (à préciser) ; cette mesure prend effet à compter du (préciser date et heure).",
  prolongationMedecin:
    "--- « Je prends acte qu'un médecin, désigné dès le début de la mesure par le magistrat compétent, va m'examiner sans délai ; sauf circonstance insurmontable, l'appel au médecin se fera dans les trois heures à compter du moment de la demande. »",
  finSort:
    "--- Lui notifions, en langue française qu'il (elle) comprend : qu'il est mis fin à cette mesure de garde à vue le (date et heure de fin de garde à vue) et que, conformément aux instructions de (références du magistrat), il (elle) est remis(e) à (prénom, NOM), son (représentant légal / personne ou service auquel est confié le mineur) / ou il (elle) est conduit(e) devant ce magistrat.",
  notes: [
    "Seuil de prolongation 13-16 ans : crime ou délit puni d'au moins cinq ans d'emprisonnement (et non un an comme le majeur ou le mineur de 16 à 18 ans). En dessous, vingt-quatre heures maximum, sans prolongation.",
    'Prolongation après présentation devant le magistrat, autorisation écrite annexée.',
    'Examen médical obligatoire, médecin désigné dès le début de la mesure par le magistrat ; nouvel examen en prolongation.',
    ...NOTES_MINEUR_COMMUNES,
  ],
});

/** ME2 n° 8 — Garde à vue d'un mineur de 16 à 18 ans (p. 149). */
export const modeleMe2GavMineur16a18: ModelePV = modeleMineur({
  id: 'me2-08-gav-mineur-16-18',
  titre: 'Garde à vue d’un mineur de 16 à 18 ans — placement, prolongation, déroulement et fin',
  source: me2Source(8, 149),
  objet: ['Notification de placement', 'en garde à vue à'],
  regime: ['PERSONNE MINEURE', '16-18 ans', 'Régime de droit commun'],
  visa: ME2_VISA_GAV_MINEUR,
  placement:
    "un crime ou un délit puni d'une peine d'emprisonnement, en l'espèce l'infraction de (préciser) commise à (préciser lieu et date), qu'il (elle) est placé(e) en garde à vue à compter du (date et heure), moment de (à préciser), pour une durée de vingt-quatre heures.",
  placementConditionnelles: [
    si(
      "délit puni d'une peine d'emprisonnement inférieure à un an",
      'ajouter : « qui, en raison des faits de nature délictuelle emportant une peine d’emprisonnement inférieure à un an, ne pourra être prolongée. »'
    ),
    si(
      "crime ou délit puni d'une peine d'emprisonnement supérieure ou égale à un an",
      "ajouter : « qui pourra être éventuellement prolongée d'un nouveau délai de vingt-quatre heures maximum, après présentation devant le magistrat, si la prolongation est l'unique moyen de parvenir à au moins un des objectifs mentionnés aux 1° à 6° de l'article 62-2 du code de procédure pénale ou de permettre, faute de locaux relevant de l'article 803-3, la présentation devant l'autorité judiciaire. »"
    ),
  ],
  droitsVisa:
    'aux articles 63-1 à 63-4-3 du code de procédure pénale et L. 413-6 à L. 413-9, R. 413-1 et R. 413-2 du code de la justice pénale des mineurs',
  examenMedical:
    ME2_EXAMEN_MEDICAL_SUR_DEMANDE +
    "\n--- « Mes représentants légaux, ou à défaut l'adulte désigné ou toute autre personne par moi désignée ou mon avocat, pourront solliciter un examen médical à ma place. »",
  prolongation:
    "--- Que la prolongation de cette mesure étant l'unique moyen de parvenir à l'un au moins des objectifs prévus par l'article 62-2 1° à 6° du code de procédure pénale, en l'espèce : (visa du ou des objectifs), ou de permettre, dans les cas où il n'existe pas dans le tribunal de locaux relevant de l'article 803-3, la présentation de la personne devant l'autorité judiciaire, et au vu d'une ou de plusieurs raisons plausibles de soupçonner qu'il (elle) a commis ou tenté de commettre un crime ou un délit puni d'une peine d'emprisonnement supérieure ou égale à un an, en l'espèce l'infraction de (préciser) commise à (préciser lieu et date), et après sa présentation devant (préciser références du magistrat), ce magistrat nous a délivré une autorisation écrite de prolongation de garde à vue d'un nouveau délai de vingt-quatre heures ; cette autorisation est enregistrée sous le numéro (à préciser) ; cette mesure prend effet à compter du (préciser date et heure).",
  prolongationMedecin:
    "--- « Je désire faire l'objet d'un examen médical. Je prends acte que cet examen peut intervenir sans délai à compter de la demande et que, sauf circonstance insurmontable, l'appel au médecin interviendra dans les trois heures à compter de la demande. » / ou « Je ne désire pas faire l'objet d'un examen médical. Mes représentants légaux, ou à défaut l'adulte désigné ou toute autre personne par moi désignée ou mon avocat, pourront en solliciter un à ma place. »",
  finSort:
    "--- Lui notifions, en langue française qu'il (elle) comprend : qu'il est mis fin à cette mesure de garde à vue le (date et heure de fin de garde à vue) et que, conformément aux instructions de (références du magistrat), il (elle) est remis(e) à (prénom, NOM), son (représentant légal / personne ou service auquel est confié le mineur) / ou il (elle) est conduit(e) devant ce magistrat.",
  notes: [
    "Seuil de prolongation 16-18 ans : crime ou délit puni d'au moins un an d'emprisonnement, comme le majeur ; présentation devant le magistrat et autorisation écrite.",
    "Examen médical sur demande (contrairement aux 10-16 ans où il est obligatoire) : le mineur, mais aussi ses représentants légaux, l'adulte désigné, une personne désignée ou son avocat peuvent le solliciter.",
    ...NOTES_MINEUR_COMMUNES,
  ],
});
