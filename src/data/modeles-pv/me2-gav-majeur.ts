import {
  annexe,
  ME2_ANNEXE_MEDICALE,
  ME2_AVIS_TIERS_ET_COMMUNICATION,
  ME2_CLOTURE_SIGNATURE,
  ME2_DROITS_PLACEMENT,
  ME2_ENTETE_DROIT,
  ME2_ENTETE_GAUCHE,
  ME2_EXAMEN_MEDICAL_SUR_DEMANDE,
  ME2_MAJEUR_PROTEGE,
  ME2_MENTION_MER,
  ME2_OBJECTIFS_ET_RAISONS,
  ME2_VISA_GAV,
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
import type { ModelePV } from '@/types/pv';

/** ME2 n° 1 — Notification de placement en garde à vue, majeur, droit commun (p. 95). */
export const modeleMe2PlacementGavMajeur: ModelePV = {
  id: 'me2-01-placement-gav-majeur',
  titre: 'Notification de placement en garde à vue — personne majeure, droit commun',
  source: me2Source(1, 95),
  fascicule: 'ME2',
  categorie: 'gav-placement',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(
      ['Notification de placement en', 'garde à vue à'],
      ['PERSONNE MAJEURE', 'Régime de droit commun']
    ),
  },
  corps: [
    ...me2Ouverture(ME2_VISA_GAV),
    r(
      5,
      `${ME2_OBJECTIFS_ET_RAISONS} un crime ou un délit puni d'une peine d'emprisonnement, en l'espèce l'infraction de (préciser) commise à (préciser lieu et date).`
    ),
    r(
      6,
      '--- Il (elle) est placé(e) en garde à vue à compter du (date et heure), moment de (à préciser : interpellation, présentation au service…), pour une durée de vingt-quatre heures.'
    ),
    si(
      "crime ou délit puni d'une peine d'emprisonnement supérieure ou égale à un an",
      "ajouter : « qui pourra être éventuellement prolongée d'un nouveau délai de vingt-quatre heures sur autorisation du magistrat, si la prolongation est l'unique moyen de parvenir à au moins un des objectifs mentionnés aux 1° à 6° de l'article 62-2 du code de procédure pénale ou de permettre, dans les cas où il n'existe pas dans le tribunal de locaux relevant de l'article 803-3, la présentation de la personne devant l'autorité judiciaire. »"
    ),
    si(
      "délit puni d'une peine d'emprisonnement inférieure à un an",
      'ajouter : « qui, en raison des faits de nature délictuelle emportant une peine d’emprisonnement inférieure à un an, ne pourra être prolongée. »'
    ),
    r(
      7,
      "--- Information reçue des droits mentionnés aux articles 63-1 à 63-4-2 et 706-112-1 du code de procédure pénale, l'intéressé(e) nous déclare :"
    ),
    r(8, ME2_DROITS_PLACEMENT),
    si('interpellation en mer', `ajouter au « Je prends acte » : ${ME2_MENTION_MER}`),
    mention(
      "--- « Je vous informe que je ne fais l'objet d'aucune mesure de protection juridique ou de sauvegarde de justice. »"
    ),
    si('majeur protégé', ME2_MAJEUR_PROTEGE),
    r(9, ME2_AVIS_TIERS_ET_COMMUNICATION),
    r(10, ME2_EXAMEN_MEDICAL_SUR_DEMANDE),
    r(11, me2AssistanceAvocatGav(false)),
    r(12, ME2_CLOTURE_SIGNATURE),
    signature("L'intéressé(e)", "L'officier de police judiciaire"),
  ],
  notesPedagogiques: [
    "Point de départ : la durée court à compter du moment de l'interpellation (ou de la contrainte effective), pas de la notification — d'où la mention « moment de (à préciser) ». Une erreur d'heure de départ fausse tout le calcul des délais.",
    "Seuil de prolongation majeur : crime ou délit puni d'au moins un an d'emprisonnement. En dessous, la GAV de vingt-quatre heures ne peut pas être prolongée ; la formule notifiée n'est pas la même.",
    "Notification immédiate, dans une langue comprise, avec interprète s'il y a lieu ; le document énonçant les droits est remis (art. 803-6). Le retard de notification sans circonstance insurmontable actée est un grief de nullité classique.",
    'Délais à ne pas confondre : avis à tiers / employeur / consulaire et appel au médecin dans les trois heures (sauf circonstance insurmontable ou instruction contraire du magistrat) ; avis au tuteur / curateur / mandataire spécial du majeur protégé dans les six heures ; avocat avisé sans délai, carence de deux heures avant saisine du bâtonnier.',
    "Report de la présence de l'avocat : décision écrite et motivée du magistrat pour raisons impérieuses ; au-delà de la douzième heure, pour les crimes et délits punis d'au moins cinq ans, le juge des libertés et de la détention statue sur requête du procureur ; jamais au-delà de la vingt-quatrième heure en droit commun, et l'entretien confidentiel ne peut pas être différé.",
    "Les objectifs de l'article 62-2 visés doivent être ceux réellement poursuivis et notifiés au magistrat : un objectif de pure forme fragilise la mesure.",
  ],
};

/** ME2 n° 2 — Notification de prolongation de garde à vue, majeur (p. 104). */
export const modeleMe2ProlongationGavMajeur: ModelePV = {
  id: 'me2-02-prolongation-gav-majeur',
  titre: 'Notification de prolongation de garde à vue — personne majeure, droit commun',
  source: me2Source(2, 104),
  fascicule: 'ME2',
  categorie: 'gav-prolongation',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(
      ['Notification de prolongation', 'de garde à vue à'],
      ['PERSONNE MAJEURE', 'Régime de droit commun']
    ),
  },
  corps: [
    ...me2Ouverture(ME2_VISA_GAV),
    r(5, '--- Gardé(e) à vue dans les locaux prévus à cet effet depuis le (date et heure de début de la garde à vue).'),
    r(
      6,
      "--- Lui notifions, en langue (à préciser) qu'il (elle) comprend : que la prolongation de cette mesure étant l'unique moyen de parvenir à l'un au moins des objectifs prévus par l'article 62-2 1° à 6° du code de procédure pénale, en l'espèce : (visa du ou des objectifs), ou de permettre, dans le cas où il n'existe pas dans le tribunal de locaux relevant de l'article 803-3, la présentation de la personne devant l'autorité judiciaire, et au vu d'une ou de plusieurs raisons plausibles de soupçonner qu'il (elle) a commis ou tenté de commettre un crime ou un délit puni d'une peine d'emprisonnement supérieure ou égale à un an, en l'espèce l'infraction de (préciser) commise à (préciser lieu et date) :"
    ),
    mention(
      "--- (Préciser références du magistrat) nous a délivré une autorisation écrite de prolongation de garde à vue d'un nouveau délai de vingt-quatre heures, sans présentation préalable."
    ),
    si(
      'présentation préalable devant le magistrat',
      "remplacer par : « Et après sa présentation devant (préciser références du magistrat), ce magistrat nous a délivré une autorisation écrite de prolongation de garde à vue d'un nouveau délai de vingt-quatre heures. »"
    ),
    r(
      7,
      '--- Cette autorisation écrite de prolongation de garde à vue est enregistrée sous le numéro (à préciser). Cette mesure prend effet à compter du (préciser date et heure).'
    ),
    r(
      8,
      "--- Rappel effectué des droits mentionnés aux articles 63-3, 63-3-1 à 63-4-2 du code de procédure pénale, l'intéressé(e) nous déclare : « Je prends acte que mes observations tendant à mettre un terme à la mesure dont je fais l'objet ont été présentées au magistrat compétent lorsqu'il a eu à se prononcer sur la prolongation de celle-ci, mais que ce dernier ne leur a pas accordé de suite favorable. » / ou « Je n'ai pas présenté au magistrat compétent d'observations tendant à mettre un terme à la mesure dont je fais l'objet lorsqu'il a eu à se prononcer sur la prolongation de celle-ci. »"
    ),
    r(
      9,
      "--- « Vous me rappelez que je peux demander à être examiné(e) par un médecin. Je désire faire l'objet d'un examen médical. » / ou « Je ne désire pas faire l'objet d'un examen médical. » / ou « Je refuse d'être examiné(e) par un médecin. »"
    ),
    si(
      "examen médical de prolongation demandé par la personne et cas d'exclusion de l'article 63-3 non applicable",
      "l'informer que l'examen peut être réalisé par vidéotransmission ou tout autre moyen de télécommunication audiovisuelle et recueillir sa réponse : « Je refuse / Je consens expressément à ce que cet examen se déroule selon ces modalités. »"
    ),
    si(
      "médecin désigné d'office par l'OPJ ou le magistrat",
      "l'en informer ; si la téléconsultation est possible (hors cas d'exclusion de l'article 63-3), recueillir son opposition éventuelle : « Je (ne) m'oppose (pas) à ce que cet examen se déroule selon ces modalités. »"
    ),
    r(
      10,
      "--- « Vous me rappelez que j'ai le droit de demander à tout moment à être assisté(e) par un avocat de mon choix ou, à défaut, commis d'office. Je prends acte que ce droit comprend la possibilité de m'entretenir avec un avocat dès le début de cette mesure de prolongation et de bénéficier de sa présence lors de mes auditions et confrontations, mais également lors des reconstitutions d'infraction et des présentations pour identification à victime ou témoin. »"
    ),
    r(
      11,
      "--- « Je désire bénéficier de l'assistance d'un avocat. Mon avocat est (à préciser). Si l'avocat désigné ne peut être contacté, ou s'il déclare ne pas pouvoir se présenter dans un délai de deux heures à compter de l'avis qui lui sera adressé, ou s'il ne s'est pas présenté après l'expiration de ce délai, je prends acte que le bâtonnier sera saisi afin qu'un avocat soit commis d'office. » / ou « Je n'ai pas d'avocat particulier et souhaite un avocat commis d'office. » / ou « Pour le moment, je ne désire pas bénéficier de l'assistance d'un avocat ; je prends acte que je peux revenir sur ma décision à tout moment. »"
    ),
    r(12, ME2_CLOTURE_SIGNATURE),
    signature("L'intéressé(e)", "L'officier de police judiciaire"),
    annexe(
      '--- De même suite, annexons au présent : copie de la demande de prolongation de garde à vue ; l’autorisation de prolongation de garde à vue.'
    ),
    p(
      "--- Demande de prolongation (annexe) : identité de la personne, date et heure de début de la garde à vue, cadre juridique, date et heure de fin de prolongation sollicitée, motifs (objectifs de l'article 62-2 ou présentation devant l'autorité judiciaire faute de locaux relevant de l'article 803-3), magistrat sollicité, présentation préalable ou non (raisons exceptionnelles le cas échéant), observations de l'intéressé tendant à mettre fin à la mesure (ou absence d'observations, copie du PV annexée si recueillies)."
    ),
  ],
  notesPedagogiques: [
    "Prolongation impossible si l'infraction est punie de moins d'un an d'emprisonnement (majeur, droit commun) : vérifier le seuil avant de solliciter le magistrat.",
    'Autorisation écrite du magistrat, annexée avec la demande : une prolongation orale ou une autorisation non jointe à la procédure est un grief majeur.',
    "Les observations de la personne tendant à mettre fin à la mesure doivent parvenir au magistrat avant qu'il statue (présentation ou PV d'audition communiqué) ; le PV de prolongation acte le sort réservé à ces observations.",
    "Nouveaux droits rappelés : second examen médical possible, nouvel entretien avec l'avocat dès le début de la prolongation (un entretien par tranche de vingt-quatre heures).",
    "Téléconsultation médicale en prolongation : seulement hors cas d'exclusion de l'article 63-3, avec l'accord exprès de la personne qui sollicite l'examen (ou son absence d'opposition si l'examen est d'office) ; tracer le consentement ou le refus.",
    "L'heure d'effet de la prolongation doit être actée : elle conditionne le terme exact de la mesure.",
  ],
};

/** ME2 n° 3 — Notification de déroulement et fin de garde à vue, majeur (p. 109). */
export const modeleMe2FinGavMajeur: ModelePV = {
  id: 'me2-03-deroulement-fin-gav-majeur',
  titre: 'Notification de déroulement et fin de garde à vue — personne majeure, droit commun',
  source: me2Source(3, 109),
  fascicule: 'ME2',
  categorie: 'gav-fin',
  isPremium: true,
  cartouche: {
    enteteGauche: ME2_ENTETE_GAUCHE,
    enteteDroit: ME2_ENTETE_DROIT,
    marginGauche: me2Margin(
      ['Notification de déroulement et', 'fin de garde à vue à'],
      ['PERSONNE MAJEURE', 'Régime de droit commun']
    ),
  },
  corps: [
    ...me2Ouverture('Vu les articles (77, ou 154,) 62-2 à 63-4-3, 63-8 et 64 du code de procédure pénale.'),
    r(5, '--- Gardé(e) à vue dans les locaux prévus à cet effet depuis le (date et heure de début de garde à vue).'),
    r(
      6,
      "--- Cette mesure étant l'unique moyen de parvenir à l'un au moins des objectifs prévus par l'article 62-2 1° à 6° du code de procédure pénale, en l'espèce : (visa du ou des objectifs), et au vu d'une ou de plusieurs raisons plausibles de soupçonner qu'il (elle) a commis ou tenté de commettre un crime ou un délit puni d'une peine d'emprisonnement, en l'espèce l'infraction de (préciser) commise à (préciser lieu et date)."
    ),
    r(
      7,
      "--- Lui notifions, en langue française qu'il (elle) comprend : qu'il est mis fin à cette mesure de garde à vue le (date et heure de fin de garde à vue), et que, conformément aux instructions de (références du magistrat), il (elle) est laissé(e) libre à charge pour lui (elle) de déférer à toute convocation de justice ou de police ultérieure / ou il (elle) est déféré(e) devant ce magistrat."
    ),
    si(
      'prolongation autorisée',
      'lui rappeler que le magistrat compétent a autorisé la prolongation de la mesure du (préciser) au (préciser).'
    ),
    r(
      8,
      "--- Lui rappelons qu'il (elle) a été entendu(e) du (préciser) au (préciser) avec / sans la présence de son avocat ; qu'il (elle) a été laissé(e) au repos le reste du temps ; que le (date et heure), l'intéressé(e) a pu s'alimenter ; que dès le début de sa garde à vue, (NOM, prénom) a été informé(e) de ses droits."
    ),
    ...me2RecapDeroulement({ mineur: false }),
    r(9, ME2_CLOTURE_SIGNATURE),
    signature("L'intéressé(e)", "L'officier de police judiciaire"),
    annexe(ME2_ANNEXE_MEDICALE),
  ],
  notesPedagogiques: [
    "Le PV de fin est le récapitulatif probant de la mesure (art. 64 CPP) : durées d'audition, repos, alimentation, avis, examen médical, avocat, fouille. Toute mention manquante sera exploitée en nullité ou en contestation des conditions de la GAV.",
    'Chaque diligence doit aboutir à une issue actée : réalisée, injoignable, non effectuée sur instruction du magistrat, refusée, carence… Ne jamais laisser une demande sans réponse tracée.',
    'Heure de fin exacte et sort de la personne (libre, déférée) : le dépassement du délai légal, même bref, rend la détention irrégulière.',
    "Article 77-2 : la connaissance des droits d'accès au dossier après un an ne se donne que si la personne est laissée libre sans décision du procureur sur l'action publique (hors commission rogatoire).",
    'Fouille intégrale et investigations corporelles internes : mentionner expressément leur réalisation ou leur absence.',
  ],
};
