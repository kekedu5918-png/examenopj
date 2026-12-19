import {
  annexe,
  ME2_ANNEXE_MEDICALE,
  ME2_ENTETE_DROIT,
  ME2_ENTETE_GAUCHE,
  me2Margin,
  me2Source,
  mention,
  r,
  si,
  signature,
} from '@/data/modeles-pv/me2-shared';
import type { ModelePV, PVBloc } from '@/types/pv';

/** Ouverture des PV d'avis : lieu, poursuite d'enquête, visa. */
function ouvertureAvis(visa: string): PVBloc[] {
  return [
    r(1, '--- Nous trouvant au service.'),
    r(2, '--- Poursuivant l’enquête (cadre juridique et visa des articles).'),
    r(3, `--- ${visa}`),
  ];
}

/** ME2 n° 31 — Avis à magistrat (p. 230). */
export const modeleMe2AvisMagistrat: ModelePV = {
  id: 'me2-31-avis-magistrat',
  titre: 'Avis à magistrat — placement en garde à vue',
  source: me2Source(31, 230),
  fascicule: 'ME2',
  categorie: 'avis-diligence',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(['Avis à magistrat']),
  },
  corps: [
    ...ouvertureAvis('Vu l’(les) article(s) (77 ou 154, et) 63 du code de procédure pénale.'),
    r(
      4,
      "--- Mentionnons informer Monsieur (prénom, NOM), procureur de la République près le tribunal judiciaire de (ville), de la mesure de garde à vue prise le (date) à (heure), pour l'infraction de (qualification des faits) en date du (date des faits), à l'encontre du nommé : (petite identité du mis en cause), cette mesure étant l'unique moyen de parvenir à l'un au moins des objectifs prévus par l'article 62-2 1° à 6° du code de procédure pénale, en l'espèce : (objectif(s) de l'article 62-2)."
    ),
    si(
      'circonstance insurmontable ayant retardé l’avis',
      'la mentionner expressément : l’avis au magistrat intervient dès le début de la mesure, par tout moyen (téléphone, message électronique, télécopie du billet de garde à vue).'
    ),
    si(
      'demande de ne pas faire droit à l’avis à tiers / employeur / autorités consulaires',
      'solliciter le magistrat, en raison des nécessités de l’enquête, de ne pas faire droit à la demande de faire prévenir un tiers (lien éventuel, identité et coordonnées) et/ou son employeur et/ou (si ressortissant étranger) les autorités consulaires de son pays ; acter sa décision : avis maintenu, avis non délivré, ou avis différé avec date et heure de rappel du magistrat.'
    ),
    si(
      'demande de report de la présence de l’avocat',
      'solliciter, compte tenu des raisons impérieuses tenant aux circonstances particulières de l’enquête, son accord écrit de surseoir à l’assistance de l’avocat lors des auditions et confrontations et, le cas échéant, de différer la consultation des pièces par le conseil ; acter sa décision : assistance maintenue, ou assistance différée par autorisation écrite pour une durée ne pouvant excéder douze heures (préciser la durée), avec le cas échéant opposition à la consultation des pièces pendant la même durée.'
    ),
    si(
      'audition immédiate sans avocat sollicitée',
      'solliciter son autorisation de débuter immédiatement l’audition sans la présence du conseil ; acter qu’il (ne) nous autorise (pas) par écrit à le faire.'
    ),
    mention(
      '--- Acter également, le cas échéant : le motif de l’article 62-2 retenu ou substitué par le magistrat ; la modification de la qualification des faits, alors notifiée à la personne (art. 63, alinéa 2) ; l’ordre de présentation ou de remise en liberté.'
    ),
    r(5, '--- Dont procès-verbal.'),
    signature("L'officier de police judiciaire"),
    annexe(
      '--- De même suite, annexons au présent l’autorisation de Monsieur (prénom, NOM), procureur de la République près le tribunal judiciaire de (ville) : du report de l’assistance à avocat du nommé (prénom, NOM) ; de procéder à l’audition immédiate du nommé (prénom, NOM).'
    ),
  ],
  notesPedagogiques: [
    "Avis dès le début de la mesure, par tout moyen ; l'heure et le contenu de l'avis sont actés au PV. Tout retard suppose une circonstance insurmontable mentionnée.",
    "Contenu minimal transmis au magistrat : identité, heure de placement, objectifs de l'article 62-2, qualification notifiée (art. 63-1, 2°).",
    "C'est ce PV qui porte les demandes sensibles : avis à tiers différé ou non délivré, report de la présence de l'avocat (décision écrite et motivée, douze heures au plus à ce stade), audition immédiate sans avocat (décision écrite et motivée). Les autorisations sont annexées.",
    'Si le magistrat modifie la qualification, la nouvelle qualification doit être notifiée à la personne et mentionnée en procédure.',
  ],
};

/** ME2 n° 32 — Avis à tiers / employeur / autorités consulaires (p. 234). */
export const modeleMe2AvisTiers: ModelePV = {
  id: 'me2-32-avis-tiers-employeur-consulaire',
  titre: 'Avis à tiers, employeur ou autorités consulaires',
  source: me2Source(32, 234),
  fascicule: 'ME2',
  categorie: 'avis-diligence',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(['Avis à tiers / employeur /', 'autorités consulaires']),
  },
  corps: [
    ...ouvertureAvis('Vu l’(les) article(s) (77, ou 154 et) 63-2 du code de procédure pénale.'),
    r(
      4,
      '--- Mentionnons avoir composé le numéro de téléphone suivant (numéro) à nous communiqué par le nommé (prénom, NOM), placé en garde à vue dans les locaux prévus à cet effet et désirant faire prévenir de la mesure dont il fait l’objet : une personne avec laquelle il vit habituellement ou l’un de ses parents en ligne directe ou l’un de ses frères et sœurs ou toute autre personne par lui désignée, et/ou son employeur, et/ou (si ressortissant étranger) les autorités consulaires de son pays.'
    ),
    r(
      5,
      '--- Mentionnons avoir pris attache téléphoniquement avec une personne se présentant comme étant (préciser qualité ou lien éventuel, identité et coordonnées) et l’avoir informée de la garde à vue en cours le (date) à (heure).'
    ),
    si(
      'la personne prévenue demande un examen médical pour la personne gardée à vue',
      'acter sa déclaration ; l’informer le cas échéant qu’un examen médical a déjà été sollicité par l’intéressé / le magistrat / l’officier de police judiciaire. À défaut de demande de la personne gardée à vue, du procureur ou de l’OPJ, l’examen est de droit si un membre de la famille ou la personne prévenue le demande (art. 63-3).'
    ),
    si(
      'la personne prévenue désigne un avocat pour la personne gardée à vue',
      'acter qu’elle souhaite l’intervention de Maître (NOM, prénom) du barreau de (ville), joignable au (numéro), ou d’un avocat commis d’office ; cette désignation doit être confirmée par la personne gardée à vue (art. 63-3-1).'
    ),
    si(
      'tiers injoignable ou avis différé / non délivré sur instruction du magistrat',
      'acter les tentatives (dates, heures, numéros composés) ou l’instruction du magistrat, sans laisser la demande sans issue tracée.'
    ),
    r(6, '--- Dont procès-verbal.'),
    signature("L'officier de police judiciaire"),
  ],
  notesPedagogiques: [
    "Délai : les diligences d'avis interviennent au plus tard dans les trois heures à compter de la demande, sauf circonstance insurmontable mentionnée au PV (ou instruction contraire du magistrat).",
    "La personne prévenue peut demander un examen médical (de droit à défaut d'autre demande) et désigner un avocat, mais la désignation d'avocat par un tiers doit impérativement être confirmée par la personne gardée à vue, même si l'avocat se présente spontanément.",
    "Tracer le numéro composé, l'identité déclarée de l'interlocuteur, la date et l'heure : c'est la preuve de la diligence.",
  ],
};

/** ME2 n° 33 — Avis à représentant légal (p. 236). */
export const modeleMe2AvisRepresentantLegal: ModelePV = {
  id: 'me2-33-avis-representant-legal',
  titre: 'Avis à représentant légal — mineur en retenue ou en garde à vue',
  source: me2Source(33, 236),
  fascicule: 'ME2',
  categorie: 'avis-diligence',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(['Avis à représentant légal'], ['MINEUR']),
  },
  corps: [
    ...ouvertureAvis(
      'Vu l’(les) article(s) (77 ou 154 et) L. 413-3 (retenue) / L. 413-7 (garde à vue) du code de la justice pénale des mineurs.'
    ),
    r(
      4,
      '--- Vu les déclarations du nommé (prénom, NOM, date et lieu de naissance, adresse), placé en retenue / garde à vue dans les locaux prévus à cet effet.'
    ),
    r(
      5,
      "--- Prenons attache téléphoniquement avec une personne se présentant comme étant (lien avec le retenu / gardé à vue), (identité et coordonnées), et l'informons en date et heure du présent de la retenue / garde à vue en cours, ainsi que de la qualification, de la date et du lieu présumés de l'infraction que la personne mineure est soupçonnée d'avoir commise ou tenté de commettre, ainsi que des motifs de la mesure conformément à l'article 62-2 du code de procédure pénale et à l'article R. 413-2 du code de la justice pénale des mineurs."
    ),
    r(
      6,
      "--- L'informons que le mineur doit être assisté d'un avocat, droit comprenant la possibilité de s'entretenir avec un conseil et de bénéficier de sa présence lors des auditions et confrontations, mais également lors des reconstitutions d'infraction et des présentations pour identification à victime ou témoin ; que dans ce cadre, (prénom, NOM du retenu / gardé à vue) a demandé l'assistance d'un avocat commis d'office / ou de Maître (prénom, NOM, coordonnées), avocat au barreau de (ville)."
    ),
    si(
      'assistance de l’avocat non demandée par le mineur',
      'informer le représentant légal qu’il peut lui-même demander cette assistance ; acter sa réponse : ne pas vouloir exercer ce droit, ou souhaiter un avocat commis d’office, ou Maître (prénom, NOM, coordonnées) du barreau de (ville).'
    ),
    si(
      'mineur de 16 à 18 ans',
      'aviser le représentant légal de son droit de solliciter un examen médical au profit de la personne gardée à vue et acter sa réponse (souhaiter / ne pas souhaiter un tel examen). Pour les mineurs de 10 à 16 ans, l’examen médical est obligatoire.'
    ),
    si(
      'représentant légal injoignable ou avis reporté sur décision du magistrat',
      'acter les tentatives ou la décision ; l’avis intervient après celui du procureur de la République ou du juge d’instruction, sauf circonstance insurmontable mentionnée au PV.'
    ),
    r(7, '--- Dont procès-verbal.'),
    signature("L'officier de police judiciaire"),
  ],
  notesPedagogiques: [
    'Avis obligatoire, après avis au magistrat : représentants légaux et, le cas échéant, personne ou service auquel le mineur est confié (art. L. 413-3 retenue, L. 413-7 garde à vue).',
    "Contenu de l'information : mesure en cours, qualification, date et lieu présumés de l'infraction, motifs au regard de l'article 62-2 (art. R. 413-2 CJPM).",
    "Le représentant légal est avisé du droit du mineur à l'avocat et peut le demander à sa place ; pour les 16-18 ans, il peut aussi demander l'examen médical (obligatoire de 10 à 16 ans).",
  ],
};

/** ME2 n° 35 — Avis à avocat (p. 240). */
export const modeleMe2AvisAvocat: ModelePV = {
  id: 'me2-35-avis-avocat',
  titre: 'Avis à avocat — demande d’assistance en garde à vue',
  source: me2Source(35, 240),
  fascicule: 'ME2',
  categorie: 'avis-diligence',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(['Avis à avocat']),
  },
  corps: [
    r(1, '--- Nous trouvant au service.'),
    r(2, '--- Agissant en matière de (cadre juridique et visa des articles).'),
    r(3, '--- Vu l’(les) article(s) (77, ou 154 et) 63-3-1 du code de procédure pénale.'),
    r(
      4,
      '--- Vu les déclarations du nommé : (petite identité du mis en cause), gardé à vue dans les locaux prévus à cet effet depuis le (date et heure du début de la mesure).'
    ),
    r(
      5,
      "--- Vérification faite des coordonnées de Maître (identité et coordonnées), avisons en date et heure du présent, par tout moyen et sans délai, de la demande de la personne gardée à vue de bénéficier de l'assistance d'un avocat désigné. L'informons de la nature et de la date présumée de l'infraction sur laquelle porte l'enquête, et lui précisons que Monsieur (NOM) demande à bénéficier d'un entretien et d'être assisté lors de ses auditions et confrontations, mais également lors des reconstitutions d'infraction et des présentations pour identification à victime ou témoin."
    ),
    r(
      6,
      '--- Connaissance prise de cette demande, Maître (prénom, NOM) nous dit pouvoir se présenter au service le (date et heure d’arrivée prévue).'
    ),
    si(
      'avocat désigné injoignable, non identifiable ou ne pouvant se présenter dans les deux heures',
      'saisir sans délai et par tous moyens le bâtonnier afin qu’un avocat soit commis d’office ; acter précisément toutes les diligences, y compris le nombre d’appels passés et les numéros composés. Un message sur répondeur ne suffit pas pour l’avocat désigné, alors qu’il suffit pour saisir la permanence du barreau en cas de commission d’office.'
    ),
    si(
      'avocat désigné par un tiers',
      'faire confirmer impérativement cette désignation par la personne gardée à vue avant toute autre démarche, même si l’avocat se présente avant d’avoir été contacté.'
    ),
    si(
      'mineur de 16 à 18 ans n’ayant pas demandé d’examen médical (art. L. 413-8 CJPM)',
      'informer l’avocat et acter sa réponse : déclarer ne pas vouloir solliciter un tel examen, ou déclarer souhaiter un tel examen.'
    ),
    r(7, '--- Dont procès-verbal.'),
    signature("L'officier de police judiciaire"),
  ],
  notesPedagogiques: [
    "Avis sans délai, par tous moyens : c'est l'heure de cet avis qui fait courir le délai de carence de deux heures de l'avocat. Elle doit figurer au PV.",
    "Information de l'avocat : nature et date présumée de l'infraction, lors d'un contact téléphonique direct (ou à son arrivée au service) pour s'assurer du caractère effectif de l'information.",
    "Recherches de l'avocat désigné à partir des éléments communiqués par la personne ; en cas d'échec d'identification ou de contact, saisine sans délai du bâtonnier. Acter chaque appel et chaque numéro.",
    "Difficulté rencontrée par un assistant d'enquête : l'OPJ ou l'APJ en est immédiatement avisé.",
  ],
};

/** ME2 n° 36 — Arrivée de l'avocat, consultation des pièces, entretien confidentiel (p. 242). */
export const modeleMe2ArriveeAvocat: ModelePV = {
  id: 'me2-36-arrivee-avocat-consultation-entretien',
  titre: 'Arrivée de l’avocat au service, consultation des pièces et entretien confidentiel',
  source: me2Source(36, 242),
  fascicule: 'ME2',
  categorie: 'avis-diligence',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin([
      'Arrivée au service de',
      'Maître NOM, prénom',
      'Consultation de certaines',
      'pièces de procédure',
      'Entretien confidentiel',
    ]),
  },
  corps: [
    ...ouvertureAvis('Vu l’(les) article(s) (77, ou 154 et) 63-4, 63-4-1 du code de procédure pénale.'),
    r(
      4,
      '--- Mentionnons que s’est présenté Monsieur (prénom, NOM, coordonnées), avocat choisi / commis d’office pour le nommé : (petite identité du gardé à vue), gardé à vue dans les locaux prévus à cet effet depuis le (date et heure du début de la mesure).'
    ),
    r(
      5,
      '--- Après vérification de sa carte d’identité professionnelle en cours de validité, Monsieur (prénom, NOM), ayant bien voulu se soumettre aux mesures de sécurité nécessaires, l’avons informé que le nommé (prénom, NOM du gardé à vue) est retenu pour l’infraction de (qualification et date des faits).'
    ),
    r(
      6,
      '--- L’avons mis en présence de l’intéressé en vue d’un entretien confidentiel. Mentionnons que cet entretien a débuté le (date et heure de début de l’entretien) et s’est terminé le (date et heure de fin de l’entretien).'
    ),
    si(
      'consultation des pièces sollicitée par l’avocat',
      'mentionner que Maître (prénom, NOM) a sollicité la consultation des pièces prévues par la loi (art. 63-4-1) : PV de notification du placement et des droits et réponses de la personne, certificat médical, PV d’audition et de confrontation de la personne (y compris réalisés en son absence ou avant la mesure pour les mêmes faits). Liste strictement limitative ; consultation avant ou après l’entretien, au choix de l’avocat ; ni copie ni conservation des documents pendant l’entretien, notes autorisées.'
    ),
    si('observations écrites remises à l’issue de l’entretien', 'les annexer au présent.'),
    si('incident ou difficulté', 'en référer sans délai au magistrat et acter ses instructions.'),
    r(7, '--- Dont procès-verbal.'),
    signature("L'officier de police judiciaire"),
  ],
  notesPedagogiques: [
    "Délai de présentation de l'avocat : deux heures à compter de l'avis (art. 63-3-1), sans retard indu ; pendant ce délai, seule une audition sur les éléments essentiels d'identité (état civil, adresse) est possible, à l'exclusion de tout élément de personnalité.",
    "Entretien confidentiel de trente minutes, dès le début de la mesure, une seule fois par tranche de vingt-quatre heures, même en cas de changement d'avocat ; nouvel entretien au début de la prolongation.",
    "Vérifier l'identité et la qualité de l'avocat (carte professionnelle) et acter les heures de début et de fin d'entretien.",
    "Consultation des pièces strictement limitée à l'article 63-4-1 : l'avocat n'a pas accès à l'ensemble de la procédure, ne peut ni copier ni emporter les pièces à l'entretien.",
  ],
};

/** ME2 n° 37 — Examen médical (p. 244). */
export const modeleMe2ExamenMedical: ModelePV = {
  id: 'me2-37-examen-medical',
  titre: 'Examen médical de la personne gardée à vue',
  source: me2Source(37, 244),
  fascicule: 'ME2',
  categorie: 'avis-diligence',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(['Examen médical']),
  },
  corps: [
    r(1, '--- Étant au service.'),
    r(2, '--- Poursuivant l’enquête (cadre juridique et visa des articles).'),
    r(3, '--- Vu l’(les) article(s) (77, ou 154 et) 63-3 du code de procédure pénale.'),
    r(
      4,
      '--- Rapportons que le nommé : (petite identité), gardé à vue dans les locaux prévus à cet effet depuis le (date et heure du début de la mesure), a sollicité un examen médical le (date et heure de la demande) / ou n’a pas sollicité d’examen médical, examen réalisé à la demande du magistrat / à notre initiative.'
    ),
    si(
      'examen demandé par un tiers',
      'acter que le (date et heure de la demande), son / sa (qualité ou lien éventuel, identité et coordonnées) a souhaité que la personne gardée à vue bénéficie d’un examen médical.'
    ),
    si(
      'examen de prolongation par téléconsultation',
      'acter le consentement exprès de la personne qui sollicite l’examen à ce qu’il soit réalisé par vidéotransmission ou tout autre moyen de télécommunication audiovisuelle (autorisation du procureur et conditions de l’article 63-3 réunies, hors cas d’exclusion).'
    ),
    r(
      5,
      '--- Le (date et heure), un médecin a été requis pour procéder à son examen : réquisition aux fins de se prononcer sur l’aptitude au maintien en garde à vue et de procéder à toutes constatations utiles.'
    ),
    r(6, '--- Dont procès-verbal.'),
    signature("L'officier de police judiciaire"),
    annexe(ME2_ANNEXE_MEDICALE),
  ],
  notesPedagogiques: [
    "Qui peut demander l'examen : la personne gardée à vue (et une seconde fois en prolongation), le procureur ou le juge d'instruction, l'OPJ, un membre de la famille ou la personne prévenue (à défaut d'autre demande), le tuteur / curateur / mandataire spécial du majeur protégé, le représentant légal ou l'avocat du mineur de 16 à 18 ans ; obligatoire pour les mineurs de 10 à 16 ans.",
    'Délais : examen sans délai à compter de la demande ; sauf circonstance insurmontable, appel au médecin dans les trois heures.',
    "Mission du médecin désigné par le magistrat ou l'OPJ : aptitude au maintien en garde à vue et toutes constatations utiles (santé, blessures). La détermination d'une ITT relève d'une réquisition distincte (art. 60 ou 77-1).",
    "Téléconsultation seulement pour l'examen de prolongation, sur autorisation du procureur, hors cas d'exclusion de l'article 63-3 et avec l'accord exprès du demandeur ; le certificat atteste la modalité ou la nécessité d'un examen direct.",
    "Annexer réquisition, attestation de mission et certificat (aptitude ou inaptitude motivée) : une inaptitude actée impose de mettre fin à la mesure ou d'adapter ses conditions selon les instructions du magistrat.",
  ],
};
