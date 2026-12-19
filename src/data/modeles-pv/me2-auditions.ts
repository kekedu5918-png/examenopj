import {
  annexe,
  ME2_ENTETE_DROIT,
  ME2_ENTETE_GAUCHE,
  ME2_IDENTITE_AUDITION,
  me2Margin,
  me2Source,
  mention,
  r,
  si,
  signature,
} from '@/data/modeles-pv/me2-shared';
import type { ModelePV } from '@/types/pv';

/** ME2 n° 40 — Procès-verbal de confrontation (p. 253). */
export const modeleMe2Confrontation: ModelePV = {
  id: 'me2-40-confrontation',
  titre: 'Procès-verbal de confrontation — personne gardée à vue assistée d’un avocat',
  source: me2Source(40, 253),
  fascicule: 'ME2',
  categorie: 'confrontation',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin([
      'Confrontation entre',
      'M. NOM, prénom, âge,',
      'profession et adresse,',
      'gardé à vue, et',
      'M. NOM, prénom, âge,',
      'profession et adresse',
    ]),
  },
  corps: [
    r(1, '--- Nous trouvant au service.'),
    r(2, '--- Agissant en matière de (cadre juridique et visa des articles).'),
    r(3, '--- Vu les articles (77, ou 154 et) 63-4-2, 63-4-3 et 63-4-5 du code de procédure pénale.'),
    r(
      4,
      '--- Vu les déclarations non concordantes de Monsieur (NOM, prénom) et de Monsieur (NOM, prénom). Assisté du brigadier de police (NOM, prénom), du service.'
    ),
    r(
      5,
      '--- En la présence de Monsieur (NOM, prénom) et de Maître (NOM, prénom), avocat au barreau de (ville), son avocat ; en la présence de Maître (NOM, prénom), avocat au barreau de (ville). Faisons comparaître devant nous Monsieur (NOM, prénom), préalablement extrait de nos locaux de garde à vue.'
    ),
    r(
      6,
      "--- L'informons que, conformément à sa demande, il va être assisté par Maître (NOM) qu'il a préalablement désigné (ou commis d'office). Rappelons à Maître (NOM) et à Maître (NOM) qu'ils ne pourront poser des questions à la personne gardée à vue et à la victime (ou au témoin / à l'autre personne confrontée) qu'à l'issue de la confrontation ; leurs observations écrites éventuelles seront jointes au présent."
    ),
    r(
      7,
      '--- Donnons lecture des déclarations respectives non concordantes de Monsieur (NOM) et de Monsieur (NOM) : M. (NOM) déclare : « (contenu des déclarations) » ; M. (NOM) déclare : « (contenu des déclarations) ».'
    ),
    r(
      8,
      '--- Question : (énoncé de la question posée) ? Réponse de M. (NOM) : « (contenu de la réponse) ». Réponse de M. (NOM) : « (contenu de la réponse) ». [répéter autant de questions que nécessaire, réponses en style direct]'
    ),
    r(
      9,
      "--- Notre confrontation terminée, demandons à Maître (NOM) s'il souhaite poser des questions : question de Maître (NOM) à Monsieur (NOM) : (énoncé) ? Réponse de Monsieur (NOM) : « (contenu) ». Constatons que Maître (NOM) n'a plus de question à poser. Demandons ensuite à Maître (NOM) s'il souhaite poser des questions : question de Maître (NOM) à Monsieur (NOM) : (énoncé) ? Réponse de Monsieur (NOM) : « (contenu) ». Constatons que Maître (NOM) n'a plus de question à poser et que Maître (NOM) et Maître (NOM) nous remettent / ne souhaitent pas formuler d'observations écrites."
    ),
    si(
      'opposition de l’OPJ à une question d’un avocat',
      'mentionner la question écartée et le motif tenant au bon déroulement de l’enquête.'
    ),
    r(
      10,
      '--- Après lecture faite par eux-mêmes (et par Maître (NOM) et par Maître (NOM) en cas de relecture par les avocats), Monsieur (NOM, prénom) et Monsieur (NOM, prénom) persistent et signent avec nous, chacun en ce qui le concerne, et notre assistant, le présent à (heure).'
    ),
    signature('Les intéressés', "L'assistant", "L'officier de police judiciaire"),
    annexe(
      '--- De même suite, annexons au présent les observations écrites présentées par Maître (NOM) et par Maître (NOM).'
    ),
  ],
  notesPedagogiques: [
    'Fondement : déclarations non concordantes préalablement recueillies, dont il est donné lecture aux deux personnes confrontées.',
    "Chaque avocat ne pose ses questions qu'à l'issue de la confrontation, à tour de rôle ; les observations écrites sont annexées, pas intégrées au corps du PV.",
    'Heure de fin et signatures de chaque intéressé « en ce qui le concerne » ; mentionner tout refus de signer.',
    "Si la personne confrontée à la personne gardée à vue est une victime assistée, son avocat dispose des mêmes prérogatives de questions et d'observations (art. 63-4-5).",
  ],
};

/** Droits communs de l'audition libre (crime ou délit puni d'emprisonnement). */
const DROITS_AUDITION_LIBRE_COMMUNS =
  "--- « Vous m'informez de la qualification, de la date et du lieu présumés de l'infraction que je suis soupçonné(e) d'avoir commise ou tenté de commettre, en l'espèce (qualification de l'infraction — crime ou délit puni d'une peine d'emprisonnement) commis à (lieu présumé), le (date des faits) ou entre le (date de début et date de fin) ; vous m'informez que, dans le cadre de cette enquête, je vais être entendu(e) librement sur ces faits. Je prends acte que j'ai le droit : de quitter à tout moment les locaux où je suis entendu(e) ; d'être assisté(e), le cas échéant, par un interprète ; lors de mes auditions, après avoir décliné mon identité, de faire des déclarations, de répondre aux questions qui me sont posées ou de me taire. »";

const AVOCAT_AUDITION_LIBRE =
  "--- « Je prends acte que je peux / dois être assisté(e) par un avocat dès le début de cette procédure ou à tout moment au cours de son déroulement ; il peut s'agir d'un avocat de mon choix ou, à ma demande, d'un avocat désigné d'office par le bâtonnier de l'ordre des avocats. Ce droit comprend la possibilité de m'entretenir au préalable avec lui durant un temps suffisant, de bénéficier de son assistance lors de mes auditions et confrontations ainsi que, le cas échéant, au cours d'opérations de reconstitution de l'infraction et de séances d'identification de suspects auxquelles je pourrais être amené(e) à participer. Vous m'informez que les frais d'avocat seront à ma charge sauf si je remplis les conditions d'accès à l'aide à l'intervention de l'avocat dans les procédures non juridictionnelles et à l'aide juridictionnelle, qui me seront rappelées dans la notice d'information qui m'est remise. Je prends acte de mon droit de consulter, à ma demande ou à celle de mon avocat, le ou les procès-verbaux de mes auditions et confrontations, et de bénéficier, le cas échéant gratuitement, de conseils juridiques dans une structure d'accès au droit. »";

const CHOIX_AVOCAT_AUDITION_LIBRE =
  "--- « Pour le moment, je ne désire pas bénéficier de l'assistance d'un avocat ; je prends acte que je peux revenir sur ma décision et demander l'assistance d'un avocat à tout moment au cours de cette procédure. » / ou « Je désire bénéficier de l'assistance d'un avocat ; je n'ai pas d'avocat particulier et souhaite un avocat commis d'office. » / ou « Je désire bénéficier de l'assistance d'un avocat ; mon avocat est Maître (identité) ; au cas où l'avocat de mon choix ne peut être contacté, je souhaite / ne souhaite pas qu'un avocat soit commis d'office. »";

const COMPARUTION_SANS_CONTRAINTE = '--- Qui nous déclare : « Je confirme être devant vous de mon plein gré. »';

function ouvertureAuditionLibre(visa: string) {
  return [
    r(1, '--- Nous trouvant au service.'),
    r(2, '--- Poursuivant l’enquête de (cadre juridique et visa des articles).'),
    r(3, `--- ${visa}`),
    r(4, '--- Faisons comparaître devant nous le (la) nommé(e) : (petite identité).'),
  ];
}

/** ME2 n° 43 — Notification des droits, audition libre, mineur (p. 269). */
export const modeleMe2NotifDroitsAuditionLibreMineur: ModelePV = {
  id: 'me2-43-notification-droits-audition-libre-mineur',
  titre: 'Notification des droits lors d’une audition libre — mineur, crime ou délit puni d’une peine d’emprisonnement',
  source: me2Source(43, 269),
  fascicule: 'ME2',
  categorie: 'audition-libre',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(
      ['Notification des droits', 'au suspect entendu librement à'],
      ['PERSONNE MINEURE', 'CRIME / DÉLIT PUNI D’UNE', 'PEINE D’EMPRISONNEMENT']
    ),
  },
  corps: [
    ...ouvertureAuditionLibre(
      'Vu l’(les) article(s) (77 ou 154 et) 61-1 du code de procédure pénale. Vu les articles L. 412-1 et L. 412-2 du code de la justice pénale des mineurs.'
    ),
    r(5, COMPARUTION_SANS_CONTRAINTE),
    si(
      'conduite au service par la force publique sans contrainte',
      'remplacer par : « Je confirme avoir suivi de mon plein gré les agents de la force publique et n’avoir subi aucune contrainte de leur part lors du transport. »'
    ),
    r(6, DROITS_AUDITION_LIBRE_COMMUNS),
    r(
      7,
      "--- « Je prends également acte que je dois être assisté(e) par un avocat dès le début de cette procédure ou à tout moment au cours de son déroulement ; il peut s'agir d'un avocat de mon choix, ou à ma demande d'un avocat désigné d'office par le bâtonnier, ou encore désigné par mes représentants légaux ; à défaut, le magistrat compétent ou l'officier ou l'agent de police judiciaire informera par tout moyen et sans délai le bâtonnier afin qu'il m'en commette un d'office. »"
    ),
    r(8, AVOCAT_AUDITION_LIBRE),
    r(
      9,
      "--- « Vous m'informez que mes représentants légaux, la personne ou le service auquel je suis confié(e) seront avisés de la présente mesure ainsi que, le cas échéant, des opérations de reconstitution de l'infraction et de séances d'identification de suspects auxquelles je pourrais être amené(e) à participer. Je prends acte que lors de mes auditions, je pourrai être accompagné(e) par mes représentants légaux si les services d'enquête l'estiment nécessaire, à la condition qu'ils puissent être identifiés et joints et que leur présence ne soit ni contraire à mes intérêts ni ne compromette la procédure ; le cas échéant, je pourrai désigner un adulte approprié accepté par l'autorité compétente, à défaut le magistrat compétent pourra désigner une autre personne pour m'accompagner. Je prends acte que mes représentants légaux ou l'adulte approprié recevront, par tout moyen et dans les meilleurs délais, les mêmes informations que celles qui doivent m'être communiquées au cours de la procédure. Je prends acte que j'ai droit à la protection de ma vie privée, garantie par l'interdiction de diffuser les enregistrements de mes auditions, par la tenue des audiences en publicité restreinte et par l'interdiction de publier le compte rendu des débats d'audience ou tout élément permettant mon identification. »"
    ),
    r(10, CHOIX_AVOCAT_AUDITION_LIBRE),
    si(
      'avocat non demandé par le mineur',
      'ajouter : « Mes représentants légaux pourront le désigner ou demander qu’il m’en soit commis un d’office ; à défaut, le magistrat compétent ou l’officier ou l’agent de police judiciaire informera par tout moyen et sans délai le bâtonnier afin qu’il commette un avocat d’office. »'
    ),
    r(
      11,
      '--- Lecture faite par lui-même (elle-même), le (la) nommé(e) persiste et signe le présent avec nous le (date et heure).'
    ),
    signature("L'intéressé(e)", "L'officier de police judiciaire"),
  ],
  notesPedagogiques: [
    "Audition libre = aucune contrainte : comparution volontaire ou conduite sans contrainte ; une personne menottée ou contrainte de monter dans le véhicule ne peut pas être entendue librement. La confirmation d'absence de contrainte est actée.",
    "Mineur : avocat obligatoire (« je dois être assisté »), désignable par les représentants légaux ; à défaut de demande, saisine sans délai du bâtonnier par le magistrat ou l'enquêteur.",
    "Représentants légaux avisés de la mesure, de la reconstitution et des séances d'identification éventuelles ; droit à l'accompagnement et à la protection de la vie privée notifiés.",
    'Droits notifiés avant toute audition, même si une convocation écrite les reprenant a été adressée ; qualification, date et lieu présumés notifiés pour chaque infraction en cas de pluralité, sans détail des faits.',
    "Droit de quitter les locaux à tout moment : aucune durée maximale n'est fixée, mais l'audition prend fin dès que la personne veut partir — sauf bascule en garde à vue si les conditions sont réunies.",
  ],
};

/** ME2 n° 44 — Notification des droits, audition libre, majeur (p. 275). */
export const modeleMe2NotifDroitsAuditionLibreMajeur: ModelePV = {
  id: 'me2-44-notification-droits-audition-libre-majeur',
  titre: 'Notification des droits lors d’une audition libre — majeur, crime ou délit puni d’une peine d’emprisonnement',
  source: me2Source(44, 275),
  fascicule: 'ME2',
  categorie: 'audition-libre',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(
      ['Notification des droits', 'au suspect entendu librement à'],
      ['PERSONNE MAJEURE', 'CRIME / DÉLIT PUNI D’UNE', 'PEINE D’EMPRISONNEMENT']
    ),
  },
  corps: [
    ...ouvertureAuditionLibre('Vu l’(les) article(s) (77 ou 154 et) 61-1 du code de procédure pénale.'),
    si('majeur protégé', 'ajouter au visa : « Vu l’article 706-112-2 du code de procédure pénale. »'),
    r(5, COMPARUTION_SANS_CONTRAINTE),
    si(
      'conduite au service par la force publique sans contrainte',
      'remplacer par : « Je confirme avoir suivi de mon plein gré les agents de la force publique et n’avoir subi aucune contrainte de leur part lors du transport. »'
    ),
    r(6, DROITS_AUDITION_LIBRE_COMMUNS),
    r(7, AVOCAT_AUDITION_LIBRE),
    mention(
      "--- « Je prends acte de mon droit d'accepter expressément d'être entendu(e) hors la présence de mon avocat. »"
    ),
    mention("--- « Je vous informe que je ne fais l'objet d'aucune mesure de protection juridique. »"),
    si(
      'majeur protégé',
      '« Vous m’informez qu’en tant que bénéficiaire d’une mesure de protection juridique, mon tuteur ou curateur va être avisé, sauf instruction contraire du magistrat. Mon tuteur / curateur est (personne à contacter), demeurant (adresse), tél. : (numéro) ; il pourra désigner un avocat ou demander qu’un avocat soit désigné par le bâtonnier pour m’assister. »'
    ),
    r(8, CHOIX_AVOCAT_AUDITION_LIBRE),
    si(
      'majeur protégé et avocat non demandé',
      'ajouter : « Je prends acte qu’un avocat peut être désigné par mon tuteur / curateur pour m’assister lors de mes auditions. »'
    ),
    r(
      9,
      '--- Lecture faite par lui-même (elle-même), le (la) nommé(e) persiste et signe le présent avec nous le (date et heure).'
    ),
    signature("L'intéressé(e)", "L'officier de police judiciaire"),
  ],
  notesPedagogiques: [
    'Audition libre = aucune contrainte : la confirmation de comparution de plein gré (ou de transport sans contrainte) est la mention qui sécurise le régime ; menottes ou contrainte = garde à vue, pas audition libre.',
    "Droit à l'avocat dès le début ou à tout moment parce que l'infraction est un crime ou un délit puni d'emprisonnement ; refus initial toujours réversible, acceptation expresse d'être entendu hors la présence de l'avocat à acter.",
    'Droits notifiés avant toute audition, même après convocation écrite reprenant ces droits ; qualification, date et lieu présumés pour chaque infraction, sans détail des faits.',
    "Majeur protégé : visa de l'article 706-112-2, avis au tuteur ou curateur (sauf instruction contraire du magistrat), qui peut désigner l'avocat.",
    "Rappeler utilement, en cas de renonciation à l'avocat, le dernier alinéa de l'article préliminaire : aucune condamnation sur le seul fondement de déclarations faites sans avoir pu s'entretenir avec un avocat et être assisté par lui.",
  ],
};

/** ME2 n° 46 — Audition libre, crime ou délit puni d'emprisonnement (p. 283). */
export const modeleMe2AuditionLibre: ModelePV = {
  id: 'me2-46-audition-libre',
  titre: 'Audition libre — crime ou délit puni d’une peine d’emprisonnement',
  source: me2Source(46, 283),
  fascicule: 'ME2',
  categorie: 'audition-libre',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(['Audition libre de'], ['CRIME / DÉLIT PUNI D’UNE', 'PEINE D’EMPRISONNEMENT']),
  },
  corps: [
    r(1, '--- Nous trouvant au service.'),
    r(2, '--- Poursuivant l’enquête de (cadre juridique et visa des articles).'),
    r(
      3,
      '--- Vu l’article 61-1 du code de procédure pénale. Vu les articles 63-4-3 et 63-4-4 du code de procédure pénale.'
    ),
    si('majeur protégé', 'ajouter au visa : « Vu l’article 706-112-2 du code de procédure pénale. »'),
    r(4, '--- Assisté de (prénom, NOM, grade), du service.'),
    si(
      'présence de l’avocat',
      '« Faisons comparaître devant nous le (la) nommé(e) (prénom, NOM), en la présence de Maître (prénom, NOM), avocat au barreau de (ville), à qui nous rappelons qu’il pourra poser des questions à la personne entendue et présenter des observations écrites à l’issue de l’audition. Entendons comme suit M. (prénom, NOM) : »'
    ),
    si(
      'avocat non demandé',
      '« Entendons le (la) nommé(e) (prénom, NOM), qui nous déclare : Pour le moment, je ne désire pas bénéficier de l’assistance d’un avocat ; je prends acte que je peux revenir sur ma décision et demander l’assistance d’un avocat à tout moment au cours de cette procédure. » (si majeur protégé, ajouter que le tuteur / curateur peut désigner un avocat.)'
    ),
    si(
      'avocat ne se présentant pas dans un délai raisonnable',
      'recueillir le choix exprès : « Je consens à être entendu(e) hors la présence de mon avocat ; je prends acte que je peux revenir sur ma décision à tout moment et des dispositions de l’article préliminaire du code de procédure pénale, en vertu desquelles, en matière criminelle ou correctionnelle, aucune condamnation ne peut être prononcée contre une personne sur le seul fondement des déclarations qu’elle a faites sans avoir pu s’entretenir avec un avocat et être assistée par lui. » / ou « Je ne souhaite pas être entendu(e) hors la présence de mon avocat. »'
    ),
    si(
      'indisponibilité de l’avocat choisi ou commis d’office',
      'acter l’indisponibilité de Maître (identité) ou de l’avocat désigné d’office, puis le choix exprès : « J’accepte néanmoins d’être entendu(e) hors sa présence » (avec rappel de l’article préliminaire) / ou « Je refuse d’être entendu(e) hors sa présence. »'
    ),
    r(5, ME2_IDENTITE_AUDITION),
    r(
      6,
      '--- SUR LES FAITS : (recueil éventuel des déclarations spontanées de la personne). Question : (énoncé de la question posée à la personne) ? Réponse : « (contenu de la réponse formulée par la personne) ». [répéter autant de questions / réponses que nécessaire]'
    ),
    si(
      'avocat présent',
      '« Notre audition terminée, demandons à Maître (NOM) s’il souhaite poser des questions à Monsieur (NOM) : question de Maître (NOM) : (énoncé) ? Réponse : « (contenu) ». Constatons que Maître (NOM) n’a plus de question à poser à Monsieur (NOM) et qu’il nous remet / ne souhaite pas formuler d’observations écrites. »'
    ),
    si(
      'audition hors la présence de l’avocat refusée',
      'acter la déclaration : « Je ne souhaite pas être entendu(e) hors la présence de mon avocat » et mettre fin à l’audition sans recueillir de déclarations sur les faits.'
    ),
    r(
      7,
      '--- Après lecture faite par lui-même (et par Maître (NOM) en cas de relecture par l’avocat), Monsieur (prénom, NOM) persiste et signe avec nous et notre assistant le présent à (heure).'
    ),
    signature("L'intéressé", "L'assistant", "L'officier de police judiciaire"),
    annexe('--- De même suite, annexons au présent les observations écrites présentées par Maître (NOM). Dont acte.'),
  ],
  notesPedagogiques: [
    "La notification des droits (modèles n° 43 / 44) précède toujours l'audition ; ce PV suppose les droits déjà notifiés et le choix sur l'avocat déjà recueilli.",
    "Avocat absent ou indisponible : l'audition ne peut se poursuivre qu'avec le consentement exprès de la personne, après rappel de l'article préliminaire ; en cas de refus, on s'arrête — forcer l'audition vicie les déclarations.",
    'Pas de délai de carence de deux heures comme en garde à vue : on parle de délai raisonnable, apprécié et acté au cas par cas.',
    "Questions de l'avocat seulement à l'issue de l'audition, observations écrites annexées ; heure de fin et signatures obligatoires.",
    'La personne peut quitter les locaux à tout moment : si elle veut partir et que les conditions de la garde à vue sont réunies, basculer formellement en garde à vue avec notification complète des droits.',
  ],
};

/** ME2 n° 48 — Notification des droits, faits distincts, art. 65 (p. 289). */
export const modeleMe2NotifDroitsFaitsDistincts: ModelePV = {
  id: 'me2-48-notification-droits-faits-distincts',
  titre: 'Notification des droits dans le cadre d’une audition en garde à vue sur des faits distincts (art. 65)',
  source: me2Source(48, 289),
  fascicule: 'ME2',
  categorie: 'audition-libre',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(['Notification des droits', 'dans le cadre d’une', 'audition distincte de']),
  },
  corps: [
    r(1, '--- Nous trouvant au service.'),
    r(2, '--- Agissant en matière de (cadre juridique et visa des articles).'),
    r(3, '--- Vu l’article 65 du code de procédure pénale.'),
    r(
      4,
      '--- Faisons comparaître devant nous le (la) nommé(e) : (petite identité), placé(e) en garde à vue depuis le (jour et heure du début de la mesure) dans le cadre de la procédure n° (préciser), diligentée à son encontre pour les faits de (préciser) commis le (préciser date et lieu).'
    ),
    r(
      5,
      "--- L'informons en langue (à préciser) qu'il (elle) comprend qu'au vu d'une ou de plusieurs raisons plausibles de soupçonner qu'il (elle) a commis ou tenté de commettre l'infraction de (qualification), commise le (date) à (lieu), il (elle) fait l'objet d'une procédure distincte / incidente, dans le cadre de laquelle il (elle) bénéficie de l'application des dispositions de l'article 61-1 1°, 3° et 4° du code de procédure pénale et de celles des articles 63-3-1 à 63-4-3 du même code."
    ),
    r(
      6,
      "--- L'intéressé(e) nous déclare : « Je prends acte que j'ai le droit : lors de mes auditions, après avoir décliné mon identité, de faire des déclarations, de répondre aux questions qui me sont posées ou de me taire ; de me faire assister par un interprète s'il y a lieu ; d'être assisté(e) par un avocat dès le début de cette procédure ou à tout moment au cours de son déroulement — avocat de mon choix ou, à ma demande, avocat désigné d'office par le bâtonnier. Ce droit comprend la possibilité de m'entretenir avec lui au maximum trente minutes, de bénéficier de son assistance lors de mes auditions ou confrontations ainsi que, le cas échéant, au cours d'opérations de reconstitution d'infraction et des présentations à victime ou témoin auxquelles je pourrais être amené(e) à participer, et de consulter, à ma demande, les documents cités à l'article 63-4-1 du code de procédure pénale ou leur copie. »"
    ),
    si(
      'personne mineure',
      'remplacer la formule avocat par : « Je dois être assisté(e) par un avocat dès le début de cette procédure ou à tout moment ; avocat de mon choix, ou à ma demande désigné d’office par le bâtonnier, ou encore désigné par mes représentants légaux ; à défaut, le procureur de la République (ou le juge chargé de l’instruction) ou l’officier ou l’agent de police judiciaire informera par tout moyen et sans délai le bâtonnier afin qu’il commette un avocat d’office ; entretien de trente minutes au plus, assistance aux auditions, confrontations, reconstitutions et séances d’identification, consultation des documents de l’article 63-4-1 à ma demande ou à celle de mon avocat. Mes représentants légaux, la personne ou le service auquel je suis confié(e) seront avisés de la présente mesure et, le cas échéant, des reconstitutions et séances d’identification ; je pourrai être accompagné(e) par mes représentants légaux aux auditions si les services d’enquête l’estiment nécessaire, sous les conditions habituelles, ou par un adulte approprié accepté par l’autorité compétente, à défaut désigné par le magistrat ; mes représentants légaux ou l’adulte désigné recevront, par tout moyen et dans les meilleurs délais, les mêmes informations que moi ; je bénéficie du droit à la protection de ma vie privée. »'
    ),
    r(
      7,
      "--- « Je désire bénéficier de l'assistance d'un avocat dès à présent, sauf décision contraire du magistrat compétent de différer la présence de l'avocat lors de mes auditions pour des raisons impérieuses tenant aux circonstances particulières de l'enquête. Je n'ai pas d'avocat particulier et souhaite un avocat commis d'office. » / ou « Mon avocat est (à préciser). Si l'avocat désigné ne peut être contacté, ou s'il déclare ne pas pouvoir se présenter dans un délai de deux heures à compter de l'avis qui lui sera adressé, ou s'il ne s'est pas présenté après l'expiration de ce délai, je prends acte que le bâtonnier sera saisi afin qu'un avocat soit commis d'office. » / ou « Pour le moment, je ne désire pas bénéficier de l'assistance d'un avocat ; je prends acte que je peux revenir sur ma décision à tout moment. »"
    ),
    si(
      'mineur et avocat non demandé',
      'ajouter : « Mes représentants légaux pourront le désigner ou demander qu’il m’en soit commis un d’office ; à défaut, le magistrat compétent ou l’officier ou l’agent de police judiciaire informera par tout moyen et sans délai le bâtonnier afin qu’il commette un avocat d’office. »'
    ),
    r(
      8,
      '--- Lecture faite par lui-même (elle-même), le (la) nommé(e) (NOM et prénom de la personne en garde à vue) persiste et signe le présent avec nous le (date et heure).'
    ),
    signature("L'intéressé", "L'officier de police judiciaire"),
    mention(
      '--- De même suite, mentionnons avoir avisé ce jour à (heure) le procureur de la République près le tribunal judiciaire de (ville) / le juge d’instruction du tribunal judiciaire de (ville) de la notification des droits faite au nommé (identité de la personne gardée à vue) et de l’infraction de (qualification des faits) dans le cadre de la présente procédure distincte / incidente.'
    ),
    si(
      'avocat demandé',
      'mentionner l’avis à Maître (identité), avocat au barreau de (à préciser), le (date) à (heure), de la demande d’assistance formulée par M. (prénom, NOM) ainsi que de la nature et de la date présumée de l’infraction sur laquelle porte l’enquête.'
    ),
  ],
  notesPedagogiques: [
    'Article 65 : entendre une personne déjà en garde à vue sur des faits distincts suppose une nouvelle notification de droits propre à la procédure distincte / incidente (art. 61-1 1°, 3° et 4° et 63-3-1 à 63-4-3) — la notification initiale ne couvre pas les nouveaux faits.',
    "Ce n'est pas une audition libre : la personne reste en garde à vue, il n'y a donc pas de droit de quitter les locaux ; en revanche silence, interprète et avocat (entretien de trente minutes, présence, consultation de l'article 63-4-1) sont à nouveau notifiés, avec carence de deux heures.",
    "Aviser le magistrat de la notification et de la nouvelle infraction, et l'avocat de la demande et de la nature et date présumée des nouveaux faits : deux mentions « de même suite » à ne pas oublier.",
    "Mineur : avocat obligatoire, représentants légaux avisés et droit à l'accompagnement et à la vie privée à nouveau notifiés.",
    "Piège d'examen : confondre faits distincts (art. 65, nouvelle notification) et simple poursuite des auditions sur les mêmes faits (pas de nouvelle notification complète).",
  ],
};
