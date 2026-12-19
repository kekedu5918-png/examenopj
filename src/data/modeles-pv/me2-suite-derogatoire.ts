import {
  annexe,
  ME2_ANNEXE_MEDICALE,
  ME2_AVIS_TIERS_ET_COMMUNICATION,
  ME2_CLOTURE_SIGNATURE,
  ME2_DROITS_PLACEMENT,
  ME2_ENTETE_DROIT,
  ME2_ENTETE_GAUCHE,
  ME2_MAJEUR_PROTEGE,
  ME2_MENTION_MER,
  ME2_OBJECTIFS_ET_RAISONS,
  me2Margin,
  me2RecapDeroulement,
  mention,
  p,
  r,
  si,
  signature,
} from '@/data/modeles-pv/me2-shared';
import type { ModelePV, PVBloc } from '@/types/pv';

/**
 * Régime dérogatoire (criminalité et délinquance organisées, trafic de
 * stupéfiants, terrorisme) — modèles paramétrés par phase : un modèle par
 * phase, les différences de régime étant portées par des mentions
 * conditionnelles « Si … : » (visa, durées exceptionnelles, plafonds de
 * report, examen médical). Chaque variante reste ainsi directement
 * utilisable en ne conservant que les mentions de son régime.
 * Couverture : modèles n° 9 à 30 de l’aide procédurale (p. 166 à 228).
 */

function sourceMulti(refs: [number, number][]): string {
  const liste = refs.map(([n, page]) => `n° ${n} (p. ${page})`).join(', ');
  return `Support officiel — La garde à vue et l'audition libre (version au 01/12/2025), modèles ${liste}`;
}

const REGIME_MARGIN = [
  'PERSONNE MAJEURE',
  'Régime dérogatoire : criminalité organisée / stupéfiants / terrorisme (préciser)',
];

/** Visa dérogatoire + variantes stupéfiants passeur / terrorisme. */
function visaDerogatoire(extra = ''): PVBloc[] {
  return [
    r(3, `--- Vu les articles (77, ou 154,) 62-2 à 63-4-3 et 706-88${extra} du code de procédure pénale.`),
    si(
      'trafic de stupéfiants, passeur « in corpore »',
      'viser en outre l’article 706-88-2 du code de procédure pénale.'
    ),
    si(
      'crimes et délits constituant des actes de terrorisme',
      'viser en outre l’article 706-88-1 du code de procédure pénale.'
    ),
  ];
}

function ouvertureDerogatoire(extra = ''): PVBloc[] {
  return [
    r(1, '--- Nous trouvant au service.'),
    r(2, '--- Agissant en matière de (cadre juridique et visa des articles).'),
    ...visaDerogatoire(extra),
    r(4, '--- Faisons comparaître devant nous le (la) nommé(e) : (petite identité).'),
  ];
}

/** Reports dérogatoires : avis à tiers et intervention de l’avocat. */
const REPORTS_DEROGATOIRES: PVBloc[] = [
  si(
    'report de l’avis à tiers / employeur demandé',
    'le magistrat compétent peut décider, pour les nécessités de l’enquête, de différer cet avis : quarante-huit heures au plus sur décision du procureur de la République ou du juge d’instruction, au-delà sur décision du juge des libertés et de la détention ou du juge d’instruction ; le report de l’avis aux autorités consulaires ne peut en aucun cas dépasser la quarante-huitième heure.'
  ),
  si(
    'report de l’intervention de l’avocat',
    'décision écrite et motivée du magistrat pour raisons impérieuses tenant aux circonstances particulières de l’enquête, suspendant aussi l’obligation d’aviser l’avocat : quarante-huit heures au plus en criminalité organisée, soixante-douze heures au plus en matière de trafic de stupéfiants ou de terrorisme ; jusqu’à la fin de la vingt-quatrième heure, décision du procureur de la République, au-delà du juge des libertés et de la détention (en commission rogatoire, du juge d’instruction).'
  ),
];

const AVOCAT_DEROGATOIRE =
  "--- « Je prends acte que j'ai le droit, dès le début de la garde à vue et à tout moment, de demander à être assisté(e) par un avocat de mon choix ou, à défaut, commis d'office. Ce droit comprend la possibilité de m'entretenir avec un avocat et de bénéficier de sa présence lors de mes auditions et confrontations, mais également lors des reconstitutions d'infraction et des présentations pour identification à victime ou témoin ; je pourrai m'entretenir à nouveau avec un avocat dès le début de la première prolongation et à l'issue des quarante-huitième et soixante-douzième heures si les prolongations supplémentaires sont accordées. Je prends acte que le magistrat compétent pourra décider de reporter l'intervention de l'avocat pour des raisons impérieuses tenant aux circonstances particulières de l'enquête. »\n" +
  "--- « Je désire bénéficier de l'assistance d'un avocat. Mon avocat est (préciser identité et coordonnées). Si l'avocat désigné ne peut être contacté, ou s'il déclare ne pas pouvoir se présenter dans un délai de deux heures à compter de l'avis qui lui sera adressé, ou s'il ne s'est pas présenté après l'expiration de ce délai, je prends acte que le bâtonnier sera saisi afin qu'un avocat soit commis d'office. »\n" +
  "--- ou « Je n'ai pas d'avocat particulier et souhaite un avocat commis d'office. »\n" +
  "--- ou « Pour le moment, je ne désire pas bénéficier de l'assistance d'un avocat. Je prends acte que je peux revenir sur ma décision à tout moment. »";

const EXAMEN_DEROGATOIRE =
  "--- « Je prends acte que j'ai le droit de demander à être examiné(e) par un médecin, désigné par le magistrat compétent ou l'officier de police judiciaire, qui se prononcera sur mon aptitude au maintien en garde à vue et procédera à toutes constatations utiles. Vous m'informez que je pourrai solliciter un autre examen médical en cas de première prolongation, et qu'en cas de prolongation supplémentaire je ferai, de droit, l'objet d'un examen médical et que je pourrai en solliciter un autre. »\n" +
  "--- « Je désire faire l'objet d'un examen médical. Je prends acte que cet examen peut intervenir sans délai à compter de la demande et que, sauf circonstance insurmontable, l'appel au médecin interviendra dans les trois heures à compter de la demande. » / ou « Je ne désire pas faire l'objet d'un examen médical. »";

/**
 * Placement dérogatoire — couvre les modèles n° 9 (criminalité organisée,
 * p. 166), n° 15 (stupéfiants, p. 184), n° 16 (passeur « in corpore »,
 * p. 188) et n° 23 (terrorisme, p. 208).
 */
export const modeleMe2SuitePlacementDerogatoire: ModelePV = {
  id: 'me2-suite-placement-derogatoire',
  titre:
    'Notification de placement en garde à vue — régime dérogatoire (criminalité organisée, stupéfiants, terrorisme)',
  source: sourceMulti([
    [9, 166],
    [15, 184],
    [16, 188],
    [23, 208],
  ]),
  fascicule: 'ME2',
  categorie: 'gav-placement',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(['Notification de placement', 'en garde à vue à'], REGIME_MARGIN),
  },
  corps: [
    ...ouvertureDerogatoire(),
    r(
      5,
      `${ME2_OBJECTIFS_ET_RAISONS} un crime ou un délit puni d'une peine d'emprisonnement relevant du régime dérogatoire (préciser le régime : criminalité et délinquance organisées / trafic de stupéfiants / actes de terrorisme), en l'espèce l'infraction de (préciser) commise à (préciser lieu et date).`
    ),
    r(
      6,
      '--- Il (elle) est placé(e) en garde à vue à compter du (date et heure), moment de (à préciser), pour une durée de vingt-quatre heures qui pourra être éventuellement prolongée de vingt-quatre heures sur autorisation du magistrat, si cette prolongation est l’unique moyen de parvenir à au moins un des objectifs mentionnés aux 1° à 6° de l’article 62-2 du code de procédure pénale ou de permettre, dans les cas où il n’existe pas dans le tribunal de locaux relevant de l’article 803-3, la présentation de la personne devant l’autorité judiciaire, puis, si les nécessités de l’enquête l’exigent, de deux nouveaux délais de vingt-quatre heures ou, dérogatoirement, d’un seul délai supplémentaire de quarante-huit heures après présentation devant un magistrat.'
    ),
    si(
      'trafic de stupéfiants, passeur « in corpore »',
      'ajouter : « puis d’un délai supplémentaire exceptionnel de vingt-quatre heures, si le médecin constate la présence de substances stupéfiantes dans mon corps (art. 706-88-2 du code de procédure pénale). » Préciser le lieu de rédaction et, le cas échéant, l’hospitalisation de l’intéressé(e) et l’assistance d’un interprète.'
    ),
    si(
      'crimes et délits constituant des actes de terrorisme',
      'ajouter : « S’il existe un risque sérieux de l’imminence d’une action terroriste en France ou à l’étranger ou que les nécessités de la coopération internationale le requièrent impérativement, cette mesure pourra faire l’objet d’une prolongation supplémentaire exceptionnelle de vingt-quatre heures, renouvelable une fois (art. 706-88-1 du code de procédure pénale). »'
    ),
    r(
      7,
      "--- Information reçue des droits mentionnés aux articles 63-1 à 63-4-2, 706-88 et 706-112-1 du code de procédure pénale, l'intéressé(e) nous déclare :"
    ),
    r(8, ME2_DROITS_PLACEMENT),
    si('interpellation en mer', `ajouter au « Je prends acte » : ${ME2_MENTION_MER}`),
    mention(
      "--- « Je vous informe que je ne fais l'objet d'aucune mesure de protection juridique ou de sauvegarde de justice. »"
    ),
    si('majeur protégé', ME2_MAJEUR_PROTEGE),
    r(9, ME2_AVIS_TIERS_ET_COMMUNICATION),
    r(10, EXAMEN_DEROGATOIRE),
    si(
      'crimes et délits constituant des actes de terrorisme',
      'ajouter : « Vous m’informez également que dès le début de chacune des deux éventuelles prolongations supplémentaires exceptionnelles, je serai obligatoirement examiné(e) par un médecin désigné par le procureur de la République, le juge d’instruction ou l’officier de police judiciaire. »'
    ),
    r(11, AVOCAT_DEROGATOIRE),
    ...REPORTS_DEROGATOIRES,
    r(12, ME2_CLOTURE_SIGNATURE),
    signature("L'intéressé(e)", "L'officier de police judiciaire"),
  ],
  notesPedagogiques: [
    'Condition d’entrée dans le régime : infraction relevant de l’article 706-73 du code de procédure pénale (hors délits douaniers du 21°) ; le régime dérogatoire ne se présume pas, la qualification notifiée doit y entrer expressément.',
    'Schéma des durées à notifier dès le placement : vingt-quatre heures, prolongation de vingt-quatre heures, puis deux prolongations supplémentaires de vingt-quatre heures ou une unique de quarante-huit heures (quatre-vingt-seize heures au total), plus, selon le régime, le délai exceptionnel du passeur « in corpore » (cent vingt heures) ou les deux délais exceptionnels terrorisme (cent quarante-quatre heures).',
    'Examen médical renforcé : en prolongation supplémentaire, examen de droit sans demande, et droit d’en solliciter un autre ; en terrorisme, examen obligatoire dès le début de chaque prolongation exceptionnelle.',
    'Reports allongés mais plafonnés : avis à tiers différable au-delà de quarante-huit heures sur décision du juge des libertés et de la détention ou du juge d’instruction (jamais au-delà de quarante-huit heures pour les autorités consulaires) ; intervention de l’avocat reportable quarante-huit heures (criminalité organisée) ou soixante-douze heures (stupéfiants, terrorisme), par décision écrite et motivée.',
    'Entretiens avec l’avocat : début de mesure, début de première prolongation, puis à l’issue des quarante-huitième et soixante-douzième heures si les prolongations supplémentaires sont accordées — ne pas recopier le rythme du droit commun.',
    'Variante passeur : la notification vise aussi l’article 706-88-2 et le délai exceptionnel conditionné au constat médical de présence de substances dans le corps ; préciser hospitalisation et interprète le cas échéant.',
  ],
};

type ProlongationOpts = {
  id: string;
  titre: string;
  refs: [number, number][];
  objet: string[];
  /** Mention de justification et d’autorisation (rubriques 6-7). */
  justification: PVBloc[];
  examen: string;
  entretienAvocat: string;
  notes: string[];
};

/** Corps commun des notifications de prolongation dérogatoire. */
function prolongationDerogatoire(o: ProlongationOpts): ModelePV {
  return {
    id: o.id,
    titre: o.titre,
    source: sourceMulti(o.refs),
    fascicule: 'ME2',
    categorie: 'gav-prolongation',
    isPremium: true,
    cartouche: {
      enteteGauche: ME2_ENTETE_GAUCHE,
      enteteDroit: ME2_ENTETE_DROIT,
      marginGauche: me2Margin(o.objet, REGIME_MARGIN),
    },
    corps: [
      ...ouvertureDerogatoire(),
      r(
        5,
        '--- Gardé(e) à vue dans les locaux prévus à cet effet depuis le (date et heure de début de la garde à vue).'
      ),
      ...o.justification,
      r(
        8,
        "--- Rappel effectué des droits mentionnés aux articles 63-3-1 à 63-4-2 et 706-88 du code de procédure pénale, l'intéressé(e) nous déclare : « Je prends acte que mes observations tendant à mettre un terme à la mesure dont je fais l'objet ont été présentées au magistrat compétent lorsqu'il a eu à se prononcer sur la prolongation de celle-ci, mais que ce dernier ne leur a pas accordé de suite favorable. » / ou « Je n'ai pas présenté au magistrat compétent d'observations tendant à mettre un terme à la mesure dont je fais l'objet lorsqu'il a eu à se prononcer sur la prolongation de celle-ci. »"
      ),
      r(9, o.examen),
      r(
        10,
        `--- « Vous me rappelez que j'ai le droit de demander à tout moment à être assisté(e) par un avocat de mon choix ou, à défaut, commis d'office. Je prends acte que ce droit comprend la possibilité de m'entretenir avec un avocat ${o.entretienAvocat}, et de bénéficier de sa présence lors de mes auditions et confrontations, mais également lors des reconstitutions d'infraction et des présentations pour identification à victime ou témoin. »`
      ),
      r(
        11,
        "--- « Je désire bénéficier de l'assistance d'un avocat. Mon avocat est (préciser identité et coordonnées). Si l'avocat désigné ne peut être contacté, ou s'il déclare ne pas pouvoir se présenter dans un délai de deux heures à compter de l'avis qui lui sera adressé, ou s'il ne s'est pas présenté après l'expiration de ce délai, je prends acte que le bâtonnier sera saisi afin qu'un avocat soit commis d'office. » / ou « Je n'ai pas d'avocat particulier et souhaite un avocat commis d'office. » / ou « Pour le moment, je ne désire pas bénéficier de l'assistance d'un avocat ; je prends acte que je peux revenir sur ma décision à tout moment. »"
      ),
      ...REPORTS_DEROGATOIRES,
      r(12, ME2_CLOTURE_SIGNATURE),
      signature("L'intéressé(e)", "L'officier de police judiciaire"),
      annexe(
        '--- De même suite, annexons au présent : copie de la demande de prolongation de garde à vue ; l’autorisation écrite de prolongation de garde à vue. Dont acte.'
      ),
    ],
    notesPedagogiques: o.notes,
  };
}

const PRESENTATION_JLD = (duree: string): PVBloc[] => [
  si(
    'enquête de flagrance ou préliminaire',
    `après sa présentation, sur requête de (à préciser : procureur de la République), devant le juge des libertés et de la détention, ce magistrat nous a délivré une autorisation écrite et motivée de prolongation de garde à vue d’un nouveau délai de ${duree}.`
  ),
  si(
    'commission rogatoire',
    `après sa présentation devant (à préciser : juge d’instruction), ce magistrat nous a délivré une autorisation écrite et motivée de prolongation de garde à vue d’un nouveau délai de ${duree}.`
  ),
  mention(
    '--- Cette autorisation écrite de prolongation de garde à vue est enregistrée sous le numéro (à préciser). Cette mesure prend effet à compter du (préciser date et heure).'
  ),
];

const EXAMEN_DE_DROIT =
  "--- « Je prends acte qu'un médecin désigné par le magistrat compétent ou l'officier de police judiciaire va m’examiner sans délai. De droit, je pourrai solliciter un autre examen médical. » / ou « Je souhaite / ne souhaite pas solliciter un autre examen médical. »";

/**
 * Prolongation (24 h → 48 h) dérogatoire — modèles n° 10 (p. 170),
 * n° 17 (p. 192) et n° 24 (p. 212).
 */
export const modeleMe2SuiteProlongationDerogatoire = prolongationDerogatoire({
  id: 'me2-suite-prolongation-derogatoire',
  titre:
    'Notification de prolongation de garde à vue — régime dérogatoire (criminalité organisée, stupéfiants, terrorisme)',
  refs: [
    [10, 170],
    [17, 192],
    [24, 212],
  ],
  objet: ['Notification de prolongation', 'de garde à vue à'],
  justification: [
    r(
      6,
      '--- Lui notifions, en langue (à préciser) qu’il (elle) comprend : que la prolongation de cette mesure étant l’unique moyen de parvenir à l’un au moins des objectifs prévus par l’article 62-2 1° à 6° du code de procédure pénale, en l’espèce : (visa du ou des objectifs), ou de permettre, dans les cas où il n’existe pas dans le tribunal de locaux relevant de l’article 803-3, la présentation de la personne devant l’autorité judiciaire, et au vu d’une ou de plusieurs raisons plausibles de soupçonner qu’il (elle) a commis ou tenté de commettre un crime ou un délit puni d’une peine d’emprisonnement supérieure ou égale à un an relevant du régime dérogatoire (préciser le régime), en l’espèce l’infraction de (préciser) commise à (préciser lieu et date) :'
    ),
    mention(
      '--- (Préciser les références du magistrat) nous a délivré une autorisation écrite de prolongation de garde à vue d’un nouveau délai de vingt-quatre heures, sans présentation préalable.'
    ),
    si(
      'présentation préalable devant le magistrat',
      'remplacer par : « Et après sa présentation devant (préciser les références du magistrat), ce magistrat nous a délivré une autorisation écrite de prolongation de garde à vue d’un nouveau délai de vingt-quatre heures. »'
    ),
    mention(
      '--- Cette autorisation écrite de prolongation de garde à vue est enregistrée sous le numéro (à préciser). Cette mesure prend effet à compter du (préciser date et heure).'
    ),
  ],
  examen:
    "--- « Vous me rappelez que je peux demander à être examiné(e) par un médecin. Je désire faire l'objet d'un examen médical. » / ou « Je ne désire pas faire l'objet d'un examen médical. » / ou « Je refuse d'être examiné(e) par un médecin. »",
  entretienAvocat: 'dès le début de cette mesure de prolongation',
  notes: [
    'Première prolongation : même logique qu’en droit commun (unique moyen, objectifs de l’article 62-2 ou présentation faute de locaux de l’article 803-3, seuil d’un an), autorisation écrite du magistrat annexée avec la demande.',
    'C’est à ce stade que se jouent les reports dérogatoires : avis à tiers différable jusqu’à quarante-huit heures (procureur ou juge d’instruction), intervention de l’avocat reportable quarante-huit heures en criminalité organisée et soixante-douze heures en stupéfiants / terrorisme, par décision écrite et motivée.',
    'Nouvel entretien avec l’avocat dès le début de la prolongation et second examen médical possible sur demande ; l’examen de droit n’intervient qu’à compter des prolongations supplémentaires.',
    'Acter le sort des observations de la personne tendant à mettre fin à la mesure, présentées au magistrat avant sa décision.',
  ],
});

/**
 * Première prolongation supplémentaire (48 h → 72 h) — modèles n° 11
 * (p. 172), n° 18 (p. 194) et n° 25 (p. 214).
 */
export const modeleMe2SuiteProlongationSupp1Derogatoire = prolongationDerogatoire({
  id: 'me2-suite-prolongation-supplementaire-1-derogatoire',
  titre: 'Notification de première prolongation supplémentaire (24 heures) — régime dérogatoire',
  refs: [
    [11, 172],
    [18, 194],
    [25, 214],
  ],
  objet: ['Notification de 1re prolongation', 'supplémentaire (24 heures) à'],
  justification: [
    r(
      6,
      '--- Lui notifions, en langue (à préciser) qu’il (elle) comprend : que, pour les nécessités de l’enquête, et au vu d’une ou de plusieurs raisons plausibles de soupçonner qu’il (elle) a commis ou tenté de commettre un crime ou un délit puni d’une peine d’emprisonnement supérieure ou égale à un an relevant du régime dérogatoire (préciser le régime), en l’espèce l’infraction de (préciser) commise à (préciser lieu et date) :'
    ),
    ...PRESENTATION_JLD('vingt-quatre heures'),
  ],
  examen: EXAMEN_DE_DROIT,
  entretienAvocat: 'dès le début de cette mesure de prolongation',
  notes: [
    'Changement de fondement : les prolongations supplémentaires (art. 706-88) se justifient par les nécessités de l’enquête, à titre exceptionnel, et non plus par les seuls objectifs de l’article 62-2.',
    'Présentation obligatoire de la personne : en flagrance ou préliminaire, décision écrite et motivée du juge des libertés et de la détention sur requête du procureur ; en commission rogatoire, décision du juge d’instruction. Sans présentation, la prolongation supplémentaire est irrégulière.',
    'Examen médical de droit dès cette tranche, sans demande de la personne, qui peut en solliciter un autre ; l’absence d’examen au-delà de quarante-huit heures est un grief majeur.',
    'Entretien avec l’avocat dès le début de la prolongation supplémentaire (puis à l’issue de la soixante-douzième heure si la seconde est accordée) ; vérifier que le report éventuel de l’intervention de l’avocat reste dans son plafond de régime.',
  ],
});

/**
 * Deuxième prolongation supplémentaire (72 h → 96 h) — modèles n° 12
 * (p. 174), n° 19 (p. 196) et n° 26 (p. 216).
 */
export const modeleMe2SuiteProlongationSupp2Derogatoire = prolongationDerogatoire({
  id: 'me2-suite-prolongation-supplementaire-2-derogatoire',
  titre: 'Notification de deuxième prolongation supplémentaire (24 heures) — régime dérogatoire',
  refs: [
    [12, 174],
    [19, 196],
    [26, 216],
  ],
  objet: ['Notification de 2e prolongation', 'supplémentaire (24 heures) à'],
  justification: [
    r(
      6,
      '--- Lui notifions, en langue (à préciser) qu’il (elle) comprend : que, pour les nécessités de l’enquête, et au vu d’une ou de plusieurs raisons plausibles de soupçonner qu’il (elle) a commis ou tenté de commettre un crime ou un délit puni d’une peine d’emprisonnement supérieure ou égale à un an relevant du régime dérogatoire (préciser le régime), en l’espèce l’infraction de (préciser) commise à (préciser lieu et date) :'
    ),
    ...PRESENTATION_JLD('vingt-quatre heures'),
    si(
      'autorisation exceptionnelle sans présentation préalable',
      'à titre exceptionnel, sur requête de (à préciser), le juge des libertés et de la détention (ou, en commission rogatoire, le juge d’instruction) nous a délivré une autorisation écrite et motivée de prolongation d’un nouveau délai de vingt-quatre heures sans présentation préalable ; mentionner les raisons exceptionnelles retenues.'
    ),
  ],
  examen:
    '--- « Vous me rappelez que je peux demander un nouvel examen médical. Je souhaite un nouvel examen médical. » / ou « Je ne souhaite pas de nouvel examen médical. »',
  entretienAvocat: 'dès le début de cette mesure de prolongation',
  notes: [
    'Dernière tranche ordinaire du régime dérogatoire : terme à quatre-vingt-seize heures, sauf délai exceptionnel stupéfiants « in corpore » ou terrorisme.',
    'Présentation en principe obligatoire devant le juge des libertés et de la détention (ou le juge d’instruction en commission rogatoire) ; l’autorisation sans présentation n’est possible qu’à titre exceptionnel et pour cette seule deuxième prolongation supplémentaire — motiver et acter les raisons.',
    'Examen médical : celui de droit a eu lieu à l’entrée dans les prolongations supplémentaires ; ici, nouvel examen possible à la demande de la personne, droit qui doit lui être rappelé.',
    'Plafond de report de l’avocat atteint au plus tard à soixante-douze heures (stupéfiants / terrorisme) ou quarante-huit heures (criminalité organisée) : au-delà, l’assistance ne peut plus être différée.',
  ],
});

/**
 * Prolongation supplémentaire unique de 48 heures (48 h → 96 h) — modèles
 * n° 13 (p. 176), n° 20 (p. 198) et n° 27 (p. 218).
 */
export const modeleMe2SuiteProlongationSuppUniqueDerogatoire = prolongationDerogatoire({
  id: 'me2-suite-prolongation-supplementaire-unique-derogatoire',
  titre: 'Notification de prolongation supplémentaire unique (48 heures) — régime dérogatoire',
  refs: [
    [13, 176],
    [20, 198],
    [27, 218],
  ],
  objet: ['Notification de prolongation', 'supplémentaire unique (48 heures) à'],
  justification: [
    r(
      6,
      '--- Lui notifions, en langue (à préciser) qu’il (elle) comprend : que, pour les nécessités de l’enquête, la durée prévisible des investigations restant à réaliser justifiant un délai supplémentaire unique de quarante-huit heures, et au vu d’une ou de plusieurs raisons plausibles de soupçonner qu’il (elle) a commis ou tenté de commettre un crime ou un délit puni d’une peine d’emprisonnement supérieure ou égale à un an relevant du régime dérogatoire (préciser le régime), en l’espèce l’infraction de (préciser) commise à (préciser lieu et date) :'
    ),
    ...PRESENTATION_JLD('quarante-huit heures'),
  ],
  examen: EXAMEN_DE_DROIT,
  entretienAvocat:
    'dès le début de cette mesure de prolongation ainsi qu’à l’issue de la soixante-douzième heure de la mesure',
  notes: [
    'Alternative aux deux prolongations de vingt-quatre heures : un seul délai de quarante-huit heures, seulement si la durée prévisible des investigations restant à réaliser le justifie — ce motif doit apparaître dans la demande et la décision.',
    'Présentation obligatoire devant le juge des libertés et de la détention (requête du procureur) ou le juge d’instruction en commission rogatoire ; pas d’exception sans présentation pour le délai unique.',
    'Examen médical de droit sans délai dès l’entrée dans la prolongation supplémentaire, plus un autre examen possible à la demande de la personne.',
    'Deux entretiens avec l’avocat sur la tranche : dès le début de la prolongation et à l’issue de la soixante-douzième heure ; ne pas oublier le second, qui ne fait l’objet d’aucune nouvelle notification.',
  ],
});

/**
 * Prolongations exceptionnelles au-delà de 96 heures — modèle n° 21
 * (passeur « in corpore », p. 200) et modèles n° 28 et 29 (terrorisme,
 * 1re et 2e prolongations exceptionnelles, p. 220 et 222).
 */
export const modeleMe2SuiteProlongationExceptionnelle: ModelePV = {
  id: 'me2-suite-prolongation-exceptionnelle-derogatoire',
  titre: 'Notification de prolongation supplémentaire exceptionnelle — passeur « in corpore » ou terrorisme',
  source: sourceMulti([
    [21, 200],
    [28, 220],
    [29, 222],
  ]),
  fascicule: 'ME2',
  categorie: 'gav-prolongation',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(['Notification de prolongation', 'supplémentaire exceptionnelle à'], REGIME_MARGIN),
  },
  corps: [
    r(1, '--- Nous trouvant (lieu de rédaction).'),
    r(
      2,
      '--- Poursuivant l’enquête de flagrance / préliminaire, ou l’exécution de la commission rogatoire délivrée le (date) par (magistrat) et informant contre (personne mise en examen ou X) des chefs de (infractions).'
    ),
    r(3, '--- Vu les articles (relatifs au cadre juridique).'),
    r(4, '--- Vu les articles 62-2 à 63-4-3 et 706-112-1 du code de procédure pénale, et 706-88 du même code.'),
    si(
      'trafic de stupéfiants, passeur « in corpore »',
      'viser en outre l’article 706-88-2 du code de procédure pénale.'
    ),
    si(
      'crimes et délits constituant des actes de terrorisme',
      'viser en outre l’article 706-88-1 du code de procédure pénale.'
    ),
    r(
      5,
      '--- Faisons comparaître devant nous le (la) nommé(e) : (petite identité), en garde à vue depuis le (date et heure de début de la garde à vue).'
    ),
    si('assistance d’un interprète', 'mentionner l’interprète requis et la langue utilisée.'),
    si(
      'trafic de stupéfiants, passeur « in corpore »',
      'lui notifier, en langue (à préciser) qu’il (elle) comprend : qu’au vu d’une ou de plusieurs raisons plausibles de soupçonner qu’il (elle) a commis ou tenté de commettre un crime ou un délit mentionné au 3° de l’article 706-73 du code de procédure pénale, en l’espèce l’infraction de (préciser) commise à (préciser) ; que le médecin a constaté la présence de substances stupéfiantes dans son corps ; et que le juge des libertés et de la détention nous a délivré une autorisation écrite de prolongation exceptionnelle de garde à vue d’un nouveau délai de vingt-quatre heures.'
    ),
    si(
      'crimes et délits constituant des actes de terrorisme',
      'lui notifier, en langue (à préciser) qu’il (elle) comprend : qu’en raison de l’existence d’un risque sérieux de l’imminence d’une action terroriste en France ou à l’étranger, ou des nécessités impératives de la coopération internationale (préciser le motif retenu, et s’il s’agit de la première ou de la deuxième prolongation supplémentaire exceptionnelle), et après sa présentation, sur requête de (à préciser) — ou, en commission rogatoire, sur ordonnance de saisine de (à préciser) — devant le juge des libertés et de la détention, ce magistrat nous a délivré une autorisation écrite et motivée de prolongation de garde à vue d’un nouveau délai de vingt-quatre heures.'
    ),
    mention(
      '--- Cette autorisation écrite de prolongation de garde à vue est enregistrée sous le numéro (à préciser). Cette mesure prend effet à compter du (préciser date et heure).'
    ),
    r(
      6,
      "--- Rappel effectué de ses droits, l'intéressé(e) nous déclare : « Je prends acte que mes observations tendant à mettre un terme à la mesure dont je suis l'objet ont été présentées au magistrat compétent lorsqu'il a eu à se prononcer sur la prolongation de celle-ci, mais que ce dernier ne leur a pas accordé de suite favorable. » / ou « Je n'ai pas présenté au magistrat compétent d'observations tendant à mettre un terme à la mesure dont je suis l'objet lorsqu'il a eu à se prononcer sur la prolongation de celle-ci. »"
    ),
    si(
      'demande d’avis à proche ou employeur non satisfaite depuis le début de la mesure',
      'recueillir sa réitération : « Puisqu’il n’a pas été fait droit à ma demande formulée dès le début de la garde à vue, je désire la réitérer. Je souhaite faire prévenir, à compter de la quatre-vingt-seizième heure de la mesure, (préciser lien éventuel, identité et coordonnées de la ou des personnes à aviser). »'
    ),
    si(
      'trafic de stupéfiants, passeur « in corpore »',
      '« Vous m’informez de mon droit de demander un nouvel examen médical au cours de cette prolongation. Je (ne) désire (pas) faire l’objet d’un autre examen médical. »'
    ),
    si(
      'crimes et délits constituant des actes de terrorisme',
      '« Je prends acte qu’un médecin désigné par le procureur de la République, le juge d’instruction ou l’officier de police judiciaire va m’examiner sans délai, dès le début de cette prolongation supplémentaire exceptionnelle. Je pourrai solliciter un autre examen médical. »'
    ),
    si(
      'personne déjà assistée d’un avocat (passeur « in corpore »)',
      '« Vous m’informez de mon droit de m’entretenir avec mon avocat à l’expiration de la quatre-vingt-seizième heure de garde à vue. Je (ne) souhaite (pas) m’entretenir avec mon avocat. »'
    ),
    r(
      7,
      "--- « Vous me rappelez que j'ai le droit de demander à tout moment à être assisté(e) par un avocat de mon choix ou, à défaut, commis d'office. Je prends acte que ce droit comprend la possibilité de m'entretenir avec un avocat dès le début de cette prolongation supplémentaire exceptionnelle — ou, pour le passeur « in corpore », à l'expiration de la quatre-vingt-seizième heure de garde à vue — et de bénéficier de sa présence lors de mes auditions et confrontations, mais également lors des reconstitutions d'infraction et des présentations pour identification à victime ou témoin. »"
    ),
    r(
      8,
      "--- « Je désire bénéficier de l'assistance d'un avocat. Mon avocat est (à préciser). Si l'avocat désigné ne peut être contacté, ou s'il déclare ne pas pouvoir se présenter dans un délai de deux heures à compter de l'avis qui lui sera adressé, ou s'il ne s'est pas présenté après l'expiration de ce délai, je prends acte que le bâtonnier sera saisi afin qu'un avocat soit commis d'office. » / ou « Je n'ai pas d'avocat particulier et souhaite un avocat commis d'office. » / ou « Pour le moment, je ne désire pas bénéficier de l'assistance d'un avocat ; je prends acte que je peux revenir sur ma décision à tout moment. »"
    ),
    r(9, ME2_CLOTURE_SIGNATURE),
    signature("L'intéressé(e)", "L'officier de police judiciaire"),
    annexe(
      '--- De même suite, annexons au présent : copie de la demande de prolongation de garde à vue ; l’autorisation écrite de prolongation de garde à vue. Dont acte.'
    ),
  ],
  notesPedagogiques: [
    'Au-delà de quatre-vingt-seize heures, il n’existe que deux portes, chacune à conditions strictes : le passeur « in corpore » (un seul délai de vingt-quatre heures, art. 706-88-2) et le terrorisme (deux délais de vingt-quatre heures renouvelables une fois, art. 706-88-1). Aucune prolongation exceptionnelle en criminalité organisée « simple ».',
    'Passeur : la condition est médicale — le médecin doit avoir constaté la présence de substances stupéfiantes dans le corps (examen d’office préalable, certificat annexé) ; sans ce constat, pas d’hyper-prolongation, même si les soupçons sont forts.',
    'Terrorisme : motif alternatif et impératif (risque sérieux d’action terroriste imminente ou nécessités impératives de coopération internationale), présentation obligatoire devant le juge des libertés et de la détention à chaque demande, examen médical obligatoire dès le début de chaque prolongation exceptionnelle.',
    'À la quatre-vingt-seizième heure, la personne dont la demande d’avis à proche ou employeur n’a pas été satisfaite peut la réitérer : recueillir expressément cette réitération, c’est un droit nouveau, pas une formalité.',
    'Entretien avec l’avocat renouvelé (début de la prolongation exceptionnelle en terrorisme, expiration de la quatre-vingt-seizième heure pour le passeur) ; le report de l’intervention de l’avocat est de toute façon épuisé à ce stade (plafond de soixante-douze heures).',
  ],
};

/**
 * Déroulement et fin de garde à vue dérogatoire — modèles n° 14 (p. 178),
 * n° 22 (p. 202) et n° 30 (p. 224).
 */
export const modeleMe2SuiteFinDerogatoire: ModelePV = {
  id: 'me2-suite-deroulement-fin-derogatoire',
  titre:
    'Notification de déroulement et fin de garde à vue — régime dérogatoire (criminalité organisée, stupéfiants, terrorisme)',
  source: sourceMulti([
    [14, 178],
    [22, 202],
    [30, 224],
  ]),
  fascicule: 'ME2',
  categorie: 'gav-fin',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(['Notification de déroulement et', 'fin de garde à vue à'], REGIME_MARGIN),
  },
  corps: [
    r(1, '--- Nous trouvant au service.'),
    r(2, '--- Agissant en matière de (cadre juridique et visa des articles).'),
    r(3, '--- Vu les articles (77, ou 154,) 62-2, 63 à 63-4-3, 63-8, 64 et 706-88 du code de procédure pénale.'),
    si(
      'crimes et délits constituant des actes de terrorisme',
      'viser en outre l’article 706-88-1 du code de procédure pénale.'
    ),
    si(
      'trafic de stupéfiants, passeur « in corpore »',
      'viser en outre l’article 706-88-2 du code de procédure pénale.'
    ),
    r(4, '--- Faisons comparaître devant nous le (la) nommé(e) : (petite identité).'),
    r(5, '--- Gardé(e) à vue dans les locaux prévus à cet effet depuis le (date et heure de début de garde à vue).'),
    r(
      6,
      '--- Cette mesure étant l’unique moyen de parvenir à l’un au moins des objectifs prévus par l’article 62-2 1° à 6° du code de procédure pénale, en l’espèce : (visa du ou des objectifs), et au vu d’une ou de plusieurs raisons plausibles de soupçonner qu’il (elle) a commis ou tenté de commettre un crime ou un délit puni d’une peine d’emprisonnement relevant du régime dérogatoire (préciser le régime), en l’espèce l’infraction de (préciser) commise à (préciser lieu et date).'
    ),
    r(
      7,
      '--- Lui notifions, en langue (à préciser) qu’il (elle) comprend : qu’il est mis fin à cette mesure de garde à vue le (date et heure de fin de garde à vue), et que, conformément aux instructions de (références du magistrat), il (elle) est laissé(e) libre à charge pour lui (elle) de déférer à toute convocation de justice ou de police ultérieure / ou il (elle) est déféré(e) devant ce magistrat.'
    ),
    mention(
      '--- Lui rappelons que le magistrat compétent a autorisé la prolongation de la mesure de garde à vue dont il (elle) a fait l’objet du (préciser) au (préciser) ; puis, le cas échéant, la ou les prolongations supplémentaires du (préciser) au (préciser), et la ou les prolongations exceptionnelles du (préciser) au (préciser).'
    ),
    r(
      8,
      '--- Lui rappelons qu’il (elle) a été entendu(e) du (préciser) au (préciser) avec / sans la présence de son avocat ; qu’il (elle) a été laissé(e) au repos le reste du temps ; que le (date et heure), l’intéressé(e) a pu s’alimenter ; que dès le début de sa garde à vue, (NOM, prénom) a été informé(e) de ses droits.'
    ),
    ...me2RecapDeroulement({ mineur: false }),
    si(
      'garde à vue ayant dépassé quarante-huit heures',
      'l’absence d’avis aux autorités consulaires sur instruction du magistrat et l’absence d’examen médical sont impossibles au-delà de la quarante-huitième heure : acter l’avis consulaire réalisé et l’examen médical de droit de la prolongation supplémentaire (dates et heures).'
    ),
    si(
      'report de l’intervention de l’avocat',
      'rappeler l’autorisation écrite et motivée du magistrat et la date et heure de fin du report, qui ne peut dépasser quarante-huit heures en criminalité organisée et soixante-douze heures en stupéfiants ou terrorisme, puis la présence effective du conseil.'
    ),
    si(
      'personne laissée libre sans convocation (hors commission rogatoire)',
      'l’informer, conformément à l’article 706-105 du code de procédure pénale, que la personne ayant été placée en garde à vue six mois auparavant et qui n’a pas fait l’objet de poursuites peut interroger le procureur de la République dans le ressort duquel la garde à vue s’est déroulée sur la suite donnée ou susceptible d’être donnée à l’enquête, par lettre recommandée avec demande d’avis de réception.'
    ),
    r(9, ME2_CLOTURE_SIGNATURE),
    signature("L'intéressé(e)", "L'officier de police judiciaire"),
    annexe(ME2_ANNEXE_MEDICALE),
    p(
      '--- Annexer également, le cas échéant, les autorisations écrites de prolongation, de prolongation supplémentaire et de prolongation exceptionnelle, ainsi que le certificat médical établissant la présence ou l’absence de substances stupéfiantes dans le corps pour le passeur « in corpore ».'
    ),
  ],
  notesPedagogiques: [
    'Le PV de fin dérogatoire récapitule chaque tranche autorisée (prolongation, prolongations supplémentaires, exceptionnelles) : c’est la pièce qui prouve que le plafond du régime — quatre-vingt-seize, cent vingt ou cent quarante-quatre heures — n’a pas été dépassé.',
    'Au-delà de quarante-huit heures, deux mentions « négatives » deviennent impossibles : l’avis aux autorités consulaires ne peut plus être différé et l’examen médical de droit a dû avoir lieu ; le récapitulatif doit donc les acter positivement.',
    'Report de l’avocat : rappeler l’autorisation écrite et motivée et son terme, dans la limite du plafond du régime (quarante-huit ou soixante-douze heures) ; un report qui déborde le plafond vicie les auditions tenues pendant le débordement.',
    'Information de sortie spécifique : article 706-105 (interroger le procureur six mois après, si la personne laissée libre n’a pas été poursuivie), à ne pas confondre avec l’article 77-2 du droit commun.',
    'Comme en droit commun, chaque diligence aboutit à une issue actée (réalisée, injoignable, différée sur instruction, refusée, carence) et la fouille intégrale / les investigations corporelles internes sont mentionnées expressément.',
  ],
};
