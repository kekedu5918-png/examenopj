import type { ExerciceGradue } from '@/data/methodo/methodo-types';

import 'server-only';

/**
 * Micro-exercices de production (5-15 min) — lot Méthodologie 3.
 * Sujets fictifs originaux, rédigés pour l'entraînement, au format et au
 * niveau d'exigence des exercices de formation. Aucune republication des
 * cours du candidat. Corrigés et grilles : Premium (option A), servis
 * uniquement depuis le serveur après contrôle d'accès.
 */

export const EXERCICES_MICRO: ExerciceGradue[] = [
  {
    id: 'micro-qualifier-vol-effraction',
    niveau: 'micro',
    titre: 'Qualifier un fait en 6 lignes : le cambriolage du pavillon',
    familles: ['qualifications-voisines', 'aggravantes'],
    epreuve: 'epreuve-1',
    dureeMinutes: 10,
    consigne:
      'À 3 h du matin, un individu force la fenêtre d’un pavillon occupé, s’empare d’une console et de bijoux, puis repart avant le retour des occupants partis dîner. En 6 lignes maximum : qualifiez, article à l’appui, en discutant l’aggravation.',
    productionAttendue: '6 lignes : qualification, article, éléments matériel et moral, aggravante discutée.',
    corrige: [
      'Vol (art. 311-1 du code pénal) : soustraction frauduleuse de la chose d’autrui — la console et les bijoux ont été appréhendés sans droit, avec l’intention de se comporter en propriétaire.',
      'Aggravante : le vol a été commis dans un local d’habitation (art. 311-4, 6° du code pénal). L’effraction — le forcement de la fenêtre — n’est pas en soi une circonstance aggravante autonome du vol : elle caractérise ici le mode d’introduction dans le local d’habitation, c’est elle qui rend l’aggravante applicable et elle doit être démontrée (fenêtre forcée, constatations), pas seulement affirmée.',
      'Pas de violence ni de menace : ne pas dériver vers le vol avec violence. La nuit n’est pas non plus une aggravante du vol.',
    ],
    grille: [
      { critere: 'Qualification et article exacts (311-1)', points: 6, attendu: 'Vol nommé dès la première ligne, article cité.' },
      { critere: 'Éléments matériel et moral appliqués aux faits', points: 6, attendu: 'Soustraction et intention reliées aux objets et au forcement.' },
      { critere: 'Aggravante du local d’habitation démontrée (311-4, 6°)', points: 5, attendu: 'Effraction rattachée au mode d’introduction, pas érigée en aggravante autonome.' },
      { critere: 'Écarts écartés (violence, nuit)', points: 3, attendu: 'Une phrase suffit, mais elle doit y être.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-qualifier-escroquerie-ou-abus',
    niveau: 'micro',
    titre: 'Qualifier en 6 lignes : escroquerie ou abus de confiance ?',
    familles: ['qualifications-voisines'],
    epreuve: 'epreuve-1',
    dureeMinutes: 10,
    consigne:
      'Un artisan reçoit 4 000 € d’acompte pour des travaux, remet un devis au nom d’une société radiée depuis un an, puis disparaît sans commencer le chantier. En 6 lignes : tranchez entre escroquerie et abus de confiance, article à l’appui.',
    productionAttendue: '6 lignes : les deux qualifications envisagées, le critère de distinction, la qualification retenue motivée.',
    corrige: [
      'Le critère de distinction est le moment et le moyen de la remise : l’abus de confiance (art. 314-1 du code pénal) suppose une remise volontaire et licite au départ, détournée ensuite ; l’escroquerie (art. 313-1) suppose une remise obtenue par manœuvres frauduleuses.',
      'Ici, le devis au nom d’une société radiée est une manœuvre frauduleuse antérieure à la remise : elle a déterminé la victime à verser l’acompte. La remise est donc viciée dès l’origine.',
      'Qualification retenue : escroquerie (art. 313-1). L’abus de confiance est écarté en une phrase, explicitement — c’est cette discussion qui rapporte les points, pas la seule bonne réponse.',
    ],
    grille: [
      { critere: 'Critère de distinction énoncé (remise viciée ou non)', points: 7, attendu: 'Le raisonnement précède la conclusion.' },
      { critere: 'Manœuvre frauduleuse identifiée et datée avant la remise', points: 6, attendu: 'Société radiée citée comme manœuvre déterminante.' },
      { critere: 'Articles exacts (313-1 et 314-1)', points: 4, attendu: 'Les deux articles sont cités, même celui écarté.' },
      { critere: 'Conclusion nette en 6 lignes', points: 3, attendu: 'Pas de récit, pas de procédure.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-choisir-cadre-flagrance',
    niveau: 'micro',
    titre: 'Choisir un cadre : le sac abandonné il y a 20 minutes',
    familles: ['cadre'],
    epreuve: 'epreuve-2',
    dureeMinutes: 10,
    consigne:
      'Une passante signale à 14 h 05 qu’un homme vient de fracturer la vitrine d’une bijouterie « il y a une vingtaine de minutes » et de fuir à pied. Sur place à 14 h 12, vous retrouvez son sac abandonné à 50 mètres. En 8 lignes : quel cadre d’enquête, pourquoi, et quel premier acte ?',
    productionAttendue: '8 lignes : cadre retenu et justifié par les critères du texte, premier acte cohérent avec ce cadre.',
    corrige: [
      'Cadre : enquête de flagrance (art. 53 du code de procédure pénale). Le crime ou délit « vient de se commettre » : vingt minutes se sont écoulées, la victime et le témoin désignent les faits, les traces sont fraîches — le temps très voisin de l’action est caractérisé.',
      'La clameur publique n’est pas nécessaire dès lors que le critère temporel est rempli ; ne pas empiler tous les critères de l’article 53, démontrer celui qui s’applique.',
      'Premier acte cohérent : constatations sur place et saisie du sac abandonné comme indice, avec avis immédiat au procureur de la République (art. 19 et 54 du code de procédure pénale). En flagrance, les pouvoirs élargis (perquisition sans assentiment, art. 56) supposent ce cadre posé et cet avis donné.',
    ],
    grille: [
      { critere: 'Cadre nommé avec son article (53)', points: 6, attendu: 'Flagrance, pas « enquête » sans précision.' },
      { critere: 'Critère temporel démontré sur les horaires', points: 7, attendu: 'Les 20 minutes sont exploitées, pas récitées.' },
      { critere: 'Premier acte cohérent et avis parquet', points: 5, attendu: 'Constatations/saisie et avis horodaté.' },
      { critere: 'Pas de critère inutile empilé', points: 2, attendu: 'Pas de clameur publique inventée.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-choisir-cadre-preliminaire',
    niveau: 'micro',
    titre: 'Choisir un cadre : des faits vieux de trois semaines',
    familles: ['cadre'],
    epreuve: 'epreuve-2',
    dureeMinutes: 10,
    consigne:
      'Une commerçante dépose plainte pour des dégradations répétées sur sa devanture, la dernière il y a trois semaines. Aucun suspect n’est identifié. En 8 lignes : cadre d’enquête, conséquence pratique majeure sur les perquisitions, et premier acte.',
    productionAttendue: '8 lignes : cadre justifié par l’absence de flagrance, conséquence sur les actes coercitifs, premier acte.',
    corrige: [
      'Cadre : enquête préliminaire (art. 75 et suivants du code de procédure pénale) — d’office ou sur instructions du procureur. Aucun critère de flagrance : les faits datent de trois semaines, il n’y a ni temps très voisin ni clameur publique.',
      'Conséquence majeure : en préliminaire, une perquisition au domicile suppose l’assentiment exprès et écrit de l’occupant (art. 76), sauf autorisation du juge des libertés et de la détention dans les cas prévus par le texte. Poser cette conséquence dès le choix du cadre montre que le cadre n’est pas une étiquette mais un régime d’actes.',
      'Premier acte : audition détaillée de la victime et constatations/photographies des dégradations, puis réquisitions (vidéoprotection) avant toute mesure coercitive.',
    ],
    grille: [
      { critere: 'Cadre nommé avec son article (75)', points: 6, attendu: 'Préliminaire assumée, flagrance écartée et motivée.' },
      { critere: 'Conséquence assentiment/autorisation (76) exacte', points: 8, attendu: 'C’est le point de notation central.' },
      { critere: 'Premier acte adapté (victime, constatations, réquisitions)', points: 4, attendu: 'Pas d’acte coercitif d’emblée.' },
      { critere: 'Concision (8 lignes)', points: 2, attendu: 'Aucun développement hors sujet.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-statuer-trois-personnes',
    niveau: 'micro',
    titre: 'Statuer sur 3 personnes : qui est entendu, et comment ?',
    familles: ['statuts', 'droits'],
    epreuve: 'epreuve-2',
    dureeMinutes: 12,
    consigne:
      'Après un vol à main armée dans une supérette : (1) la caissière, présente lors des faits ; (2) le vigile, dont un collègue dit qu’il a « laissé faire » et qui a effacé un extrait de vidéosurveillance ; (3) un client qui a filmé la fuite. Pour chacun, en 3 lignes : statut et régime d’audition.',
    productionAttendue: '3 blocs de 3 lignes : statut, régime d’audition, droits à notifier le cas échéant.',
    corrige: [
      'La caissière : victime. Audition de victime, plainte recueillie, certificat médical et préjudice détaillés. Aucune raison de la soupçonner : ne pas la placer sous un régime de suspect.',
      'Le vigile : il existe des raisons plausibles de soupçonner une participation (effacement d’une preuve). Il ne peut pas être entendu comme simple témoin sur ces faits : audition libre de suspect (art. 61-1 du code de procédure pénale) avec notification préalable des droits — qualification retenue, droit de quitter les lieux, droit à l’avocat — ou garde à vue si une mesure de contrainte est nécessaire. L’entendre « comme témoin » puis l’interroger sur sa participation est la faute classique sanctionnée.',
      'Le client : témoin. Audition de témoin, sans notification des droits du suspect ; exploitation de sa vidéo, versée à la procédure et décrite au procès-verbal.',
    ],
    grille: [
      { critere: 'Victime et témoin correctement statués', points: 5, attendu: 'Aucun régime de suspect appliqué à tort.' },
      { critere: 'Bascule du vigile reconnue (raisons plausibles)', points: 8, attendu: 'Le critère est énoncé, pas seulement la conclusion.' },
      { critere: 'Droits de l’audition libre cités (61-1)', points: 5, attendu: 'Notification préalable, droit de partir, avocat.' },
      { critere: 'Un statut et un régime par personne, sans mélange', points: 2, attendu: 'Structure lisible en 9 lignes.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-delai-gav-calcul',
    niveau: 'micro',
    titre: 'Calculer un délai de garde à vue : l’interpellation de 22 h 40',
    familles: ['delais'],
    epreuve: 'epreuve-2',
    dureeMinutes: 8,
    consigne:
      'Interpellation sur la voie publique à 22 h 40, présentation à l’officier de police judiciaire et placement en garde à vue à 23 h 05. En 5 lignes : point de départ de la mesure, heure de fin des premières 24 heures, et qui décide d’une prolongation.',
    productionAttendue: '5 lignes : point de départ justifié, échéance calculée, autorité compétente pour prolonger.',
    corrige: [
      'Point de départ : l’interpellation, 22 h 40 — la garde à vue court à compter de l’heure à laquelle la personne a été appréhendée et retenue, pas à compter de la notification des droits ni de l’arrivée au service (art. 63 du code de procédure pénale).',
      'Fin des premières 24 heures : le lendemain à 22 h 40. Toute audition, tout acte après cette heure sans prolongation régulière est irrégulier.',
      'Prolongation : 24 heures supplémentaires maximum, décidées par le procureur de la République (autorisation écrite et motivée), pour un crime ou un délit puni d’au moins un an d’emprisonnement, après présentation de la personne sauf exception prévue par le texte.',
    ],
    grille: [
      { critere: 'Point de départ = interpellation (22 h 40)', points: 8, attendu: 'L’erreur « 23 h 05 » coûte l’essentiel des points.' },
      { critere: 'Échéance calculée juste (lendemain 22 h 40)', points: 5, attendu: 'Date et heure, pas seulement « 24 h ».' },
      { critere: 'Prolongation : autorité et conditions (63)', points: 5, attendu: 'Procureur, écrit motivé, seuil d’un an.' },
      { critere: 'Article cité', points: 2, attendu: 'Art. 63 du code de procédure pénale.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-delai-gav-rattrapage',
    niveau: 'micro',
    titre: 'Calculer un délai : audition libre puis garde à vue',
    familles: ['delais', 'statuts'],
    epreuve: 'epreuve-2',
    dureeMinutes: 10,
    consigne:
      'Un suspect se présente spontanément à 9 h 00, est entendu librement, puis placé en garde à vue à 11 h 30 lorsqu’il décide de rester à la disposition des enquêteurs. En 6 lignes : le temps d’audition libre compte-t-il dans les 24 heures ? Quelle heure limite pour la première période ?',
    productionAttendue: '6 lignes : règle d’imputation du temps d’audition libre, application chiffrée.',
    corrige: [
      'Oui : lorsque la garde à vue suit immédiatement une audition libre de la même personne pour les mêmes faits, la durée de l’audition libre s’impute sur celle de la garde à vue, et le point de départ est ramené au début de l’audition libre (art. 63 du code de procédure pénale).',
      'Application : point de départ 9 h 00, fin des premières 24 heures le lendemain à 9 h 00 — et non le lendemain à 11 h 30.',
      'Point de méthode : ce calcul se fait au moment du placement, il se mentionne au procès-verbal de notification, et il commande l’heure de la demande de prolongation.',
    ],
    grille: [
      { critere: 'Règle d’imputation énoncée', points: 8, attendu: 'Même personne, mêmes faits, continuité.' },
      { critere: 'Application chiffrée juste (9 h 00 → lendemain 9 h 00)', points: 7, attendu: 'Pas de départ à 11 h 30.' },
      { critere: 'Mention au PV de notification', points: 3, attendu: 'Le calcul est tracé, pas seulement pensé.' },
      { critere: 'Article cité (63)', points: 2, attendu: 'Code de procédure pénale.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-cartouche-saisine',
    niveau: 'micro',
    titre: 'Rédiger 1 cartouche : la saisine',
    familles: ['forme', 'cadre'],
    epreuve: 'epreuve-2',
    dureeMinutes: 10,
    consigne:
      'Le 12 mars à 8 h 15, le centre d’information et de commandement vous transmet l’appel d’un gardien d’immeuble signalant une porte d’appartement fracturée au 3e étage, logement vide. Rédigez la cartouche de saisine d’une articulation (numéro, date, heure, qualité, titre, tirets).',
    productionAttendue: 'Une cartouche complète, télégraphique : en-tête (numéro, date, heure, qualité du rédacteur), titre en capitales, 4 à 6 tirets.',
    corrige: [
      'Modèle attendu : « PV n°1 — Le 12 mars, à 8 h 15 — Nous, [qualité : officier de police judiciaire] — SAISINE / PRISE DE COMPTE — — Sommes avisés par le centre d’information et de commandement du signalement d’un gardien d’immeuble ; — Porte d’appartement fracturée au 3e étage, logement inoccupé ; — Nous transportons sur les lieux aux fins de constatations. »',
      'Points de forme notés : la qualité du rédacteur est écrite, l’heure est celle de la saisine (pas de l’arrivée), le style est télégraphique (tirets, phrases nominales), aucun récit.',
      'La qualification n’apparaît pas encore comme définitive : à ce stade, on constate ; la qualification sera posée après les constatations.',
    ],
    grille: [
      { critere: 'En-tête complet (numéro, date, heure, qualité)', points: 6, attendu: 'Aucun des quatre éléments ne manque.' },
      { critere: 'Titre en capitales, fonctionnel', points: 4, attendu: 'SAISINE, pas un titre littéraire.' },
      { critere: 'Style télégraphique en tirets', points: 6, attendu: 'Aucune phrase narrative.' },
      { critere: 'Aucune qualification prématurée', points: 4, attendu: 'On constate avant de qualifier.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-cartouche-fautive',
    niveau: 'micro',
    titre: 'Corriger une cartouche fautive',
    familles: ['forme', 'avis', 'droits'],
    epreuve: 'epreuve-2',
    dureeMinutes: 12,
    consigne:
      'Cartouche proposée : « PV n°7 — L’après-midi — Nous avons interrogé le suspect qui nous a dit qu’il reconnaissait les faits, puis nous avons appelé le parquet qui nous a dit de continuer. » Listez les fautes (forme et fond), puis réécrivez la cartouche.',
    productionAttendue: 'Liste des fautes numérotées, puis cartouche réécrite complète et horodatée.',
    corrige: [
      'Fautes : (1) aucune heure précise — « l’après-midi » rend tout contrôle de délai impossible ; (2) aucune qualité du rédacteur ; (3) « interrogé le suspect » sans statut ni mesure : s’il est suspect, il est entendu en garde à vue ou en audition libre, avec droits notifiés avant les questions ; (4) les aveux sont rapportés sans renvoi au procès-verbal d’audition distinct ; (5) l’avis au parquet n’est ni horodaté ni tracé (instructions reçues non mentionnées).',
      'Réécriture : « PV n°7 — Le 12 mars, à 15 h 40 — Nous, officier de police judiciaire — AUDITION DE M. X, PLACÉ EN GARDE À VUE — — Par procès-verbal séparé, procédons à l’audition de M. X ; — À 16 h 05, avis téléphonique au procureur de la République de permanence, qui prescrit la poursuite des investigations. »',
      'Règle à retenir : une cartouche = un acte, une heure, une qualité, et chaque avis horodaté.',
    ],
    grille: [
      { critere: 'Au moins 4 fautes identifiées dont l’heure et le statut', points: 8, attendu: 'Les fautes de fond valent plus que les fautes de style.' },
      { critere: 'Droits/statut du suspect traités', points: 5, attendu: 'Pas d’« interrogatoire » sans régime.' },
      { critere: 'Cartouche réécrite complète et télégraphique', points: 5, attendu: 'Heure, qualité, avis horodaté, renvoi PV séparé.' },
      { critere: 'Règle générale formulée', points: 2, attendu: 'Une phrase de méthode en conclusion.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-fouille-vehicule',
    niveau: 'micro',
    titre: 'Fouille de véhicule : les conditions en 8 lignes',
    familles: ['fouilles', 'cadre'],
    epreuve: 'epreuve-2',
    dureeMinutes: 12,
    consigne:
      'En flagrance de vol aggravé, le véhicule du mis en cause interpellé est stationné devant le service. Il refuse l’ouverture du coffre. En 8 lignes : pouvez-vous fouiller le véhicule, à quelles conditions, et que faites-vous des objets découverts ?',
    productionAttendue: '8 lignes : fondement de la fouille en flagrance, présence/témoins, sort des objets (saisie, scellés).',
    corrige: [
      'En enquête de flagrance, la fouille du véhicule utilisé pour commettre l’infraction ou susceptible de contenir des objets utiles à la manifestation de la vérité s’analyse comme une perquisition : elle est possible sans l’assentiment de l’intéressé, dans le cadre des articles 53 et 56 du code de procédure pénale, sous le contrôle de l’officier de police judiciaire.',
      'Conditions de régularité à écrire : présence de l’intéressé ou, s’il ne peut être présent, de deux témoins requis hors des personnes sous l’autorité de l’officier ; mention de ces présences au procès-verbal de fouille, rédigé par procès-verbal séparé.',
      'Objets découverts : saisie, inventaire précis au procès-verbal et placement sous scellés numérotés, mentionnés ensuite dans l’articulation et le rapport. Un objet « gardé au service » sans scellé est un objet perdu pour la preuve.',
    ],
    grille: [
      { critere: 'Fondement flagrance (53/56) et refus inopérant', points: 7, attendu: 'Pas d’assentiment exigé en flagrance.' },
      { critere: 'Présence intéressé ou deux témoins', points: 6, attendu: 'Condition écrite, pas sous-entendue.' },
      { critere: 'PV séparé de fouille', points: 3, attendu: 'Renvoi dans l’articulation.' },
      { critere: 'Saisie + scellés numérotés', points: 4, attendu: 'Inventaire au PV.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-perquisition-assentiment',
    niveau: 'micro',
    titre: 'Perquisition en préliminaire : l’assentiment qui manque',
    familles: ['fouilles', 'cadre'],
    epreuve: 'epreuve-2',
    dureeMinutes: 12,
    consigne:
      'En enquête préliminaire pour recel, vous vous présentez au domicile du suspect à 10 h. Il refuse toute perquisition. Un collègue propose d’entrer « puisqu’on est sûrs que les objets sont là ». En 8 lignes : réponse motivée et voies régulières possibles.',
    productionAttendue: '8 lignes : refus opposable en préliminaire, risque de nullité, alternatives légales.',
    corrige: [
      'En enquête préliminaire, la perquisition au domicile suppose l’assentiment exprès de l’occupant, donné par écrit (art. 76 du code de procédure pénale). Le refus est un droit : la certitude des enquêteurs n’y change rien.',
      'Entrer malgré le refus expose l’acte — et les saisies qui en découlent — à la nullité, et peut faire s’effondrer la procédure entière : c’est exactement le piège que l’épreuve cherche.',
      'Voies régulières : solliciter l’autorisation du juge des libertés et de la détention par l’intermédiaire du procureur dans les cas prévus par le texte (infraction punie d’au moins trois ans d’emprisonnement, à la demande du procureur), surveiller les lieux en attendant, ou faire évoluer le cadre si des éléments nouveaux caractérisent une flagrance — jamais « fabriquer » le cadre.',
    ],
    grille: [
      { critere: 'Assentiment exprès et écrit (76) posé comme condition', points: 7, attendu: 'Le refus est qualifié de droit.' },
      { critere: 'Risque de nullité explicité', points: 5, attendu: 'Conséquence concrète, pas seulement « c’est interdit ».' },
      { critere: 'Alternative JLD correctement décrite', points: 6, attendu: 'Parquet, seuil de peine, demande motivée.' },
      { critere: 'Aucune flagrance fabriquée', points: 2, attendu: 'Le cadre ne se décrète pas.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-aggravante-vulnerabilite',
    niveau: 'micro',
    titre: 'Aggravante à démontrer : l’âge ne suffit pas',
    familles: ['aggravantes'],
    epreuve: 'epreuve-1',
    dureeMinutes: 10,
    consigne:
      'Un homme de 82 ans est délesté de son portefeuille par ruse dans un hall d’immeuble. Le brouillon d’un candidat conclut : « vol aggravé, la victime étant âgée ». En 6 lignes : pourquoi cette conclusion est insuffisante, et ce qu’il faut établir.',
    productionAttendue: '6 lignes : texte de l’aggravante, éléments à démontrer, application prudente aux faits.',
    corrige: [
      'L’aggravante visée est celle de la particulière vulnérabilité de la victime (art. 311-4, 2° du code pénal pour le vol) : le texte exige une vulnérabilité « apparente ou connue de l’auteur », due à l’âge, à une maladie, une infirmité, une déficience ou à l’état de grossesse.',
      'L’âge seul ne suffit pas : il faut établir la vulnérabilité (état de santé, dépendance, troubles) et qu’elle était apparente ou connue de l’auteur. À défaut, on retient le vol simple plutôt qu’une aggravante affirmée.',
      'Méthode : une aggravante se démontre élément par élément, comme une infraction. Si le sujet ne donne pas les éléments, le dire et conclure prudemment rapporte plus qu’une affirmation.',
    ],
    grille: [
      { critere: 'Texte de l’aggravante cité avec sa condition (apparente ou connue)', points: 7, attendu: 'Art. 311-4, 2°.' },
      { critere: 'Distinction âge / vulnérabilité établie', points: 7, attendu: 'C’est le cœur de l’exercice.' },
      { critere: 'Conclusion prudente (vol simple à défaut d’éléments)', points: 4, attendu: 'Pas d’aggravante « au bénéfice du doute ».' },
      { critere: 'Règle de méthode formulée', points: 2, attendu: 'Démontrer, pas affirmer.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-participation-guetteur',
    niveau: 'micro',
    titre: 'Participation : le guetteur et le conducteur',
    familles: ['participation'],
    epreuve: 'epreuve-1',
    dureeMinutes: 12,
    consigne:
      'Pendant qu’un premier individu fracture une bijouterie, un second fait le guet au coin de la rue et un troisième attend au volant, moteur tournant ; ce dernier ignorait, dit-il, qu’il s’agissait d’un cambriolage et pensait « dépanner un ami ». En 8 lignes : statut de chacun.',
    productionAttendue: '8 lignes : auteur, coaction ou complicité pour le guetteur, analyse de l’élément moral pour le conducteur.',
    corrige: [
      'Le premier est auteur du vol aggravé (effraction, local commercial — discuter l’aggravante applicable).',
      'Le guetteur : la surveillance concertée pendant l’exécution peut relever de la coaction s’il participe à l’action commune au moment des faits ; à tout le moins, c’est une complicité par aide ou assistance (art. 121-7 du code pénal), en connaissance de cause. Le candidat doit discuter les deux et trancher en motivant — pas seulement écrire « complice ».',
      'Le conducteur : tout dépend de l’élément moral. La complicité exige la connaissance du projet criminel. S’il ignorait réellement l’objet du déplacement, pas de complicité ; s’il connaissait le projet et a sciemment facilité la fuite, complicité par aide. L’exercice attend cette discussion, pas une condamnation automatique des trois.',
    ],
    grille: [
      { critere: 'Auteur identifié sans hésitation', points: 4, attendu: 'Qualification principale rappelée.' },
      { critere: 'Guetteur : coaction discutée, complicité (121-7) au minimum', points: 7, attendu: 'Discussion, puis choix motivé.' },
      { critere: 'Conducteur : élément moral au centre', points: 7, attendu: 'Connaissance du projet = condition de la complicité.' },
      { critere: 'Aucune responsabilité « par présence »', points: 2, attendu: 'Être là ne suffit pas.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-tentative-interrompue',
    niveau: 'micro',
    titre: 'Tentative : le commencement d’exécution',
    familles: ['participation'],
    epreuve: 'epreuve-1',
    dureeMinutes: 10,
    consigne:
      'Un individu est interpellé dans un parking avec un pied-de-biche et des gants, à côté d’un véhicule dont la serrure porte une trace de forcement toute fraîche. Il dit « n’avoir rien fait ». En 6 lignes : tentative de vol ou simple acte préparatoire ?',
    productionAttendue: '6 lignes : critères de la tentative (art. 121-5), application à la trace de forcement, conclusion.',
    corrige: [
      'La tentative (art. 121-5 du code pénal) suppose un commencement d’exécution et l’absence de désistement volontaire : l’interruption doit venir d’une circonstance indépendante de la volonté de l’auteur.',
      'Les actes préparatoires (acheter un pied-de-biche, repérer les lieux, attendre dans le parking) ne sont pas punissables en eux-mêmes. En revanche, la trace fraîche de forcement sur la serrure matérialise un commencement d’exécution du vol : l’auteur a commencé à s’attaquer directement à la chose.',
      'Conclusion : tentative de vol, l’interpellation étant la circonstance extérieure qui a interrompu l’exécution. Sans la trace de forcement, la réponse aurait dû être inverse — c’est ce basculement qu’il faut savoir expliquer.',
    ],
    grille: [
      { critere: 'Critères de l’art. 121-5 énoncés', points: 7, attendu: 'Commencement d’exécution + pas de désistement volontaire.' },
      { critere: 'Actes préparatoires distingués', points: 5, attendu: 'Le matériel seul ne suffit pas.' },
      { critere: 'Trace de forcement exploitée comme bascule', points: 6, attendu: 'Application aux faits, pas récitation.' },
      { critere: 'Conclusion nette', points: 2, attendu: 'Tentative retenue et motivée.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-avis-parquet-horodate',
    niveau: 'micro',
    titre: 'Avis au parquet : ce qu’une ligne doit contenir',
    familles: ['avis'],
    epreuve: 'epreuve-2',
    dureeMinutes: 8,
    consigne:
      'Dans une articulation, la cartouche de constatations se termine par : « Le parquet a été avisé. » En 5 lignes : pourquoi cette ligne est insuffisante et réécrivez-la correctement (inventez une heure et des instructions plausibles, sans changer les faits).',
    productionAttendue: '5 lignes : critique de la ligne, version corrigée avec heure, magistrat de permanence, instructions reçues.',
    corrige: [
      'Insuffisant : ni heure, ni identité du service/de la permanence contactée, ni instructions reçues. Un avis non horodaté est invérifiable et ne protège ni la procédure ni l’enquêteur : en cas de prolongation ou de présentation, tout se joue sur ces heures.',
      'Version attendue : « — À 9 h 42, avis téléphonique au procureur de la République de permanence, informé des constatations et de la qualification envisagée ; — Instructions reçues : poursuite des investigations, interpellation de tout suspect identifié et nouveau compte rendu avant présentation. »',
      'Règle : chaque avis (parquet, avocat, médecin, famille) = une ligne, une heure, un contenu, des instructions.',
    ],
    grille: [
      { critere: 'Trois manques identifiés (heure, interlocuteur, instructions)', points: 8, attendu: 'Le contenu de l’avis compte autant que son existence.' },
      { critere: 'Ligne réécrite horodatée et complète', points: 8, attendu: 'Format directement réutilisable.' },
      { critere: 'Règle généralisée aux autres avis', points: 4, attendu: 'Avocat, médecin, famille mentionnés.' },
    ],
    origine: 'Création originale.',
  },
];

export const EXERCICES_MICRO_SUITE: ExerciceGradue[] = [
  {
    id: 'micro-scelles-oublies',
    niveau: 'micro',
    titre: 'Scellés : l’objet saisi qui disparaît de la procédure',
    familles: ['scelles'],
    epreuve: 'epreuve-2',
    dureeMinutes: 8,
    consigne:
      'Lors d’une perquisition, un téléphone et 2 300 € en espèces sont découverts. L’articulation mentionne « saisie du téléphone » mais rien sur les espèces, et aucun scellé n’est évoqué. En 5 lignes : ce qu’il faut écrire, et pourquoi.',
    productionAttendue: '5 lignes : mentions obligatoires de saisie et de scellés pour les deux objets, conséquence de l’omission.',
    corrige: [
      'Chaque objet saisi fait l’objet d’un inventaire précis au procès-verbal de perquisition et d’un placement sous scellés numérotés (art. 56 du code de procédure pénale en flagrance) : « téléphone de marque X, placé sous scellé n°1 ; somme de 2 300 € en espèces (détail des coupures), placée sous scellé n°2 ».',
      'Les scellés sont ensuite repris dans l’articulation, dans la liste des pièces jointes du rapport de synthèse, et leur sort (restitution, confiscation, expertise) est tracé.',
      'L’omission des espèces est la plus grave : un objet découvert et non tracé fait naître un soupçon de détournement et prive la preuve de toute valeur.',
    ],
    grille: [
      { critere: 'Inventaire + scellés numérotés pour chaque objet', points: 8, attendu: 'Les espèces sont traitées comme le téléphone.' },
      { critere: 'Chaîne de traçabilité (articulation, rapport, sort)', points: 6, attendu: 'Le scellé vit dans toute la procédure.' },
      { critere: 'Conséquence de l’omission explicitée', points: 6, attendu: 'Preuve perdue, soupçon créé.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-competence-territoriale',
    niveau: 'micro',
    titre: 'Compétence territoriale : les faits débordent dans le ressort voisin',
    familles: ['competence-territoriale'],
    epreuve: 'epreuve-2',
    dureeMinutes: 10,
    consigne:
      'Vous enquêtez sur un vol commis dans votre ressort. Le receleur présumé et les objets se trouvent dans un département limitrophe, hors de votre circonscription. En 6 lignes : pouvez-vous y procéder vous-même, à quelles conditions, et quelle mention l’articulation doit-elle porter ?',
    productionAttendue: '6 lignes : règle de compétence (art. 18), conditions de l’extension, mention à tracer.',
    corrige: [
      'En principe, l’officier de police judiciaire exerce sa compétence dans son ressort (art. 18 du code de procédure pénale). En cas d’urgence, il peut opérer dans les ressorts limitrophes à celui où il exerce ses fonctions habituelles, à condition d’en aviser préalablement le procureur de la République du ressort d’intervention (et celui de son ressort selon le texte), et de mentionner cet avis.',
      'L’articulation doit donc porter une cartouche ou une ligne dédiée : heure de l’avis au parquet du ressort d’accueil, accord ou instructions, puis actes accomplis.',
      'À défaut d’urgence, la voie normale est la réquisition ou la transmission au service territorialement compétent. Ignorer la question quand le sujet la pose coûte des points ; la traiter en 3 lignes en rapporte.',
    ],
    grille: [
      { critere: 'Principe du ressort (18) énoncé', points: 5, attendu: 'Compétence territoriale, pas « nationale ».' },
      { critere: 'Extension d’urgence : ressorts limitrophes + avis préalable au parquet', points: 9, attendu: 'Les deux conditions ensemble.' },
      { critere: 'Mention tracée dans l’articulation', points: 4, attendu: 'Heure de l’avis écrite.' },
      { critere: 'Voie normale évoquée (réquisition/transmission)', points: 2, attendu: 'Hors urgence.' },
    ],
    origine: 'Création originale, au format des cas de formation.',
  },
  {
    id: 'micro-reperage-code-vierge',
    niveau: 'micro',
    titre: 'Repérage code vierge : trouver la prolongation de garde à vue en moins de 2 minutes',
    familles: ['temps', 'delais'],
    epreuve: 'transversal',
    dureeMinutes: 5,
    consigne:
      'Code papier vierge (ni surlignage, ni onglets), minuteur sur 2 minutes : retrouvez l’article qui organise la prolongation de la garde à vue, lisez la première phrase, et notez de mémoire les trois conditions (autorité, durée, seuil de peine). Sans code papier, faites l’exercice dans la table des matières d’un code en ligne, sans recherche plein texte.',
    productionAttendue: 'Article retrouvé en moins de 2 minutes ; trois conditions restituées de mémoire après fermeture du code.',
    corrige: [
      'Cible : article 63 du code de procédure pénale, dans le titre consacré aux enquêtes et à la garde à vue. Le chemin gagnant passe par la table des matières (livre Ier, enquêtes, garde à vue), pas par un feuilletage au hasard.',
      'Trois conditions à restituer : prolongation décidée par le procureur de la République (autorisation écrite et motivée) ; 24 heures supplémentaires au maximum ; infraction punie d’au moins un an d’emprisonnement.',
      'Le jour de l’examen, seuls les codes non commentés et non annotés sont autorisés : cet exercice entraîne exactement le geste du jour J. Notez votre temps réel : l’objectif est de passer sous les 2 minutes, pas de « connaître par cœur » tout le code.',
    ],
    grille: [
      { critere: 'Article retrouvé dans le temps imparti', points: 8, attendu: 'Art. 63, par la table des matières.' },
      { critere: 'Trois conditions restituées sans rouvrir le code', points: 9, attendu: 'Autorité, durée, seuil.' },
      { critere: 'Temps réel noté honnêtement', points: 3, attendu: 'Le chronomètre fait partie de l’exercice.' },
    ],
    origine: 'Création originale (entraînement aux conditions réelles du jour J).',
  },
  {
    id: 'micro-chapeau-oral',
    niveau: 'micro',
    titre: 'Oral : le chapeau en 20 secondes',
    familles: ['oral'],
    epreuve: 'epreuve-3',
    dureeMinutes: 5,
    consigne:
      'Faits : interpellation à 6 h 10 d’un homme soupçonné d’un vol avec effraction commis la nuit précédente dans une pharmacie ; il est en garde à vue depuis 6 h 25, le parquet n’a pas encore été avisé. Écrivez, puis dites à voix haute en 20 secondes, le chapeau de votre compte rendu téléphonique au magistrat.',
    productionAttendue: 'Un chapeau écrit de 3 à 4 lignes, chronométré à voix haute : identité, service, affaire, cadre, état de la mesure, objet de l’appel.',
    corrige: [
      'Modèle : « Monsieur le procureur, [grade et nom], officier de police judiciaire au commissariat de [ville]. Je vous rends compte d’une enquête de flagrance pour vol avec effraction commis cette nuit dans une pharmacie. Le mis en cause a été interpellé à 6 h 10 et placé en garde à vue à 6 h 25 ; je vous appelle pour vous informer de la mesure et recueillir vos instructions. »',
      'Les huit informations en 20 secondes : qui je suis, mon service, le cadre, la qualification, l’heure d’interpellation, l’heure de placement, l’objet de l’appel. Si le chapeau dépasse 30 secondes à voix haute, il est trop long : coupez les faits, ils viennent après.',
      'Faute à éviter : commencer par le récit détaillé. Le magistrat doit savoir dans les 10 premières secondes de quoi il retourne et pourquoi on l’appelle.',
    ],
    grille: [
      { critere: 'Identité, service et qualité énoncés', points: 5, attendu: 'En première phrase.' },
      { critere: 'Cadre et qualification annoncés', points: 6, attendu: 'Flagrance + vol avec effraction.' },
      { critere: 'Heures de la mesure et objet de l’appel', points: 6, attendu: 'Interpellation, placement, instructions demandées.' },
      { critere: 'Tenu en 20-30 secondes à voix haute', points: 3, attendu: 'Chronométré, pas estimé.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-droits-audition-libre',
    niveau: 'micro',
    titre: 'Droits en audition libre : la notification oubliée',
    familles: ['droits', 'statuts'],
    epreuve: 'epreuve-2',
    dureeMinutes: 10,
    consigne:
      'Un suspect est entendu librement. Le procès-verbal commence directement par : « Interrogé sur les faits, il déclare… ». En 6 lignes : ce qui aurait dû précéder, dans quel ordre, et quel risque si l’audition continue ainsi.',
    productionAttendue: '6 lignes : contenu de la notification préalable (art. 61-1), ordre des opérations, risque encouru.',
    corrige: [
      'Avant toute question sur les faits, la personne entendue librement comme suspect doit être informée (art. 61-1 du code de procédure pénale) : de la qualification, de la date et du lieu présumés de l’infraction ; de son droit de quitter à tout moment les locaux ; de son droit d’être assistée par un avocat ; de son droit de se taire ; le cas échéant de son droit à un interprète et à la traduction des pièces essentielles.',
      'Ordre : notification au procès-verbal, signature ou mention du refus, puis seulement les questions. Une audition qui commence par « interrogé sur les faits » est une audition dont les droits sont arrivés après les réponses.',
      'Risque : irrégularité de l’audition et contestation des déclarations recueillies — en copie, c’est un point de procédure central perdu.',
    ],
    grille: [
      { critere: 'Au moins 4 droits cités exactement (61-1)', points: 9, attendu: 'Qualification, départ libre, avocat, silence.' },
      { critere: 'Ordre notification → questions explicité', points: 6, attendu: 'Avant, pas pendant.' },
      { critere: 'Risque procédural énoncé', points: 5, attendu: 'Irrégularité des déclarations.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-vol-ou-extorsion',
    niveau: 'micro',
    titre: 'Qualifications voisines : vol, extorsion ou chantage ?',
    familles: ['qualifications-voisines'],
    epreuve: 'epreuve-1',
    dureeMinutes: 10,
    consigne:
      'Sous la menace d’un couteau, un passant est contraint de retirer 300 € à un distributeur et de les remettre à son agresseur. En 6 lignes : pourquoi ce n’est ni un vol simple ni un chantage, et quelle qualification retenir.',
    productionAttendue: '6 lignes : mécanisme de chaque qualification écartée, qualification retenue avec son article.',
    corrige: [
      'Le chantage (art. 312-10 du code pénal) suppose la menace de révéler ou d’imputer des faits portant atteinte à l’honneur ou à la considération : ce n’est pas le mécanisme ici.',
      'Le vol suppose une soustraction, un appréhendement de la chose par l’auteur. Ici, c’est la victime elle-même qui, sous la contrainte, obtient et remet les fonds : il y a remise extorquée, pas soustraction.',
      'Qualification retenue : extorsion (art. 312-1 du code pénal) — obtention, par violence, menace de violence ou contrainte, d’une remise de fonds. L’arme peut en outre caractériser une circonstance aggravante à discuter (art. 312-2). La distinction vol/extorsion se joue sur « qui appréhende la chose » : c’est la phrase à écrire.',
    ],
    grille: [
      { critere: 'Critère de distinction énoncé (soustraction vs remise)', points: 8, attendu: 'Le raisonnement avant la conclusion.' },
      { critere: 'Extorsion retenue avec l’art. 312-1', points: 6, attendu: 'Violence/menace/contrainte reliées aux faits.' },
      { critere: 'Chantage écarté pour la bonne raison', points: 4, attendu: 'Atteinte à l’honneur, pas menace physique.' },
      { critere: 'Aggravante de l’arme discutée', points: 2, attendu: 'Même brièvement.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-recel-ou-complicite',
    niveau: 'micro',
    titre: 'Recel ou complicité : celui qui achète après coup',
    familles: ['qualifications-voisines', 'participation'],
    epreuve: 'epreuve-1',
    dureeMinutes: 10,
    consigne:
      'Le lendemain d’un cambriolage, un homme achète pour 150 € un téléviseur qui en vaut 900, au vendeur qui lui dit : « Il vient d’un coup, ne pose pas de questions. » En 6 lignes : recel ou complicité de vol ? Tranchez et motivez.',
    productionAttendue: '6 lignes : temporalité des deux infractions, élément moral du recel, qualification retenue.',
    corrige: [
      'La complicité suppose une aide antérieure ou concomitante à l’infraction principale, en connaissance de cause. L’achat intervient le lendemain, le vol consommé : il ne peut pas y avoir complicité d’une infraction déjà achevée, faute d’accord ou d’aide au moment des faits.',
      'Le recel (art. 321-1 du code pénal) est la détention ou l’acquisition d’une chose en sachant qu’elle provient d’un crime ou d’un délit. L’élément moral est ici établi par les propos du vendeur et le prix dérisoire : l’acheteur savait, ou ne pouvait ignorer, l’origine frauduleuse.',
      'Qualification retenue : recel. Point de méthode : pour trancher recel/complicité, regardez d’abord la chronologie, ensuite la connaissance.',
    ],
    grille: [
      { critere: 'Chronologie utilisée comme premier critère', points: 7, attendu: 'Achat postérieur = pas de complicité.' },
      { critere: 'Recel et art. 321-1, éléments réunis', points: 7, attendu: 'Chose provenant d’un délit + connaissance.' },
      { critere: 'Élément moral démontré (prix, propos)', points: 6, attendu: 'Pas de « il savait » sans preuve tirée des faits.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-gav-avocat-medecin',
    niveau: 'micro',
    titre: 'Garde à vue : ordonner les avis de la première heure',
    familles: ['avis', 'droits', 'delais'],
    epreuve: 'epreuve-2',
    dureeMinutes: 10,
    consigne:
      'Placement en garde à vue à 14 h 00 pour vol aggravé. Le gardé à vue demande un avocat et un examen médical ; sa compagne doit être avisée. En 8 lignes : listez, dans l’ordre où vous les accomplissez, les diligences de la première heure et ce que le procès-verbal doit en dire.',
    productionAttendue: '8 lignes : séquence ordonnée des avis et demandes (parquet, avocat, médecin, proche), mentions au PV.',
    corrige: [
      'Séquence attendue : (1) notification des droits au gardé à vue (art. 63-1 du code de procédure pénale) au procès-verbal de notification ; (2) information du procureur de la République dès le début de la mesure (art. 63) ; (3) avis à l’avocat choisi ou demande d’avocat commis d’office, avec heure de l’appel tracée ; (4) organisation de l’examen médical demandé ; (5) avis au proche désigné (compagne), sauf décision contraire motivée du procureur.',
      'Chaque diligence = une heure au procès-verbal. L’entretien avec l’avocat (30 minutes) et sa présence aux auditions conditionnent l’heure de la première audition : on ne « gagne » pas de temps en auditionnant avant l’arrivée de l’avocat quand celui-ci a été demandé.',
      'En copie, cette cartouche se rédige en tirets horodatés : c’est un des passages où la forme rapporte autant que le fond.',
    ],
    grille: [
      { critere: 'Cinq diligences présentes et ordonnées', points: 10, attendu: 'Notification, parquet, avocat, médecin, proche.' },
      { critere: 'Articles cités (63, 63-1)', points: 4, attendu: 'Au moins pour la notification et l’information du parquet.' },
      { critere: 'Heures tracées au PV', points: 4, attendu: 'Chaque avis est horodaté.' },
      { critere: 'Conséquence avocat sur l’audition', points: 2, attendu: 'Pas d’audition précipitée.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-legitime-defense',
    niveau: 'micro',
    titre: 'Fait justificatif : la légitime défense discutée, pas plaquée',
    familles: ['aggravantes', 'qualifications-voisines'],
    epreuve: 'epreuve-1',
    dureeMinutes: 12,
    consigne:
      'Frappé d’un coup de poing lors d’une altercation, un homme saisit une bouteille, frappe son agresseur à la tête et continue de le frapper au sol jusqu’à l’intervention de témoins. En 8 lignes : la légitime défense (art. 122-5) couvre-t-elle l’ensemble des coups ?',
    productionAttendue: '8 lignes : conditions de la légitime défense, application coup par coup, conclusion nuancée.',
    corrige: [
      'Conditions de l’article 122-5 du code pénal : une atteinte injustifiée, une riposte simultanée, nécessaire et proportionnée. Les trois conditions se vérifient au moment de chaque acte, pas globalement.',
      'Le premier coup de bouteille, en réponse immédiate à l’agression en cours, peut entrer dans la légitime défense — la proportionnalité restera discutée (bouteille contre poing), et il faut la discuter plutôt que l’affirmer.',
      'Les coups portés à l’agresseur au sol, alors que l’atteinte a cessé, ne répondent plus à une attaque actuelle : ni simultanéité ni nécessité. Pour cette séquence, la légitime défense tombe et les violences redeviennent qualifiables. Conclusion attendue : défense partielle, séquence par séquence — les copies qui plaquent « légitime défense » sur tout l’épisode perdent l’exercice.',
    ],
    grille: [
      { critere: 'Trois conditions de l’art. 122-5 énoncées', points: 6, attendu: 'Atteinte injustifiée, simultanéité, nécessité/proportionnalité.' },
      { critere: 'Application séquence par séquence', points: 9, attendu: 'Premier coup ≠ coups au sol.' },
      { critere: 'Proportionnalité discutée, pas affirmée', points: 3, attendu: 'Bouteille contre poing mentionnée.' },
      { critere: 'Conclusion nuancée', points: 2, attendu: 'Défense partielle assumée.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-gestion-temps-e1',
    niveau: 'micro',
    titre: 'Gestion du temps : le développement qui déborde',
    familles: ['temps'],
    epreuve: 'epreuve-1',
    dureeMinutes: 5,
    consigne:
      'Épreuve 1, il est 1 h 50 (sur 3 h). Votre deuxième développement (sur quatre) n’est pas terminé et il vous reste la conclusion. En 5 lignes : que faites-vous, concrètement, et pourquoi ?',
    productionAttendue: '5 lignes : décision de repli chiffrée, ordre des priorités, temps de relecture protégé.',
    corrige: [
      'Repli attendu : clore le développement en cours en 5 minutes maximum (conclusion partielle d’une phrase par infraction), puis traiter les deux développements restants en version resserrée — qualification, article, éléments, aggravante — plutôt qu’un développement parfait et une copie inachevée.',
      'Raison : une infraction non traitée coûte l’ensemble de ses points ; un développement resserré mais complet en rapporte la majorité. Le correcteur note ce qui est écrit, pas ce qui était prévu au brouillon.',
      'Protéger 15 à 20 minutes de relecture finale (articles, conclusions par infraction) : c’est là que se récupèrent les erreurs d’article qui coûtent le plus cher.',
    ],
    grille: [
      { critere: 'Décision de clôture rapide et chiffrée', points: 7, attendu: 'Un délai en minutes, pas une intention.' },
      { critere: 'Priorité : couvrir toutes les infractions', points: 7, attendu: 'Version resserrée > développement parfait unique.' },
      { critere: 'Relecture protégée maintenue', points: 6, attendu: '15-20 minutes nommées.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-menaces-ou-violences',
    niveau: 'micro',
    titre: 'Qualifications voisines : « je vais te tuer » avec un geste',
    familles: ['qualifications-voisines'],
    epreuve: 'epreuve-1',
    dureeMinutes: 10,
    consigne:
      'Lors d’un différend de voisinage, un homme brandit un tournevis à 30 cm du visage de son voisin en disant « je vais te tuer », sans le toucher, puis repart. En 6 lignes : menace de mort, violences, ou les deux ?',
    productionAttendue: '6 lignes : éléments de chaque qualification, rôle de l’arme brandie, conclusion.',
    corrige: [
      'La menace de mort (art. 222-17 du code pénal) suppose une menace de commettre un crime ou un délit contre les personnes, ici matérialisée par des paroles et un geste ; lorsqu’elle est faite avec l’ordre de remplir une condition, l’article 222-18 s’applique — ce n’est pas le cas ici.',
      'Les violences supposent une atteinte à l’intégrité, même sans contact ni incapacité lorsqu’il y a choc émotionnel caractérisé ; brandir une arme à 30 cm du visage peut constituer une violence avec arme (usage ou menace d’une arme, art. 222-13 selon l’incapacité) — le candidat doit discuter le choc et l’arme plutôt que d’écarter les violences d’office.',
      'Conclusion attendue : menace de mort retenue sans difficulté ; violences avec arme discutées et, si le choc émotionnel est établi par les faits, retenues en concours. L’exercice note la discussion, pas un choix sec.',
    ],
    grille: [
      { critere: 'Menace de mort qualifiée (222-17)', points: 6, attendu: 'Paroles + geste matérialisant la menace.' },
      { critere: 'Violences discutées (arme, choc émotionnel)', points: 8, attendu: 'Pas d’éviction automatique faute de contact.' },
      { critere: 'Concours envisagé', points: 4, attendu: 'Les deux qualifications peuvent coexister.' },
      { critere: 'Condition de l’art. 222-18 écartée à bon escient', points: 2, attendu: 'Pas d’ordre assorti à la menace.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-degradation-ou-vol',
    niveau: 'micro',
    titre: 'Qualifications voisines : brûler la voiture du voisin',
    familles: ['qualifications-voisines'],
    epreuve: 'epreuve-1',
    dureeMinutes: 8,
    consigne:
      'Pour se venger, un homme met le feu au véhicule de son voisin, détruit entièrement. En 5 lignes : quelle qualification, et pourquoi ce n’est pas un vol ni une « violence » ?',
    productionAttendue: '5 lignes : qualification exacte et article, deux qualifications écartées en une phrase chacune.',
    corrige: [
      'Destruction du bien d’autrui par l’effet d’un incendie (art. 322-6 du code pénal) : le bien est détruit par le feu, moyen expressément visé par le texte, avec l’intention de détruire.',
      'Pas de vol : aucune soustraction, aucune intention de s’approprier le véhicule — il est détruit, pas emporté.',
      'Pas de violences : l’atteinte vise un bien, pas l’intégrité d’une personne ; si le feu avait mis en danger des personnes, d’autres qualifications (ou l’aggravation prévue par le texte) se discuteraient — le dire en une phrase montre la vigilance sans déborder du sujet.',
    ],
    grille: [
      { critere: 'Destruction par incendie (322-6) retenue', points: 8, attendu: 'Moyen (le feu) relié au texte.' },
      { critere: 'Vol écarté pour la bonne raison', points: 5, attendu: 'Pas d’appropriation.' },
      { critere: 'Violences écartées, danger aux personnes évoqué', points: 5, attendu: 'Frontière biens/personnes claire.' },
      { critere: 'Concision (5 lignes)', points: 2, attendu: 'Pas de développement parasite.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-rapport-conclusion',
    niveau: 'micro',
    titre: 'Forme : la conclusion d’un rapport de synthèse en 6 lignes',
    familles: ['forme'],
    epreuve: 'epreuve-2',
    dureeMinutes: 12,
    consigne:
      'Une enquête de flagrance pour vol aggravé se termine : mis en cause identifié, aveux partiels, objets retrouvés sous scellés, victime entendue. Rédigez les 6 lignes de conclusion du rapport de synthèse, sans décider à la place du magistrat.',
    productionAttendue: '6 lignes de conclusion : qualifications retenues, état de la procédure, suites proposées au magistrat.',
    corrige: [
      'Modèle : « En conclusion, l’enquête a permis d’établir la matérialité du vol aggravé (art. 311-4 du code pénal) commis au préjudice de Mme X, et d’en attribuer la commission à M. Y, qui en a partiellement reconnu les faits. Les objets soustraits ont été retrouvés et placés sous scellés. M. Y, dont la garde à vue prend fin ce jour à [heure], sera présenté devant vous aux fins de suites qu’il vous plaira de décider. La procédure, composée de [n] procès-verbaux, est jointe au présent rapport. »',
      'Points de forme : qualifications rappelées une seule fois, avec articles ; heures de fin de mesure exactes ; formule de déférence sur les suites (« qu’il vous plaira ») — le rapport propose, le magistrat décide.',
      'Jamais de conclusion qui « requiert » une peine ou une détention : c’est la faute de posture la plus fréquente dans les rapports d’entraînement.',
    ],
    grille: [
      { critere: 'Qualifications rappelées avec articles', points: 5, attendu: 'Une fois, proprement.' },
      { critere: 'État de la mesure et présentation tracés (heure)', points: 6, attendu: 'Fin de garde à vue horodatée.' },
      { critere: 'Suites laissées au magistrat', points: 6, attendu: 'Aucune décision usurpée.' },
      { critere: 'Procédure et scellés mentionnés', points: 3, attendu: 'Pièces jointes cohérentes.' },
    ],
    origine: 'Création originale, forme fixe inspirée des modèles de formation (sans republication).',
  },
  {
    id: 'micro-statut-victime-temoin',
    niveau: 'micro',
    titre: 'Statuer : la victime qui devient suspecte',
    familles: ['statuts', 'droits'],
    epreuve: 'epreuve-2',
    dureeMinutes: 12,
    consigne:
      'Une femme dépose plainte pour le vol de son sac. L’exploitation de la vidéoprotection montre qu’elle a elle-même dissimulé le sac derrière une poubelle dix minutes avant sa « découverte » du vol, et une assurance a été souscrite la veille. En 7 lignes : que faites-vous, dans quel ordre ?',
    productionAttendue: '7 lignes : arrêt de l’audition de victime sur ces faits, changement de statut motivé, régime applicable, avis parquet.',
    corrige: [
      'Il existe désormais des raisons plausibles de soupçonner une escroquerie à l’assurance (déclaration mensongère en vue d’une indemnisation) : la plaignante ne peut plus être entendue comme simple victime sur ces faits.',
      'Ordre des opérations : interrompre l’audition en cours sur les faits litigieux ; aviser le procureur de la République de ce changement de situation ; entendre la personne sous le régime du suspect — audition libre (art. 61-1) avec notification préalable des droits si elle reste librement, ou garde à vue si les conditions de l’article 62-2 sont réunies et qu’une contrainte est nécessaire.',
      'Continuer à « recueillir sa plainte » en lui posant les questions qui la mettent en cause, sans droits notifiés, est la faute que ce type de sujet sanctionne systématiquement.',
    ],
    grille: [
      { critere: 'Bascule de statut reconnue et motivée (indices précis)', points: 7, attendu: 'Vidéo + assurance datée cités.' },
      { critere: 'Audition de victime interrompue', points: 4, attendu: 'On ne continue pas « comme avant ».' },
      { critere: 'Régime du suspect appliqué (61-1 ou 62-2)', points: 6, attendu: 'Droits notifiés avant les questions.' },
      { critere: 'Avis parquet tracé', points: 3, attendu: 'Changement de situation signalé.' },
    ],
    origine: 'Création originale.',
  },
  {
    id: 'micro-heures-perquisition',
    niveau: 'micro',
    titre: 'Fouilles : la perquisition commencée à 5 h 40',
    familles: ['fouilles', 'delais'],
    epreuve: 'epreuve-2',
    dureeMinutes: 8,
    consigne:
      'En flagrance, une perquisition au domicile du mis en cause est envisagée dès 5 h 40 « pour le surprendre ». En 5 lignes : est-ce possible, et sinon à partir de quelle heure et avec quelle exception éventuelle ?',
    productionAttendue: '5 lignes : plage horaire légale (art. 59), heure d’ouverture, exceptions visées par le texte.',
    corrige: [
      'Non : sauf exceptions prévues par la loi, les perquisitions et visites domiciliaires ne peuvent être commencées avant 6 heures et après 21 heures (art. 59 du code de procédure pénale). « Le surprendre » n’est pas une exception.',
      'La perquisition pourra donc débuter à 6 h 00. Une perquisition commencée dans la plage légale peut en revanche se poursuivre au-delà de 21 heures.',
      'Exceptions à connaître et à ne pas inventer : celles que le texte énumère (notamment en matière de criminalité organisée ou de terrorisme, sur autorisation du juge des libertés et de la détention dans les cadres prévus). Hors de ces cadres, l’heure est une règle, pas un confort.',
    ],
    grille: [
      { critere: 'Plage 6 h - 21 h et art. 59 cités', points: 9, attendu: 'Refus net de 5 h 40.' },
      { critere: 'Début possible à 6 h 00, poursuite au-delà de 21 h distinguée', points: 6, attendu: 'Commencer ≠ poursuivre.' },
      { critere: 'Exceptions renvoyées au texte, sans invention', points: 5, attendu: 'Pas d’exception « opérationnelle » fabriquée.' },
    ],
    origine: 'Création originale.',
  },
];

/** Stock micro complet : 30 exercices. */
export const TOUS_MICRO: ExerciceGradue[] = [...EXERCICES_MICRO, ...EXERCICES_MICRO_SUITE];
