import type { ExerciceGradue } from '@/data/methodo/methodo-types';

import 'server-only';

/**
 * Exercices partiels (30-60 min) — lot Méthodologie 3.
 * Formats « premier jour de repos » : une partie d'épreuve, chronométrée,
 * corrigée, avec grille courte sur 20 (reconstructions pédagogiques).
 * Plusieurs exercices re-découpent la matière existante du site
 * (enquêtes Alpha/Bravo, examen blanc) en marches graduées.
 */

export const EXERCICES_PARTIELS: ExerciceGradue[] = [
  {
    id: 'partiel-articulation-mini-cas',
    niveau: 'partiel',
    titre: 'Articulation complète d’un mini-cas : le vol au vestiaire',
    familles: ['forme', 'cadre', 'avis'],
    epreuve: 'epreuve-2',
    dureeMinutes: 45,
    consigne:
      'Mini-cas (fictif) : à 18 h 05, le gérant d’une salle de sport signale le vol de trois portefeuilles dans les vestiaires, porte forcée. Un témoin a relevé une plaque partielle. Le véhicule correspondant est localisé à 19 h 20 ; son conducteur, interpellé à 19 h 35, reconnaît les faits en audition après placement en garde à vue à 19 h 50. Les portefeuilles sont retrouvés dans le coffre. Rédigez l’articulation complète (8 à 12 cartouches) : saisine, constatations, identification, interpellation, garde à vue et avis, fouille du véhicule, scellés, audition, présentation.',
    productionAttendue: 'Articulation numérotée en continu, cartouches télégraphiques horodatées, qualifications posées dès les constatations et réutilisées, avis horodatés, renvois « par procès-verbal séparé ».',
    corrige: [
      'Squelette attendu : (1) Saisine 18 h 05 ; (2) Transport et constatations — porte forcée, vestiaires, qualification posée : Q1 vol avec effraction dans un local (art. 311-1 et 311-4 du code pénal, à discuter selon la nature du local) ; (3) Audition du gérant et du témoin (plaque partielle) ; (4) Recherches et identification du véhicule ; (5) Interpellation 19 h 35 ; (6) Placement en garde à vue 19 h 50 et notification des droits, avis au parquet horodaté ; (7) Fouille du véhicule, découverte des portefeuilles ; (8) Saisie et scellés ; (9) Audition du mis en cause (aveux) ; (10) Fin de mesure et présentation au parquet, ou remise en liberté selon instructions — la cartouche finale reprend les instructions reçues.',
      'Points qui font la note : les qualifications sont numérotées (Q1) dès les constatations et reprises dans chaque cartouche concernée ; aucun acte coercitif sans son heure ; la fouille du véhicule et les scellés ont chacun leur cartouche ; l’avis au parquet figure au moment du placement, pas en fin d’articulation.',
      'Repli temps : à 35 minutes, si l’articulation n’est pas close, passer en mode télégraphique strict (un tiret par acte) plutôt que de sacrifier les cartouches finales.',
    ],
    grille: [
      { critere: 'Exhaustivité et ordre chronologique des actes', points: 7, attendu: 'Aucun acte du mini-cas oublié, aucun retour en arrière.' },
      { critere: 'Qualifications posées tôt et réutilisées (Q1)', points: 4, attendu: 'Fil rouge visible dans les cartouches.' },
      { critere: 'Avis et heures (parquet, placement, interpellation)', points: 5, attendu: 'Chaque heure du sujet est exploitée.' },
      { critere: 'Forme télégraphique et renvois PV séparés', points: 4, attendu: 'Pas de récit, cartouches complètes.' },
    ],
    origine: 'Création originale au format des articulations de formation.',
  },
  {
    id: 'partiel-pv-notification-gav',
    niveau: 'partiel',
    titre: 'Un PV intégral : notification de placement en garde à vue',
    familles: ['droits', 'delais', 'forme'],
    epreuve: 'epreuve-2',
    dureeMinutes: 40,
    consigne:
      'M. D., 34 ans, interpellé à 9 h 12 pour vol aggravé, est présenté à l’officier de police judiciaire à 9 h 30. Rédigez intégralement le procès-verbal de notification de placement en garde à vue et des droits : en-tête, décision de placement motivée, point de départ, droits notifiés, demandes de l’intéressé (avocat choisi, examen médical, avis à son épouse), signatures et mentions finales.',
    productionAttendue: 'PV complet, forme par cœur : cartouches dans l’ordre, motifs du placement rattachés à l’article 62-2, droits de l’article 63-1 un par un, réponses de l’intéressé tracées.',
    corrige: [
      'Ordre attendu : en-tête (service, date, qualité du rédacteur) ; interpellation (9 h 12, lieu, motif) ; décision de placement avec au moins un objectif de l’article 62-2 du code de procédure pénale formulé en fait (par exemple : permettre les investigations impliquant sa présence, empêcher la concertation) ; point de départ à 9 h 12 ; nature et date/lieu présumés des faits ; notification des droits de l’article 63-1 un par un (avocat, médecin, avis à un proche et à l’employeur, interprète, silence, déclarations) ; demandes exprimées et diligences engagées avec heures ; lecture, signatures, mentions.',
      'Fautes qui coûtent : point de départ à 9 h 30 (présentation) au lieu de 9 h 12 ; motifs récités en copiant la liste de l’article sans les relier aux faits ; droits « notifiés » en bloc sans détail ; demandes de l’intéressé absentes du PV.',
      'Le PV de notification est un écrit de forme fixe : il s’apprend par cœur et se restitue sans modèle le jour J.',
    ],
    grille: [
      { critere: 'Forme complète (en-tête, cartouches, signatures)', points: 5, attendu: 'Aucune cartouche obligatoire absente.' },
      { critere: 'Motifs de placement appliqués aux faits (62-2)', points: 5, attendu: 'Pas de liste récitée sans application.' },
      { critere: 'Point de départ exact (9 h 12)', points: 4, attendu: 'Interpellation, pas présentation.' },
      { critere: 'Droits détaillés et demandes tracées (63-1)', points: 6, attendu: 'Avocat, médecin, proche : demandes et heures.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'partiel-pv-fouille-vehicule',
    niveau: 'partiel',
    titre: 'Un PV intégral : fouille d’un véhicule en flagrance',
    familles: ['fouilles', 'scelles', 'forme'],
    epreuve: 'epreuve-2',
    dureeMinutes: 40,
    consigne:
      'En flagrance de trafic de stupéfiants, le véhicule du mis en cause est fouillé à 16 h 20 sur un parking. Le mis en cause, en garde à vue au service, ne peut être présent ; deux témoins sont requis. La fouille révèle 480 g de résine de cannabis sous le siège conducteur et une balance de précision dans la boîte à gants. Rédigez le PV de fouille intégralement.',
    productionAttendue: 'PV complet : fondement, présences, déroulement pièce par pièce, découvertes décrites, saisies et scellés numérotés, signatures.',
    corrige: [
      'Structure attendue : en-tête et cadre (flagrance, articles 53 et 56 du code de procédure pénale) ; mention de l’impossibilité de la présence du mis en cause et de la réquisition de deux témoins identifiés, étrangers au service ; déroulement méthodique (habitacle, siège, boîte à gants, coffre) ; description précise des découvertes (nature, quantité pesée, emplacement) ; saisie et placement sous scellés numérotés distincts (produits / balance) ; clôture, lecture et signatures, dont celles des témoins.',
      'Points de notation : la quantité est pesée et écrite (480 g), pas « une certaine quantité » ; chaque objet a son scellé ; l’absence du mis en cause est justifiée dans le PV, pas seulement constatée.',
    ],
    grille: [
      { critere: 'Fondement et présences réguliers (témoins requis)', points: 6, attendu: 'Absence du mis en cause justifiée.' },
      { critere: 'Déroulement méthodique et complet du véhicule', points: 5, attendu: 'Aucune zone oubliée.' },
      { critere: 'Découvertes décrites et quantifiées', points: 5, attendu: '480 g écrits, emplacements précisés.' },
      { critere: 'Scellés numérotés distincts et signatures', points: 4, attendu: 'Produits et balance séparés.' },
    ],
    origine: 'Création originale, au format des PV demandés en formation.',
  },
  {
    id: 'partiel-rapport-partie-enquete',
    niveau: 'partiel',
    titre: 'Rapport de synthèse : la partie « enquête » seulement',
    familles: ['forme', 'qualifications-voisines'],
    epreuve: 'epreuve-2',
    dureeMinutes: 35,
    consigne:
      'À partir de cette articulation résumée (fictive) : plainte pour escroquerie en ligne (faux site de location, 1 800 € versés) ; réquisitions bancaires identifiant le titulaire du compte ; interpellation ; garde à vue ; aveux ; un second plaignant retrouvé pour 950 €. Rédigez uniquement la partie « L’ENQUÊTE » d’un rapport de synthèse (25 à 35 lignes), en renvoyant aux procès-verbaux sans les recopier.',
    productionAttendue: 'Partie enquête rédigée en prose claire et chronologique, renvois aux PV, qualifications préparées mais conclusion réservée à la partie suivante.',
    corrige: [
      'Attendu : une synthèse, pas une seconde articulation. Chaque étape tient en deux ou trois phrases rédigées : réception de la plainte et éléments du préjudice ; investigations techniques et réquisitions ayant conduit à l’identification (renvoi : « cf. PV n°… ») ; interpellation et garde à vue (heures, droits, avocat) ; audition et aveux, confrontés aux éléments matériels ; extension à la seconde victime et vérification de l’identité du bénéficiaire des fonds.',
      'La qualification (escroquerie, art. 313-1 du code pénal) se prépare ici par les faits (manœuvres : faux site et fausse qualité de bailleur) mais la conclusion qualifiée appartient à la partie « conclusion » : ne pas conclure deux fois.',
      'Fautes fréquentes : recopier les cartouches en phrases longues ; oublier la seconde victime ; raconter les aveux sans les confronter aux réquisitions bancaires.',
    ],
    grille: [
      { critere: 'Synthèse réelle (prose, pas cartouches déguisées)', points: 6, attendu: 'Le rapport raconte, l’articulation énumère.' },
      { critere: 'Chronologie complète, seconde victime incluse', points: 5, attendu: 'Aucune étape du résumé oubliée.' },
      { critere: 'Renvois aux PV et confrontation aveux/preuves', points: 5, attendu: 'Les aveux ne suffisent jamais seuls.' },
      { critere: 'Qualification préparée, conclusion non anticipée', points: 4, attendu: 'Manœuvres décrites, verdict réservé.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'partiel-e1-deux-infractions',
    niveau: 'partiel',
    titre: 'Épreuve 1 sur 2 infractions : le faux et l’escroquerie',
    familles: ['qualifications-voisines', 'participation'],
    epreuve: 'epreuve-1',
    dureeMinutes: 50,
    consigne:
      'Pour obtenir un crédit, un client fabrique une fausse fiche de paie et la remet à sa banque, qui lui verse 8 000 €. Sa compagne, informée du projet, a seulement fourni l’imprimante et n’a pris aucune part à la remise. En 50 minutes : introduction courte, un développement par infraction (faux et usage, escroquerie), discussion de la situation de la compagne, conclusion.',
    productionAttendue: 'Copie structurée par infraction : ouverture par la phrase type et la liste numérotée, puis pour chaque infraction matériel contextualisé, moral contextualisé et phrase légale PRQC en clôture ; participation de la compagne discutée dans le développement pertinent ; conclusion par personne.',
    corrige: [
      'Faux (art. 441-1 du code pénal) : altération frauduleuse de la vérité dans un écrit ayant pour objet d’établir la preuve d’un fait ayant des conséquences juridiques — la fiche de paie fabriquée ; usage de faux : la remise à la banque, infraction distincte commise par le même auteur. Préjudice : au moins potentiel au moment de la fabrication, réalisé à l’usage.',
      'Escroquerie (art. 313-1) : la remise du faux document constitue la manœuvre frauduleuse qui a déterminé la banque à verser les fonds. Discuter le concours : le faux est ici le moyen de l’escroquerie ; les deux qualifications se retiennent (le faux et son usage ne se confondent pas avec l’escroquerie, dont l’élément déterminant est la remise des fonds).',
      'La compagne : complicité par fourniture de moyen (art. 121-7) si la connaissance du projet est établie — elle l’est (« informée du projet ») : aide matérielle antérieure, en connaissance de cause. Pas de coaction : elle ne participe à aucun élément constitutif.',
      'Conclusion : récapitulatif par personne — auteur : faux, usage de faux, escroquerie ; compagne : complicité d’escroquerie (et, à discuter, de faux selon sa connaissance de l’usage envisagé).',
    ],
    grille: [
      { critere: 'Faux et usage distingués (441-1)', points: 6, attendu: 'Deux infractions, pas une seule étiquette.' },
      { critere: 'Escroquerie : manœuvre = remise du faux (313-1)', points: 6, attendu: 'Chaîne manœuvre → remise démontrée.' },
      { critere: 'Complice par moyen, connaissance établie (121-7)', points: 5, attendu: 'Pas de coaction plaquée.' },
      { critere: 'Démonstration ordonnée (matériel, moral, légal PRQC) et conclusion par personne', points: 3, attendu: 'Plan visible, copie terminée.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'partiel-oral-complet',
    niveau: 'partiel',
    titre: 'Oral complet simulé : préparation 40 min + exposé et questions 20 min',
    familles: ['oral', 'cadre', 'delais'],
    epreuve: 'epreuve-3',
    dureeMinutes: 60,
    consigne:
      'Sujet tiré (fictif) : cette nuit, un conducteur ivre a percuté un piéton (ITT prévisible supérieure à 3 mois) puis pris la fuite ; identifié par sa plaque, il a été interpellé à son domicile à 7 h 30 et placé en garde à vue. Vous appelez le procureur à 9 h 00. Préparez 40 minutes (trame en 3 temps, canevas en 5 blocs — aide-mémoire qui en dérive), exposez à voix haute devant un enregistreur, puis répondez — par écrit ou avec un binôme — aux 4 questions du module Oral (famille délais et suites). Notez-vous avec la grille d’écoute du module Oral.',
    productionAttendue: 'Canevas écrit en 3 temps (aide-mémoire en 5 blocs), enregistrement de l’exposé, réponses aux questions, grille d’écoute remplie honnêtement.',
    corrige: [
      'Canevas attendu : chapeau (identité, service, cadre — flagrance discutée : fuite et identification rapide, sinon préliminaire assumée) ; faits chronologiques ; qualifications envisagées (blessures involontaires avec circonstances — alcool et délit de fuite, art. 222-19 du code pénal et code de la route pour le délit de fuite, art. L. 231-1) ; actes accomplis et régularité (interpellation au domicile : base légale à justifier, dépistage et prélèvements, droits notifiés, heures) ; demandes au magistrat (poursuite de la mesure, présentation, suites pour le permis).',
      'Ce que le jury simulé sanctionne : un cadre annoncé sans justification ; des heures absentes ; un exposé qui raconte l’accident au lieu de rendre compte de l’enquête ; aucune demande précise en conclusion.',
      'La correction complète de cet exercice se fait à la réécoute, grille en main : c’est l’enregistrement qui corrige, pas la mémoire de l’exposé.',
    ],
    grille: [
      { critere: 'Chapeau complet et cadre justifié', points: 5, attendu: 'Flagrance discutée, pas décrétée.' },
      { critere: 'Qualifications avec articles, ITT discutée', points: 5, attendu: 'Blessures involontaires et délit de fuite distingués.' },
      { critere: 'Actes, droits et délais maîtrisés', points: 5, attendu: 'Heures d’interpellation et de placement données.' },
      { critere: 'Demandes précises et posture (réponses courtes, sans bluff)', points: 5, attendu: 'On propose, le magistrat décide.' },
    ],
    origine: 'Création originale ; grille alignée sur la grille d’écoute du module Oral.',
  },
  {
    id: 'partiel-alpha-articulation-redecoupee',
    niveau: 'partiel',
    titre: 'Re-découpage Alpha : l’articulation seule, en 45 minutes',
    familles: ['forme', 'cadre'],
    epreuve: 'epreuve-2',
    dureeMinutes: 45,
    consigne:
      'Reprenez le sujet de l’enquête Alpha (déjà en accès libre sur le site : sujet et documents de l’enquête). Cette fois, ne rédigez que l’articulation, chronométrée à 45 minutes, sans consulter le corrigé Alpha pendant l’exercice. Comparez ensuite, cartouche par cartouche, avec le corrigé : actes oubliés, heures manquantes, qualifications non réutilisées.',
    productionAttendue: 'Articulation chronométrée produite seul, puis tableau de comparaison honnête avec le corrigé Alpha (écarts classés par famille d’erreurs).',
    corrige: [
      'Méthode de comparaison attendue : pour chaque cartouche du corrigé absente de votre copie, classez l’écart — acte oublié (exhaustivité), heure absente (avis/délais), qualification non posée ou non réutilisée (fil rouge), forme narrative au lieu de télégraphique (forme).',
      'Le bénéfice de l’exercice n’est pas la note : c’est la liste de vos deux familles d’écarts dominantes, qui détermine vos trois prochains micro-exercices.',
      'Si l’écart dominant est le temps (articulation inachevée), refaites l’exercice une semaine plus tard avec la règle de repli : à 35 minutes, mode télégraphique strict.',
    ],
    grille: [
      { critere: 'Articulation terminée dans les 45 minutes', points: 6, attendu: 'Finie en télégraphique plutôt qu’inachevée en beau style.' },
      { critere: 'Exhaustivité comparée au corrigé Alpha', points: 6, attendu: 'Écarts comptés, pas estimés.' },
      { critere: 'Avis et heures présents', points: 4, attendu: 'Chaque avis du corrigé a son heure chez vous.' },
      { critere: 'Écarts classés par famille, suite décidée', points: 4, attendu: 'Deux familles dominantes nommées.' },
    ],
    origine: 'Re-découpage de l’enquête Alpha existante (accès libre) en exercice gradué chronométré.',
  },
  {
    id: 'partiel-bravo-fouille-rapport',
    niveau: 'partiel',
    titre: 'Re-découpage Bravo : fouille + paragraphe de rapport',
    familles: ['fouilles', 'forme', 'scelles'],
    epreuve: 'epreuve-2',
    dureeMinutes: 50,
    consigne:
      'À partir du sujet de l’enquête Bravo (Premium, documents corrigés sur le site) : (1) rédigez en 30 minutes le procès-verbal de fouille ou de perquisition demandé par le sujet, sans ouvrir le document corrigé ; (2) en 20 minutes, rédigez le paragraphe du rapport de synthèse qui rend compte de cette fouille et de ses résultats. Comparez ensuite aux documents corrigés Bravo.',
    productionAttendue: 'PV rédigé seul puis paragraphe de rapport cohérent avec ce PV (mêmes objets, mêmes scellés, mêmes heures), comparaison aux corrigés.',
    corrige: [
      'Le point de l’exercice est la cohérence entre les deux écrits : les objets et numéros de scellés du rapport doivent être exactement ceux du PV. Toute divergence (quantité, numéro, heure) est une faute de cohérence d’ensemble, sanctionnée comme telle dans la grille épreuve 2.',
      'Dans le rapport, la fouille tient en un paragraphe de synthèse : cadre, présences, résultat, scellés — pas la liste complète des gestes, qui appartient au PV.',
      'Comparez dans cet ordre : régularité (présences, heures) → découvertes (exhaustivité) → scellés (numérotation) → style du paragraphe de rapport.',
    ],
    grille: [
      { critere: 'Régularité du PV (cadre, présences, heures)', points: 6, attendu: 'Conforme au document corrigé Bravo.' },
      { critere: 'Découvertes et scellés exacts', points: 6, attendu: 'Aucun objet perdu entre les faits et le PV.' },
      { critere: 'Cohérence PV ↔ rapport', points: 5, attendu: 'Mêmes chiffres, mêmes numéros.' },
      { critere: 'Paragraphe de rapport en synthèse réelle', points: 3, attendu: 'Pas de PV recopié en prose.' },
    ],
    origine: 'Re-découpage de l’enquête Bravo existante (Premium) en exercice gradué.',
  },
  {
    id: 'partiel-examen-blanc-e1-extrait',
    niveau: 'partiel',
    titre: 'Re-découpage examen blanc : un développement d’épreuve 1 en 40 minutes',
    familles: ['temps', 'aggravantes'],
    epreuve: 'epreuve-1',
    dureeMinutes: 40,
    consigne:
      'Prenez le sujet d’écrit 1 de l’examen blanc (jeu 1 ou jeu 2, Premium). Choisissez le fait le plus lourd du sujet et rédigez, en 40 minutes montre en main, le développement complet qui lui correspond dans une copie d’épreuve 1 : matériel contextualisé, moral contextualisé, phrase légale PRQC, aggravantes, participation, conclusion partielle. Auto-notez avec la grille de l’examen blanc, sans rouvrir le corrigé avant d’avoir écrit votre note.',
    productionAttendue: 'Un développement complet et terminé en 40 minutes, auto-noté avant consultation du corrigé.',
    corrige: [
      'L’exercice entraîne le calibrage temps/poids : dans une copie de 3 heures, le fait le plus lourd mérite environ 40 à 50 minutes de rédaction, pas 1 h 30. Si votre développement déborde, la copie entière débordera.',
      'Ordre de comparaison avec le corrigé de l’examen blanc : qualifications retenues et écartées → articles → aggravantes discutées → participation/tentative → ce que votre auto-notation avait vu juste ou manqué.',
      'Écart d’auto-notation supérieur à 3 points : relisez la grille critère par critère, c’est un problème de calibration, pas de connaissances.',
    ],
    grille: [
      { critere: 'Développement terminé dans le temps', points: 5, attendu: 'Conclusion partielle écrite.' },
      { critere: 'Qualifications et articles conformes au corrigé', points: 6, attendu: 'Aucune qualification centrale manquée.' },
      { critere: 'Aggravantes et participation discutées', points: 5, attendu: 'Même brièvement, mais discutées.' },
      { critere: 'Auto-notation calibrée (± 3 points)', points: 4, attendu: 'Note écrite avant le corrigé.' },
    ],
    origine: 'Re-découpage d’un sujet d’examen blanc existant (Premium) en exercice partiel.',
  },
  {
    id: 'partiel-cadre-changeant',
    niveau: 'partiel',
    titre: 'Le cadre qui bascule : de la préliminaire à la flagrance',
    familles: ['cadre', 'droits'],
    epreuve: 'epreuve-2',
    dureeMinutes: 45,
    consigne:
      'Enquête préliminaire ouverte depuis dix jours pour vols dans des véhicules. À 11 h 05, une patrouille prend en flagrant délit l’auteur présumé en train de fracturer une portière ; il est interpellé avec deux autoradios. En 45 minutes : rédigez les 5 cartouches d’articulation qui traitent la bascule (surveillance/constatation, interpellation, cadre retenu à partir de cet instant, premiers actes, avis), en expliquant dans une note de 5 lignes ce qui change — et ce qui ne change pas — pour les actes déjà accomplis.',
    productionAttendue: '5 cartouches horodatées et une note méthodologique : régime des actes passés, régime des actes à venir.',
    corrige: [
      'Les actes accomplis en préliminaire restent régis par la préliminaire : la bascule ne les « flagrantise » pas rétroactivement. Une perquisition faite sans assentiment avant 11 h 05 resterait irrégulière.',
      'À partir du flagrant délit constaté (art. 53 du code de procédure pénale : délit qui se commet actuellement), les actes nouveaux relèvent de la flagrance : interpellation, garde à vue, fouille du véhicule et perquisition sans assentiment dans les conditions du texte, avis immédiat au parquet de ce changement de cadre.',
      'La cartouche charnière doit dire les deux choses : le fait générateur (fracturation constatée à 11 h 05) et la décision de cadre qui en découle. Une copie qui change de régime sans cartouche charnière est incohérente, même si chaque acte pris isolément est régulier.',
    ],
    grille: [
      { critere: 'Non-rétroactivité du changement de cadre énoncée', points: 6, attendu: 'Les actes passés gardent leur régime.' },
      { critere: 'Fait générateur de flagrance daté et constaté', points: 6, attendu: '11 h 05, fracturation vue par la patrouille.' },
      { critere: 'Conséquences pratiques tirées (actes nouveaux)', points: 5, attendu: 'Au moins deux actes requalifiés en flagrance.' },
      { critere: 'Avis parquet du changement tracé', points: 3, attendu: 'Cartouche ou ligne dédiée, horodatée.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'partiel-confrontation-droits',
    niveau: 'partiel',
    titre: 'Partiel droits : la journée d’un gardé à vue, sans faute',
    familles: ['droits', 'delais', 'avis'],
    epreuve: 'epreuve-2',
    dureeMinutes: 35,
    consigne:
      'Chronologie imposée : interpellation 8 h 02 ; placement 8 h 20 ; demande d’avocat à 8 h 25 ; arrivée de l’avocat et entretien à 9 h 10 ; première audition 9 h 20-10 h 05 ; examen médical à 11 h 00 ; repos ; seconde audition 14 h 00 ; demande de prolongation à formuler. Rédigez les cartouches d’articulation correspondantes (6 à 8) et calculez l’heure limite à indiquer dans la demande de prolongation.',
    productionAttendue: 'Cartouches horodatées cohérentes avec la chronologie, calcul de délai exact (point de départ 8 h 02).',
    corrige: [
      'Heure limite des premières 24 heures : le lendemain à 8 h 02 (point de départ = interpellation). La demande de prolongation, adressée au procureur avec autorisation écrite et motivée, doit intervenir avant cette échéance, après présentation sauf exception du texte.',
      'Cartouches attendues : interpellation ; placement et notification des droits (demandes tracées : avocat, médecin, proche) ; avis au parquet ; entretien avec l’avocat (9 h 10, durée) ; première audition — qui ne pouvait pas commencer avant l’entretien avec l’avocat demandé ; examen médical ; seconde audition ; demande de prolongation.',
      'Le piège de l’exercice : une première audition à 8 h 40, avant l’arrivée de l’avocat demandé à 8 h 25, serait la faute centrale. La chronologie imposée est construite pour la faire apparaître.',
    ],
    grille: [
      { critere: 'Calcul de délai exact (lendemain 8 h 02)', points: 6, attendu: 'Point de départ à l’interpellation.' },
      { critere: 'Audition après entretien avocat', points: 6, attendu: 'Aucune audition avant 9 h 10.' },
      { critere: 'Cartouches complètes et horodatées', points: 5, attendu: 'Chaque événement de la chronologie a sa ligne.' },
      { critere: 'Prolongation : autorité et forme (écrit motivé)', points: 3, attendu: 'Procureur de la République.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'partiel-qualification-chronologie',
    niveau: 'partiel',
    titre: 'Partiel épreuve 1 : trois faits, une chronologie, un auteur',
    familles: ['qualifications-voisines', 'aggravantes', 'participation'],
    epreuve: 'epreuve-1',
    dureeMinutes: 55,
    consigne:
      'Même auteur, trois temps : (1) lundi, il dérobe la carte bancaire d’un collègue dans un vestiaire ouvert ; (2) mardi, il retire 600 € au distributeur avec le code observé la veille ; (3) mercredi, interpellé, il bouscule un agent et le blesse légèrement en tentant de fuir (ITT 3 jours). Rédigez le plan détaillé complet (titres et sous-points argumentés) puis le développement du temps 2, en 55 minutes.',
    productionAttendue: 'Plan détaillé des trois temps + développement rédigé du retrait au distributeur (qualification discutée : vol, escroquerie ou usage frauduleux).',
    corrige: [
      'Temps 1 : vol (art. 311-1) de la carte — soustraction dans un vestiaire, pas d’effraction caractérisée sur ces faits : ne pas inventer une aggravante.',
      'Temps 2 (développement attendu) : le retrait avec une carte volée et un code obtenu par observation. Discussion : la machine ne peut pas être « trompée » au sens de l’escroquerie, qui suppose une personne abusée ; la jurisprudence et la doctrine discutent la qualification — la copie attendue retient le vol des fonds (soustraction frauduleuse au préjudice du titulaire/du patrimoine) en discutant explicitement l’écartement de l’escroquerie faute de remise par une personne trompée. Ce qui est noté, c’est la discussion argumentée, tranchée.',
      'Temps 3 : violences volontaires sur personne dépositaire de l’autorité publique (ITT 3 jours : art. 222-13 du code pénal avec l’aggravante de la qualité de la victime), commises pour échapper à l’interpellation — discuter la rébellion (art. 433-6) et son articulation avec les violences : la rébellion suppose une opposition violente à l’acte légitime ; les deux peuvent se discuter, la copie tranche et motive.',
      'Plan : un développement par temps, qualifications récapitulées en conclusion, concours réel entre les infractions des trois temps.',
    ],
    grille: [
      { critere: 'Plan complet des 3 temps, qualifications exactes', points: 6, attendu: 'Vol, retrait discuté, violences sur agent.' },
      { critere: 'Développement temps 2 : escroquerie écartée pour la bonne raison', points: 7, attendu: 'Pas de personne trompée par une machine.' },
      { critere: 'Rébellion/violences discutées sans empilement', points: 4, attendu: 'Un choix motivé.' },
      { critere: 'Aucune aggravante inventée au temps 1', points: 3, attendu: 'Vestiaire ouvert = pas d’effraction fabriquée.' },
    ],
    origine: 'Création originale.',
  },
];
