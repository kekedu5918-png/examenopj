import type {
  CopieCalibration,
  CopieCompleteE2,
  SujetCalibration,
} from '@/data/methodo/methodo-types';

import 'server-only';

/**
 * Copies de calibration — lot Méthodologie 4.
 *
 * Même sujet, trois niveaux de copie, pour l'épreuve 1 et l'épreuve 2,
 * plus une copie d'épreuve 2 complète montrant le volume réel en 4 h.
 *
 * Étiquette honnête, affichée avec chaque copie : « Copie fictive
 * d'entraînement, note indicative reconstruite — aucun rapport de jury
 * n'est publié pour cet examen ; les barèmes ci-dessous sont des
 * reconstructions pédagogiques, pas le barème du jury. »
 * Sujets et copies : originaux fictifs, au format des exercices de
 * formation, sans republication des cours du candidat.
 */

export const ETIQUETTE_COPIES =
  'Copie fictive d’entraînement, note indicative reconstruite — aucun rapport de jury n’est publié pour cet examen ; les barèmes ci-dessous sont des reconstructions pédagogiques, pas le barème du jury.';

export const SUJET_CALIBRATION_E1: SujetCalibration = {
  id: 'calibration-e1-magasin',
  epreuve: 'epreuve-1',
  titre: 'Le rayon fermé à clé (sujet fictif d’entraînement)',
  dureeMinutes: 180,
  coefficient: 2,
  enonce: [
    'Le 14 mars, vers 19 h, M. R., 26 ans, pénètre dans un magasin d’électroménager. Il force, à l’aide d’un tournevis, la vitrine fermée à clé du rayon téléphonie et s’empare de deux téléphones d’une valeur totale de 1 400 €.',
    'Interpellé par le vigile à la sortie, il le bouscule violemment pour fuir : le vigile chute et se fracture le poignet (ITT de 45 jours). M. R. est maîtrisé par deux clients.',
    'Son ami M. S., qui l’attendait dans une voiture à proximité et connaissait le projet, prend la fuite sans lui. Les téléphones sont retrouvés dans le sac de M. R.',
  ],
  consignes: [
    'Qualifiez pénalement l’ensemble des faits, pour chaque participant : pour chaque infraction, élément matériel, élément moral, élément légal (phrase PRQC), circonstances aggravantes, degré de participation.',
    'Copie structurée : introduction courte, un développement par fait, conclusion récapitulative.',
  ],
};

export const SUJET_CALIBRATION_E2: SujetCalibration = {
  id: 'calibration-e2-depot',
  epreuve: 'epreuve-2',
  titre: 'L’entrepôt de nuit (sujet fictif d’entraînement)',
  dureeMinutes: 240,
  coefficient: 3,
  enonce: [
    'Le 3 avril à 2 h 20, l’alarme d’un entrepôt logistique se déclenche. Sur place à 2 h 35, un équipage constate la clôture cisaillée et un utilitaire chargé de cartons de parfums, moteur tournant. Deux hommes prennent la fuite à pied ; l’un, M. B., est interpellé à 2 h 50 après une chute (plaie au genou). Le second est identifié le lendemain grâce à la vidéoprotection : M. C., salarié de l’entrepôt, qui avait communiqué les horaires de ronde.',
    'M. B. est placé en garde à vue, demande un avocat et un examen médical pour sa plaie. Le véhicule et les cartons sont saisis. M. C. est convoqué puis entendu le 4 avril.',
  ],
  consignes: [
    '1. Rédigez l’articulation de procédure complète de l’enquête.',
    '2. Rédigez intégralement le procès-verbal de notification de placement en garde à vue de M. B.',
    '3. Rédigez le rapport de synthèse de l’enquête.',
  ],
};

const NOTATION_E1_COMMUNE = {
  demonstration:
    'Démonstration (barème de formation, 15 pts) : pour chaque infraction, matériel contextualisé, moral contextualisé, phrase légale PRQC, aggravantes démontrées, participation et responsabilité discutées ; −5 points par mauvaise infraction',
  introduction: 'Introduction (1 pt) : phrase type et liste numérotée des infractions simples contextualisées',
  presentation: 'Présentation (2 pts) : copie lisible, titres alignés sur l’introduction, terminée dans le temps',
  conclusion: 'Conclusion (2 pts) : par personne, concours d’infractions discuté s’il y a lieu',
};

export const COPIES_CALIBRATION_E1: CopieCalibration[] = [
  {
    id: 'calibration-e1-faible',
    epreuve: 'epreuve-1',
    sujetId: SUJET_CALIBRATION_E1.id,
    niveau: 'faible',
    noteIndicative: 7.5,
    notation: [
      { critere: NOTATION_E1_COMMUNE.demonstration, points: 6.5, attendu: 'Sur 15 : vol retenu mais violences traitées en « coups et blessures » sans texte ; un seul article cité, faux (vol « article 311-4 » sans l’alinéa) ; récit des faits répété, élément moral jamais isolé ; aggravante inventée (« magasin fermé »), ITT de 45 jours non exploitée ; M. S. mentionné en une phrase, aucune discussion complicité/coaction.' },
      { critere: NOTATION_E1_COMMUNE.introduction, points: 0, attendu: 'Sur 1 : aucune introduction, pas de liste des infractions relevées.' },
      { critere: NOTATION_E1_COMMUNE.presentation, points: 1, attendu: 'Sur 2 : copie qui s’arrête au second fait, développements non titrés.' },
      { critere: NOTATION_E1_COMMUNE.conclusion, points: 0, attendu: 'Sur 2 : aucune conclusion.' },
    ],
    annotations: [
      {
        extrait: '« M. R. a commis un vol dans le magasin car il a pris les téléphones qui ne lui appartenaient pas. »',
        type: 'erreur',
        famille: 'qualifications-voisines',
        commentaire: 'Qualification sans article et sans éléments : le correcteur ne peut pas créditer ce qu’il doit deviner. Démontrer dans l’ordre : matériel appliqué aux faits, moral, puis la phrase légale avec l’article exact.',
        reformulation: '« Le vol (art. 311-1 du code pénal) est caractérisé : soustraction frauduleuse de deux téléphones appartenant au magasin, avec l’intention de se comporter en propriétaire. »',
        exerciceId: 'micro-qualifier-vol-effraction',
      },
      {
        extrait: '« Le vol est aggravé car le magasin allait fermer. »',
        type: 'erreur',
        famille: 'aggravantes',
        commentaire: 'Aggravante inventée. L’aggravante utile était ailleurs : l’effraction de la vitrine et, surtout, les violences ayant entraîné une ITT supérieure à 8 jours (art. 222-12) commises pour fuir — la séquence violences est un fait distinct du vol, à développer séparément.',
        exerciceId: 'micro-aggravante-vulnerabilite',
      },
      {
        extrait: '« Ensuite il a blessé le vigile en partant. »',
        type: 'erreur',
        famille: 'forme',
        commentaire: 'Une ligne pour le fait le plus lourd de la copie : ITT de 45 jours, fracture — ce fait valait un développement entier. Le temps a été perdu sur le récit du premier fait.',
        exerciceId: 'micro-gestion-temps-e1',
      },
    ],
    synthese:
      'Copie faible typique : les faits sont connus, le droit n’est pas mobilisé. Aucun article fiable, aggravantes affirmées, un participant oublié, copie inachevée. Le travail prioritaire n’est pas « plus de connaissances » mais la démonstration ordonnée (matériel, moral, phrase PRQC) et la gestion du temps.',
  },
  {
    id: 'calibration-e1-moyenne',
    epreuve: 'epreuve-1',
    sujetId: SUJET_CALIBRATION_E1.id,
    niveau: 'moyenne',
    noteIndicative: 11,
    notation: [
      { critere: NOTATION_E1_COMMUNE.demonstration, points: 9.5, attendu: 'Sur 15 : vol et violences volontaires retenus, articles justes (311-1, 222-12) ; élément moral récité plus qu’appliqué pour les violences ; effraction discutée mais conclusion hésitante ; complicité de M. S. évoquée (connaissance + attente) sans l’article 121-7 ni la discussion de la fuite.' },
      { critere: NOTATION_E1_COMMUNE.introduction, points: 0.5, attendu: 'Sur 1 : liste des infractions présente mais sans la phrase type ni la contextualisation complète.' },
      { critere: NOTATION_E1_COMMUNE.presentation, points: 0.5, attendu: 'Sur 2 : plan clair et copie terminée dans le temps.' },
      { critere: NOTATION_E1_COMMUNE.conclusion, points: 0.5, attendu: 'Sur 2 : conclusion présente mais trop brève (répétition de l’introduction), pas par personne.' },
    ],
    annotations: [
      {
        extrait: '« M. S. peut être considéré comme complice car il savait et il attendait M. R. pour l’aider à fuir. »',
        type: 'methode',
        famille: 'participation',
        commentaire: 'Le raisonnement est juste, l’outillage manque : citer l’article 121-7, nommer l’aide ou assistance (mise à disposition du moyen de fuite), et préciser que la fuite de M. S. ne retire pas la complicité déjà constituée par l’aide promise et commencée.',
        reformulation: '« M. S. s’est rendu complice du vol par aide ou assistance (art. 121-7 du code pénal) : connaissant le projet, il a sciemment facilité la fuite en attendant au volant. Sa fuite au moment de l’interpellation est sans effet sur la complicité déjà réalisée. »',
        exerciceId: 'micro-participation-guetteur',
      },
      {
        extrait: '« Les violences ont entraîné une ITT de 45 jours, ce qui est grave. »',
        type: 'erreur',
        famille: 'aggravantes',
        commentaire: '« Grave » n’est pas une catégorie juridique : le seuil du texte est 8 jours. Écrire le seuil, le comparer à l’ITT, conclure — trois opérations, une phrase.',
        reformulation: '« L’ITT de 45 jours excède le seuil de 8 jours : les violences relèvent de l’article 222-12 du code pénal. »',
        exerciceId: 'micro-aggravante-vulnerabilite',
      },
      {
        extrait: '« L’effraction de la vitrine aggrave peut-être le vol. »',
        type: 'point-fort',
        famille: 'aggravantes',
        commentaire: 'Le doute est légitime et bien repéré (l’effraction n’est pas une aggravante autonome du vol en soi) : il fallait le trancher en une phrase motivée plutôt que le laisser en suspens. Un correcteur crédite une discussion conclue, pas une hésitation.',
      },
    ],
    synthese:
      'Copie moyenne typique : qualifications principales justes, copie terminée, mais les discussions qui rapportent (participation, seuils, aggravantes) restent au stade de l’intuition. Le passage à 13-14 se joue sur la précision des articles et des seuils, pas sur plus de volume.',
  },
  {
    id: 'calibration-e1-bonne',
    epreuve: 'epreuve-1',
    sujetId: SUJET_CALIBRATION_E1.id,
    niveau: 'bonne',
    noteIndicative: 14.5,
    notation: [
      { critere: NOTATION_E1_COMMUNE.demonstration, points: 12.5, attendu: 'Sur 15 : vol, violences volontaires avec ITT > 8 jours, complicité — rien de trop, rien ne manque ; articles et alinéas exacts partout ; éléments appliqués fait par fait, élément moral des violences démontré par la bousculade volontaire pour fuir ; effraction traitée avec prudence, seuil d’ITT appliqué, vol « en réunion » écarté à bon escient ; complicité par aide démontrée, coaction écartée et motivée.' },
      { critere: NOTATION_E1_COMMUNE.introduction, points: 1, attendu: 'Sur 1 : phrase type et liste numérotée contextualisée, conforme à la structure du devoir.' },
      { critere: NOTATION_E1_COMMUNE.presentation, points: 0.5, attendu: 'Sur 2 : copie terminée et lisible ; titres des développements pas toujours alignés sur l’introduction.' },
      { critere: NOTATION_E1_COMMUNE.conclusion, points: 0.5, attendu: 'Sur 2 : conclusion récapitulative par personne. Il manque une phrase sur le concours d’infractions pour le sans-faute.' },
    ],
    annotations: [
      {
        extrait: '« Le vol ne saurait être qualifié de vol en réunion : M. S. n’a participé à aucun acte d’exécution de la soustraction, demeurant à l’extérieur. »',
        type: 'point-fort',
        famille: 'participation',
        commentaire: 'Exactement le geste qui distingue une bonne copie : une aggravante tentante est examinée et écartée pour une raison de fait précise, au lieu d’être empilée « au cas où ».',
        exerciceId: 'micro-participation-guetteur',
      },
      {
        extrait: '« La bousculade n’était pas un geste réflexe : M. R. a vu le vigile, l’a repoussé violemment pour se frayer un passage — l’intention de porter atteinte à son intégrité, au moins à titre de conséquence acceptée, est établie. »',
        type: 'point-fort',
        famille: 'qualifications-voisines',
        commentaire: 'L’élément moral est démontré à partir des faits au lieu d’être récité. C’est le critère « élément moral appliqué » rempli dans sa forme la plus nette.',
      },
      {
        extrait: '(Conclusion) « M. R. répondra du vol et des violences ; M. S. de la complicité de vol. »',
        type: 'methode',
        famille: 'forme',
        commentaire: 'Conclusion correcte mais minimale : une bonne copie peut aller à 16 en ajoutant le concours réel entre le vol et les violences et le sort des téléphones retrouvés (restitution). C’est la marge qui sépare 14,5 d’une copie d’excellence.',
      },
    ],
    synthese:
      'Bonne copie : droit exact, discussions tranchées, rien d’inventé. Sa marge de progression n’est plus dans les qualifications mais dans les finitions (concours, conclusion étoffée) — et dans la régularité : reproduire ce niveau en conditions chronométrées.',
  },
];

const NOTATION_E2_COMMUNE = {
  articulation: 'Articulation : chronologie, exhaustivité, qualités, avis horodatés, cadre cohérent',
  pv: 'PV rédigé : forme, cartouches, régularité des droits et délais',
  rapport: 'Rapport : forme fixe, synthèse, qualifications, suites proposées',
  coherence: 'Cohérence d’ensemble et copie terminée dans le temps',
};

export const COPIES_CALIBRATION_E2: CopieCalibration[] = [
  {
    id: 'calibration-e2-faible',
    epreuve: 'epreuve-2',
    sujetId: SUJET_CALIBRATION_E2.id,
    niveau: 'faible',
    noteIndicative: 7,
    notation: [
      { critere: NOTATION_E2_COMMUNE.articulation, points: 3, attendu: 'Sur 9 : récit continu au lieu de cartouches ; l’avis au parquet et l’identification de M. C. absents ; cadre jamais nommé.' },
      { critere: NOTATION_E2_COMMUNE.pv, points: 2, attendu: 'Sur 5 : notification des droits en un paragraphe, demandes (avocat, médecin) oubliées, point de départ faux (arrivée au service).' },
      { critere: NOTATION_E2_COMMUNE.rapport, points: 1.5, attendu: 'Sur 4 : pas d’en-tête ni d’objet ; rapport qui répète l’articulation ; aucune qualification.' },
      { critere: NOTATION_E2_COMMUNE.coherence, points: 0.5, attendu: 'Sur 2 : heures contradictoires entre articulation et PV ; copie inachevée (rapport tronqué).' },
    ],
    annotations: [
      {
        extrait: '« Les policiers sont arrivés et ont vu que la clôture était cassée et ils ont couru après les voleurs et ils en ont attrapé un qui s’était fait mal au genou. »',
        type: 'erreur',
        famille: 'forme',
        commentaire: 'Articulation narrative : aucune cartouche, aucune heure, aucune qualité. L’articulation est une liste d’actes horodatés en style télégraphique — c’est le premier chantier, avant tout le reste.',
        reformulation: '« PV n°2 — Le 3 avril, à 2 h 35 — Nous, officier de police judiciaire — TRANSPORT ET CONSTATATIONS — — Clôture cisaillée côté nord ; — Utilitaire chargé de cartons de parfums, moteur tournant ; — Qualification envisagée : Q1 vol avec effraction (art. 311-1 et 311-4 du code pénal). »',
        exerciceId: 'micro-cartouche-saisine',
      },
      {
        extrait: '« M. B. a été mis en garde à vue à son arrivée au commissariat et on lui a lu ses droits. »',
        type: 'erreur',
        famille: 'delais',
        commentaire: 'Double faute : le point de départ est l’interpellation (2 h 50), pas l’arrivée au service ; et « on lui a lu ses droits » ne remplace ni la notification détaillée ni le tracé de ses demandes d’avocat et d’examen médical — que le sujet donnait expressément.',
        exerciceId: 'micro-delai-gav-calcul',
      },
      {
        extrait: '(M. C. n’apparaît nulle part dans la copie.)',
        type: 'erreur',
        famille: 'statuts',
        commentaire: 'Le second mis en cause — identifié le lendemain, salarié ayant transmis les horaires — a disparu de la copie. Son statut (suspect entendu en audition libre ou en garde à vue, pas « témoin ») était un point central du sujet.',
        exerciceId: 'micro-statuer-trois-personnes',
      },
    ],
    synthese:
      'Copie faible typique d’épreuve 2 : le candidat « raconte l’enquête » au lieu de la construire. Cadre absent, délais faux, un mis en cause oublié. Le rattrapage commence par la forme des cartouches et le calcul des délais, pas par le droit substantiel.',
  },
  {
    id: 'calibration-e2-moyenne',
    epreuve: 'epreuve-2',
    sujetId: SUJET_CALIBRATION_E2.id,
    niveau: 'moyenne',
    noteIndicative: 11,
    notation: [
      { critere: NOTATION_E2_COMMUNE.articulation, points: 5, attendu: 'Sur 9 : cartouches présentes et chronologiques ; cadre de flagrance posé ; avis au parquet présent mais non horodaté ; cartouche « scellés » fusionnée avec la saisie.' },
      { critere: NOTATION_E2_COMMUNE.pv, points: 3, attendu: 'Sur 5 : forme correcte, droits détaillés ; motifs de placement récités sans application aux faits ; examen médical demandé mais diligence non tracée.' },
      { critere: NOTATION_E2_COMMUNE.rapport, points: 2, attendu: 'Sur 4 : en-tête et objet présents, synthèse lisible ; qualifications reprises sans les articles ; suites trop affirmatives (« devra être déféré »).' },
      { critere: NOTATION_E2_COMMUNE.coherence, points: 1, attendu: 'Sur 2 : copie terminée ; une incohérence d’heure entre l’articulation (2 h 50) et le PV (2 h 55).' },
    ],
    annotations: [
      {
        extrait: '« — Avis au procureur de la République du placement en garde à vue de M. B. »',
        type: 'erreur',
        famille: 'avis',
        commentaire: 'L’avis existe, son heure non. Toute la différence entre 11 et 13 tient souvent à ces lignes : heure, interlocuteur (permanence), instructions reçues.',
        reformulation: '« — À 3 h 20, avis téléphonique au procureur de la République de permanence ; instructions : poursuite des investigations, identification du second auteur, nouveau compte rendu avant toute prolongation. »',
        exerciceId: 'micro-avis-parquet-horodate',
      },
      {
        extrait: '« La garde à vue est nécessaire pour garantir le maintien de la personne à la disposition des enquêteurs, empêcher la concertation et faire cesser l’infraction. »',
        type: 'methode',
        famille: 'droits',
        commentaire: 'La liste de l’article 62-2 récitée sans choix : retenir les objectifs réellement poursuivis et les relier aux faits (second auteur en fuite = concertation et fuite ; investigations en cours = présence nécessaire).',
        exerciceId: 'partiel-pv-notification-gav',
      },
      {
        extrait: '« M. C. sera entendu comme témoin sur les horaires de ronde. »',
        type: 'erreur',
        famille: 'statuts',
        commentaire: 'M. C. a transmis les horaires aux auteurs : il est suspect, pas témoin. L’entendre comme témoin sur sa propre participation est la faute de statut que le sujet cherchait.',
        exerciceId: 'micro-statut-victime-temoin',
      },
    ],
    synthese:
      'Copie moyenne : la structure est là, la rigueur des détails ne suit pas encore (heures, motifs appliqués, statut du second mis en cause). C’est le profil qui progresse le plus vite : les fautes sont des fautes de finition, corrigeables par les micro-exercices ciblés.',
  },
  {
    id: 'calibration-e2-bonne',
    epreuve: 'epreuve-2',
    sujetId: SUJET_CALIBRATION_E2.id,
    niveau: 'bonne',
    noteIndicative: 14.5,
    notation: [
      { critere: NOTATION_E2_COMMUNE.articulation, points: 7, attendu: 'Sur 9 : 16 cartouches, chronologie stricte, Q1/Q2 posées aux constatations et réutilisées, tous avis horodatés, compétence et scellés traités. Une cartouche de fin de mesure perfectible.' },
      { critere: NOTATION_E2_COMMUNE.pv, points: 3.5, attendu: 'Sur 5 : forme par cœur, motifs appliqués, demandes tracées avec heures d’appel à l’avocat et au médecin.' },
      { critere: NOTATION_E2_COMMUNE.rapport, points: 2.5, attendu: 'Sur 4 : forme fixe complète, synthèse réelle, qualifications avec articles, suites proposées sans décider. Préjudice chiffré de façon incomplète.' },
      { critere: NOTATION_E2_COMMUNE.coherence, points: 1.5, attendu: 'Sur 2 : heures et scellés identiques dans les trois écrits ; copie terminée avec relecture visible (renvois vérifiés).' },
    ],
    annotations: [
      {
        extrait: '« PV n°6 — Le 3 avril, à 2 h 50 — INTERPELLATION DE M. B. — — Interpellons M. B., en fuite, après chute ; — Plaie au genou constatée, mentionnée au PV de notification aux fins d’examen médical. »',
        type: 'point-fort',
        famille: 'delais',
        commentaire: 'L’heure d’interpellation est posée proprement — c’est elle qui fixera le point de départ de la garde à vue — et le détail médical est relié à la diligence qu’il déclenche. Rien n’est écrit « pour rien ».',
        exerciceId: 'partiel-confrontation-droits',
      },
      {
        extrait: '« M. C., identifié par vidéoprotection, est convoqué et entendu en audition libre (art. 61-1), droits préalablement notifiés, l’intéressé ayant déféré à la convocation sans contrainte. »',
        type: 'point-fort',
        famille: 'statuts',
        commentaire: 'Le choix du régime est fait et justifié : suspect, mais sans contrainte nécessaire au moment de l’audition. La copie montre qu’elle sait aussi ne pas placer en garde à vue par automatisme.',
        exerciceId: 'micro-droits-audition-libre',
      },
      {
        extrait: '(Rapport) « Le préjudice, constitué de [quantité] cartons de parfums, sera chiffré définitivement par l’exploitant. »',
        type: 'methode',
        famille: 'forme',
        commentaire: 'La seule vraie réserve de la copie : un rapport de synthèse doit tenter le chiffrage disponible (inventaire de l’exploitant, même provisoire) plutôt que de le renvoyer sans nombre. C’est le type de finition qui sépare 14,5 de 16.',
      },
    ],
    synthese:
      'Bonne copie : cadre tenu du premier au dernier acte, délais exacts, statuts justes, écrits cohérents entre eux. La progression restante est de l’ordre de la finition (chiffrages, cartouche de clôture) et de la constance sur un sujet entier de 4 heures.',
  },
];

export const COPIE_COMPLETE_E2: CopieCompleteE2 = {
  id: 'copie-complete-e2-depot',
  titre: 'Copie complète épreuve 2 — L’entrepôt de nuit (même sujet que la calibration)',
  noteIndicative: 14.5,
  dureeReelle: '3 h 50 de rédaction sur 4 h, relecture de 10 minutes incluse',
  volume:
    'Volume réel visé en 4 h : articulation de 16 cartouches (environ 3 pages), un PV rédigé intégralement (environ 2 pages), un rapport de synthèse (environ 2 pages). Ni plus, ni moins : c’est ce volume, tenu dans le temps, qui est noté.',
  articulation: [
    { numero: 1, titre: 'SAISINE', lignes: ['Le 3 avril, à 2 h 20 — sommes avisés par le centre d’information et de commandement du déclenchement de l’alarme de l’entrepôt logistique, zone industrielle nord.'] },
    { numero: 2, titre: 'TRANSPORT ET CONSTATATIONS', lignes: ['À 2 h 35, sur place : clôture cisaillée côté nord ; utilitaire chargé de cartons de parfums, moteur tournant ; deux individus prennent la fuite à pied.', 'Cadre : enquête de flagrance (art. 53 du code de procédure pénale), délit en train de se commettre.', 'Q1 : vol avec effraction et en réunion (art. 311-1 et 311-4 du code pénal) — qualifications posées à titre provisoire.'] },
    { numero: 3, titre: 'POURSUITES ET INTERPELLATION', lignes: ['À 2 h 50, interpellation de M. B. après chute ; plaie au genou constatée. Le second individu n’est pas rattrapé.'] },
    { numero: 4, titre: 'AVIS AU PARQUET', lignes: ['À 3 h 05, avis téléphonique au procureur de la République de permanence : constatations, Q1, interpellation. Instructions : placement en garde à vue de M. B., recherches du second auteur, exploitation de la vidéoprotection.'] },
    { numero: 5, titre: 'SAISIE DU VÉHICULE ET DES CARTONS', lignes: ['Saisie de l’utilitaire et des cartons de parfums ; inventaire au procès-verbal séparé ; cartons placés sous scellés n°1 à n°6, véhicule placé sous scellé n°7 (apposition sur les ouvrants).'] },
    { numero: 6, titre: 'PLACEMENT EN GARDE À VUE DE M. B.', lignes: ['À 3 h 15, placement en garde à vue de M. B. — point de départ : 2 h 50 (interpellation). Notification des droits par procès-verbal séparé (rédigé intégralement, question 2). Demandes exprimées : avocat, examen médical, avis à un proche.'] },
    { numero: 7, titre: 'DILIGENCES DROITS', lignes: ['À 3 h 22, appel à l’avocat choisi par M. B. ; entretien à 4 h 00 (30 minutes). À 3 h 30, avis à l’épouse de M. B. À 4 h 15, examen médical : plaie désinfectée, mesure déclarée compatible avec la garde à vue sous réserve de soins.'] },
    { numero: 8, titre: 'AUDITION DU GÉRANT DE L’ENTREPÔT', lignes: ['Le gérant, entendu comme victime : inventaire provisoire des cartons (valeur estimée 18 000 €), dépôt de plainte, remise des enregistrements de vidéoprotection.'] },
    { numero: 9, titre: 'EXPLOITATION DE LA VIDÉOPROTECTION', lignes: ['Visionnage des enregistrements : le second fuyard est identifié — M. C., salarié de l’entrepôt, présent sur les lieux sans motif de service. Extraction versée à la procédure.'] },
    { numero: 10, titre: 'PREMIÈRE AUDITION DE M. B.', lignes: ['De 4 h 45 à 5 h 40, audition de M. B. en présence de son avocat : reconnaît sa présence et le chargement, conteste l’effraction, désigne « un collègue de l’entrepôt » comme organisateur.'] },
    { numero: 11, titre: 'PERQUISITION AU DOMICILE DE M. B.', lignes: ['À 7 h 30, perquisition en flagrance au domicile de M. B., en sa présence : aucun objet provenant de l’entrepôt ; découverte d’une cisaille, saisie et scellé n°8.'] },
    { numero: 12, titre: 'CONVOCATION ET AUDITION LIBRE DE M. C.', lignes: ['Le 4 avril, M. C., convoqué, est entendu en audition libre (art. 61-1) après notification de ses droits : reconnaît avoir communiqué les horaires de ronde contre 500 €, conteste avoir participé à l’effraction.'] },
    { numero: 13, titre: 'SECONDE AUDITION DE M. B.', lignes: ['Confrontation des déclarations de M. B. aux éléments matériels (vidéoprotection, cisaille) : M. B. confirme la participation de M. C. à la préparation, maintient sa version sur l’effraction.'] },
    { numero: 14, titre: 'PLACEMENT EN GARDE À VUE DE M. C.', lignes: ['À l’issue de son audition libre, au vu des charges réunies, placement en garde à vue de M. C. le 4 avril à 15 h 10 ; notification des droits par procès-verbal séparé ; avis au parquet à 15 h 25.'] },
    { numero: 15, titre: 'AUDITION DE M. C. EN GARDE À VUE', lignes: ['M. C. confirme la transmission des horaires et la somme reçue ; conteste toute présence physique lors de l’effraction — élément concordant avec la vidéoprotection.'] },
    { numero: 16, titre: 'FIN DES MESURES ET PRÉSENTATION', lignes: ['Fin de la garde à vue de M. B. le 4 avril à 2 h 50 (24 heures) ; prolongation de 24 heures autorisée par écrit par le procureur à 1 h 40 aux fins de confrontation. Présentation des deux mis en cause au parquet le 4 avril à 17 h 00, selon instructions. Clôture de l’enquête et transmission de la procédure.'] },
  ],
  pvRedige: {
    titre: 'Procès-verbal de notification de placement en garde à vue de M. B. (rédigé intégralement)',
    paragraphes: [
      'L’an deux mille vingt-sept, le trois avril, à trois heures quinze. Nous, [nom], officier de police judiciaire en fonction au commissariat de [ville], agissant en enquête de flagrance,',
      'Vu les articles 62-2, 63 et 63-1 du code de procédure pénale ;',
      'Informons M. B., né le [date] à [lieu], interpellé ce jour à 2 h 50 sur la voie publique à proximité de l’entrepôt logistique de la zone industrielle nord, qu’il est placé en garde à vue à compter de son interpellation, soit le 3 avril à 2 h 50, pour les faits de vol avec effraction et en réunion commis ce jour à 2 h 20 au préjudice de la société exploitant l’entrepôt.',
      'Cette mesure, d’une durée de vingt-quatre heures, est nécessaire pour permettre l’exécution des investigations impliquant sa présence (perquisition, confrontations), garantir sa présentation devant le procureur de la République et empêcher la concertation avec le second auteur en fuite.',
      'Lui notifions ses droits : être assisté par un avocat de son choix ou commis d’office ; être examiné par un médecin ; faire prévenir un proche et son employeur ; bénéficier d’un interprète ; faire des déclarations, répondre aux questions ou se taire.',
      'M. B. déclare vouloir être assisté par Maître [nom], avocat au barreau de [ville], solliciter un examen médical en raison d’une plaie au genou, et faire prévenir son épouse. Dont acte. Appel à l’avocat à 3 h 22, avis à l’épouse à 3 h 30, demande d’examen médical transmise à 3 h 25.',
      'Lecture faite, persiste et signe avec nous. (Signatures.)',
    ],
  },
  rapport: {
    titre: 'Rapport de synthèse (forme fixe, rédigé intégralement)',
    paragraphes: [
      'RÉPUBLIQUE FRANÇAISE — Ministère de l’Intérieur — Direction de la police nationale — Circonscription de [ville]. Rapport de synthèse de M. [nom], officier de police judiciaire, à Monsieur le procureur de la République près le tribunal judiciaire de [ville], sous couvert de la voie hiérarchique.',
      'OBJET : Vol avec effraction et en réunion — entrepôt logistique, zone industrielle nord — le 3 avril, vers 2 h 20. AFFAIRE : Contre M. B. et M. C. RÉFÉRENCE : Enquête de flagrance, procès-verbaux n°1 à 16. PIÈCES JOINTES : la procédure (16 procès-verbaux) et huit scellés.',
      'J’ai l’honneur de vous rendre compte des faits suivants et des investigations menées.',
      'LES FAITS — Dans la nuit du 3 avril, l’alarme de l’entrepôt logistique s’est déclenchée à 2 h 20. Les premiers intervenants ont constaté l’effraction de la clôture et le chargement, en cours, d’un utilitaire avec des cartons de parfums (préjudice provisoirement estimé à 18 000 €). Deux individus ont pris la fuite ; l’un a été interpellé, le second identifié le lendemain.',
      'L’ENQUÊTE — Menée en flagrance, elle a permis l’interpellation de M. B. à 2 h 50, saisi en possession du véhicule chargé ; la saisie et la mise sous scellés des cartons et du véhicule ; l’audition du gérant, victime ; l’exploitation de la vidéoprotection, qui a identifié M. C., salarié de l’entrepôt ; la perquisition au domicile de M. B., où une cisaille a été saisie ; et les auditions des deux mis en cause, dont les déclarations convergent sur la préparation commune des faits et divergent sur l’exécution de l’effraction, que M. C. conteste et que la vidéoprotection ne lui attribue pas.',
      'CONCLUSION — Il résulte de l’enquête que M. B. a participé à l’exécution du vol avec effraction et en réunion (art. 311-1 et 311-4 du code pénal) et que M. C. s’en est rendu complice par aide ou assistance (art. 121-7 du code pénal), en transmettant les horaires de ronde moyennant rémunération. Les deux mis en cause, dont les gardes à vue ont pris fin aux heures indiquées dans l’articulation, vous sont présentés ce jour aux fins de suites qu’il vous plaira de décider. Vu et transmis.',
    ],
  },
  annotations: [
    {
      extrait: 'Cartouche n°16 : « prolongation de 24 heures autorisée par écrit par le procureur à 1 h 40 » — avant l’échéance de 2 h 50.',
      type: 'point-fort',
      famille: 'delais',
      commentaire: 'Le délai est non seulement exact mais anticipé : la demande part avant l’heure limite. C’est le niveau de maîtrise attendu sur l’épreuve au plus gros coefficient.',
      exerciceId: 'micro-delai-gav-calcul',
    },
    {
      extrait: 'Rapport, conclusion : « M. C. s’en est rendu complice par aide ou assistance (art. 121-7) » plutôt qu’auteur.',
      type: 'point-fort',
      famille: 'participation',
      commentaire: 'La copie distingue exécution et préparation, en s’appuyant sur la vidéoprotection : elle ne gonfle pas la qualification de M. C., ce qui renforce la crédibilité de tout le rapport.',
      exerciceId: 'micro-participation-guetteur',
    },
    {
      extrait: 'Articulation n°11 : perquisition « en sa présence » mentionnée, sans l’heure de fin ni le résultat négatif détaillé.',
      type: 'methode',
      famille: 'fouilles',
      commentaire: 'Marge de finition : une perquisition, même infructueuse, se clôture par une heure de fin et le détail des pièces visitées. Le résultat négatif est un résultat, il se rédige comme les autres.',
      exerciceId: 'partiel-pv-fouille-vehicule',
    },
  ],
  notation: [
    { critere: NOTATION_E2_COMMUNE.articulation, points: 7, attendu: 'Sur 9 : voir copie « bonne » de la calibration, même sujet.' },
    { critere: NOTATION_E2_COMMUNE.pv, points: 3.5, attendu: 'Sur 5 : notification complète, motifs appliqués, demandes et heures tracées.' },
    { critere: NOTATION_E2_COMMUNE.rapport, points: 2.5, attendu: 'Sur 4 : forme fixe et synthèse ; préjudice seulement estimé.' },
    { critere: NOTATION_E2_COMMUNE.coherence, points: 1.5, attendu: 'Sur 2 : heures et scellés cohérents entre les trois écrits.' },
  ],
};
