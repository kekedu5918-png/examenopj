import {
  annexe,
  ME2_CLOTURE_SIGNATURE,
  ME2_ENTETE_DROIT,
  ME2_ENTETE_GAUCHE,
  ME2_IDENTITE_AUDITION,
  me2Margin,
  me2Source,
  mention,
  p,
  r,
  si,
  signature,
} from '@/data/modeles-pv/me2-shared';
import type { ModelePV, PVBloc } from '@/types/pv';

/**
 * Suite des modèles garde à vue / audition libre (version au 01/12/2025) :
 * avis au tuteur / curateur / mandataire spécial, examen médical d’office
 * en vue de l’hyper-prolongation du passeur, audition libre pour
 * contravention ou délit non puni d’emprisonnement (majeur et mineur),
 * avis à avocat en audition libre et convocation en vue d’une audition
 * libre.
 */

function ouvertureAvis(visa: string): PVBloc[] {
  return [
    r(1, '--- Nous trouvant au service.'),
    r(2, '--- Poursuivant l’enquête (cadre juridique et visa des articles).'),
    r(3, `--- ${visa}`),
  ];
}

/** Modèle n° 34 — Avis tuteur, curateur, mandataire spécial (p. 238). */
export const modeleMe2SuiteAvisTuteurCurateur: ModelePV = {
  id: 'me2-suite-avis-tuteur-curateur-mandataire',
  titre: 'Avis à tuteur, curateur ou mandataire spécial — majeur protégé en garde à vue',
  source: me2Source(34, 238),
  fascicule: 'ME2',
  categorie: 'avis-diligence',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(['Avis tuteur, curateur,', 'mandataire spécial'], ['MAJEUR PROTÉGÉ']),
  },
  corps: [
    ...ouvertureAvis('Vu l’article 706-112-1 du code de procédure pénale.'),
    r(
      4,
      '--- Vu les déclarations du (de la) nommé(e) (petite identité du mis en cause), placé(e) en garde à vue dans les locaux prévus à cet effet, et indiquant faire l’objet d’une mesure de protection juridique / ou bénéficier d’une mesure de sauvegarde de justice.'
    ),
    r(
      5,
      '--- En date et heure du présent, prenons attache téléphonique avec une personne se présentant comme étant (identité et coordonnées), tuteur / curateur / mandataire spécial de l’intéressé(e), et l’informons de la garde à vue en cours.'
    ),
    si(
      'assistance de l’avocat non demandée par la personne gardée à vue',
      'informée que le (la) nommé(e) (NOM, prénom) n’a pas sollicité l’assistance d’un avocat — droit comprenant la possibilité de s’entretenir avec un conseil et de bénéficier de sa présence lors des auditions et confrontations, mais également lors des reconstitutions d’infraction et des présentations pour identification à victime ou témoin — et avisée de son droit de solliciter cette assistance au profit de la personne gardée à vue, elle déclare : ne pas souhaiter l’intervention d’un avocat / ou souhaiter l’intervention de Maître (identité et coordonnées) du barreau de (ville) / ou souhaiter l’intervention d’un avocat commis d’office.'
    ),
    si(
      'examen médical non demandé par la personne gardée à vue',
      'informée que le (la) nommé(e) (NOM, prénom) n’a pas fait l’objet d’un examen médical et avisée de son droit de solliciter un examen médical au profit de la personne gardée à vue, elle déclare ne pas souhaiter exercer ce droit / ou demande que l’intéressé(e) soit examiné(e) par un médecin.'
    ),
    si(
      'tuteur / curateur / mandataire spécial injoignable',
      'acter la date et l’heure des tentatives et les numéros composés ; l’avis doit intervenir dans un délai maximum de six heures à compter du placement, sauf instruction contraire du magistrat compétent, qu’il faut alors mentionner expressément.'
    ),
    r(6, '--- Dont procès-verbal.'),
    signature("L'officier de police judiciaire"),
  ],
  notesPedagogiques: [
    'Délai propre au majeur protégé : avis au tuteur, curateur ou mandataire spécial dans les six heures au plus, sauf instruction contraire du magistrat — à ne pas confondre avec les trois heures de l’avis à tiers.',
    'La personne avisée n’est pas un simple destinataire d’information : elle peut désigner un avocat (ou demander sa désignation par le bâtonnier) et demander l’examen médical, dans les deux cas si la personne gardée à vue ne l’a pas fait elle-même. Recueillir sa réponse sur chacun des deux droits, même négative.',
    'Point de départ : la déclaration de la personne gardée à vue sur sa mesure de protection ou de sauvegarde, recueillie dès la notification du placement ; si elle se révèle plus tard, acter quand et comment elle a été connue.',
    'Tracer l’identité déclarée de l’interlocuteur, le numéro composé, la date et l’heure : en cas d’échec, les tentatives font foi de la diligence dans le délai de six heures.',
  ],
};

/**
 * Modèle n° 38 — Examen médical d’office en vue de l’hyper-prolongation,
 * passeur « in corpore » (p. 246).
 */
export const modeleMe2SuiteExamenMedicalHyperProlongation: ModelePV = {
  id: 'me2-suite-examen-medical-hyper-prolongation-passeur',
  titre: 'Examen médical d’office en vue de l’hyper-prolongation — passeur « in corpore »',
  source: me2Source(38, 246),
  fascicule: 'ME2',
  categorie: 'avis-diligence',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(
      ['Examen médical d’office en vue', 'de l’hyper-prolongation à'],
      ['PERSONNE MAJEURE', 'Trafic de stupéfiants — passeur « in corpore »']
    ),
  },
  corps: [
    r(1, '--- Nous trouvant au service.'),
    r(
      2,
      '--- Poursuivant l’enquête de flagrance / préliminaire, ou l’exécution de la commission rogatoire délivrée le (date) par (magistrat) et informant contre (personne mise en examen ou X) des chefs de (infractions).'
    ),
    r(3, '--- Vu les articles (relatifs au cadre juridique).'),
    r(4, '--- Vu les articles 706-88 et 706-88-2 du code de procédure pénale.'),
    r(
      5,
      '--- Vu qu’il est envisagé de solliciter la prolongation exceptionnelle de la mesure prise à l’encontre du (de la) nommé(e) : (petite identité), placé(e) en garde à vue depuis le (date et heure) et hospitalisé(e) (lieu).'
    ),
    r(
      6,
      '--- Relatons avoir requis le (date et heure) (identité, coordonnées et spécialité du médecin) aux fins de procéder à l’examen de l’intéressé(e) et de nous délivrer un certificat médical par lequel il devait établir la présence ou l’absence de substances stupéfiantes dans le corps de la personne et se prononcer sur l’aptitude au maintien en garde à vue.'
    ),
    si(
      'refus d’examen ou impossibilité matérielle',
      'acter les circonstances exactes (refus de la personne, état de santé, impossibilité technique) et l’information du magistrat : sans constat médical de présence de substances dans le corps, la prolongation exceptionnelle ne peut pas être sollicitée.'
    ),
    r(7, '--- Dont procès-verbal.'),
    signature("L'officier de police judiciaire"),
    annexe(
      '--- De même suite, annexons au présent : la copie de la réquisition remise au docteur (prénom, NOM) ; l’attestation de mission ; le certificat médical de ce praticien établissant la présence / l’absence de substances stupéfiantes « in corpore » (résumer si nécessaire les conclusions du médecin) et attestant de l’aptitude au maintien en garde à vue de l’intéressé(e) / ou de son inaptitude pour les raisons suivantes : (motifs).'
    ),
  ],
  notesPedagogiques: [
    'Examen à double objet, propre à l’hyper-prolongation : établir la présence ou l’absence de substances stupéfiantes dans le corps (condition de l’article 706-88-2) et se prononcer sur l’aptitude au maintien en garde à vue. Un certificat qui ne répond qu’à l’une des deux questions est insuffisant.',
    'Examen d’office, requis avant de solliciter le juge des libertés et de la détention : c’est le constat médical positif qui fonde la demande ; un constat d’absence de substances ferme la voie à la prolongation exceptionnelle.',
    'La personne est le plus souvent hospitalisée : préciser le lieu, la date et l’heure de la réquisition et l’identité complète du médecin requis, et annexer réquisition, attestation de mission et certificat.',
    'Ne pas confondre avec l’examen médical de droit des prolongations supplémentaires (aptitude seule) ni avec l’examen sur demande de l’article 63-3.',
  ],
};

const DROITS_CONTRAVENTION =
  '--- « Vous m’informez de la qualification, de la date et du lieu présumés de l’infraction que je suis soupçonné(e) d’avoir commise ou tenté de commettre, en l’espèce (qualification de l’infraction) commise à (lieu présumé), le (date des faits) ou entre le (date de début) et le (date de fin). Vous m’informez que, dans le cadre de cette enquête, je vais être entendu(e) librement sur ces faits. »\n' +
  '--- « Je prends acte que j’ai le droit : de quitter à tout moment les locaux où je suis entendu(e) ; d’être assisté(e), le cas échéant, par un interprète ; lors de mes auditions, après avoir décliné mon identité, de faire des déclarations, de répondre aux questions qui me sont posées ou de me taire ; de bénéficier, le cas échéant gratuitement, de conseils juridiques dans une structure d’accès au droit. »';

const MINEUR_CONTRAVENTION: PVBloc[] = [
  si(
    'suspect mineur',
    'viser en outre l’article L. 412-1 du code de la justice pénale des mineurs, et ajouter : « Vous m’informez que mes représentants légaux, la personne ou le service auquel je suis confié(e) seront avisés de la présente mesure, ainsi que, le cas échéant, des opérations de reconstitution de l’infraction et des séances d’identification de suspects auxquelles je pourrais être amené(e) à participer ; que je peux être accompagné(e) par les titulaires de l’autorité parentale lors de mes auditions ; que le titulaire de l’autorité parentale ou l’adulte désigné sera informé par tout moyen et sans délai des droits dont je bénéficie ; et que j’ai droit à la protection de ma vie privée, garantie par l’interdiction de diffuser les enregistrements de mes auditions, par la tenue des audiences en publicité restreinte et par l’interdiction de publier le compte rendu des débats ou tout élément permettant mon identification. »'
  ),
];

/**
 * Modèle n° 41 — Notification des droits, audition libre contravention ou
 * délit non puni d’emprisonnement, majeur et mineur (p. 259).
 */
export const modeleMe2SuiteNotifDroitsAuditionLibreContravention: ModelePV = {
  id: 'me2-suite-notification-droits-audition-libre-contravention',
  titre:
    'Notification des droits lors d’une audition libre — contravention ou délit non puni d’une peine d’emprisonnement',
  source: me2Source(41, 259),
  fascicule: 'ME2',
  categorie: 'audition-libre',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(
      ['Notification des droits au suspect', 'entendu librement'],
      ['CONTRAVENTION / DÉLIT NON PUNI', 'D’EMPRISONNEMENT — majeur ou mineur']
    ),
  },
  corps: [
    r(1, '--- Nous trouvant au service.'),
    r(2, '--- Poursuivant l’enquête de (cadre juridique et visa des articles).'),
    r(3, '--- Vu l’article 61-1 du code de procédure pénale.'),
    r(4, '--- Faisons comparaître devant nous le (la) nommé(e) : (petite identité), qui nous déclare :'),
    r(
      5,
      '--- « Je confirme être devant vous de mon plein gré. » / ou « Je confirme avoir suivi de mon plein gré les agents de la force publique et n’avoir subi aucune contrainte de leur part lors du transport. »'
    ),
    r(6, DROITS_CONTRAVENTION),
    ...MINEUR_CONTRAVENTION,
    si(
      'pluralité d’infractions',
      'notifier chacune des qualifications juridiques retenues, avec pour chacune la date et le lieu présumés.'
    ),
    r(7, ME2_CLOTURE_SIGNATURE),
    signature("L'intéressé(e)", "L'officier de police judiciaire"),
  ],
  notesPedagogiques: [
    'Seuil qui commande le régime : contravention ou délit non puni d’une peine d’emprisonnement. Dès que l’infraction est un crime ou un délit puni d’emprisonnement, ce sont les notifications renforcées (avocat, aide juridictionnelle) qui s’appliquent — se tromper de seuil prive la personne du droit à l’avocat.',
    'Pas de droit à l’assistance d’un avocat dans ce régime : à la place, l’information sur les conseils juridiques, le cas échéant gratuits, dans une structure d’accès au droit (maison de justice et du droit…). Ne pas recopier la mention avocat des autres modèles.',
    'Absence de contrainte à acter expressément, y compris pour le transport : si la personne a été contrainte de monter dans le véhicule, elle ne peut pas être entendue librement.',
    'Notification avant toute audition, même si une convocation écrite reprenant les droits a été adressée ; la qualification notifiée est celle appréciée à ce stade, sans détail des faits.',
    'Mineur : avis aux représentants légaux (audition, reconstitution, identification), accompagnement possible par les titulaires de l’autorité parentale, information sans délai de l’adulte sur les droits du mineur et protection de la vie privée.',
  ],
};

/**
 * Modèle n° 42 — Audition libre avec notification des droits, contravention
 * ou délit non puni d’emprisonnement, majeur et mineur (p. 265).
 */
export const modeleMe2SuiteAuditionLibreContravention: ModelePV = {
  id: 'me2-suite-audition-libre-contravention',
  titre: 'Audition libre avec notification des droits — contravention ou délit non puni d’une peine d’emprisonnement',
  source: me2Source(42, 265),
  fascicule: 'ME2',
  categorie: 'audition-libre',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(
      ['Audition libre de'],
      ['CONTRAVENTION / DÉLIT NON PUNI', 'D’EMPRISONNEMENT — majeur ou mineur']
    ),
  },
  corps: [
    r(1, '--- Nous trouvant au service.'),
    r(2, '--- Agissant en matière de (cadre juridique et visa des articles).'),
    r(3, '--- Vu l’article 61-1 du code de procédure pénale.'),
    r(4, '--- Faisons comparaître devant nous le (la) nommé(e) : (petite identité), qui nous déclare :'),
    r(
      5,
      '--- SUR SES DROITS : « Je confirme être devant vous de mon plein gré. » / ou « Je confirme avoir suivi de mon plein gré les agents de la force publique et n’avoir subi aucune contrainte de leur part lors du transport. »'
    ),
    r(6, DROITS_CONTRAVENTION),
    ...MINEUR_CONTRAVENTION,
    r(7, ME2_IDENTITE_AUDITION),
    r(
      8,
      '--- SUR LES FAITS : (recueil éventuel des déclarations spontanées de la personne). Question : (énoncé de la question posée) ? Réponse : « (contenu de la réponse formulée par la personne) ».'
    ),
    si(
      'la personne souhaite quitter les locaux ou mettre fin à l’audition',
      'acter l’heure de la demande et la fin de l’audition : entendue librement, elle peut partir à tout moment, sans qu’aucune durée maximale d’audition soit fixée.'
    ),
    si(
      'les faits révèlent en cours d’audition un crime ou un délit puni d’emprisonnement',
      'interrompre et basculer vers le régime correspondant : notification renforcée des droits avec assistance d’un avocat, ou placement en garde à vue si les conditions sont réunies ; ne pas poursuivre l’audition sous le régime contravention.'
    ),
    r(9, ME2_CLOTURE_SIGNATURE),
    signature("L'intéressé(e)", "L'officier de police judiciaire"),
  ],
  notesPedagogiques: [
    'Modèle « tout-en-un » : notification des droits et audition dans le même PV, pour les seules contraventions et délits non punis d’emprisonnement ; le droit à l’avocat n’y figure pas, remplacé par les conseils juridiques en structure d’accès au droit.',
    'Le plein gré et l’absence de contrainte (y compris au transport) ouvrent le PV : sans cette confirmation, l’audition libre est contestable dans son principe.',
    'Aucune durée maximale, mais un droit permanent de quitter les locaux : acter les heures de début et de fin et, le cas échéant, la volonté de partir.',
    'Requalification en cours d’audition : si les faits prennent une qualification punie d’emprisonnement, changer immédiatement de régime (notification renforcée ou garde à vue) plutôt que de continuer sur ce modèle.',
    'Mineur : mêmes mentions qu’à la notification (avis aux représentants légaux, accompagnement, vie privée) ; vérifier l’âge avant de choisir le modèle, pas après.',
  ],
};

/** Modèle n° 45 — Avis à avocat, audition libre (p. 281). */
export const modeleMe2SuiteAvisAvocatAuditionLibre: ModelePV = {
  id: 'me2-suite-avis-avocat-audition-libre',
  titre: 'Avis à avocat — demande d’assistance en audition libre',
  source: me2Source(45, 281),
  fascicule: 'ME2',
  categorie: 'avis-diligence',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(['Avis à avocat'], ['AUDITION LIBRE', 'Crime / délit puni d’emprisonnement']),
  },
  corps: [
    r(1, '--- Nous trouvant au service.'),
    r(2, '--- Agissant en matière de (cadre juridique et visa des articles).'),
    r(3, '--- Vu l’article 61-1 du code de procédure pénale.'),
    r(4, '--- Vu les articles 63-4-3 et 63-4-4 du code de procédure pénale.'),
    r(
      5,
      '--- Vu la demande exprimée par (NOM, prénom), devant faire l’objet d’une audition libre, d’être assisté(e) par un avocat.'
    ),
    r(
      6,
      '--- Informons par téléphone au (numéro de téléphone) Maître (NOM, prénom), avocat au barreau de (ville), de la demande formulée par (NOM, prénom), soupçonné(e) d’avoir commis ou tenté de commettre (qualification et date des faits).'
    ),
    r(
      7,
      '--- Informons Maître (NOM) que (NOM, prénom) demande à être assisté(e) lors de ses auditions et confrontations, ainsi que, le cas échéant, au cours des opérations de reconstitution de l’infraction et des séances d’identification de suspects auxquelles il (elle) serait amené(e) à participer.'
    ),
    r(
      8,
      '--- Maître (NOM) nous informe qu’il (elle) se rendra dans nos locaux dès que possible afin d’assister (NOM, prénom).'
    ),
    si(
      'avocat commis d’office demandé',
      'mentionner la saisine du bâtonnier de (ville) aux fins de désignation d’un avocat d’office, avec la date, l’heure et le moyen de la saisine.'
    ),
    si(
      'avocat injoignable ou ne pouvant se présenter',
      'acter les tentatives (dates, heures, numéros composés) et la réponse de l’intéressé(e) : report de l’audition, désignation d’un autre avocat, saisine du bâtonnier ou renonciation expresse à l’assistance.'
    ),
    r(9, '--- Dont procès-verbal.'),
    signature("L'officier de police judiciaire"),
  ],
  notesPedagogiques: [
    'À distinguer de l’avis à avocat en garde à vue : ici, pas de délai de carence de deux heures ni d’entretien confidentiel de trente minutes ; l’avocat est avisé de la demande et de l’audition à venir, et l’audition ne commence pas sans lui si la personne maintient sa demande.',
    'Droit réservé au crime ou délit puni d’emprisonnement (art. 61-1) : pour une contravention ou un délit non puni d’emprisonnement, il n’y a pas d’avis à avocat à dresser.',
    'Contenu de l’avis : identité de la personne, qualification et date des faits, actes couverts (auditions, confrontations, reconstitution, identification) ; tracer le numéro composé et l’heure.',
    'Si l’avocat ne peut pas venir, la suite appartient à la personne entendue (attendre, changer d’avocat, bâtonnier, renoncer) : acter son choix, ne pas décider à sa place.',
  ],
};

/** Modèle n° 47 — Convocation en vue d’une audition libre (p. 287). */
export const modeleMe2SuiteConvocationAuditionLibre: ModelePV = {
  id: 'me2-suite-convocation-audition-libre',
  titre: 'Convocation en vue d’une audition libre (art. 61-1)',
  source: me2Source(47, 287),
  fascicule: 'ME2',
  categorie: 'audition-libre',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(['Convocation en vue', 'd’une audition libre']),
  },
  corps: [
    p('--- PROCÈS-VERBAL DE CONVOCATION EN VUE D’UNE AUDITION LIBRE (article 61-1 du code de procédure pénale).'),
    r(1, '--- Le (date de rédaction du procès-verbal).'),
    r(
      2,
      '--- Nous, (prénom, NOM de l’officier ou de l’agent de police judiciaire), (grade et fonction), officier / agent de police judiciaire en résidence à (commissariat de police, brigade de gendarmerie…).'
    ),
    r(3, '--- Vu l’enquête diligentée sous le n° de procès-verbal (XXXX).'),
    r(
      4,
      '--- Avisons (prénom, NOM de la personne convoquée), demeurant (adresse de la personne convoquée), que, dans le cadre de l’enquête susvisée, elle est soupçonnée d’avoir commis ou tenté de commettre l’infraction de (qualification simplifiée de l’infraction), et qu’elle est convoquée le (date de la convocation) à (heure de la convocation), à (adresse du service de convocation), pour être entendue librement (sans garde à vue) sur ces faits.'
    ),
    signature("L'officier / l'agent de police judiciaire"),
    p(
      '--- Informations importantes : si l’infraction pour laquelle vous êtes entendu(e) est un crime ou un délit puni d’une peine d’emprisonnement, vous pouvez, au cours de votre audition et de votre confrontation, mais également lors des reconstitutions d’infraction et des présentations pour identification à victime ou témoin, être assisté(e) par un avocat choisi par vos soins ou désigné par le bâtonnier ; vous pouvez désigner un avocat immédiatement ou à tout moment au cours de votre audition.'
    ),
    p(
      '--- Les frais liés à l’assistance de cet avocat seront à votre charge, sauf si vous remplissez les conditions d’accès à l’aide à l’intervention de l’avocat dans les procédures non juridictionnelles et à l’aide juridictionnelle, indiquées dans le document annexe où figurent les barèmes et correctifs pour en bénéficier ; vous devez pour ce faire déposer un dossier auprès du bureau d’aide juridictionnelle du tribunal judiciaire de votre domicile. Afin de limiter les délais d’attente, il vous appartient de prendre, avant la date de votre audition, toutes les dispositions utiles pour vous entretenir avec l’avocat que vous aurez choisi ou qui vous aura été désigné par le bâtonnier.'
    ),
    p(
      '--- Vous pouvez également, avant cette audition, obtenir des conseils juridiques dans les lieux listés dans le document annexe.'
    ),
    p(
      '--- Cette convocation présente un caractère obligatoire. Conformément à l’article 78 du code de procédure pénale, l’officier de police judiciaire peut contraindre à comparaître par la force publique, avec l’autorisation préalable du procureur de la République, les personnes qui n’ont pas répondu à une convocation à comparaître ou dont on peut craindre qu’elles ne répondent pas à une telle convocation.'
    ),
    si(
      'personne convoquée mineure',
      'adresser également la convocation aux représentants légaux, à la personne ou au service auquel le mineur est confié, et mentionner la possibilité d’accompagnement lors de l’audition.'
    ),
    annexe(
      '--- Joindre le document annexe : barèmes et correctifs de l’aide à l’intervention de l’avocat et de l’aide juridictionnelle, et liste des lieux de conseils juridiques.'
    ),
  ],
  notesPedagogiques: [
    'La convocation informe sans contraindre à rester : caractère obligatoire de la comparution (art. 78, contrainte par la force publique avec autorisation préalable du procureur en cas de non-réponse), mais audition libre une fois la personne présente, avec droit de quitter les locaux.',
    'La qualification portée sur la convocation est simplifiée ; la notification complète des droits reste due le jour de l’audition, avant qu’elle commence, même si la convocation les reprenait déjà.',
    'Le bloc « informations importantes » prépare l’exercice du droit à l’avocat (choix, bâtonnier, frais, aide juridictionnelle, démarche avant la date) : sans document annexe joint, l’information est incomplète.',
    'Ne pas utiliser ce modèle pour convoquer un simple témoin ni pour une garde à vue : il vise le suspect entendu librement au sens de l’article 61-1.',
  ],
};
