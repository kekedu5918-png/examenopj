/** ARCHIVÉ — NON AFFICHÉ : partie du jeu `FICHES` sans aucun consommateur dans le site. Voir l'en-tête d'archive de `./fondamentaux-fiches.ts`. Ne pas corriger comme un contenu visible. Les corrections sourcées du 2026-12-28 contenues ici (chambre de l'instruction, JAP, 7 synthèses) sont conservées comme référence historique ; leur contenu utile a été porté dans les surfaces visibles (lot « fondamentaux — option B »). */
import type { Fiche } from './fondamentaux-types';

/** Fiches complémentaires : procédures sensibles, sanctions, acteurs clés, thèmes transverses. */
export const FONDAMENTAUX_PART3: Fiche[] = [
  {
    id: 'saisies-scelles',
    categorie: 'procedure',
    titre: 'Saisies probatoires et scellés',
    accroche:
      'Formaliser la chaîne de possession et l’état des pièces : chaque mouvement doit être traçable jusqu’au débat contradictoire.',
    source: 'Art. 56, 97, 706-159 et D. 15-5-1-1 C.P.P.',
    lienModule: '/fondamentaux',
    lienQuiz: '/quiz?mode=module&f=f11',
    regles: [
      {
        label: 'Objet des saisies',
        detail:
          'Sont saisis les biens et supports (numériques ou physiques) susceptibles d’attester les faits ou l’identité des personnes, dans le respect du principe de proportionnalité.',
        article: 'Art. 56 C.P.P.',
      },
      {
        label: 'Scellé et inventaire',
        detail:
          'Chaque unité scellée doit porter une mention lisible (affaire, date, agent, lieu). Un inventaire contradictoire ou la remise d’une copie au propriétaire évite les contestations ultérieures.',
        article: 'D. 15-5-1-1 C.P.P.',
        alerte: true,
      },
      {
        label: 'Données informatiques',
        detail:
          'Privilégier image « bit à bit », hashing et consignation d’horodatage. Ne pas « explorer » un support hors périmètre du procès-verbal ou de la réquisition.',
        article: 'Art. 706-159 et suivants C.P.P.',
      },
      {
        label: 'Piège classique',
        detail:
          'Mélanger objets saisis pour plusieurs qualités juridiques sans arborescence claire : risque d’exclusion probatoire ou de nullité pour défaut de description.',
        alerte: true,
      },
    ],
  },
  {
    id: 'interpellation',
    categorie: 'procedure',
    titre: 'Interpellation et contrôles corporels',
    accroche:
      'Contrôle / interpellation ≠ audition : ce sont des actes coercitifs encadrés qui conditionnent toute la suite procédurale.',
    source: 'Art. 78-4 et 803-1 C.P.P.',
    lienModule: '/fondamentaux',
    lienQuiz: '/quiz?mode=module&f=f11',
    regles: [
      {
        label: 'Palpation de sûreté',
        detail:
          'Elle est autorisée lorsque la personne est détenue ou lorsque la sécurité des enquêteurs l’impose ; elle reste externe et proportionnée au risque.',
        article: 'Art. 803-1 C.P.P.',
      },
      {
        label: 'Menottage',
        detail:
          'Mesure d’empêchement temporaire, distincte de la garde à vue. Doit être motivée (violence, fuite, danger pour autrui) et levée dès la disparition du motif ; proportionnalité et compte rendu au parquet si la personne est déférée.',
        alerte: true,
      },
      {
        label: 'Visite à corps',
        detail:
          'Acte intrusif : nécessite un cadre légal clair (garde à vue, interpellation encadrée, personne déjà privée de liberté) et des observateurs lorsque le texte l’exige.',
        article: 'Art. 78-4 C.P.P.',
      },
    ],
  },
  {
    id: 'victimes-droits',
    categorie: 'procedure',
    titre: 'Victimes : droits procéduraux et protections',
    accroche:
      'La victime est une partie : ses droits conditionnent le calendrier d’audition, les mesures de protection et la communication avec le parquet.',
    source: 'Art. 11-1, 11-6, 12, 706-30 et suivants C.P.P.',
    lienModule: '/fondamentaux',
    lienQuiz: '/quiz?mode=module&f=f11',
    regles: [
      {
        label: 'Information et accompagnement',
        detail:
          'Droit à information sur les droits (plainte, aide juridictionnelle, association), possibilité d’être assistée lors des actes clés et de consulter le dossier selon les phases.',
        article: 'Art. 11-1 C.P.P.',
      },
      {
        label: 'Mineurs victimes',
        detail:
          'Mesures d’audition spécialisées (personnes qualifiées, lieux adaptés, enregistrement audiovisuel lorsque la loi l’impose) pour limiter la revictimisation.',
        article: 'Art. 706-53 et suivants C.P.P.',
        alerte: true,
      },
      {
        label: 'Ordonnances de protection',
        detail:
          'Dans certains domaines (violences intrafamiliales ou conjointes), la juridiction peut ordonner l’éloignement et des mesures provisoires ; l’OPJ en assure le contrôle opérationnel.',
        article: 'Art. 12 C.P.P. & loi n° 2010-769 du 10 juillet 2010',
      },
    ],
  },
  {
    id: 'commission-rogatoire',
    categorie: 'procedure',
    titre: 'Commission rogatoire et délégation technique',
    accroche:
      'Le juge d’instruction ne peut pas tout faire lui-même : la commission rogatoire délègue des actes d’information précis à un juge ou à un OPJ, qui agit alors dans les limites de la délégation.',
    source: 'Art. 81, 151 à 155 C.P.P.',
    lienModule: '/fondamentaux',
    lienQuiz: '/quiz?mode=module&f=f11',
    regles: [
      {
        label: 'Qui délègue, qui exécute',
        detail:
          'Toute juridiction d’instruction ou de jugement peut délivrer une commission rogatoire ; dans la pratique, elle émane du juge d’instruction, dans l’impossibilité de procéder lui-même à tous les actes. Seuls un juge ou un OPJ peuvent la recevoir ; APJ et assistants d’enquête ne font que seconder l’OPJ. L’OPJ agit dans son ressort ; l’extension à tout le territoire national suppose d’informer le juge, avec mention au procès-verbal.',
        article: 'Art. 81 al. 4, 151 al. 1 et 18 C.P.P.',
      },
      {
        label: 'Formalisme',
        detail:
          'Écrite, elle indique la nature de l’infraction, objet des poursuites ; elle est datée, signée par le magistrat qui la délivre et revêtue de son sceau. Elle peut être générale quant aux actes (jamais quant aux infractions) ou spéciale, délivrée contre une personne dénommée ou contre X.',
        article: 'Art. 151 al. 2 C.P.P.',
      },
      {
        label: 'Pouvoirs délégués',
        detail:
          'Dans les limites de la commission rogatoire, le délégué exerce tous les pouvoirs du juge d’instruction — sauf ses pouvoirs juridictionnels. Les actes accomplis doivent se rattacher directement à la répression de l’infraction visée aux poursuites.',
        article: 'Art. 152 al. 1 et 151 al. 3 C.P.P.',
      },
      {
        label: 'Limites impératives',
        detail:
          'Interdits : interroger ou confronter une personne mise en examen ; entendre les parties civiles ou les témoins assistés sans leur demande ; ordonner une expertise ou délivrer un mandat. Tout excès est une voie directe vers la nullité.',
        article: 'Art. 152 al. 2 C.P.P.',
        alerte: true,
      },
      {
        label: 'Retour au juge',
        detail:
          'La commission rogatoire et les procès-verbaux d’exécution sont retournés dans le délai fixé par le juge d’instruction ; à défaut, ils lui sont transmis dans les huit jours de la fin des opérations.',
        article: 'Art. 151 al. 4 C.P.P.',
      },
    ],
  },
  {
    id: 'extension-competence',
    categorie: 'procedure',
    titre: 'Extension et coordination des enquêtes',
    accroche:
      'Les faits mobiles ou interdépartementaux imposent des mécanismes d’extension pour éviter les investigations hors cadre.',
    source: 'Art. 75-1 et R. 15-33-1 C.P.P.',
    lienModule: '/fondamentaux',
    lienQuiz: '/quiz?mode=module&f=f11',
    regles: [
      {
        label: 'Extension du lieu d’enquête',
        detail:
          'Le procureur général ou le procureur de la République peut rattacher plusieurs procédures ou étendre les investigations lorsque les faits se révèlent connexes.',
        article: 'Art. 75-1 C.P.P.',
      },
      {
        label: 'Effets sur les actes',
        detail:
          'Chaque acte doit mentionner le dossier d’origine et, le cas échéant, l’extension validée : absence de mention = risque d’irrégularité substantielle.',
        alerte: true,
      },
      {
        label: 'Coordination inter-services',
        detail:
          'En pratique : partage des scellés numériques, PV synchronisés et référence à une ordonnance unique ou à des magistrats coordonnateurs.',
      },
    ],
  },
  {
    id: 'criminalite-organisee',
    categorie: 'procedure',
    titre: 'Criminalité organisée : mesures spécifiques',
    accroche:
      'Les infractions structurées permettent des outils d’enquête renforcés (durées allongées, infiltrations encadrées, perquisitions dérogatoires).',
    source: 'Livre IV bis C.P.P. (dispositions d’application spéciales)',
    lienModule: '/fondamentaux',
    lienQuiz: '/quiz?mode=module&f=f11',
    regles: [
      {
        label: 'Garde à vue (706-73 vs 706-73-1 / 706-74)',
        detail:
          'Pour les seules infractions visées à l’art. 706-73 C.P.P. (hors cas d’exclusion, ex. certains délits douaniers au 21°), l’art. 706-88 autorise, au-delà des 48 h de droit commun, soit deux prolongations supplémentaires de 24 h (96 h au total), soit une seule de 48 h lorsque la durée prévisible des investigations le commande. Pour les infractions des art. 706-73-1 et 706-74, la GAV reste celle du droit commun.',
        article: 'Art. 706-73, 706-88 C.P.P.',
        alerte: true,
      },
      {
        label: 'Perquisitions et nuit',
        detail:
          'Lorsque le texte l’autorise, le juge peut valider des opérations hors plage classique ; le procès-verbal doit reproduire la motivation écrite.',
        article: 'Art. 706-90 C.P.P.',
      },
      {
        label: 'Techniques d’investigation ciblées',
        detail:
          'Gels probatoires, infiltrations, captation de données : nécessitent un document de contrôle judiciaire nominatif et un décompte des prolongations.',
        article: 'Art. 706-82 et suivants C.P.P.',
      },
    ],
    tableau: {
      colonnes: ['Mesure', 'Contrôle judiciaire', 'Conséquence si défaut'],
      lignes: [
        ['Durée renforcée GAV', 'JLD / PR selon cas', 'Nullité / perte de preuves'],
        ['Perquisition nocturne', 'Motivation écrite JLD', 'Exclusion du procès-verbal'],
        ['Agent infiltré', 'Ordre signé + bilan', 'Atteinte à la sécurité du procès'],
      ],
    },
  },
  {
    id: 'sanction-penale',
    categorie: 'droit-penal',
    titre: 'Sanction pénale : peines, quantum et caractère',
    accroche:
      'Qualifier une infraction, c’est déjà esquisser la fourchette : les peines principales, complémentaires et le régime temporel commandent l’articulation parquet / juridiction.',
    source: 'Art. 131-1 à 131-11, 132-1 à 132-57 C.P.',
    lienModule: '/fondamentaux',
    lienQuiz: '/quiz?mode=module&f=f10',
    regles: [
      {
        label: 'Peines pénales principales',
        detail:
          'Emprisonnement, amende, peines alternatives (travail d’intérêt général, jours-amende, etc.) — la cour ou le tribunal choisit dans la fourchette légale après examen des circonstances.',
        article: 'Art. 131-1 C.P.',
      },
      {
        label: 'Peines complémentaires',
        detail:
          'Peuvent frapper les droits civiques, professionnels ou familiaux (interdictions), selon liste limitative et proportionnalité.',
        article: 'Art. 131-10 C.P.',
      },
      {
        label: 'Sursis et mesures d’exécution',
        detail:
          'Certaines peines peuvent être assorties d’un sursis, de mesures probatoires ou d’un suivi post-sentenciel : à relier avec le SPIP et le procureur.',
        article: 'Art. 132-33 et suivants C.P.',
        alerte: true,
      },
    ],
    tableau: {
      colonnes: ['Niveau', 'But', 'Exemple'],
      lignes: [
        ['Répressif', 'Sanctionner', 'Emprisonnement fermé'],
        ['Préventif', 'Éloigner le risque', 'Interdiction de territoire'],
        ['Réinsertif', 'Stabiliser la personne', 'Obligation de soins'],
      ],
    },
  },
  {
    id: 'juge-instruction',
    categorie: 'acteurs',
    titre: 'Juge d’instruction : mission et réserves',
    accroche:
      'Le juge d’instruction pilote l’information judiciaire ; l’OPJ agit sous sa direction lorsqu’une information est ouverte.',
    source: 'Art. 80, 81, 116 et suivants C.P.P.',
    lienModule: '/fondamentaux',
    lienQuiz: '/quiz?mode=module&f=f12',
    regles: [
      {
        label: 'Fonction cognitive',
        detail:
          'Le juge recherche charges et décharges. Il fixe les diligences, peut ordonner expertises, écoutes ou placardage de pièces selon la gravité.',
        article: 'Art. 81 C.P.P.',
      },
      {
        label: 'Statut des actes',
        detail:
          'Les actes accomplis hors saisine ou contre ordre express sont nuls ou sources de grief : signaler immédiatement toute difficulté plutôt que corriger de manière opérationnelle « off record ».',
        alerte: true,
      },
      {
        label: 'Contrôle des gardes à vue en lien avec l’instruction',
        detail:
          'Les prolongations liées à l’information ou les présentations devant le juge doivent être mentionnées dans la chaîne GAV.',
        article: 'Art. 116-2 C.P.P.',
      },
    ],
  },
  {
    id: 'juge-libertes-detention',
    categorie: 'acteurs',
    titre: 'Juge des libertés et de la détention (JLD)',
    accroche:
      'Créé par la loi du 15 juin 2000, le JLD est le juge des atteintes graves à la liberté : détention provisoire, perquisitions sans assentiment, prolongations dérogatoires de garde à vue.',
    source: 'Art. 137-1 et suivants C.P.P.',
    lienModule: '/fondamentaux',
    lienQuiz: '/quiz?mode=module&f=f12',
    regles: [
      {
        label: 'Statut',
        detail:
          'Magistrat du siège exerçant une fonction spécialisée : il est nommé par décret en Conseil d’État après avis conforme du Conseil supérieur de la magistrature. En cas d’empêchement, il est suppléé par un magistrat du siège désigné par le président du tribunal judiciaire.',
        article: 'Art. 137-1 et 137-1-1 C.P.P.',
      },
      {
        label: 'Détention provisoire et contrôle judiciaire',
        detail:
          'Il statue sur le placement en détention provisoire, ses prolongations et les demandes de mise en liberté. Saisi, il peut aussi ordonner un contrôle judiciaire, le révoquer en prononçant un placement en détention, ou ordonner une assignation à résidence avec surveillance électronique.',
        article: 'Art. 137-1 à 137-3, 138 et 142-5 C.P.P.',
      },
      {
        label: 'Autorisations en enquête',
        detail:
          'Sur requête du procureur de la République : perquisition sans assentiment en enquête préliminaire (décision écrite et motivée, crime ou délit puni d’au moins 3 ans d’emprisonnement), perquisitions de nuit en criminalité organisée, interceptions de correspondances, techniques spéciales d’enquête et saisies de patrimoine.',
        article: 'Art. 76, 706-89, 706-95 et 706-148 C.P.P.',
      },
      {
        label: 'Garde à vue dérogatoire',
        detail:
          'Pour les infractions de l’art. 706-73, il autorise les prolongations supplémentaires de garde à vue (jusqu’à 96 heures, ou une prolongation unique de 48 heures ; prolongation exceptionnelle en matière terroriste) ainsi que le report de l’intervention de l’avocat au-delà de la douzième heure.',
        article: 'Art. 706-88, 706-88-1 et 63-4-2 C.P.P.',
        alerte: true,
      },
      {
        label: 'Dans l’attente du jugement',
        detail:
          'En comparution immédiate ou différée ne pouvant être jugée le jour même, en CRPC ou sur convocation par procès-verbal, c’est lui qui statue en chambre du conseil sur le contrôle judiciaire, l’assignation à résidence avec surveillance électronique ou la détention provisoire.',
        article: 'Art. 394, 396 et 495-11 C.P.P.',
      },
    ],
  },
  {
    id: 'chambre-instruction',
    categorie: 'juridictions',
    titre: 'Chambre de l’instruction',
    accroche:
      'Juridiction d’instruction du second degré : elle contrôle la régularité de l’information, juge les appels des ordonnances et peut annuler les actes — ce que le juge d’instruction ne peut jamais faire lui-même.',
    source: 'Art. 170, 173, 185-186, 191 à 221-3 C.P.P.',
    lienModule: '/fondamentaux',
    lienQuiz: '/quiz?mode=module&f=f13',
    regles: [
      {
        label: 'Composition',
        detail:
          'Il y a au moins une chambre de l’instruction par cour d’appel : un président et deux conseillers, les fonctions du ministère public étant assurées par le procureur général. Ses arrêts ne sont susceptibles que de cassation.',
        article: 'Art. 191 C.P.P.',
      },
      {
        label: 'Appels des ordonnances',
        detail:
          'Elle connaît, par voie de requête directe ou d’appel, des ordonnances du juge d’instruction et du juge des libertés et de la détention. Elle peut confirmer, infirmer ou annuler l’acte litigieux.',
        article: 'Art. 185 et 186 C.P.P.',
      },
      {
        label: 'Sort des nullités',
        detail:
          'Saisie par requête au cours de l’instruction, elle doit examiner la régularité de la procédure soumise : elle annule les actes entachés et, s’il y échet, tout ou partie de la procédure ultérieure. Elle seule peut annuler ; le juge d’instruction ne peut pas annuler l’un de ses propres actes.',
        article: 'Art. 170, 173 et 206 C.P.P.',
        alerte: true,
      },
      {
        label: 'Détention provisoire et contrôle judiciaire',
        detail:
          'Elle connaît du contentieux de la détention provisoire et du contrôle judiciaire. En cas de détention provisoire datant de 3 mois, une audience publique de contrôle de l’ensemble de la procédure peut intervenir devant elle (mise en liberté, nullité d’actes, évocation, co-saisine…).',
        article: 'Art. 221-3 C.P.P.',
      },
      {
        label: 'Révision et évocation',
        detail:
          'Le pouvoir de révision s’exerce lorsque le juge d’instruction n’est plus en charge de l’affaire : la chambre refait l’instruction, essentiellement par un supplément d’information. Le droit d’évocation s’applique, lui, pendant que l’information est encore en cours : elle dessaisit le juge, en totalité ou partiellement. Si elle n’évoque pas, elle peut laisser le juge initial poursuivre ou confier l’affaire à un autre juge d’instruction — sans pouvoir lui donner de directives.',
        article: 'Art. 205 et 207 C.P.P.',
      },
    ],
  },
  {
    id: 'juridiction-application-peines',
    categorie: 'juridictions',
    titre: 'Juridiction et service d’application des peines',
    accroche:
      'Après le jugement, la peine s’exécute sous le contrôle des juridictions de l’application des peines : juge et tribunal de l’application des peines au premier degré, chambre de l’application des peines en appel.',
    source: 'Art. 712-1 à 712-20 C.P.P.',
    lienModule: '/fondamentaux',
    lienQuiz: '/quiz?mode=module&f=f13',
    regles: [
      {
        label: 'Le juge de l’application des peines (JAP)',
        detail:
          'Magistrat du siège désigné dans chaque tribunal judiciaire, il fixe les principales modalités d’exécution des peines privatives de liberté ou de certaines peines restrictives de liberté. Ses mesures sont accordées, modifiées, ajournées, refusées, retirées ou révoquées par ordonnance ou jugement motivé, d’office, à la demande du condamné ou sur réquisitions du procureur.',
        article: 'Art. 712-2 C.P.P.',
      },
      {
        label: 'Des jugements après débat contradictoire',
        detail:
          'Depuis la juridictionnalisation engagée par la loi du 15 juin 2000, les grandes mesures de milieu fermé — placement à l’extérieur, semi-liberté, suspension ou fractionnement des peines, détention à domicile sous surveillance électronique, libération conditionnelle — sont prononcées par jugement, après avis de l’administration pénitentiaire et débat contradictoire en chambre du conseil : réquisitions du ministère public, observations du condamné et de son avocat.',
        article: 'Art. 712-6 C.P.P.',
        alerte: true,
      },
      {
        label: 'Ordonnances et milieu ouvert',
        detail:
          'Le JAP statue par ordonnances sur les réductions de peine, les autorisations de sortie sous escorte et les permissions de sortir, après avis de la commission de l’application des peines. En milieu ouvert, il détermine les conditions d’exécution du suivi socio-judiciaire, de l’interdiction de séjour, du travail d’intérêt général ou du sursis probatoire. Le service pénitentiaire d’insertion et de probation (SPIP) assure le suivi des personnes et vérifie la faisabilité des mesures.',
        article: 'Art. 712-4 et 712-6 C.P.P.',
      },
      {
        label: 'Le tribunal de l’application des peines',
        detail:
          'Juridiction du premier degré établie dans le ressort de chaque cour d’appel, composée d’un président et de deux assesseurs désignés parmi les juges de l’application des peines. Il connaît du relèvement de la période de sûreté, de la libération conditionnelle des condamnés à une peine supérieure à 10 ans et des suspensions de peine ne relevant pas du JAP, par jugement motivé rendu après débat contradictoire.',
        article: 'Art. 712-3 et 712-7 C.P.P.',
      },
      {
        label: 'Pouvoirs et voies de recours',
        detail:
          'JAP et tribunal peuvent faire procéder, sur tout le territoire national, à examens, auditions, expertises, enquêtes et réquisitions ; le JAP délivre mandats d’amener ou d’arrêt contre le condamné qui ne respecte pas ses obligations et peut ordonner son incarcération provisoire. Appel des décisions du tribunal dans les 10 jours devant la chambre de l’application des peines ; pourvoi en cassation contre ses arrêts dans les 5 jours.',
        article: 'Art. 712-11 à 712-20 C.P.P.',
      },
    ],
  },
  {
    id: 'enquete-deces-74',
    categorie: 'special',
    titre: 'Enquêtes sur mort suspecte (art. 74 C.P.P.)',
    accroche:
      'Cadre autonome : l’enquête n’est pas conditionnée par la constatation préalable d’une infraction — elle sert à déterminer s’il y en a une. Le procureur de la République la pilote de bout en bout.',
    source: 'Art. 74 et 80-4 C.P.P.',
    lienModule: '/fondamentaux',
    lienQuiz: '/quiz?mode=module&f=f11',
    regles: [
      {
        label: 'Conditions d’ouverture',
        detail:
          'Deux conditions cumulatives : la découverte d’un cadavre — même non dissimulé — et une cause de mort inconnue ou suspecte. Le même cadre s’applique à la découverte d’une personne grièvement blessée lorsque la cause de ses blessures est inconnue ou suspecte.',
        article: 'Art. 74 C.P.P.',
      },
      {
        label: 'Premiers actes',
        detail:
          'L’OPJ avisé, ou l’APJ sous son contrôle, informe immédiatement le procureur de la République, se transporte sans délai sur les lieux et procède aux premières constatations. Le procureur se rend sur place s’il le juge nécessaire et se fait assister de personnes capables d’apprécier la nature des circonstances du décès ; sauf inscription sur l’une des listes prévues à l’article 157, ces personnes prêtent par écrit serment d’apporter leur concours à la justice.',
        article: 'Art. 74 al. 1 et 2 C.P.P.',
      },
      {
        label: 'L’enquête aux fins de recherche des causes de la mort',
        detail:
          'Sur instructions du procureur, il peut être procédé aux actes prévus par les articles 56 à 62 (perquisitions, saisies, réquisitions, auditions), et une autopsie peut être ordonnée dans ce cadre. À l’issue d’un délai de huit jours à compter des instructions du procureur, les investigations peuvent se poursuivre dans les formes de l’enquête préliminaire.',
        article: 'Art. 74 al. 4 et 230-28 C.P.P.',
      },
      {
        label: 'L’information pour recherche des causes de la mort',
        detail:
          'Le procureur peut aussi requérir une information : exorbitante du droit commun, elle a pour seul but la recherche des causes de la mort et ne met pas en mouvement l’action publique. Les membres de la famille ou les proches ne peuvent s’y constituer partie civile qu’à titre incident.',
        article: 'Art. 80-4 C.P.P.',
        alerte: true,
      },
    ],
  },
  {
    id: 'disparitions-inquietantes',
    categorie: 'special',
    titre: 'Disparitions inquiétantes et plans d’urgence',
    accroche:
      'Cadre spécifique et transitoire : pas d’infraction constatée au départ, mais une disparition flagrante et inquiétante qui ouvre des pouvoirs d’enquête renforcés, sous l’autorité du procureur de la République.',
    source: 'Art. 74-1 et 80-4 C.P.P.',
    lienModule: '/fondamentaux',
    lienQuiz: '/quiz?mode=module&f=f11',
    regles: [
      {
        label: 'Conditions d’ouverture',
        detail:
          'La disparition vient d’intervenir ou d’être constatée. Elle est obligatoirement inquiétante lorsqu’elle concerne un mineur ou un majeur protégé — même en cas de fugue habituelle. Pour un majeur, elle doit présenter un caractère inquiétant ou suspect eu égard aux circonstances, à son âge ou à son état de santé.',
        article: 'Art. 74-1 C.P.P.',
      },
      {
        label: 'Pouvoirs sur instructions du procureur',
        detail:
          'Sur instructions du procureur de la République, les OPJ — ou les APJ sous leur contrôle — peuvent procéder aux actes prévus par les articles 56 à 62 : perquisitions, y compris sans l’accord de l’intéressé, saisies, réquisitions et auditions. En revanche, aucune garde à vue n’est possible dans ce cadre : il n’existe pas encore de suspicion de crime ou de délit.',
        article: 'Art. 74-1 al. 1 C.P.P.',
        alerte: true,
      },
      {
        label: 'Suites à huit jours',
        detail:
          'À l’issue d’un délai de huit jours à compter des instructions du procureur, les investigations peuvent se poursuivre dans les formes de l’enquête préliminaire. Le procureur peut également requérir l’ouverture d’une information pour recherche des causes de la disparition, qui ne met pas en mouvement l’action publique.',
        article: 'Art. 74-1 et 80-4 C.P.P.',
      },
      {
        label: 'Bascule et alerte enlèvement',
        detail:
          'Si des éléments laissent présumer que la disparition résulte d’un crime ou d’un délit, le cadre judiciaire de droit commun s’applique immédiatement (flagrance, enquête préliminaire ou information). En cas d’enlèvement avéré d’un mineur, le procureur de la République apprécie l’opportunité de déclencher le plan « Alerte enlèvement ».',
      },
    ],
  },
  {
    id: 'entraide-internationale',
    categorie: 'special',
    titre: 'Entraide pénale et instruments européens',
    accroche:
      'Reconnaissance mutuelle et coopération : commissions rogatoires internationales, mandat d’arrêt européen et Eurojust permettent d’agir vite entre États — à condition de respecter les formes propres à chaque canal.',
    source: 'Art. 694 et suivants, 695-4 et suivants, 695-11 et suivants C.P.P.',
    lienModule: '/fondamentaux',
    lienQuiz: '/quiz?mode=module&f=f11',
    regles: [
      {
        label: 'Commissions rogatoires internationales',
        detail:
          'Adressées à l’étranger ou reçues de l’étranger pour exécution, elles sont le plus souvent régies par des conventions internationales : la demande identifie l’autorité émettrice, expose précisément les faits, les qualifications et les textes applicables, précise les termes de la mission, et est généralement accompagnée d’une traduction. Les auditions réalisées à l’étranger à la demande des autorités françaises sont exécutées conformément au code de procédure pénale, sauf si une convention internationale y fait obstacle.',
        article: 'Art. 694-5 C.P.P.',
      },
      {
        label: 'Mandat d’arrêt européen : définition et seuils',
        detail:
          'Décision judiciaire émise par un État membre de l’Union européenne en vue de l’arrestation et de la remise, par un autre État membre, d’une personne recherchée pour l’exercice de poursuites pénales ou pour l’exécution d’une peine ou d’une mesure de sûreté privative de liberté. Seuils : faits punis d’une peine privative de liberté d’au moins 1 an, ou peine prononcée d’au moins 4 mois. Pour les 32 catégories d’infractions listées, la double incrimination n’est pas vérifiée.',
        article: 'Art. 695-11 et 694-32 C.P.P.',
      },
      {
        label: 'Émission et exécution en France',
        detail:
          'Le mandat est émis par le ministère public près la juridiction qui a délivré le titre exécutoire, uniquement sur la base d’un titre préexistant et au moyen du formulaire type. La personne arrêtée en France est conduite devant le procureur général dans les 48 heures et bénéficie des droits reconnus aux personnes gardées à vue ; la chambre de l’instruction statue sur la remise (7 jours si la personne consent, 20 jours sinon), laquelle intervient dans les 10 jours de la décision définitive.',
        article: 'Art. 695-13, 695-16 et 695-27 C.P.P.',
        alerte: true,
      },
      {
        label: 'Eurojust et traité de Prüm',
        detail:
          'L’agence Eurojust promeut la coordination et la coopération entre les autorités des États membres dans les enquêtes et poursuites de son champ ; son membre national, magistrat, reçoit et transmet les demandes de coopération et en facilite l’exécution. Le traité de Prüm approfondit la coopération transfrontalière — échanges de données génétiques et dactyloscopiques — notamment contre le terrorisme et la criminalité organisée.',
        article: 'Art. 695-4 à 695-9 C.P.P.',
      },
    ],
  },
  {
    id: 'tentative-penale',
    categorie: 'droit-penal',
    titre: 'La tentative en droit pénal',
    accroche:
      'La tentative pénalise déjà l’élément matériel inachevé dès lors que la loi l’annonce pour le crime (toujours) ou le délit (sur incrimination spécifique).',
    source: 'Art. 121-5, 121-4 C.P.',
    lienModule: '/fondamentaux',
    lienQuiz: '/quiz?mode=module&f=f09',
    regles: [
      {
        label: 'Tentative volontaire',
        detail:
          'Il faut un début d’exécution manifesté par un acte extérieur non neutre ; la simple intention ou la préparation pure demeurent hors champ sauf infraction autonome.',
        article: 'Art. 121-5 C.P.',
        alerte: true,
      },
      {
        label: 'Tentative impossible',
        detail:
          'Reste punissable lorsque les moyens employés auraient pu aboutir sans l’obstacle inconnu (objet absent, victime inexistante selon théorie retenue).',
        article: 'Art. 121-5 al. 2 C.P.',
      },
      {
        label: 'Contraventions',
        detail:
          'Pas de tentative punissable : inscrire systématiquement cette limite dans les sujets mêlant qualification mineure / infraction principale.',
        alerte: true,
      },
    ],
  },
];
