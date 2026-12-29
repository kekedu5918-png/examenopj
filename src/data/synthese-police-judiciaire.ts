/**
 * Synthèse — Police judiciaire : commission rogatoire, criminalité
 * organisée, décès et disparitions, entraide.
 * Source unique : support officiel « Les cadres juridiques et les actes
 * de la mission de police judiciaire », version au 01/12/2025.
 * Résumé sourcé, rien d'extrapolé ; les listes d'infractions de la
 * criminalité organisée sont résumées par familles (voir `limites`).
 */

import type { SyntheseTheme } from './syntheses-types';

export const POLICE_JUDICIAIRE_ACTES: SyntheseTheme = {
  slug: 'police-judiciaire-actes',
  titre: 'Police judiciaire : commission rogatoire, criminalité organisée, décès, entraide',
  description:
    'Les quatre cadres à ne pas confondre : la délégation du juge d’instruction, le régime dérogatoire de la criminalité organisée (périmètre, actes, durées), les enquêtes sans infraction préalable (décès, disparitions) et la coopération internationale.',
  source:
    'Support officiel — Les cadres juridiques et les actes de la mission de police judiciaire, version au 01/12/2025',
  stats: [
    { valeur: '96 h', label: 'Garde à vue criminalité organisée (706-73 CPP), 120 h « mule », 144 h terrorisme' },
    {
      valeur: '5 ans',
      label: 'Plafond de l’enquête préliminaire, droit commun comme criminalité organisée (75-3 CPP)',
    },
    { valeur: '8 jours', label: 'Actes de flagrance en décès (74) et disparition (74-1), puis formes préliminaires' },
    { valeur: '10 jours', label: 'Remise après décision définitive sur mandat d’arrêt européen' },
  ],
  sections: [
    {
      id: 'commission-rogatoire',
      titre: 'Commission rogatoire (art. 81 et 151 à 154-2 CPP)',
      essentiel:
        'Délégation écrite par laquelle une juridiction charge un OPJ d’accomplir des actes d’information déterminés, dans les limites de la commission : l’OPJ exerce alors les pouvoirs du juge d’instruction, sans ses pouvoirs juridictionnels.',
      points: [
        'Autorités délégantes : toute juridiction d’instruction (juge d’instruction, 81 CPP ; chambre de l’instruction, 205 CPP) ou de jugement (tribunal de police 538, tribunal correctionnel 463, président de cour d’assises 283, président de cour criminelle départementale 380-19 CPP). En pratique, surtout le juge d’instruction, quand il ne peut procéder lui-même à tous les actes.',
        'Autorités délégataires : tout juge du tribunal, tout juge d’instruction ou tout OPJ territorialement compétent (151 CPP), qui avise le procureur de la République. Seuls un juge ou un OPJ peuvent la recevoir ; APJ et assistants d’enquête peuvent accomplir certains actes sous leur contrôle.',
        'Formalisme (151, al. 2 CPP) : écrite, datée et signée par le magistrat, revêtue de son sceau, elle indique la nature de l’infraction objet des poursuites. Générale quant aux actes, jamais quant aux infractions ; spéciale quand elle vise un ou plusieurs actes précis. Contre personne dénommée ou contre X.',
        'Limites matérielles (151, al. 3 et 152, al. 2 CPP) : actes se rattachant directement à la répression de l’infraction visée ; pas d’interrogatoire ni de confrontation de la personne mise en examen ; audition de la partie civile ou du témoin assisté seulement à leur demande ; ni expertise ordonnée, ni mandat délivré par l’OPJ.',
        'Compétence territoriale : ressort habituel (18, al. 1 CPP), extension à tout le territoire national après information du juge d’instruction, mentionnée au procès-verbal (18, al. 3 CPP) ; pas d’information nécessaire dans un ressort limitrophe (Paris et petite couronne = un seul département). Auditions à l’étranger sur commission expresse, avec l’accord des autorités compétentes (18, al. 4 CPP).',
        'Retour : commission et procès-verbaux transmis dans le délai fixé par le juge, à défaut dans les 8 jours de la fin des opérations (151, al. 4 CPP). Le juge peut se transporter pour diriger et contrôler l’exécution sans procéder lui-même à des actes d’instruction (152, al. 3 CPP).',
        'Témoins (153 CPP) : obligations de comparaître, de prêter serment et de déposer, propres à l’information judiciaire. Dispensés de serment notamment : mineurs de moins de 16 ans, proches visés à l’art. 335 CPP, personnes gardées à vue. Non-comparution, refus de serment ou de déposer sans excuse : 3 750 € d’amende (434-15-1 CP).',
        'Indices graves et concordants contre un témoin (105 CPP) : interdiction de l’entendre comme simple témoin ; l’OPJ met fin immédiatement à l’audition et avise le juge d’instruction, qui décide du statut (mise en examen ou témoin assisté). À peine de nullité de l’audition et des actes qui en découlent.',
        'Garde à vue sur commission rogatoire (154 CPP) : mêmes règles qu’en enquête, mais contrôle et autorisation de prolongation par le juge d’instruction ; report de l’assistance de l’avocat jusqu’à la 12e heure par le juge d’instruction, et jusqu’à la 24e heure par le juge des libertés et de la détention saisi par le juge d’instruction.',
        'Actes ouverts : constatations, prélèvements externes et relevés signalétiques (154-1 CPP ; refus du suspect : 1 an d’emprisonnement et 15 000 € d’amende), auditions, perquisitions et fouilles, saisies et scellés, saisie pénale des comptes bancaires, mandat de recherche, réquisitions (99-3, 99-4, 99-5 CPP), géolocalisation, interceptions de correspondances, retenue judiciaire en cas de violation présumée du contrôle judiciaire (24 h).',
      ],
      tableau: {
        colonnes: ['Question', 'Réponse du cours'],
        lignes: [
          ['Qui délègue ?', 'Juridiction d’instruction ou de jugement ; en pratique le juge d’instruction (81 CPP)'],
          ['Qui exécute ?', 'OPJ territorialement compétent (APJ et assistants d’enquête en appui, sous contrôle)'],
          ['Forme', 'Écrite, datée, signée, sceau, nature de l’infraction indiquée (151 CPP)'],
          ['Interdits à l’OPJ', 'Interroger/confronter le mis en examen, ordonner une expertise, délivrer un mandat'],
          ['Témoin assisté / partie civile', 'Audition par l’OPJ uniquement à leur demande, sans serment'],
          ['Délai de retour', 'Délai du juge, sinon 8 jours après la fin des opérations (151, al. 4 CPP)'],
        ],
      },
      pieges: [
        'Commission « générale » ne veut pas dire tous azimuts : générale quant aux actes, jamais quant aux infractions.',
        'Le témoin assisté entendu par l’OPJ l’est hors la présence de son avocat, sans contrainte possible : il peut mettre fin à l’audition à tout moment.',
        'La personne nommément visée par un réquisitoire introductif ou supplétif ne peut pas être entendue comme simple témoin, à peine de nullité : statut de témoin assisté obligatoire.',
      ],
    },
    {
      id: 'criminalite-organisee',
      titre: 'Criminalité et délinquance organisées : périmètre, actes, durées',
      essentiel:
        'Régime dérogatoire réservé aux infractions listées aux articles 706-73, 706-73-1 et 706-74 CPP : tout dépend de la qualification retenue par le procureur, qui commande les actes intrusifs et les durées.',
      points: [
        'Périmètre 706-73 CPP (formes les plus graves, 21 rubriques) : meurtre et tortures en bande organisée, meurtres et viols en concours, trafic de stupéfiants (222-34 à 222-40 CP), enlèvement et séquestration en bande organisée, traite et proxénétisme aggravés, vol et extorsion aggravés en bande organisée, destructions en bande organisée, fausse monnaie, terrorisme (421-1 à 421-6 CP), atteinte aux intérêts fondamentaux de la nation, armes et explosifs, aide à l’entrée et au séjour irréguliers en bande organisée, blanchiment et recel du produit de ces infractions, association de malfaiteurs préparant ces infractions, non-justification de ressources liée, détournement de moyen de transport en bande organisée, prolifération d’armes de destruction massive, délits douaniers en bande organisée (21°).',
        'Usage de stupéfiants hors criminalité organisée : l’usage illicite (L. 3421-1 du code de la santé publique) ne figure pas dans la liste ; seul le trafic (222-34 à 222-40 CP, 706-73, 3° CPP) y entre. Ne pas appliquer les actes dérogatoires à un simple usage.',
        'Périmètre 706-73-1 CPP (15 rubriques) : escroquerie, atteinte aux systèmes de traitement automatisé de données et évasion en bande organisée, travail dissimulé et emploi d’étranger sans titre en bande organisée, blanchiment et recel liés, association de malfaiteurs préparant ces infractions, concours à une organisation criminelle, biens culturels, atteintes au patrimoine naturel, produits phytopharmaceutiques et déchets en bande organisée, jeux d’argent en bande organisée, atteintes aux intérêts fondamentaux de la nation, plateforme en ligne illicite, fraude sociale en bande organisée, corruption. Bénéficie des règles dérogatoires sauf la prolongation exceptionnelle de garde à vue de l’article 706-88 CPP.',
        'Périmètre 706-74 CPP : autres crimes et délits commis en bande organisée, et association de malfaiteurs ne visant pas les infractions des deux listes ; les règles spécifiques ne s’appliquent que dans les cas où la loi le prévoit expressément.',
        'Garde à vue (706-88 CPP, seules infractions 706-73, hors délits douaniers du 21°) : au-delà des 48 h de droit commun, deux prolongations supplémentaires de 24 h (total 96 h) ou une seule de 48 h, à titre exceptionnel, décision écrite et motivée du juge des libertés et de la détention sur requête du procureur, ou du juge d’instruction en commission rogatoire ; présentation préalable de la personne, sauf exception pour la seconde prolongation. Examen médical de droit à la première prolongation supplémentaire.',
        'Plafond terrorisme 144 h (706-88-1 CPP, 706-73, 11°) : deux prolongations de 24 h au-delà de 96 h, seulement en cas de risque sérieux d’action terroriste imminente ou de nécessité impérieuse de coopération internationale, présentation à chaque fois. Plafond « mule » 120 h (706-88-2 CPP) : +24 h pour le passeur ayant ingéré des stupéfiants, examen médical avant la 96e heure, pas de présentation préalable prévue.',
        'Report de l’intervention de l’avocat (706-88 CPP) : jusqu’à 48 h, et 72 h pour le trafic de stupéfiants (3°) et le terrorisme (11°), pour raisons impérieuses ; jusqu’à la 24e heure par le procureur, au-delà par le juge des libertés et de la détention (juge d’instruction en commission rogatoire), décision écrite et motivée. Inapplicable aux mineurs ; garde à vue dérogatoire réservée aux mineurs de plus de 16 ans avec participation de majeurs, jamais au-delà de 48 h pour les moins de 16 ans.',
        'Perquisitions de nuit : en flagrance, dans les locaux d’habitation avec autorisation du juge des libertés et de la détention (706-89 CPP) ; en préliminaire, hors locaux d’habitation (706-90 CPP) ; en information, hors habitation, et dans l’habitation en cas d’urgence limitativement énumérée (706-91 CPP). Ordonnance précise et motivée, objet limité aux infractions visées (706-92 et 706-93 CPP), à peine de nullité. Régimes spéciaux maintenus : trafic de stupéfiants hors habitation (706-28 CPP) et proxénétisme dans les lieux ouverts au public (706-35 CPP), sans autorisation du juge des libertés et de la détention.',
        'Surveillance (706-80 à 706-80-2 CPP) : extension à tout le territoire national des personnes et de l’acheminement des biens, information préalable des procureurs concernés, qui peuvent s’y opposer ; non-contrôle et livraison surveillée avec autorisation du procureur (écrite et motivée pour la livraison). Infiltration (706-81 à 706-87-1 CPP) : autorisation écrite et spécialement motivée du procureur (avis du procureur en information), 4 mois renouvelables, agent spécialement habilité, identité d’emprunt protégée (révélation : 5 ans et 75 000 €), aucune incitation à commettre des infractions à peine de nullité, sortie du réseau protégée 4 mois, renouvelable une fois 4 mois.',
        'Interceptions et techniques spéciales : en enquête, interception de correspondances autorisée par le juge des libertés et de la détention pour 1 mois renouvelable une fois (706-95 CPP) ; IMSI-catcher, sonorisation et fixation d’images, captation de données informatiques : 1 mois renouvelable une fois en enquête (706-95-16 CPP), 4 mois renouvelables dans la limite de 2 ans en information. Activation à distance d’un appareil mobile : 15 jours renouvelables une fois, réservée aux infractions les plus graves listées. Géolocalisation en criminalité organisée : autorisation initiale du procureur de 15 jours consécutifs au plus, durée totale jusqu’à 2 ans.',
        'Dossier coffre (706-104 et 706-104-1 CPP) : procès-verbal distinct, inaccessible aux parties, pour la date, l’heure, le lieu de mise en place des dispositifs techniques et l’identité des intervenants, sur autorisation du juge des libertés et de la détention si la divulgation mettrait gravement en danger une personne. Mesures conservatoires sur les biens du mis en examen (706-103 CPP) ordonnées par le juge des libertés et de la détention sur requête du procureur.',
        'Durée de l’enquête préliminaire (75-3 CPP) : droit commun, 2 ans à compter du premier acte d’audition libre, de garde à vue ou de perquisition contre la personne (y compris en flagrance), prolongeable une fois 1 an par décision écrite et motivée du procureur, puis à titre exceptionnel 1 an renouvelable une fois avec ouverture automatique au contradictoire : plafond 5 ans. Criminalité organisée et terrorisme : 3 ans renouvelables 2 ans, sans prolongation exceptionnelle : plafond 5 ans aussi. Tout acte postérieur à l’expiration est nul ; suspensions en cas de classement sans suite suivi de reprise et d’entraide internationale ; regroupement : date la plus ancienne retenue.',
      ],
      tableau: {
        colonnes: ['Acte dérogatoire', 'Autorité', 'Durée / seuil'],
        lignes: [
          [
            'Garde à vue 706-73 (hors 21°)',
            'Juge des libertés et de la détention ou juge d’instruction',
            '48 h + 24 h + 24 h ou + 48 h = 96 h',
          ],
          [
            'Garde à vue terrorisme / « mule »',
            'Juge des libertés et de la détention',
            '144 h / 120 h, conditions strictes',
          ],
          [
            'Report de l’avocat',
            'Procureur jusqu’à 24 h, puis juge des libertés et de la détention',
            '48 h, 72 h si stupéfiants ou terrorisme',
          ],
          [
            'Perquisition de nuit',
            'Juge des libertés et de la détention (juge d’instruction en information)',
            'Hors heures légales, ordonnance motivée',
          ],
          ['Infiltration', 'Procureur (juge d’instruction en information)', '4 mois renouvelables'],
          ['Interceptions en enquête', 'Juge des libertés et de la détention', '1 mois renouvelable une fois'],
          [
            'Techniques spéciales en information',
            'Juge d’instruction, avis du procureur',
            '4 mois renouvelables, 2 ans maximum',
          ],
          ['Géolocalisation', 'Procureur pour l’autorisation initiale', '15 jours, total jusqu’à 2 ans'],
          ['Enquête préliminaire', 'Procureur, décision écrite et motivée', 'Plafond 5 ans (75-3 CPP)'],
        ],
      },
      pieges: [
        '706-73-1 et 706-74 : garde à vue de droit commun (48 h), pas de prolongations 706-88. Même exclusion pour les délits douaniers du 21° de l’article 706-73.',
        'Vol en bande organisée : les mesures dérogatoires supposent des éléments de gravité suffisants (atteinte grave à la sécurité, à la dignité ou à la vie des personnes), appréciés par l’autorité judiciaire.',
        'Le délai de l’enquête préliminaire s’apprécie personne par personne, à compter du premier acte coercitif contre elle, pas à compter de l’ouverture de l’enquête.',
      ],
    },
    {
      id: 'deces-disparitions',
      titre: 'Décès, blessures graves, disparitions et personnes en fuite',
      essentiel:
        'Cadres spécifiques sans infraction préalable constatée : découvrir la cause de la mort ou la personne disparue, avec les actes de la flagrance pendant 8 jours, sans garde à vue.',
      points: [
        'Mort de cause inconnue ou suspecte (74 CPP) : découverte d’un cadavre, même non dissimulé, mort violente ou non, cause inconnue ou suspecte. L’OPJ, ou l’APJ sous son contrôle, informe immédiatement le procureur, se transporte sans délai sur les lieux et procède aux premières constatations.',
        'Le procureur sur les lieux (74, al. 2 CPP) : il se rend sur place s’il le juge nécessaire et se fait assister de personnes capables d’apprécier la nature des circonstances du décès ; sauf inscription sur l’une des listes prévues à l’article 157 CPP, ces personnes prêtent par écrit serment d’apporter leur concours à la justice.',
        'Sur instructions du procureur, enquête en recherche des causes de la mort : actes des articles 56 à 62 CPP (constatations, perquisitions, saisies, réquisitions, auditions, interdiction de s’éloigner des lieux), autopsie possible (230-28 à 230-31 CPP, praticien formé en médecine légale). Après 8 jours à compter des instructions, poursuite dans les formes de l’enquête préliminaire.',
        'Pas de garde à vue dans le cadre de l’article 74 CPP, et le procureur ne peut pas délivrer de mandat de recherche. Si une infraction apparaît, bascule en flagrance, préliminaire ou information.',
        'Information en recherche des causes de la mort (80-4 CPP) : requise par le seul procureur, elle ne met pas en mouvement l’action publique ; la famille peut se constituer partie civile à titre incident. Juge d’instruction doté des pouvoirs d’instruction, interceptions limitées à 2 mois renouvelables, délégation possible par commission rogatoire.',
        'Mort naturelle : hors police judiciaire, certificat médical et permis d’inhumer, inhumation après 24 h sauf exception. Mort violente sans cause criminelle ou délictuelle (suicide, accident) : procès-verbal de l’OPJ assisté d’un médecin (81 et 82 du code civil), transmis au procureur qui autorise l’inhumation.',
        'Personne grièvement blessée, cause inconnue ou suspecte (74, dernier alinéa CPP) : le même cadre que la recherche des causes de la mort s’applique.',
        'Disparition inquiétante (74-1 CPP) : mineur ou majeur protégé (sauvegarde de justice, tutelle, curatelle) toujours inquiétante, même en cas de fugue habituelle ; majeur si caractère inquiétant ou suspect eu égard aux circonstances, à l’âge ou à l’état de santé. Disparition qui vient d’intervenir ou d’être constatée, sur instructions du procureur.',
        'Actes 56 à 62 CPP aux fins de découvrir la personne (constatations, perquisitions — y compris sans l’accord de l’intéressé —, saisies, réquisitions, auditions), 8 jours puis formes préliminaires ; pas de garde à vue, faute de suspicion de crime ou de délit à ce stade. Information en recherche des causes de la disparition possible (80-4 CPP), qui ne met pas en mouvement l’action publique ; interceptions 2 mois renouvelables. Adresse de la personne retrouvée protégée : accord du majeur, ou du juge des enfants, du juge des tutelles ou du juge d’instruction pour un mineur ou un majeur protégé.',
        'Ne pas informer les autorités de la disparition d’un mineur de 15 ans pour empêcher ou retarder les recherches : 2 ans d’emprisonnement et 30 000 € d’amende (434-4-1 CP). Enlèvement avéré de mineur : le procureur apprécie le déclenchement de l’alerte enlèvement.',
        'Personne en fuite (74-2 CPP) : sur instructions du procureur, actes 56 à 62 CPP pour rechercher notamment la personne sous mandat d’arrêt ou condamnée à une peine privative de liberté sans sursis d’au moins 1 an exécutoire ; interceptions autorisées par le juge des libertés et de la détention pour 2 mois renouvelables, dans la limite de 6 mois en matière correctionnelle.',
      ],
      tableau: {
        colonnes: ['Cadre', 'Déclencheur', 'Actes et limite'],
        lignes: [
          [
            '74 CPP, décès',
            'Cadavre, cause inconnue ou suspecte',
            'Actes 56 à 62 CPP, 8 jours puis préliminaire ; pas de garde à vue',
          ],
          [
            '74, dernier alinéa CPP',
            'Personne grièvement blessée, cause inconnue ou suspecte',
            'Même cadre que la recherche des causes de la mort',
          ],
          [
            '74-1 CPP, disparition',
            'Mineur, majeur protégé, ou majeur en danger',
            'Actes 56 à 62 CPP, 8 jours puis préliminaire ; pas de garde à vue',
          ],
          [
            '80-4 CPP, information',
            'Réquisition du procureur seul',
            'Pouvoirs d’instruction, interceptions 2 mois renouvelables',
          ],
          [
            '74-2 CPP, fuite',
            'Mandat d’arrêt, peine ≥ 1 an à exécuter…',
            'Actes 56 à 62 CPP, interceptions 2 mois renouvelables, 6 mois max. en correctionnel',
          ],
        ],
      },
      pieges: [
        'Ces cadres sont transitoires : dès qu’un crime ou un délit est présumé, on bascule immédiatement dans un cadre de droit commun.',
        'La famille ne peut pas provoquer directement l’information en recherche des causes de la mort ou de la disparition : prérogative exclusive du procureur.',
      ],
    },
    {
      id: 'entraide',
      titre: 'Entraide judiciaire internationale',
      essentiel:
        'Coopération policière et judiciaire par conventions : décision d’enquête européenne pour la preuve dans l’Union européenne, mandat d’arrêt européen pour la remise des personnes, extradition hors ce cadre.',
      points: [
        'Coopération policière : échange de renseignements (Interpol, Europol), recherche de renseignements sur le territoire d’un autre État, conventions bilatérales et multilatérales, accords de Schengen. Traité de Prüm : échanges de données génétiques et dactyloscopiques, patrouilles mixtes, franchissement de frontière en urgence pour écarter un danger.',
        'Eurojust (695-4 à 695-9 CPP) : agence de l’Union européenne qui coordonne enquêtes et poursuites entre États membres, peut demander enquêtes, poursuites, dénonciations et équipes communes d’enquête ; membre national, magistrat, mandat de 5 ans renouvelable une fois. Réseau judiciaire européen : réseau de magistrats facilitant l’exécution des demandes d’entraide, secrétariat à Eurojust.',
        'Entraide sans convention (694 CPP) : transmission indirecte par le ministère de la justice ou la voie diplomatique, directe en cas d’urgence. Demandes étrangères exécutées selon le code de procédure pénale par le procureur, les OPJ/APJ requis, ou le juge d’instruction sur commission rogatoire ; règles de l’État requérant applicables si elles ne réduisent pas les garanties. Clause de sauvegarde : refus si atteinte à l’ordre public ou aux intérêts essentiels de la Nation.',
        'Commissions rogatoires internationales : régies le plus souvent par des conventions internationales, la demande identifie l’autorité émettrice, expose précisément les faits, les qualifications et les textes applicables, précise les termes de la mission et est généralement accompagnée d’une traduction. Les auditions réalisées à l’étranger à la demande des autorités françaises sont exécutées conformément au code de procédure pénale, sauf si une convention internationale y fait obstacle (694-5 CPP).',
        'Audition à distance par vidéoconférence (694-5 CPP) ; surveillance poursuivie à l’étranger autorisée par le procureur (694-6 CPP) ; infiltration d’agents étrangers en France seulement pour les infractions 706-73 et 706-73-1 CPP, accord préalable du ministre de la justice, autorisation du procureur de Paris ou du juge d’instruction, direction par des OPJ français.',
        'Décision d’enquête européenne (694-15 et 694-16 CPP) : dans l’Union européenne, toute demande d’entraide tendant à l’obtention d’éléments de preuve passe par elle, sauf exceptions ; reconnaissance mutuelle, exécution comme une décision nationale, formulaires communs. Pas de décision d’enquête européenne en cas d’équipe commune d’enquête, de gel de biens ou d’observation transfrontalière.',
        'Équipes communes d’enquête (695-2 et 695-3 CPP) : accord du ministre de la justice et consentement des États concernés, dans une procédure judiciaire préexistante ; agents détachés sans pouvoir de coercition en France, auditions sous direction française, procès-verbaux versés à la procédure française. Une garde à vue commencée dans un État ne se continue pas dans un autre : remise uniquement par mandat d’arrêt européen ou extradition.',
        'Mandat d’arrêt européen (695-11 CPP) : décision judiciaire d’un État membre pour arrestation et remise aux fins de poursuites ou d’exécution d’une peine ou d’une mesure de sûreté privative de liberté ; se substitue à l’extradition entre États membres. Seuils : faits punis d’au moins 1 an de privation de liberté, ou peine prononcée d’au moins 4 mois. Pas de contrôle de la double incrimination pour les 32 catégories d’infractions listées (694-32 CPP) ; nationalité française pas un refus systématique ; décision définitive dans les 3 mois au plus après l’arrestation.',
        'Émission du mandat d’arrêt européen (695-13 CPP) : il est émis par le ministère public près la juridiction qui a délivré le titre exécutoire, uniquement sur la base d’un titre préexistant et au moyen du formulaire type.',
        'Exécution en France (695-16 et 695-27 CPP) : présentation au procureur général dans les 48 h, droits de la garde à vue (695-27 CPP) sans audition sur les faits ; chambre de l’instruction saisie, présentation dans les 5 jours ; consentement à la remise : décision dans les 7 jours, consentement irrévocable ; refus : décision motivée dans les 20 jours. Remise dans les 10 jours de la décision définitive, sinon remise en liberté possible. Refus obligatoire notamment si la personne avait moins de 13 ans au moment des faits, amnistie, ou décision définitive pour les mêmes faits avec peine exécutée ou en cours.',
        'Extradition de droit commun (696 CPP et suivants), hors conventions et hors mandat d’arrêt européen : la France n’extrade pas ses nationaux, pas d’extradition politique, double incrimination exigée. Seuils correctionnels : peine encourue d’au moins 2 ans si la personne n’est pas condamnée, peine prononcée d’au moins 2 mois si elle l’est. Présentation au procureur général dans les 48 h ; consentement : comparution sous 5 jours, acte donné sous 7 jours, pas de pourvoi en cassation ; refus : comparution sous 10 jours, avis motivé sous 1 mois. Avis défavorable de la chambre de l’instruction : extradition impossible ; sinon décret du Premier ministre, remise sous 1 mois à compter de la notification, arrestation provisoire en urgence avec libération sous 30 jours sans documents.',
      ],
      tableau: {
        colonnes: ['Instrument', 'Objet', 'Seuils et délais clés'],
        lignes: [
          [
            'Décision d’enquête européenne',
            'Preuve dans l’Union européenne',
            'Reconnaissance mutuelle, formulaires communs',
          ],
          [
            'Équipe commune d’enquête',
            'Enquêtes complexes multi-États',
            'Accord du ministre de la justice, procédure préexistante',
          ],
          [
            'Mandat d’arrêt européen',
            'Remise d’une personne dans l’Union européenne',
            '≥ 1 an encouru ou ≥ 4 mois prononcés ; remise sous 10 jours',
          ],
          [
            'Extradition',
            'Remise hors mandat d’arrêt européen',
            '≥ 2 ans encourus ou ≥ 2 mois prononcés ; pas de nationaux',
          ],
          ['Eurojust', 'Coordination entre États membres', 'Membre national : 5 ans renouvelables une fois'],
        ],
      },
      pieges: [
        'Mandat d’arrêt européen ≠ extradition : entre États membres, il s’y substitue ; la nationalité française ne bloque pas systématiquement la remise, contrairement à l’extradition.',
        'Entrée au domicile pour exécuter un mandat d’arrêt européen ou une extradition : uniquement entre 6 h et 21 h.',
      ],
    },
  ],
  autotest: [
    {
      id: 'pj-01',
      question: 'Dans quel délai la commission rogatoire et les procès-verbaux sont-ils retournés au juge ?',
      reponse:
        'Dans le délai fixé par le juge d’instruction, à défaut dans les 8 jours de la fin des opérations (151, al. 4 CPP).',
      source: 'Art. 151 CPP — Support officiel, cadres et actes de police judiciaire',
    },
    {
      id: 'pj-02',
      question: 'Quels actes l’OPJ sur commission rogatoire ne peut-il jamais accomplir ?',
      reponse:
        'Interroger ou confronter la personne mise en examen, ordonner une expertise, délivrer un mandat. Partie civile et témoin assisté : audition seulement à leur demande.',
      source: 'Art. 152 CPP — Support officiel, cadres et actes de police judiciaire',
    },
    {
      id: 'pj-03',
      question: 'L’usage de stupéfiants relève-t-il de la criminalité organisée ?',
      reponse:
        'Non. Seul le trafic de stupéfiants (222-34 à 222-40 CP) figure au 3° de l’article 706-73 CPP ; l’usage (L. 3421-1 du code de la santé publique) en est hors.',
      source: 'Art. 706-73 CPP — Support officiel, cadres et actes de police judiciaire',
    },
    {
      id: 'pj-04',
      question: 'Plafond de garde à vue en criminalité organisée, en terrorisme, pour une « mule » ?',
      reponse:
        '96 h (706-88 CPP), 144 h en terrorisme sous conditions strictes (706-88-1 CPP), 120 h pour le passeur in corpore (706-88-2 CPP).',
      source: 'Art. 706-88 à 706-88-2 CPP — Support officiel, cadres et actes de police judiciaire',
    },
    {
      id: 'pj-05',
      question: 'Durée maximale du report de l’intervention de l’avocat en garde à vue dérogatoire ?',
      reponse:
        '48 h, portée à 72 h pour le trafic de stupéfiants et le terrorisme (706-73, 3° et 11° CPP) ; procureur jusqu’à la 24e heure, puis juge des libertés et de la détention.',
      source: 'Art. 706-88 CPP — Support officiel, cadres et actes de police judiciaire',
    },
    {
      id: 'pj-06',
      question: 'Plafond de l’enquête préliminaire de droit commun et en criminalité organisée (75-3 CPP) ?',
      reponse:
        '5 ans dans les deux cas : 2 ans + 1 an + prolongation exceptionnelle 1 an renouvelable une fois en droit commun ; 3 ans + 2 ans en criminalité organisée et terrorisme, sans prolongation exceptionnelle.',
      source: 'Art. 75-3 CPP — Support officiel, cadres et actes de police judiciaire',
    },
    {
      id: 'pj-07',
      question: 'Durée d’une infiltration et de sa sortie de réseau protégée ?',
      reponse:
        'Autorisation de 4 mois renouvelable dans les mêmes conditions ; après la fin, poursuite protégée 4 mois au plus, prolongeable une fois de 4 mois sur autorisation expresse du magistrat.',
      source: 'Art. 706-81 à 706-85 CPP — Support officiel, cadres et actes de police judiciaire',
    },
    {
      id: 'pj-08',
      question:
        'Durée des interceptions en enquête de criminalité organisée, et des techniques spéciales en information ?',
      reponse:
        'Enquête : 1 mois renouvelable une fois (706-95 et 706-95-16 CPP). Information : 4 mois renouvelables, durée totale maximale 2 ans.',
      source: 'Art. 706-95 et 706-95-16 CPP — Support officiel, cadres et actes de police judiciaire',
    },
    {
      id: 'pj-09',
      question: 'Découverte d’un cadavre de cause suspecte : quels actes, combien de temps, garde à vue possible ?',
      reponse:
        'Actes des articles 56 à 62 CPP sur instructions du procureur pendant 8 jours, puis formes de l’enquête préliminaire ; pas de garde à vue dans le cadre de l’article 74 CPP.',
      source: 'Art. 74 CPP — Support officiel, cadres et actes de police judiciaire',
    },
    {
      id: 'pj-10',
      question: 'Quelles disparitions sont obligatoirement inquiétantes (74-1 CPP) ?',
      reponse:
        'Toute disparition de mineur et toute disparition de majeur protégé (sauvegarde de justice, tutelle, curatelle), même en cas de fugue habituelle.',
      source: 'Art. 74-1 CPP — Support officiel, cadres et actes de police judiciaire',
    },
    {
      id: 'pj-11',
      question: 'Seuils et délai de remise du mandat d’arrêt européen ?',
      reponse:
        'Faits punis d’au moins 1 an de privation de liberté ou peine prononcée d’au moins 4 mois ; remise dans les 10 jours de la décision définitive.',
      source: 'Art. 695-11 et 695-37 CPP — Support officiel, cadres et actes de police judiciaire',
    },
    {
      id: 'pj-12',
      question: 'Seuils correctionnels de l’extradition et personnes non extradables ?',
      reponse:
        'Peine encourue d’au moins 2 ans (non condamné) ou peine prononcée d’au moins 2 mois (condamné) ; la France n’extrade pas ses nationaux, ni pour des motifs politiques.',
      source: 'Art. 696 CPP et suivants — Support officiel, cadres et actes de police judiciaire',
    },
  ],
  limites: [
    'Les listes des articles 706-73 (21 rubriques) et 706-73-1 (15 rubriques) CPP sont résumées par familles d’infractions ; le rattachement exact d’une qualification se vérifie dans le texte de la liste.',
    'Les actes de chaque cadre (auditions, perquisitions, réquisitions, géolocalisation, interceptions) sont résumés à leurs règles et durées essentielles ; les formalités détaillées restent dans le cours et le code de procédure pénale.',
  ],
};
