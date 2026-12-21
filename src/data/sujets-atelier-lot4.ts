import type { SujetRapportSynthese } from '@/data/sujets-rapport-synthese';
import type { SujetRedactionPV } from '@/data/sujets-redaction-pv';
import type { CorrigeAnnote } from '@/types/pv';

/**
 * Sujets d'entraînement supplémentaires de l'atelier PV / rapport.
 *
 * Scénarios originaux construits pour l'entraînement, inspirés des thèmes
 * des cas d'école et des supports officiels de procédure fournis en
 * formation (cadres d'enquête, garde à vue et audition libre, rapport de
 * synthèse) : identités, lieux et enchaînements sont inventés ou
 * transformés, aucun énoncé ni corrigé officiel n'est reproduit.
 * Les qualifications citées sont celles des supports de référence ;
 * elles restent présentées comme provisoires dans les mises en situation.
 */

// ---------------------------------------------------------------------------
// Atelier rédaction de PV — 9 sujets (débutant → avancé)
// ---------------------------------------------------------------------------

export const SUJETS_PV_LOT4: SujetRedactionPV[] = [
  {
    id: 'pv-plainte-contre-x-degradation-vehicule',
    titre: 'Plainte contre X — dégradation d’un véhicule stationné',
    fascicule: 'F02',
    categorie: 'plainte',
    difficulte: 'debutant',
    miseEnSituation: `Le 12 mai 2026 à 9 h 10, Mme PERRIN Nadia, née le 3 février 1988 à Lille, enseignante, demeurant 18 rue des Tilleuls à Roubaix, se présente au commissariat pour déposer plainte contre X.

Elle expose avoir stationné son véhicule, une citadine grise immatriculée (à compléter de façon fictive cohérente), le 11 mai vers 20 h 30 rue des Tilleuls, à hauteur du n° 18. Ce matin à 8 h 15, elle a constaté : rétroviseur conducteur arraché et pendant par ses fils, rayure profonde sur la portière conducteur, pneu avant gauche crevé. Aucun mot n’a été laissé sur le pare-brise. Elle précise ne pas avoir entendu de bruit suspect dans la nuit et ne connaître aucun différend de voisinage ; le véhicule était intact la veille au soir.

Elle évalue le préjudice à environ 450 € (devis à fournir) et souhaite déposer plainte. Vous l’informez de ses droits de victime et lui remettez le récépissé de déclaration ainsi qu’une copie de son procès-verbal.

Rédigez le procès-verbal de plainte contre X complet : en-tête, objet, récit circonstancié, description des dégradations, information des droits, clôture et signatures.`,
    elementsObligatoires: [
      'Cartouche et objet « plainte contre X » correctement libellés',
      'Identité complète de la plaignante et qualité (propriétaire du véhicule)',
      'Chronologie précise : stationnement, découverte, état antérieur',
      'Description matérielle détaillée des dégradations, sans exagération',
      'Préjudice estimé et pièces annoncées (devis, photographies)',
      'Information des droits de la victime et remise du récépissé et de la copie',
      'Relecture, signature, clôture',
    ],
    modeleReference: 'plainte-contre-x',
    dureeConseillee: 25,
    isPremium: true,
    corrigeAnnote: {
      plan: [
        'En-tête et objet : plainte contre X pour dégradations, affaire à ouvrir.',
        'Comparution : identité, domicile, qualité de propriétaire.',
        'Récit : stationnement la veille, découverte au matin, absence de témoin connu.',
        'Constatations rapportées : chaque dégradation décrite séparément.',
        'Droits de la victime, récépissé, copie remise, relecture et signatures.',
      ],
      mentionsCles: [
        'Heures de stationnement et de découverte : elles bornent la fenêtre des faits.',
        'État du véhicule la veille : c’est ce qui rend la dégradation récente crédible.',
        'Préjudice chiffré prudemment (« environ », devis à fournir), jamais affirmé.',
        'Information des droits et remise des documents : mentions attendues en plainte.',
      ],
      pieges: [
        'Qualifier définitivement l’infraction alors que l’auteur et l’intention sont inconnus : rester provisoire.',
        'Inventer un suspect ou un mobile de voisinage absent de l’énoncé.',
        'Oublier la copie du PV et le récépissé remis à la victime.',
      ],
      articulation: [
        'PV de plainte contre X (acte demandé)',
        'PV de constatations sur le véhicule et photographies',
        'Enquête de voisinage rue des Tilleuls',
        'Recherches de vidéoprotection à proximité',
        'Transmission au parquet ou classement selon le résultat des recherches',
      ],
    },
  },
  {
    id: 'pv-voisinage-tapage-nocturne-recurrent',
    titre: 'Enquête de voisinage — tapage nocturne récurrent',
    fascicule: 'F11',
    categorie: 'voisinage',
    difficulte: 'debutant',
    miseEnSituation: `Plusieurs riverains de la résidence « Les Oliviers », 5 impasse des Oliviers à Perpignan, signalent depuis trois week-ends des bruits de fête provenant d’un appartement du 3e étage, entre 23 h et 3 h du matin : musique amplifiée, cris, claquements de porte dans les parties communes.

Le 16 mai 2026 à 14 h, vous procédez à une enquête de voisinage. Mme AUBERT Claire (2e étage, sous l’appartement concerné) déclare être réveillée chaque samedi vers 1 h et avoir déjà frappé à la porte sans réponse. M. SOW Ibrahim (3e étage, palier opposé) confirme la musique et les allées et venues, sans identifier les occupants. Mme RUIZ Elena (rez-de-chaussée) dit n’avoir rien entendu de gênant.

Vous n’entendez pas l’occupant de l’appartement visé dans ce sujet : seul le procès-verbal d’enquête de voisinage est demandé, avec le compte rendu fidèle des déclarations recueillies, y compris celle qui ne corrobore pas les signalements.`,
    elementsObligatoires: [
      'Cadre et objet de l’enquête de voisinage (signalements, adresse, période)',
      'Identité et logement de chaque personne entendue',
      'Déclarations rapportées fidèlement, personne par personne',
      'Mention expresse de la déclaration non corroborante',
      'Horaires et nature des bruits décrits sans conclusion hâtive',
      'Clôture et suites envisagées (audition de l’occupant, constatations de nuit)',
    ],
    modeleReference: 'voisinage',
    dureeConseillee: 25,
    isPremium: true,
    corrigeAnnote: {
      plan: [
        'Objet : vérifications de voisinage suite à signalements répétés.',
        'Transport sur les lieux : date, heure, résidence, appartement visé.',
        'Une rubrique par riverain entendu : identité, logement, déclaration.',
        'Synthèse neutre : convergences et déclaration contraire.',
        'Clôture : diligences restant à accomplir.',
      ],
      mentionsCles: [
        'La position du logement de chaque témoin par rapport à l’appartement visé.',
        'La répétition et les horaires : ce sont eux qui caractérisent le trouble.',
        'La déclaration de Mme RUIZ, rapportée sans l’écarter.',
      ],
      pieges: [
        'Conclure à une infraction constituée sur de simples déclarations de voisinage.',
        'Fusionner les témoignages en un récit unique : chaque voix reste distincte.',
        'Identifier l’occupant alors que personne ne l’a nommé.',
      ],
      articulation: [
        'Main courante / signalements des riverains',
        'PV d’enquête de voisinage (acte demandé)',
        'Constatations de nuit en cas de nouvel appel',
        'Audition de l’occupant de l’appartement',
        'Transmission selon les constatations (contravention ou médiation)',
      ],
    },
  },
  {
    id: 'pv-fouille-vehicule-flagrance-cambriolage',
    titre: 'PV de fouille de véhicule — cambriolage en flagrance',
    fascicule: 'F11',
    categorie: 'perquisition',
    difficulte: 'intermediaire',
    miseEnSituation: `Le 6 juin 2026 à 22 h 05, un riverain âgé signale avoir vu un individu cagoulé sortir du pavillon de sa voisine absente, en emportant un téléviseur, puis le charger dans le coffre d’une berline blanche avant de prendre la fuite après l’avoir menacé. Il a relevé l’immatriculation. La porte d’entrée du pavillon présente des traces de pesée.

Le véhicule, non signalé volé, appartient à une connaissance de l’ex-compagnon de la victime. Le 7 juin au matin, vous vous transportez au domicile de cet ex-compagnon, situé dans une commune limitrophe relevant d’un autre tribunal judiciaire. Le véhicule y est stationné. Son conducteur présumé est interpellé et placé en garde à vue à 7 h 00 ; il demande un avocat commis d’office.

Vous procédez à la fouille du véhicule : dans le coffre, un pied-de-biche, une paire de gants en cuir noir et une cagoule. Le téléviseur est découvert dans la cuisine du domicile (acte distinct).

Rédigez le procès-verbal de fouille du véhicule : cadre juridique (flagrance, compétence territoriale si le véhicule se trouve hors de votre ressort), personnes présentes, déroulement, inventaire et scellés, mentions relatives aux droits et à la signature.`,
    elementsObligatoires: [
      'Cadre d’enquête de flagrance et faits qui le fondent',
      'Compétence territoriale : mention adaptée si la fouille a lieu hors ressort (art. 18 al. 3 CPP)',
      'Identification complète du véhicule et de son propriétaire',
      'Personnes présentes et qualité de chacune',
      'Déroulement chronologique de la fouille, coffre puis habitacle',
      'Inventaire précis des objets découverts et numéros de scellés fictifs cohérents',
      'Signature ou refus de signer mentionné, clôture',
    ],
    modeleReference: 'perquisition-flagrance',
    dureeConseillee: 40,
    isPremium: true,
    corrigeAnnote: {
      plan: [
        'Ouverture : cadre de flagrance, faits de la veille, identification du véhicule.',
        'Transport et compétence : commune limitrophe, visa adapté.',
        'Fouille : ordre de visite, coffre puis habitacle, objets découverts.',
        'Saisies et scellés : description, conditionnement, destination.',
        'Clôture : lecture, signature ou refus, annexes éventuelles.',
      ],
      mentionsCles: [
        'Le lien entre le véhicule fouillé et celui signalé la veille (immatriculation relevée par le témoin).',
        'Le visa de compétence territoriale quand l’acte sort du ressort.',
        'Chaque objet décrit avant d’être saisi : c’est la valeur probante de l’acte.',
        'Le téléviseur renvoie à un acte distinct au domicile : ne pas mélanger les deux fouilles.',
      ],
      pieges: [
        'Traiter la fouille du véhicule comme une perquisition de domicile sans adapter les visas.',
        'Oublier que le propriétaire du véhicule n’est pas le mis en cause.',
        'Décrire les objets en conclusion (« l’attirail du cambrioleur ») au lieu de les constater.',
      ],
      articulation: [
        'PV de saisine et transport sur les lieux du cambriolage',
        'PV de constatations au pavillon et enquête de voisinage',
        'Audition/plainte du riverain menacé',
        'Contact avec la victime absente et recherches sur le véhicule',
        'Interpellation et placement en garde à vue de l’ex-compagnon',
        'PV de fouille du véhicule (acte demandé) et PV de perquisition au domicile',
        'Audition libre de la propriétaire du véhicule, auditions en garde à vue',
        'Rapport de synthèse et suites décidées par le parquet',
      ],
    },
  },
  {
    id: 'pv-notification-droits-audition-libre-preteuse',
    titre: 'Notification des droits en audition libre — véhicule prêté',
    fascicule: 'F11',
    categorie: 'audition-libre',
    difficulte: 'intermediaire',
    miseEnSituation: `Dans la même affaire de cambriolage, la propriétaire de la berline blanche, Mme DUMONT Sarah, née le 9 juin 1992 à Lyon, coiffeuse, demeurant dans la commune limitrophe, est convoquée au service le 7 juin 2026 à 11 h 30. Elle explique spontanément avoir prêté son véhicule la veille à un ami d’enfance, qui lui avait dit devoir récupérer un bien chez son ex-compagne.

Il existe à son égard des raisons plausibles de soupçonner une participation, au moins par fourniture de moyen, mais vous choisissez de l’entendre librement, sans garde à vue. Avant toute audition sur les faits, vous lui notifiez ses droits dans le cadre de l’audition libre (art. 61-1 CPP) : nature et date de l’infraction soupçonnée, droit de quitter les locaux, droit à l’assistance d’un avocat, droit de se taire, droit à un interprète et à un examen médical dans les conditions prévues, délais de prescription et droit de consulter les pièces visées par les textes.

Rédigez le procès-verbal de notification des droits en audition libre, distinct du procès-verbal d’audition lui-même, avec la prise d’acte de l’intéressée et ses choix exprimés.`,
    elementsObligatoires: [
      'Visa de l’article 61-1 du code de procédure pénale et cadre d’enquête',
      'Identité complète de la personne et mode de comparution (convocation)',
      'Nature, date et lieu de l’infraction pour laquelle elle est entendue',
      'Énumération complète et structurée des droits notifiés',
      'Choix exprimés par l’intéressée (avocat, silence, interprète)',
      'Heure de début et de fin de la notification, prise d’acte et signature',
    ],
    modeleReference: 'me2-44-notification-droits-audition-libre-majeur',
    dureeConseillee: 35,
    isPremium: true,
    corrigeAnnote: {
      plan: [
        'Ouverture : cadre, convocation, identité, raisons de l’audition.',
        'Notification : droits énumérés un à un, dans l’ordre des textes.',
        'Réponses de l’intéressée sur chaque droit exercé ou non.',
        'Prise d’acte, horaires, signatures.',
      ],
      mentionsCles: [
        'Le droit de quitter les locaux à tout moment : c’est ce qui distingue l’audition libre de la garde à vue.',
        'La qualification provisoire et sa date, connues de la personne avant l’audition.',
        'La séparation nette entre notification des droits et audition sur les faits.',
      ],
      pieges: [
        'Recueillir des déclarations sur les faits dans le PV de notification.',
        'Notifier les droits de la garde à vue à une personne entendue librement.',
        'Omettre l’heure de prise d’acte, qui fait courir les délais utiles.',
      ],
      articulation: [
        'PV de notification des droits en audition libre (acte demandé)',
        'PV d’audition libre de la propriétaire du véhicule',
        'Confrontation éventuelle avec le mis en cause si les versions divergent',
        'Rapport de synthèse : mise hors de cause ou poursuite, à proposer au parquet',
      ],
    },
  },
  {
    id: 'pv-audition-libre-escroquerie-en-ligne',
    titre: 'Audition libre — escroquerie à la vente en ligne',
    fascicule: 'F02',
    categorie: 'audition-libre',
    difficulte: 'intermediaire',
    miseEnSituation: `Mme LAMBERT Inès a déposé plainte le 2 juin 2026 : elle a payé 380 € par virement pour un téléphone vendu sur une plateforme de petites annonces, jamais reçu ; le vendeur a cessé de répondre après encaissement. Les investigations ont identifié le titulaire du compte bancaire destinataire : M. ROCHE Dylan, né le 21 août 1999 à Saint-Étienne, livreur, demeurant à Saint-Étienne.

Convoqué le 10 juin 2026 à 10 h, M. ROCHE se présente librement. Ses droits en audition libre lui ont été notifiés par procès-verbal séparé ; il a renoncé à l’assistance d’un avocat et accepté de répondre. Il reconnaît avoir publié l’annonce et encaissé le virement, mais affirme avoir expédié le téléphone et avoir perdu le bordereau d’envoi ; il ne peut produire aucune preuve d’expédition. Il admet deux autres annonces similaires au printemps, pour lesquelles il dit avoir « eu des retards ».

Rédigez le procès-verbal d’audition libre : rappel du cadre et de la notification préalable, questions et réponses fidèlement rapportées, confrontation aux éléments du dossier (virement, absence de preuve d’envoi), relecture et signatures.`,
    elementsObligatoires: [
      'Rappel du cadre, de la convocation et de la notification des droits préalable',
      'Identité complète de la personne entendue',
      'Questions/réponses clairement distinguées',
      'Confrontation aux pièces : virement, annonce, absence de preuve d’expédition',
      'Déclarations sur les autres annonces rapportées sans les qualifier à sa place',
      'Relecture, signature ou refus, heures de début et de fin',
    ],
    modeleReference: 'me2-46-audition-libre',
    dureeConseillee: 45,
    isPremium: true,
    corrigeAnnote: {
      plan: [
        'Ouverture : cadre, convocation, notification des droits déjà faite.',
        'Déclaration spontanée, puis questions ciblées sur l’annonce et le virement.',
        'Confrontation aux éléments matériels et réponses obtenues.',
        'Autres annonces : déclarations rapportées, vérifications annoncées.',
        'Relecture et clôture.',
      ],
      mentionsCles: [
        'L’aveu partiel (annonce, encaissement) distingué de la contestation (expédition).',
        'L’absence de preuve d’envoi, constatée sans en tirer la conclusion à la place du magistrat.',
        'Les horaires d’audition et la liberté de quitter les locaux rappelée.',
      ],
      pieges: [
        'Transformer l’audition libre en interrogatoire de garde à vue dans le ton ou les mentions.',
        'Écrire « il avoue l’escroquerie » alors qu’il conteste l’intention frauduleuse.',
        'Oublier de référencer la plainte et le virement qui fondent l’audition.',
      ],
      articulation: [
        'PV de plainte de la victime et réquisitions (plateforme, banque)',
        'PV de notification des droits en audition libre',
        'PV d’audition libre (acte demandé)',
        'Recherches sur les autres annonces et victimes éventuelles',
        'Rapport de synthèse et proposition de suites au parquet',
      ],
    },
  },
  {
    id: 'pv-prolongation-gav-vol-aggrave',
    titre: 'Notification de prolongation de garde à vue — vol aggravé',
    fascicule: 'F11',
    categorie: 'gav-prolongation',
    difficulte: 'intermediaire',
    miseEnSituation: `M. KACI Sofiane, né le 14 janvier 1997 à Marseille, a été placé en garde à vue le 15 juin 2026 à 8 h 40, dans une enquête de flagrance pour vol dans un local d’habitation par effraction commis la nuit précédente. Ses droits lui ont été notifiés, un avocat commis d’office l’assiste, l’examen médical a eu lieu.

À l’approche de l’échéance des vingt-quatre heures, les investigations suivantes restent à accomplir : exploitation des images de vidéoprotection récupérées le matin même, audition d’un complice présumé interpellé à 15 h, confrontation éventuelle, et présentation du mis en cause au magistrat. Le procureur de la République autorise la prolongation de la garde à vue pour vingt-quatre heures supplémentaires.

Rédigez le procès-verbal de notification de prolongation : rappel de la mesure initiale et de son point de départ, autorisation du magistrat, objectifs poursuivis au sens de l’article 62-2 CPP, notification des droits dans le cadre de la prolongation, observations éventuelles de l’intéressé et prise d’acte.`,
    elementsObligatoires: [
      'Rappel du placement initial : date, heure, cadre, qualification provisoire',
      'Autorisation du magistrat et durée de la prolongation',
      'Objectifs de l’article 62-2 réellement poursuivis, reliés aux actes restant à accomplir',
      'Notification des droits pour la période de prolongation',
      'Observations de l’intéressé ou absence d’observations mentionnée',
      'Prise d’acte, heure de notification, signatures',
    ],
    modeleReference: 'me2-02-prolongation-gav-majeur',
    dureeConseillee: 35,
    isPremium: true,
    corrigeAnnote: {
      plan: [
        'Rappel de la mesure en cours et de son échéance.',
        'Demande et autorisation de prolongation par le magistrat.',
        'Objectifs visés et actes précis qui les justifient.',
        'Notification des droits, observations, prise d’acte.',
      ],
      mentionsCles: [
        'Le point de départ de la garde à vue : toute la régularité des délais en dépend.',
        'Des objectifs de l’article 62-2 concrets (vidéo à exploiter, complice à entendre), pas une formule de style.',
        'L’autorisation du magistrat, avec son heure, avant l’échéance initiale.',
      ],
      pieges: [
        'Notifier la prolongation après l’expiration du premier délai.',
        'Recopier les six objectifs sans les relier aux investigations en cours.',
        'Oublier de recueillir les observations de l’intéressé sur la prolongation.',
      ],
      articulation: [
        'PV d’interpellation et de placement en garde à vue',
        'Avis à magistrat, à tiers et à avocat ; examen médical',
        'Auditions et exploitation de la vidéoprotection',
        'PV de notification de prolongation (acte demandé)',
        'Audition du complice, confrontation éventuelle',
        'Fin de garde à vue et présentation ou convocation selon décision du parquet',
      ],
    },
  },
  {
    id: 'pv-gav-mineur-16-18-vol-violence',
    titre: 'Placement en garde à vue d’un mineur de 16 à 18 ans',
    fascicule: 'F11',
    categorie: 'gav-mineur',
    difficulte: 'avance',
    miseEnSituation: `Le 20 juin 2026 à 17 h 25, à la sortie d’un lycée de Grenoble, un élève de 15 ans est agressé par un groupe : il est bousculé, reçoit un coup au visage et son téléphone lui est arraché. Un témoin désigne l’un des auteurs, interpellé à 18 h 10 à proximité : il s’agit de L. M., né le 5 octobre 2009 (16 ans), scolarisé dans le même établissement, demeurant chez sa mère à Grenoble.

Vous décidez son placement en garde à vue à 18 h 35. Sa mère, représentante légale, doit être avisée ; l’assistance d’un avocat est obligatoire pour le mineur ; un examen médical peut être sollicité par le mineur, ses représentants légaux, l’adulte désigné ou son avocat.

Rédigez le procès-verbal de placement en garde à vue du mineur : cadre et qualification provisoire, durée et point de départ, objectifs poursuivis, notification des droits adaptés au mineur, avis aux représentants légaux, désignation de l’avocat et prise d’acte.`,
    elementsObligatoires: [
      'Identité du mineur, âge exact et représentants légaux',
      'Cadre d’enquête, qualification provisoire, date et heure des faits',
      'Point de départ et durée de la mesure',
      'Objectifs de l’article 62-2 CPP visés',
      'Avocat obligatoire : désignation ou commission d’office à défaut',
      'Avis aux représentants légaux et information sur leurs droits',
      'Examen médical : droit de le solliciter et personnes pouvant le demander',
      'Prise d’acte du mineur, signatures',
    ],
    modeleReference: 'me2-08-gav-mineur-16-18',
    dureeConseillee: 50,
    isPremium: true,
    corrigeAnnote: {
      plan: [
        'Ouverture : interpellation, âge vérifié, cadre et qualification provisoire.',
        'Placement : heure de début, durée, objectifs poursuivis.',
        'Droits du mineur notifiés dans un langage adapté.',
        'Avocat obligatoire et avis aux représentants légaux.',
        'Prise d’acte et signatures.',
      ],
      mentionsCles: [
        'L’âge exact au jour des faits : il commande tout le régime applicable.',
        'L’avocat obligatoire — « doit être assisté » — et la commission d’office à défaut de désignation.',
        'L’avis aux représentants légaux dès que le magistrat est avisé, sauf avis contraire de celui-ci.',
        'Qui peut solliciter l’examen médical à la place du mineur.',
      ],
      pieges: [
        'Appliquer le modèle majeur en changeant seulement l’âge.',
        'Commencer l’audition avant l’arrivée de l’avocat sans mentionner les délais et diligences.',
        'Oublier l’information des représentants légaux sur les droits du mineur.',
      ],
      articulation: [
        'PV de saisine et d’interpellation',
        'PV de plainte de la victime et certificat médical',
        'PV de placement en garde à vue du mineur (acte demandé)',
        'Avis à magistrat, aux représentants légaux et à l’avocat',
        'Audition du mineur en présence de l’avocat, confrontation éventuelle',
        'Fin de mesure et présentation ou convocation selon décision du magistrat',
      ],
    },
  },
  {
    id: 'pv-confrontation-violences-conjugales',
    titre: 'PV de confrontation — violences au sein du couple',
    fascicule: 'F01',
    categorie: 'confrontation',
    difficulte: 'avance',
    miseEnSituation: `Dans une procédure pour violences volontaires au sein du couple, Mme MARTIN Julie a déposé plainte le 15 mars 2026, certificat médical à l’appui (ITT de huit jours). Son concubin, M. MARTIN Thomas, placé en garde à vue, conteste les coups et soutient l’avoir seulement repoussée après qu’elle l’aurait poussé la première.

Le 16 mars 2026 à 10 h, vous organisez une confrontation entre les deux, en présence de l’avocat du mis en cause. Chacun maintient sa version sur l’origine de l’altercation ; Mme MARTIN confirme la gifle et la projection contre la table basse ; M. MARTIN reconnaît un contact physique mais nie l’intention de blesser. Aucun des deux ne modifie substantiellement ses déclarations antérieures.

Rédigez le procès-verbal de confrontation : cadre, personnes présentes et droits rappelés, déroulement question par question avec les réponses de chacun clairement attribuées, points d’accord et de désaccord, relecture et signatures.`,
    elementsObligatoires: [
      'Cadre procédural et objet de la confrontation',
      'Personnes présentes : parties, avocat, OPJ rédacteur',
      'Rappel des droits du mis en cause en garde à vue',
      'Questions et réponses attribuées nommément à chaque personne',
      'Points d’accord et contradictions persistantes distingués',
      'Relecture, signatures ou refus mentionnés, heures de début et de fin',
    ],
    modeleReference: 'me2-40-confrontation',
    dureeConseillee: 50,
    isPremium: true,
    corrigeAnnote: {
      plan: [
        'Ouverture : cadre, objet, présence de l’avocat, droits rappelés.',
        'Rappel bref des versions antérieures de chacun.',
        'Confrontation point par point : origine, gifle, projection, départ.',
        'Clôture : positions maintenues, relecture, signatures.',
      ],
      mentionsCles: [
        'Chaque réponse attribuée à son auteur : une confrontation illisible ne vaut rien.',
        'Le contact physique reconnu par le mis en cause, distingué de l’intention contestée.',
        'La présence effective de l’avocat pendant tout l’acte.',
      ],
      pieges: [
        'Résumer « chacun maintient ses déclarations » sans le détail des échanges.',
        'Faire dire à la victime ou au mis en cause ce qu’ils n’ont pas dit pour « faire avancer » le dossier.',
        'Oublier les horaires, alors que la confrontation s’impute sur la garde à vue.',
      ],
      articulation: [
        'PV de constatations et plainte de la victime, certificat médical',
        'Interpellation, placement en garde à vue, notification des droits',
        'Audition du mis en cause en présence de son avocat',
        'PV de confrontation (acte demandé)',
        'Rapport de synthèse au parquet : éléments à charge et à décharge',
      ],
    },
  },
  {
    id: 'pv-gav-crime-sexuel-hospitalisation',
    titre: 'Placement en garde à vue — crime sexuel sous menace d’une arme',
    fascicule: 'F01',
    categorie: 'gav-placement',
    difficulte: 'avance',
    miseEnSituation: `Le 27 avril 2026 à 3 h, le médecin urgentiste d’un centre hospitalier vous avise de l’admission d’une jeune femme déclarant avoir été victime, vers 1 h à la sortie d’une discothèque, d’une agression sexuelle sous la menace d’un long couteau de cuisine, commise dans un véhicule de couleur « jaune citron » dont elle donne une description précise. Un portrait-robot est établi ; le certificat médical descriptif prévoit une ITT de trente jours.

À 15 h, un témoin reconnaît sur le portrait-robot son voisin de palier, propriétaire d’un véhicule de cette couleur. Vous interpellez ce dernier à son domicile à 16 h 30 ; il sollicite l’assistance d’un conseil. Aucun élément intéressant l’enquête n’est découvert lors de la perquisition de son appartement.

Rédigez le procès-verbal de notification de placement en garde à vue : cadre de flagrance, qualification provisoire de viol commis sous la menace d’une arme (art. 222-24 7° CP), point de départ de la mesure, objectifs de l’article 62-2 CPP, énumération complète des droits, choix exprimés et prise d’acte. La suite de la procédure (hospitalisation du mis en cause, fouille du véhicule retrouvé, reprise de la mesure) relève d’actes distincts que votre articulation doit prévoir.`,
    elementsObligatoires: [
      'Cadre de flagrance et faits qui le fondent, sans détail superflu sur l’agression',
      'Qualification provisoire précise et texte visé (art. 222-24 7° CP)',
      'Heure d’interpellation et point de départ de la garde à vue distingués',
      'Objectifs de l’article 62-2 CPP réellement poursuivis',
      'Énumération structurée et complète des droits notifiés',
      'Assistance d’un avocat sollicitée et diligences accomplies',
      'Prise d’acte, heure de notification, signatures',
    ],
    modeleReference: 'me2-01-placement-gav-majeur',
    dureeConseillee: 55,
    isPremium: true,
    corrigeAnnote: {
      plan: [
        'Ouverture : saisine hospitalière, plainte, portrait-robot, identification par témoin.',
        'Interpellation au domicile et décision de placement.',
        'Notification : qualification, durée, objectifs, droits complets.',
        'Choix de l’intéressé (avocat), prise d’acte, signatures.',
      ],
      mentionsCles: [
        'Le point de départ exact : interpellation à 16 h 30, mesure décomptée à partir de là.',
        'La circonstance aggravante visée (menace d’une arme) dès la qualification provisoire.',
        'Des objectifs de l’article 62-2 adaptés : éviter la concertation, conserver les preuves (véhicule, arme), permettre les auditions.',
        'La sobriété sur les faits : la plainte détaillée relève d’un acte distinct.',
      ],
      pieges: [
        'Décrire l’agression en détail dans le PV de notification.',
        'Confondre heure d’interpellation, heure de placement et heure de notification.',
        'Omettre l’avis au magistrat et les diligences pour l’avocat demandé.',
      ],
      articulation: [
        'PV de saisine (avis du médecin) et transport à l’hôpital',
        'PV de plainte et d’audition de la victime, certificat médical, portrait-robot',
        'Appel à témoins et audition du voisin identifiant le mis en cause',
        'Interpellation, perquisition au domicile, PV de placement en garde à vue (acte demandé)',
        'Auditions en garde à vue, présentation à la victime pour identification',
        'Hospitalisation du mis en cause : suspension et reprise de la mesure par PV distincts',
        'Découverte du véhicule, fouille et saisies (arme, objet de la victime), scellés',
        'Dernière audition, fin de garde à vue, rapport de synthèse et présentation au parquet',
      ],
    },
  },
];

// ---------------------------------------------------------------------------
// Atelier rapport de synthèse — 3 sujets (intermédiaire → avancé)
// ---------------------------------------------------------------------------

const STRUCTURE_RAPPORT = [
  'En-tête rapport (service, destinataire)',
  'Objet du rapport et affaire (C/ …)',
  'Exposé des faits (chronologie)',
  'L’enquête : actes accomplis et éléments recueillis',
  'Éléments à charge',
  'Éléments à décharge',
  'Qualifications pénales proposées et base légale',
  'Situation actuelle du mis en cause',
  'Propositions de suites',
  'Formule de clôture, signature, destinataires',
];

export const SUJETS_RAPPORT_LOT4: SujetRapportSynthese[] = [
  {
    id: 'rapport-cambriolage-ex-compagnon',
    titre: 'Affaire LEROY — Cambriolage par l’ex-compagnon et menaces',
    contexte:
      'Le 6 juin 2026 à 22 h 05, un riverain de 80 ans voit un individu cagoulé sortir du pavillon de sa voisine absente en emportant un téléviseur, le charger dans une berline blanche, puis le menacer de mort avant de fuir. Le véhicule appartient à une amie d’enfance de l’ex-compagnon de la victime. Interpellé le lendemain dans une commune limitrophe, l’ex-compagnon est placé en garde à vue : le téléviseur est retrouvé chez lui, pied-de-biche, gants et cagoule dans le coffre du véhicule prêté. Il finit par reconnaître les faits, commis par vengeance après une séparation conflictuelle, et met hors de cause la prêteuse du véhicule. Le parquet demande un rapport de synthèse avant de décider des suites (convocation par officier de police judiciaire envisagée).',
    structureAttendue: [...STRUCTURE_RAPPORT],
    dureeConseillee: 90,
    difficulte: 'intermediaire',
    isPremium: true,
    corrigeAnnote: {
      plan: [
        'Faits : signalement du riverain, menaces, fuite, porte fracturée.',
        'Enquête : identification du véhicule, lien avec l’ex-compagnon, interpellation hors ressort.',
        'Preuves matérielles : téléviseur au domicile, attirail dans le coffre.',
        'Auditions : dénégations puis aveux circonstanciés, prêteuse mise hors de cause.',
        'Qualifications proposées, situation du mis en cause, suites proposées.',
      ],
      mentionsCles: [
        'Vol dans un local d’habitation par effraction, visage dissimulé : art. 311-4 10° et 311-5 3° CP, réprimé par l’art. 311-5 al. 5.',
        'Menaces de mort avec ordre de remplir une condition : art. 222-18 al. 2 CP.',
        'La compétence territoriale pour les actes accomplis dans le ressort voisin.',
        'Le sort de la prêteuse du véhicule, traitée distinctement du mis en cause.',
      ],
      pieges: [
        'Oublier la seconde victime : le riverain menacé fonde une qualification autonome.',
        'Présenter la convocation comme décidée alors qu’elle relève du parquet.',
        'Passer sous silence les dénégations initiales avant les aveux.',
      ],
      articulation: [
        'Saisine, transport, constatations au pavillon, voisinage',
        'Plainte du riverain menacé, contact avec la victime absente',
        'Recherches sur le véhicule et son propriétaire',
        'Interpellation, garde à vue, perquisition au domicile, fouille du véhicule',
        'Audition libre de la prêteuse, auditions en garde à vue',
        'Rapport de synthèse (acte demandé) et notification des suites décidées',
      ],
    },
    pieces: [
      {
        numero: 'Pièce n° 1',
        type: 'PV de saisine et de constatations au pavillon',
        contenu: `PROCÈS-VERBAL DE CONSTATATIONS — 6 juin 2026, 22 h 20.

Alertés par M. BERNARD Henri, 80 ans, demeurant en face du pavillon de Mme LEROY Justine, absente pour la semaine. Selon le requérant, à 22 h 05, un individu cagoulé et ganté est sorti du pavillon en portant un téléviseur, l’a chargé dans le coffre d’une berline blanche dont il a relevé l’immatriculation, puis, le requérant tentant de le retenir, lui a dit : « Dégage, sinon je te fracasse la tête ! » avant de prendre la fuite.

Constatations : porte d’entrée du pavillon fracturée, traces de pesée au niveau de la serrure ; aucune pièce fouillée en apparence ; emplacement vide et câbles arrachés dans le salon. Préservation des traces demandée, identité judiciaire avisée, avis au parquet et à la hiérarchie.

Recherches sur le véhicule : non signalé volé, propriété de Mme DUMONT Sarah, demeurant dans une commune limitrophe relevant d’un autre tribunal judiciaire.`,
      },
      {
        numero: 'Pièce n° 2',
        type: 'PV d’audition de la victime du vol (par téléphone puis plainte)',
        contenu: `AUDITION DE Mme LEROY Justine — contact téléphonique le 6 juin à 23 h 20, plainte recueillie le 7 juin au matin.

Elle connaît Mme DUMONT Sarah : amie d’enfance de son ex-compagnon, M. FABRE Arsène, dont elle s’est séparée trois mois plus tôt dans un contexte conflictuel. Il réclame depuis la restitution de biens qui ne lui appartiennent pas, notamment le téléviseur du salon, cadeau de ses parents, d’une valeur de 650 €. Elle communique la nouvelle adresse de M. FABRE, dans la commune limitrophe. Elle dépose plainte pour vol et se constitue partie civile ; information des droits effectuée, récépissé et copie remis.`,
      },
      {
        numero: 'Pièce n° 3',
        type: 'PV d’interpellation, perquisition et fouille du véhicule',
        contenu: `PROCÈS-VERBAL D’INTERPELLATION ET DE PERQUISITION — 7 juin 2026, 7 h 00.

Transport au domicile de M. FABRE Arsène, né le 16 février 1990, électricien. La berline blanche signalée est stationnée devant le domicile. M. FABRE, présent, est interpellé et placé en garde à vue à 7 h 00 ; il demande l’assistance d’un avocat commis d’office. Actes accomplis hors du ressort du tribunal judiciaire du lieu des faits, dans une commune limitrophe : visa de compétence porté aux procès-verbaux.

Dans la cuisine : un téléviseur correspondant à celui décrit par la victime. Dans le coffre du véhicule : un pied-de-biche, une paire de gants en cuir noir et une cagoule, saisis et placés sous scellés.`,
      },
      {
        numero: 'Pièce n° 4',
        type: 'PV d’audition libre de la propriétaire du véhicule',
        contenu: `AUDITION LIBRE DE Mme DUMONT Sarah — 7 juin 2026, après notification de ses droits (art. 61-1 CPP).

Elle confirme être une amie d’enfance de M. FABRE. La veille, il lui a demandé de lui prêter son véhicule en expliquant avoir rendez-vous avec Mme LEROY pour récupérer un bien. Ignorant ses intentions réelles, elle a accepté de lui prêter la voiture jusqu’au lendemain. Elle n’a eu aucun contact avec la victime et ne s’est pas rendue sur les lieux.`,
      },
      {
        numero: 'Pièce n° 5',
        type: 'PV d’audition du mis en cause en garde à vue',
        contenu: `AUDITION DE M. FABRE Arsène, en garde à vue, assisté de son avocat.

Première audition : il confirme être l’ex-compagnon de Mme LEROY mais refuse de s’exprimer sur les faits.

Nouvelle audition : il reconnaît les faits de manière circonstanciée. Il explique ne pas supporter la séparation et avoir agi par vengeance ; il a menti à Mme DUMONT pour obtenir le prêt du véhicule et l’assure étrangère à son projet. Il admet également avoir voulu faire peur au voisin qui tentait de l’empêcher de quitter les lieux.

Fin de garde à vue le 7 juin à 18 h. Le procureur de la République envisage la notification d’une convocation par officier de police judiciaire et la restitution du téléviseur à la victime.`,
      },
    ],
  },
  {
    id: 'rapport-viol-menace-arme-gav-hospitalisation',
    titre: 'Affaire du véhicule jaune — Viol sous menace d’une arme',
    contexte:
      'Une jeune femme est admise aux urgences dans la nuit du 27 avril 2026 après avoir été agressée sexuellement sous la menace d’un long couteau de cuisine, dans un véhicule « jaune citron », à la sortie d’une discothèque. Portrait-robot, appel à témoins, identification du suspect par un voisin, interpellation et garde à vue : le mis en cause nie, prétend son véhicule volé, est formellement reconnu par la victime, puis hospitalisé pour un malaise pendant la mesure. Le véhicule est retrouvé le lendemain sur un parking de gare ; sa fouille, malgré le refus du mis en cause de désigner un représentant, révèle le couteau et un bracelet en or appartenant à la victime. Il reconnaît finalement l’intégralité des faits. Rapport de synthèse demandé avant présentation au parquet le 29 avril à 12 h.',
    structureAttendue: [...STRUCTURE_RAPPORT],
    dureeConseillee: 120,
    difficulte: 'avance',
    isPremium: true,
    corrigeAnnote: {
      plan: [
        'Faits : agression, saisine hospitalière, plainte et certificat médical.',
        'Identification : portrait-robot, appel à témoins, voisin, reconnaissance par la victime.',
        'Garde à vue : dénégations, alibi du véhicule volé, hospitalisation et reprise de la mesure.',
        'Preuves matérielles : fouille du véhicule, couteau et bracelet de la victime.',
        'Aveux circonstanciés, qualification proposée, présentation au parquet.',
      ],
      mentionsCles: [
        'Viol commis sous la menace d’une arme : art. 222-24 7° CP.',
        'La chronologie fine de la garde à vue, hospitalisation comprise : suspension et reprise tracées par PV.',
        'Le refus de désigner un représentant pour la fouille du véhicule, mentionné à l’acte.',
        'Le bracelet gravé : élément matériel reliant le véhicule à la victime, indépendant des aveux.',
      ],
      pieges: [
        'Faire reposer la démonstration sur les seuls aveux finaux.',
        'Laisser un trou dans le décompte de la garde à vue pendant l’hospitalisation.',
        'Détailler l’agression au-delà de ce qu’exige la qualification.',
      ],
      articulation: [
        'Saisine par le médecin, transport à l’hôpital, plainte et audition de la victime',
        'Certificat médical, portrait-robot, appel à témoins',
        'Audition du témoin identifiant, interpellation, perquisition au domicile',
        'Placement en garde à vue, auditions, reconnaissance par la victime',
        'Hospitalisation : PV de suspension puis de reprise de la mesure',
        'Découverte et fouille du véhicule, saisies et scellés',
        'Dernière audition, fin de garde à vue, rapport de synthèse et présentation',
      ],
    },
    pieces: [
      {
        numero: 'Pièce n° 1',
        type: 'PV de saisine et d’audition de la victime',
        contenu: `PROCÈS-VERBAL DE SAISINE ET D’AUDITION — 27 avril 2026.

À 3 h, le médecin urgentiste avise le service de l’admission de Mlle FILET Sophie, 28 ans, secrétaire, qui déclare avoir été agressée sexuellement sous la menace d’une arme vers 1 h, à la sortie d’une discothèque. Transport à l’hôpital : traces visibles de violences ; la victime n’est entendue qu’à 9 h, après les soins.

Elle raconte avoir été accostée par un homme d’une quarantaine d’années, contrainte de monter dans son véhicule, agressée sur le parking derrière l’établissement sous la menace d’un long couteau de cuisine, puis poussée hors du véhicule. Elle a perdu un bracelet en or gravé des initiales de sa grand-mère. Le véhicule est une citadine de couleur « jaune citron ». Description précise de l’auteur, qu’elle se dit capable de reconnaître ; portrait-robot établi.`,
      },
      {
        numero: 'Pièce n° 2',
        type: 'Certificat médical descriptif (résumé)',
        contenu: `CERTIFICAT MÉDICAL — 27 avril 2026.

Examen gynécologique : présence de sperme relevée, prélèvements effectués et placés sous scellés pour exploitation génétique. Lésions corporelles décrites compatibles avec les violences rapportées. Incapacité totale de travail fixée à trente jours.

Le certificat est établi à partir des constatations médicales et des déclarations de la patiente ; il ne préjuge pas de l’issue judiciaire.`,
      },
      {
        numero: 'Pièce n° 3',
        type: 'PV d’audition de témoin et d’interpellation',
        contenu: `AUDITION DE M. ESCULIER Jean, voisin de palier du suspect — 27 avril 2026, 15 h.

Après diffusion de l’appel à témoins, il déclare reconnaître sur le portrait-robot son voisin, M. TAUZIN Harris, 35 ans, sans profession, propriétaire d’un véhicule de couleur « jaune citron ».

Interpellation de M. TAUZIN à son appartement à 16 h 30 ; il sollicite l’assistance d’un conseil. Perquisition du domicile : aucun élément intéressant l’enquête découvert. Placement en garde à vue notifié dans les formes.`,
      },
      {
        numero: 'Pièce n° 4',
        type: 'PV d’audition en garde à vue, hospitalisation et reprise',
        contenu: `AUDITIONS DE M. TAUZIN Harris, en garde à vue, assisté de son avocat.

Première audition : il nie les faits et déclare que son véhicule lui a été volé la veille, sans qu’il ait eu le temps de déposer plainte. Formellement reconnu par la victime lors de la présentation pour identification, il maintient ses dénégations.

Suite à un malaise, il est hospitalisé ; le médecin indique qu’il restera hospitalisé vraisemblablement jusqu’à la fin de la journée, tout en restant audible. La mesure est suspendue puis reprise dans les formes, chaque étape étant tracée par procès-verbal ; le 28 avril, son état ne s’étant pas amélioré, l’hospitalisation se poursuit.`,
      },
      {
        numero: 'Pièce n° 5',
        type: 'PV de fouille du véhicule et dernière audition',
        contenu: `FOUILLE DU VÉHICULE — 28 avril 2026, 18 h.

La brigade de gendarmerie signale la découverte du véhicule du mis en cause sur le parking de la gare. M. TAUZIN, toujours hospitalisé, refuse de désigner un représentant pour assister à la fouille ; ce refus est mentionné au procès-verbal.

À l’intérieur du véhicule : un couteau de cuisine à longue lame et un bracelet en or portant les initiales décrites par la victime, saisis et placés sous scellés.

Dernière audition : M. TAUZIN revient sur ses déclarations et reconnaît l’intégralité des faits, l’usage du couteau pour menacer la victime et les violences commises. Le médecin indique ensuite que sa présence en milieu hospitalier n’est plus nécessaire. Fin de garde à vue pour présentation au parquet le 29 avril à 12 h.`,
      },
    ],
  },
  {
    id: 'rapport-commission-rogatoire-identification-differee',
    titre: 'Affaire du parking — Viol aggravé, commission rogatoire',
    contexte:
      'Une jeune femme regagnant son domicile après une soirée en discothèque est agressée sexuellement sous la menace d’un couteau le 26 octobre vers 5 h 30. Les premières investigations en flagrance (plainte, examen médical, constatations, portrait-robot, vidéoprotection montrant un véhicule dont une aile est d’une couleur différente) ne permettent pas d’identifier l’auteur. Une information judiciaire est ouverte contre X du chef de viol commis avec usage ou menace d’une arme ; une commission rogatoire est transmise au service le 31 octobre. Le 2 novembre, un autre service interpelle, pour une conduite sous l’empire d’un état alcoolique, un individu correspondant au portrait-robot et conduisant un véhicule semblable à celui des images. Le rapport de synthèse est destiné au juge d’instruction, sous couvert de la voie hiérarchique.',
    structureAttendue: [
      'En-tête rapport (service, destinataire : juge d’instruction, sous couvert de la voie hiérarchique)',
      'Objet, affaire, référence de la commission rogatoire et pièces jointes',
      'Les faits : agression et premières investigations en flagrance',
      'L’enquête sur commission rogatoire : identification différée et reprise de la garde à vue',
      'Éléments à charge',
      'Éléments à décharge et points restant à vérifier',
      'Qualification retenue à l’ouverture de l’information et éléments la confortant',
      'Situation actuelle du mis en cause et scellés transmis',
      'Formule de clôture, signature, destinataires des exemplaires',
    ],
    dureeConseillee: 120,
    difficulte: 'avance',
    isPremium: true,
    corrigeAnnote: {
      plan: [
        'En-tête adapté : juge d’instruction destinataire, référence de la commission rogatoire, pièces et scellés joints.',
        'Les faits et la phase de flagrance infructueuse.',
        'L’enquête déléguée : signalement de l’autre service, correspondance portrait-robot et véhicule.',
        'Reprise de la garde à vue et auditions.',
        'Éléments à charge, éléments à décharge, vérifications restantes (génétique, vidéo).',
      ],
      mentionsCles: [
        'Le destinataire change tout : rapport au juge d’instruction, pas au parquet, avec référence de la commission rogatoire.',
        'La distinction entre la phase de flagrance et l’exécution de la commission rogatoire.',
        'La reprise d’une garde à vue commencée dans un autre service et pour d’autres faits.',
        'Les scellés et leur destination (greffe) mentionnés en pièces jointes.',
      ],
      pieges: [
        'Adresser le rapport au procureur alors que l’information judiciaire est ouverte.',
        'Présenter la correspondance au portrait-robot comme une identification certaine.',
        'Oublier les actes accomplis avant la commission rogatoire, qui font partie du dossier.',
      ],
      articulation: [
        'Saisine, plainte, examen médical, constatations au domicile de la victime',
        'Portrait-robot, exploitation de la vidéoprotection de la discothèque',
        'Auditions de l’entourage, sans élément utile',
        'Ouverture d’information contre X et commission rogatoire',
        'Interpellation par un autre service pour des faits distincts, placement en garde à vue',
        'Information du juge d’instruction et reprise de la mesure pour les faits de viol',
        'Auditions, prélèvements, rapport de synthèse au juge d’instruction',
      ],
    },
    pieces: [
      {
        numero: 'Pièce n° 1',
        type: 'PV de saisine, plainte et constatations (flagrance)',
        contenu: `PROCÈS-VERBAL DE SAISINE — 26 octobre, 7 h.

La permanence reçoit l’appel d’une jeune femme victime d’une agression sexuelle commise le jour même vers 5 h 30, sous la menace d’un couteau, alors qu’elle regagnait son domicile après une soirée en discothèque. Sur instructions du procureur de la République, une procédure est diligentée en flagrance : examen médical de la victime, recueil de sa plainte, constatations sur les lieux, scellés susceptibles de contenir l’empreinte génétique ou digitale de l’auteur.

Les déclarations de la victime permettent d’établir un portrait-robot de l’agresseur, qu’elle ne connaît pas.`,
      },
      {
        numero: 'Pièce n° 2',
        type: 'PV d’exploitation de la vidéoprotection et d’auditions',
        contenu: `EXPLOITATION VIDÉO ET AUDITIONS — 26 et 27 octobre.

Les images de la discothèque montrent un individu suspect montant à bord d’un véhicule dont l’aile avant droite présente une différence de couleur avec le reste de la carrosserie. Le portrait-robot est présenté à l’ensemble du personnel de l’établissement, qui ne peut l’identifier. Les deux amis raccompagnés par la victime avant l’agression n’apportent aucun élément utile.

À l’issue de ces investigations, une information judiciaire est ouverte contre X du chef de viol commis avec usage ou menace d’une arme ; une commission rogatoire est transmise au service le 31 octobre.`,
      },
      {
        numero: 'Pièce n° 3',
        type: 'Note d’information d’un autre service et reprise de garde à vue',
        contenu: `INFORMATION INTER-SERVICES — 2 novembre.

Les effectifs d’une brigade de gendarmerie d’un département voisin informent le service de l’interpellation, pour conduite sous l’empire d’un état alcoolique, d’un individu pouvant correspondre au portrait-robot diffusé. Il conduisait un véhicule pouvant également correspondre à celui aperçu sur les images de la discothèque, aile avant droite d’une couleur différente.

De nationalité étrangère et parlant assez bien le français, il est placé en garde à vue dans leurs locaux depuis 5 h. Après information du juge d’instruction, il fait l’objet d’une reprise de garde à vue pour les faits de viol, avec notification de ses droits pour cette procédure distincte, assistance d’un avocat et, si nécessaire, d’un interprète.`,
      },
      {
        numero: 'Pièce n° 4',
        type: 'PV d’audition du mis en cause et prélèvements',
        contenu: `AUDITION EN GARDE À VUE — 2 et 3 novembre.

Le mis en cause reconnaît sa présence à la discothèque et la propriété du véhicule, mais conteste l’agression et affirme être rentré seul. Il ne peut expliquer la correspondance avec le portrait-robot autrement que par une ressemblance fortuite.

Prélèvements génétiques effectués et placés sous scellés pour comparaison avec les traces relevées sur la victime et les lieux ; résultats en attente au jour du rapport. Photographies du véhicule jointes, montrant la différence de couleur de l’aile avant droite. La victime, réentendue, maintient sa description et demande à être confrontée aux photographies dans les formes prévues.`,
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Corrigés annotés des sujets déjà présents dans l'atelier
// ---------------------------------------------------------------------------

export const CORRIGES_PV_EXISTANTS: Record<string, CorrigeAnnote> = {
  'pv-vol-flagrance-supermarche': {
    plan: [
      'Ouverture : saisine par le vigile, cadre de flagrance.',
      'Identités : mis en cause présenté, victime (gérant au nom de la société).',
      'Faits : dissimulation observée, produits récupérés, valeur totale.',
      'Déclarations contraires : oubli invoqué contre geste observé.',
      'Clôture : suite donnée (garde à vue ou convocation), signatures.',
    ],
    mentionsCles: [
      'La valeur unitaire et totale du préjudice, produits récupérés intacts.',
      'La distinction entre le vigile témoin et la victime pénale.',
      'La qualification provisoire de vol simple (art. 311-1 CP).',
    ],
    pieges: [
      'Trancher l’intention de soustraire alors qu’elle est contestée.',
      'Oublier l’heure d’interpellation, point de départ des délais.',
    ],
    articulation: [
      'PV d’interpellation / constatation de flagrance (acte demandé)',
      'Plainte du gérant et audition du vigile',
      'Placement en garde à vue ou audition libre selon décision',
      'Rapport de synthèse et suites du parquet',
    ],
  },
  'pv-audition-temoin-agression': {
    plan: [
      'Ouverture : cadre, comparution, identité du témoin, droits rappelés.',
      'Récit chronologique : dispute, coup, chute, fuite, film de quelques secondes.',
      'Limites de perception : pas d’arme vue, identité inconnue.',
      'Relecture, signature, clôture.',
    ],
    mentionsCles: [
      'Ce que le témoin a vu, entendu, et ce qu’il n’a pas vu.',
      'La vidéo de quelques secondes : existence et conservation à prévoir.',
      'L’absence de lien avec les parties.',
    ],
    pieges: [
      'Faire du témoin un enquêteur : pas de conclusions sur la qualification.',
      'Combler les zones d’ombre (nombre de coups, identité) par des suppositions.',
    ],
    articulation: [
      'PV de saisine et constatations sur les lieux',
      'Plainte de la victime et certificat médical',
      'PV d’audition de témoin (acte demandé)',
      'Réquisition des images (témoin, vidéoprotection)',
      'Identification puis audition du mis en cause',
    ],
  },
  'pv-gav-placement': {
    plan: [
      'En-tête, affaire, objet : notification des droits, placement en garde à vue.',
      'Faits soupçonnés et qualification provisoire.',
      'Durée, point de départ, objectifs de l’article 62-2 et motivation.',
      'Droits énumérés de façon structurée, choix de l’intéressé, prise d’acte.',
    ],
    mentionsCles: [
      'L’heure de début de la mesure, distincte de l’interpellation.',
      'Une motivation réelle des objectifs poursuivis.',
      'La prise d’acte horodatée par la personne.',
    ],
    pieges: [
      'Simplifier les droits au point de perdre des mentions.',
      'Commencer l’audition sur les faits dans l’acte de notification.',
    ],
    articulation: [
      'PV d’interpellation',
      'PV de placement et notification des droits (acte demandé)',
      'Avis à magistrat, à tiers, à avocat ; examen médical',
      'Auditions, prolongation éventuelle, fin de mesure',
    ],
  },
  'pv-constatation-delit-fuite': {
    plan: [
      'Transport : saisine, heures, localisation précise.',
      'Constatations matérielles : traces de freinage, débris, état de la chaussée.',
      'Premières déclarations : cycliste blessée, livreur témoin, immatriculation partielle.',
      'Conditions de visibilité et suites techniques.',
    ],
    mentionsCles: [
      'Des mesures et descriptions, pas des conclusions.',
      'L’immatriculation partielle rapportée comme telle.',
      'La qualification de délit de fuite présentée comme provisoire.',
    ],
    pieges: [
      'Identifier le conducteur sur un fragment d’immatriculation.',
      'Oublier l’état de la victime et sa prise en charge.',
    ],
    articulation: [
      'PV de constatations (acte demandé)',
      'Plainte de la cycliste et certificat médical',
      'Recherches sur l’immatriculation partielle et vidéoprotection',
      'Audition du conducteur identifié, rapport de synthèse',
    ],
  },
  'pv-saisie-stupefiants': {
    plan: [
      'Base légale de la perquisition et personnes présentes.',
      'Chronologie de l’opération, pièce par pièce.',
      'Découvertes : résine pesée, numéraire à inventorier, téléphone.',
      'Scellés, conservation, signatures.',
    ],
    mentionsCles: [
      'La pesée sur place et l’identification de la balance de service.',
      'Le numéraire décrit sans montant affirmé avant dénombrement.',
      'Des numéros de scellés cohérents pour chaque saisie.',
    ],
    pieges: ['Valider un montant d’espèces non compté.', 'Oublier les témoins et le conseil présents.'],
    articulation: [
      'Enquête préliminaire et autorisation / assentiment à la perquisition',
      'PV de perquisition et saisie (acte demandé)',
      'Placement en garde à vue et auditions',
      'Expertises (produit, téléphone), rapport de synthèse',
    ],
  },
  'pv-synthese-violences': {
    plan: [
      'Filiation des pièces antérieures et chronologie unifiée.',
      'Positions respectives, accords et contradictions.',
      'État des blessures et pièces médicales.',
      'Qualifications provisoires, mesures déjà intervenues, propositions.',
    ],
    mentionsCles: [
      'Les références des PV antérieurs, pour que le magistrat s’y retrouve.',
      'Les contradictions rapportées sans les lisser.',
      'Des propositions qui n’usurpent pas la décision du parquet.',
    ],
    pieges: [
      'Réécrire les auditions au lieu de les synthétiser.',
      'Omettre la pièce médicale ou son caractère provisoire.',
    ],
    articulation: [
      'PV de première intervention et constatations',
      'Auditions de la victime puis du mis en cause en garde à vue',
      'Certificat médical',
      'PV de synthèse (acte demandé) et transmission au parquet',
    ],
  },
};

export const CORRIGES_RAPPORT_EXISTANTS: Record<string, CorrigeAnnote> = {
  'martin-violences-conjugales': {
    plan: [
      'Faits : appel au 17, constatations, ITT de huit jours.',
      'Enquête : plainte, interpellation, garde à vue, audition avec avocat.',
      'Charge : lésions constatées, récit de la victime, voisinage.',
      'Décharge : légitime défense invoquée, contact accidentel allégué.',
      'Qualification proposée, situation du mis en cause, suites.',
    ],
    mentionsCles: [
      'La corrélation entre lésions constatées et récit de la victime.',
      'La présence d’enfants mineurs au domicile, mentionnée sans en faire un élément de qualification non établi.',
      'La demande d’éloignement de la victime.',
    ],
    pieges: [
      'Écarter la version du mis en cause au lieu de la rapporter en décharge.',
      'Confondre ITT médicale et gravité juridique définitive.',
    ],
    articulation: [
      'Saisine téléphonique et transport',
      'Constatations, plainte, certificat médical',
      'Interpellation, garde à vue, audition assistée',
      'Rapport de synthèse (acte demandé)',
    ],
  },
  'echo-tf-bo-mineur': {
    plan: [
      'Faits et dispositif de surveillance.',
      'Interpellation en flagrance, saisies, scellés.',
      'Auditions : transport reconnu, contrainte alléguée.',
      'Qualifications nuancées : trafic, organisation, place du mineur observé.',
      'Situation du mis en cause et propositions.',
    ],
    mentionsCles: [
      'La pesée et les scellés, sans extrapoler sur la nature du produit avant expertise.',
      'La présence d’un mineur observée en surveillance, distinguée d’une implication établie.',
      'Les fonds fractionnés et leur explication contestée.',
    ],
    pieges: [
      'Qualifier en bande organisée sur de simples rendez-vous répétés.',
      'Transformer une contrainte alléguée non vérifiée en élément acquis, dans un sens ou dans l’autre.',
    ],
    articulation: [
      'Surveillance et compte rendu opérationnel',
      'Interpellation en flagrance, saisie et inventaire',
      'Audition du témoin, garde à vue et auditions du mis en cause',
      'Expertises en cours, rapport de synthèse (acte demandé)',
    ],
  },
  'golf-enlevement-sequestration': {
    plan: [
      'Faits : appel d’urgence, localisation, véhicule retrouvé.',
      'Enquête : voisinage, constatations techniques, garde à vue.',
      'Charge : liens et ruban, contusions aux poignets, présence reconnue.',
      'Décharge : montée volontaire alléguée, rôle de conducteur minimisé.',
      'Points restant à établir : complice recherché, authentification des déclarations.',
    ],
    mentionsCles: [
      'La distinction entre faits établis et hypothèses, dossier sensible.',
      'La chronologie horaire des appels et des témoignages.',
      'L’état de la victime et le suivi psychologique recommandé.',
    ],
    pieges: [
      'Présenter l’enlèvement comme acquis alors que le mis en cause le conteste.',
      'Oublier le complice non identifié dans les suites proposées.',
    ],
    articulation: [
      'Appel d’urgence et relocalisation',
      'Découverte du véhicule et constatations techniques',
      'Auditions de voisinage, examen médical de la victime',
      'Garde à vue et audition du mis en cause',
      'Rapport de synthèse (acte demandé), recherches du complice',
    ],
  },
};
