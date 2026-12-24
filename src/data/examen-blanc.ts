import { EXAMEN_BLANC_JEU2_SUJETS } from '@/data/examen-blanc-jeu2';
import type {
  ExamenBlancCorrection,
  ExamenBlancSujet,
  ExamenBlancSujetPublic,
} from '@/data/examen-blanc-types';
import { GRILLE_CONTROLE_METHODE_ORAL } from '@/data/methodo/grille-controle-methode-oral';

import 'server-only';

export type {
  ExamenBlancCorrection,
  ExamenBlancSujet,
  ExamenBlancSujetPublic,
  JuryQuestion,
} from '@/data/examen-blanc-types';

/**
 * Examen blanc — deux jeux complets de trois épreuves (formats et
 * coefficients des épreuves : écrit 1, 3 h, coefficient 2 ; écrit 2, 4 h,
 * coefficient 3 ; oral, préparation 40 min et entretien 20 min,
 * coefficient 1). Sujets fictifs d'entraînement, rédigés à partir des
 * matières des cours de formation, sans republication ni code interne
 * visible. Module serveur uniquement : le sujet peut être transmis en
 * props à un candidat Premium, mais la grille, le corrigé, l'auto-
 * évaluation et les attendus du jury ne sont servis qu'après soumission
 * de la copie (voir `toPublicSujet` et l'API Premium examen-blanc).
 */

export const EXAMEN_BLANC_JEUX = [
  {
    id: 'jeu-1' as const,
    label: 'Jeu 1',
    description: 'Violences et vol, procédure en flagrance, compte rendu au magistrat.',
  },
  {
    id: 'jeu-2' as const,
    label: 'Jeu 2',
    description: 'Escroquerie et abus de confiance, enquête préliminaire, jury sur le témoin devenu suspect.',
  },
];

const EXAMEN_BLANC_JEU1_SUJETS: ExamenBlancSujet[] = [
  {
    id: 'ecrit-1',
    jeu: 'jeu-1',
    epreuve: 'Écrit 1 — Droit pénal général et spécial (3 h, coefficient 2)',
    titre: 'Cas pratique fictif d’entraînement — Une soirée qui dérape : violences, vol, dégradation et légitime défense discutée',
    dureeMinutes: 180,
    coefficient: 2,
    consignes: [
      'Sujet d’entraînement fictif, créé pour la préparation : ce n’est ni un sujet officiel ni une annale.',
      'Durée : 3 heures. Coefficient 2. Environ 20 minutes de lecture et de plan, le reste en rédaction.',
      'Pour chaque fait, qualifiez pénalement dans l’ordre de la démonstration : élément matériel, élément moral, élément légal (phrase PRQC : prévu, réprimé, qualification, classification), puis discussion (circonstances aggravantes, causes d’irresponsabilité ou de justification, tentative, complicité, concours). Ouvrez la copie par « Dans le thème proposé, il est possible de relever les faits suivants : » et la liste numérotée des infractions.',
      'Aucun quantum de peine sans certitude : une qualification juste et motivée vaut mieux qu’une peine récitée de travers.',
      'Copie structurée : introduction courte, une partie par fait, conclusion sur l’ensemble des responsabilités. Écriture lisible, articles cités à chaque qualification.',
    ],
    sujet: [
      {
        titre: 'Les faits (sujet fictif d’entraînement)',
        paragraphes: [
          'Le samedi soir, vers 23 h, Nadia R., 26 ans, sort d’un bar de quartier en compagnie de son ami Sofiane B., 24 ans. Tous deux ont beaucoup bu ; Nadia est en état d’ivresse manifeste, elle titube et parle fort. Sur le parking attenant, elle aperçoit, à travers la vitre d’une voiture stationnée, un sac à main posé sur le siège passager. Elle dit à Sofiane : « Surveille, je prends le sac, on partage. » Sofiane se place à l’entrée du parking et fait le guet en regardant la rue.',
          'Nadia brise la vitre avant droite de la voiture à l’aide d’une pierre ramassée au sol, s’empare du sac à main, qui contient un portefeuille, des papiers d’identité et un téléphone portable, puis rejoint Sofiane. Le propriétaire du véhicule, M. Petit, 71 ans, qui sortait de l’immeuble voisin, les aperçoit et s’interpose en criant : « Rendez ce sac, j’appelle la police ! » Il agrippe le bras de Nadia pour la retenir.',
          'Nadia se dégage en le repoussant violemment des deux mains. M. Petit chute en arrière, sa tête heurte le bord du trottoir. Il souffre d’une fracture du poignet et d’une plaie au cuir chevelu ; le certificat médical conclut à une incapacité totale de travail de 12 jours. Nadia et Sofiane prennent la fuite avec le sac.',
          'Interpellée le lendemain, Nadia reconnaît les faits. Elle soutient qu’elle a « paniqué » et qu’elle s’est seulement défendue contre M. Petit qui la retenait : elle invoque la légitime défense. Elle ajoute qu’elle était ivre et « ne savait plus ce qu’elle faisait ». Son avocat évoque en outre un trouble psychique ancien, sans produire à ce stade d’expertise. Sofiane, lui, affirme qu’il n’a touché ni à la voiture ni au sac et qu’il « regardait juste la rue ».',
        ],
      },
      {
        titre: 'Questions à traiter',
        paragraphes: [
          '1. Qualifiez pénalement chacun des faits commis par Nadia : atteinte au véhicule, soustraction du sac, violences sur M. Petit. Discutez les circonstances aggravantes envisageables.',
          '2. Discutez les moyens de défense de Nadia : légitime défense, ivresse, trouble psychique invoqué.',
          '3. Qualifiez le rôle de Sofiane et discutez sa responsabilité pénale.',
          '4. Concluez sur l’ensemble : concours d’infractions et responsabilités respectives.',
        ],
      },
    ],
    grilleTitre:
      'Barème de formation — Épreuve 1 : démonstration 15 points, introduction 1 point, présentation 2 points, conclusion 2 points (total 20 ; −5 points par mauvaise infraction identifiée).',
    grille: [
      { critere: 'Introduction', points: 1, attendu: 'Ouverture par la phrase type de la formation (« Dans le thème proposé, il est possible de relever les faits suivants : ») suivie de la liste numérotée des infractions simples contextualisées.' },
      { critere: 'Présentation et plan', points: 2, attendu: 'Faits découpés dans l’ordre chronologique, une partie par fait, annonce du plan ; chaque démonstration suit l’ordre : élément matériel, élément moral, élément légal (phrase PRQC).' },
      { critere: 'Démonstration — Fait 1 — Vol et dégradation du véhicule', points: 5, attendu: 'Vol (art. 311-1 du code pénal) : soustraction frauduleuse de la chose d’autrui ; discussion de l’effraction / dégradation comme circonstance aggravante du vol (art. 311-4) et, à titre subsidiaire, dégradation du bien d’autrui (art. 322-1) avec le problème du cumul avec la circonstance aggravante.' },
      { critere: 'Démonstration — Fait 2 — Violences sur M. Petit', points: 5, attendu: 'Violences ayant entraîné une ITT supérieure à 8 jours (art. 222-11) ; discussion de la circonstance aggravante liée à la qualité ou à la vulnérabilité de la victime (art. 222-12) sans l’affirmer si la vulnérabilité n’est pas établie ; élément moral : intention de porter atteinte à l’intégrité, sans exiger l’intention du résultat exact.' },
      { critere: 'Démonstration — Défenses de Nadia', points: 3, attendu: 'Légitime défense (art. 122-5) écartée avec motivation : riposte à une interpellation légitime d’un tiers, absence d’agression injustifiée, disproportion ; ivresse volontaire sans effet exonératoire ; trouble psychique (art. 122-1) subordonné à une expertise établissant l’abolition ou l’altération du discernement au moment des faits.' },
      { critere: 'Démonstration — Rôle de Sofiane', points: 2, attendu: 'Complicité par aide ou assistance (art. 121-7) : guet convenu à l’avance, connaissance du projet, partage annoncé ; écarter la coaction faute d’acte matériel de soustraction ; discussion de l’extension aux violences commises pendant la fuite.' },
      { critere: 'Conclusion et concours', points: 2, attendu: 'Conclusion par personne ; concours réel d’infractions (art. 132-2) pour Nadia, responsabilités distinguées, peines seulement si connues avec certitude.' },
    ],
    corrige: [
      {
        titre: 'Corrigé type — Méthode',
        paragraphes: [
          'Corrigé d’entraînement fictif : il propose une qualification motivée, pas une réponse officielle. La copie s’ouvre par la phrase de la formation : « Dans le thème proposé, il est possible de relever les faits suivants : » suivie de la liste numérotée des infractions simples contextualisées : 1) le vol du sac de M. Petit ; 2) les violences volontaires ayant entraîné une incapacité totale de travail supérieure à huit jours commises sur M. Petit. L’atteinte au véhicule n’est pas une troisième infraction de la liste : elle est discutée à titre subsidiaire dans le fait 1 (dégradation du bien d’autrui, art. 322-1, et piste de circonstance aggravante du vol laissée en suspens, voir le point de vigilance du fait 1). Chaque infraction se démontre ensuite dans l’ordre : élément matériel contextualisé, élément moral contextualisé, puis la phrase légale PRQC (prévu, réprimé, qualification, classification). On découpe les faits en trois temps : l’atteinte au véhicule et la soustraction du sac, les violences sur M. Petit, puis les défenses et le rôle de Sofiane.',
        ],
      },
      {
        titre: 'Fait 1 — Bris de vitre et soustraction du sac',
        paragraphes: [
          'Qualification principale : vol. Élément matériel : Nadia s’empare du sac, chose mobilière appartenant à M. Petit, sans son consentement, après avoir brisé la vitre pour y accéder. Élément moral : intention de soustraire et de s’approprier, établie par ses propos (« je prends le sac, on partage ») et par la fuite avec le butin. Élément légal : ces faits, prévus par l’article 311-1 du code pénal (« la soustraction frauduleuse de la chose d’autrui ») et réprimés par l’article 311-3 du même code, constituent un vol, qui est un délit.',
          'Discussion — ce qui est tranché : le bris de vitre est bien une effraction au sens de l’article 132-73 du code pénal, qui définit l’effraction comme le forcement, la dégradation ou la destruction de tout dispositif de fermeture : la vitre détruite pour accéder à l’intérieur du véhicule entre dans cette définition (définition rappelée dans le quiz du site, question sur l’article 132-73). Point de vigilance documenté : l’application de la circonstance aggravante de l’article 311-4 du code pénal au vol commis dans un véhicule ne peut pas être tranchée avec les seules sources du site — la fiche « Vol » (rubrique Infractions, section « Circonstances aggravantes (art. 311-4 et s.) ») rattache l’effraction de l’article 311-4 à la pénétration dans des lieux, et un véhicule n’y est pas assimilé expressément. Conduite à tenir dans la copie : retenir à titre principal le vol simple (art. 311-1 et 311-3) et la dégradation du bien d’autrui (art. 322-1) en concours, signaler la piste de l’article 311-4 comme en suspens jusqu’à vérification du texte en vigueur, et ne jamais compter deux fois la même dégradation (comme circonstance aggravante du vol et comme infraction autonome).',
        ],
      },
      {
        titre: 'Fait 2 — Violences sur M. Petit',
        paragraphes: [
          'Qualification : violences ayant entraîné une incapacité totale de travail supérieure à huit jours. Élément matériel : le repoussement violent des deux mains, la chute et les blessures constatées par certificat médical (ITT de 12 jours, donc supérieure au seuil de 8 jours qui sépare ce délit des violences de moindre gravité). Élément moral : Nadia a volontairement porté atteinte à l’intégrité physique de M. Petit pour se dégager ; il n’est pas nécessaire qu’elle ait voulu la fracture précisément, l’intention de violences suffit, le résultat aggravant la qualification. Élément légal : ces faits, prévus et réprimés par l’article 222-11 du code pénal, constituent des violences volontaires ayant entraîné une incapacité totale de travail supérieure à huit jours, qui sont un délit.',
          'Discussion : l’âge de M. Petit (71 ans) ne suffit pas, à lui seul, à établir la circonstance aggravante de vulnérabilité de l’article 222-12 du code pénal : il faudrait démontrer une particulière vulnérabilité due à l’âge, apparente ou connue de l’auteur. Le candidat signale la piste, la discute et ne l’affirme pas sans élément au dossier. En revanche, le lien avec le vol (violences commises pour assurer la fuite) doit être relevé et discuté au regard des qualifications de vol avec violences, en vérifiant si les conditions textuelles sont réunies ; à défaut de certitude, on retient les deux qualifications distinctes en concours.',
        ],
      },
      {
        titre: 'Les défenses de Nadia',
        paragraphes: [
          'Légitime défense (art. 122-5 du code pénal) : elle suppose une agression injustifiée, actuelle ou imminente, et une riposte nécessaire et proportionnée. Ici, M. Petit, victime du vol en train de se commettre, tentait de retenir l’auteur : son geste n’est pas une agression injustifiée, et Nadia ne peut pas se prévaloir d’une justification pour échapper à l’interpellation par la victime. La riposte violente, ayant causé une fracture, est en outre disproportionnée au regard du simple maintien du bras. La légitime défense est donc écartée, avec cette motivation en deux temps.',
          'Ivresse : l’ivresse volontairement recherchée n’est pas une cause d’irresponsabilité pénale ; elle ne supprime ni l’intention de soustraire, démontrée par l’enchaînement des actes, ni celle de repousser M. Petit. Elle peut tout au plus être discutée au stade de la peine, et l’état d’ivresse manifeste peut même constituer une circonstance aggravante pour certaines violences (art. 222-12), piste à discuter sans l’imposer.',
          'Trouble psychique (art. 122-1 du code pénal) : l’irresponsabilité suppose un trouble psychique ou neuropsychique ayant aboli le discernement ou le contrôle des actes au moment des faits ; l’altération simple n’entraîne qu’une atténuation. En l’état, aucun élément médical ne l’établit : le moyen ne peut pas prospérer sans expertise psychiatrique. Le candidat le dit clairement plutôt que de trancher à la place de l’expert.',
        ],
      },
      {
        titre: 'Le rôle de Sofiane et conclusion',
        paragraphes: [
          'Sofiane n’a accompli aucun acte matériel de soustraction : il n’est pas coauteur du vol. En revanche, il a accepté de faire le guet, en connaissance du projet annoncé par Nadia et avec un partage du butin convenu : c’est une complicité par aide ou assistance au sens de l’article 121-7 du code pénal, punissable comme l’infraction principale. Pour les violences, sa complicité suppose qu’elles entrent dans le projet commun ou aient été prévisibles ; le candidat discute ce point au lieu de l’étendre automatiquement.',
          'Conclusion : Nadia répond, en concours réel d’infractions (art. 132-2 du code pénal), du vol (aggravé selon la discussion menée) et des violences ayant entraîné une ITT supérieure à 8 jours ; Sofiane répond de la complicité de vol. Aucune cause d’irresponsabilité ou de justification n’est établie en l’état du dossier.',
        ],
      },
      {
        titre: 'Récapitulatif des qualifications',
        paragraphes: [],
        tableau: {
          colonnes: ['Infraction', 'Auteur / complice', 'Article', 'Classification', 'Circonstance aggravante — statut'],
          lignes: [
          ['Vol', 'Nadia — auteur', 'Art. 311-1, réprimé par art. 311-3 C. pén.', 'Délit', 'Effraction (art. 311-4) : en suspens — point de vigilance, voir la discussion du fait 1'],
          ['Dégradation du bien d’autrui', 'Nadia — auteur', 'Art. 322-1 C. pén.', 'Délit', 'Retenue à titre subsidiaire ; non-cumul avec la circonstance aggravante du vol si celle-ci était retenue'],
          ['Violences volontaires ayant entraîné une ITT supérieure à 8 jours', 'Nadia — auteur', 'Art. 222-11 C. pén.', 'Délit', 'Vulnérabilité (art. 222-12) : écartée en l’état — l’âge seul ne suffit pas'],
          ['Complicité de vol par aide ou assistance', 'Sofiane — complice', 'Art. 121-7 C. pén.', 'Délit (comme l’infraction principale)', 'Extension aux violences : discutée, non automatique'],
          ],
        },
      },
    ],
    autoEvaluation: [
      'Ai-je démontré chaque infraction dans l’ordre — matériel, moral, puis phrase légale PRQC avec l’article exact ?',
      'Ai-je distingué élément matériel et élément moral pour chaque fait ?',
      'Ai-je discuté le cumul entre dégradation et circonstance aggravante du vol, au lieu de les empiler ?',
      'Ai-je vérifié le seuil d’ITT (plus de 8 jours) et ses conséquences sur la qualification ?',
      'Ai-je écarté la légitime défense avec les deux arguments : pas d’agression injustifiée, riposte disproportionnée ?',
      'Ai-je traité l’ivresse et le trouble psychique sans inventer d’expertise ?',
      'Ai-je qualifié Sofiane en complicité motivée, sans en faire un coauteur ?',
      'Ai-je conclu sur le concours d’infractions et les responsabilités respectives ?',
    ],
  },
  {
    id: 'ecrit-2',
    jeu: 'jeu-1',
    epreuve: 'Écrit 2 — Procédure pénale (4 h, coefficient 3)',
    titre: 'Sujet d’entraînement fourni en formation — Vol dans une habitation, menaces, garde à vue et perquisition (affaire FELDMAN)',
    dureeMinutes: 240,
    coefficient: 3,
    consignes: [
      'Sujet d’entraînement fourni en formation, adapté ici en étapes consultables sur mobile : ce n’est ni un sujet officiel d’examen ni une annale.',
      'Durée : 4 heures. Coefficient 3. Répartition conseillée par le site : articulation de la procédure environ 2 heures, les deux procès-verbaux rédigés intégralement environ 1 heure, rapport de synthèse environ 1 heure.',
      'Vous êtes le brigadier-chef de police Éric VERNIER, officier de police judiciaire de permanence à la brigade de sûreté urbaine de Villeurbanne (69). La procédure porte le numéro 2023/9886.',
      '1° Établissez l’articulation de la procédure : énumérez tous les procès-verbaux, avec pour chacun la date, l’heure, la qualité du rédacteur et l’objet ; précisez brièvement les éléments qu’il apporte à l’enquête.',
      '2° Rédigez intégralement : le procès-verbal de fouille du véhicule Toyota Yaris immatriculé AD-479-CZ, et le procès-verbal de notification des droits dans le cadre de l’audition libre de Mme Nina DARCY.',
      '3° Dans un rapport de synthèse, relatez vos investigations et dégagez les faits répréhensibles en précisant leur qualification pénale.',
      'Tous les éléments manquants (noms, identités) sont à imaginer, sans dénaturer le thème. Villeurbanne relève du tribunal judiciaire de Lyon, Vienne (38) de celui de Vienne ; les deux ressorts sont limitrophes.',
    ],
    sujet: [
      {
        titre: 'Étape 1 — L’alerte du voisin (6 novembre 2023, 21 h 40)',
        paragraphes: [
          'À 21 h 55, vous êtes avisé de l’intervention d’un équipage de la brigade anti-criminalité, à la suite de l’appel de M. Henri FELDMAN, 80 ans, demeurant 40 rue Anatole France à Villeurbanne. À 21 h 40, il a vu un individu cagoulé et ganté sortir du domicile de sa voisine, Mme Justine LEROY, en portant une grosse machine à café expresso, chargée dans le coffre d’un véhicule Toyota Yaris blanc immatriculé AD-479-CZ.',
          'M. FELDMAN a tenté de retenir le malfaiteur, qui lui a dit : « Dégage papy, sinon je te fracasse la tête ! » avant de prendre la fuite. Vous constatez que la porte d’entrée de l’habitation de Mme LEROY a été fracturée. Elle est absente pour la semaine, mais M. FELDMAN possède son numéro de téléphone.',
        ],
      },
      {
        titre: 'Étape 2 — Le véhicule et le lien avec l’ex-concubin',
        paragraphes: [
          'Le véhicule Toyota Yaris n’est pas signalé volé ; il appartient à Mme Nina DARCY, domiciliée 32 rue de la Charité à Vienne (38). Contactée par vos soins, Mme Justine LEROY vous indique qu’elle connaît Nina DARCY : c’est une amie d’enfance de son ex-concubin, M. Arsène LEBLUY. Elle a mis fin à leur relation trois mois auparavant et la séparation se passe mal.',
          'M. LEBLUY demande à récupérer différents biens qui ne lui appartiennent pas, notamment une machine à café semi-automatique de marque Riviera & Bar, d’une valeur de 650 euros, cadeau des parents de Mme LEROY. Elle vous communique sa nouvelle adresse. Il est inconnu des services de police.',
        ],
      },
      {
        titre: 'Étape 3 — Interpellation, garde à vue, découvertes (7 novembre 2023)',
        paragraphes: [
          'Le 7 novembre 2023, vous vous transportez au domicile de M. Arsène LEBLUY, à Vienne. Le véhicule Toyota Yaris AD-479-CZ est stationné devant chez lui et M. LEBLUY est présent. Vous le placez en garde à vue à 7 h 00 ; il demande l’assistance d’un avocat commis d’office.',
          'Dans la cuisine, vous découvrez une machine à café expresso de marque Riviera & Bar. Dans le coffre de la Toyota Yaris, vous trouvez un pied-de-biche, une paire de gants en cuir noir et une cagoule. M. LEBLUY confirme être l’ex-compagnon de Mme LEROY, mais refuse de s’exprimer sur les faits.',
        ],
      },
      {
        titre: 'Étape 4 — Audition libre de Mme DARCY et aveux',
        paragraphes: [
          'Entendue librement, Mme Nina DARCY confirme être une amie d’enfance de M. LEBLUY. La veille, il lui a demandé de lui prêter son véhicule en lui expliquant qu’il avait rendez-vous avec Mme LEROY pour qu’elle lui rende sa machine à café. Ignorant tout de ses réelles intentions, elle a accepté de lui prêter sa voiture jusqu’au lendemain.',
          'Lors d’une nouvelle audition, M. LEBLUY finit par reconnaître les faits de manière circonstanciée : il ne supporte pas la séparation, a agi par vengeance, a menti à Mme DARCY pour obtenir son véhicule, et admet avoir voulu faire peur au voisin qui tentait de l’empêcher de partir.',
          'Il est mis fin à la garde à vue le 7 novembre 2023 à 18 h 00. Le procureur de la République de Lyon vous demande de lui notifier une convocation par officier de police judiciaire (COPJ) pour le 5 février 2024.',
        ],
      },
      {
        titre: 'Identités',
        paragraphes: [
          'Mis en cause : M. Arsène LEBLUY, né le 16/02/1974 à Lyon (69), électricien, demeurant 6 avenue de Beauséjour à Vienne (38).',
          'Victimes : Mme Justine LEROY, née le 04/03/1972 à Paris (75), employée de banque, demeurant 42 rue Anatole France à Villeurbanne (69) ; M. Henri FELDMAN, né le 02/06/1943 à Lyon (69), retraité, demeurant 40 rue Anatole France à Villeurbanne (69).',
          'Autre identité : Mme Nina DARCY, née le 09/06/1969 à Lyon (69), coiffeuse, demeurant 32 rue de la Charité à Vienne (38).',
        ],
      },
    ],
    grilleTitre:
      'Convention du site (reconstruction pédagogique, pas un barème officiel ni celui de la formation) — Épreuve 2 : articulation de la procédure 12 points, procès-verbaux rédigés intégralement 4 points (2 + 2), rapport de synthèse 4 points (total 20).',
    grille: [
      { critere: 'Articulation de la procédure', points: 12, attendu: 'Enchaînement chronologique complet et logique : saisine, constatations, plaintes, recherches, avis aux parquets de Lyon et de Vienne, extension de compétence (art. 18 alinéa 3 du code de procédure pénale), interpellation, garde à vue et droits, perquisition, fouille du véhicule, auditions, audition libre, compte rendu au magistrat, fin de garde à vue et COPJ. Date, heure, qualité du rédacteur et objet pour chaque procès-verbal.' },
      { critere: 'Procès-verbal de fouille du véhicule rédigé intégralement', points: 2, attendu: 'En-tête, numéro de procédure, cadre de flagrance (art. 53 et suivants), extension de compétence, présence constante et effective du gardé à vue, description des découvertes, saisies et scellés numérotés, déclarations de l’intéressé, lecture et signatures.' },
      { critere: 'Procès-verbal de notification des droits en audition libre rédigé intégralement', points: 2, attendu: 'Cadre (art. 61-1 du code de procédure pénale), qualification soupçonnée, droit de quitter les lieux, droit au silence, interprète, avocat dès le début, consultation des procès-verbaux d’audition, aide juridictionnelle, choix exprimé et signatures.' },
      { critere: 'Rapport de synthèse', points: 4, attendu: 'Structure : objet, affaire, références, pièces jointes, les faits, l’enquête, conclusion avec qualifications pénales motivées, état civil du mis en cause, vu et transmis. Récit fidèle, sans élément inventé qui dénature le thème.' },
    ],
    corrige: [
      {
        titre: 'Corrigé structuré — Cadre et qualifications de départ',
        paragraphes: [
          'Proposition de corrigé d’entraînement du site (reconstruction pédagogique, pas une correction de formation) : d’autres choix stratégiques sont possibles s’ils respectent le formalisme et la logique d’enquête. L’enquête est menée en flagrant délit (art. 53 et suivants du code de procédure pénale) : l’infraction vient de se commettre, l’auteur est désigné par la clameur du témoin et le véhicule est identifié.',
          'Deux qualifications structurent la procédure dès la saisine : le vol commis dans un local d’habitation en pénétrant dans les lieux par effraction, par une personne dissimulant volontairement son visage (art. 311-4 et 311-5 du code pénal), et les menaces de mort avec ordre de remplir une condition (art. 222-18 du code pénal), la condition étant ici de laisser partir l’auteur (« Dégage papy, sinon je te fracasse la tête ! »).',
          'Discussion attendue sur les menaces (ne pas les affirmer sans la mener) : la condition est caractérisée — « Dégage » est un ordre de remplir une condition, s’écarter et laisser partir l’auteur ; c’est elle qui fait basculer de l’article 222-17 (menace sans condition) vers l’article 222-18 (menace avec ordre de remplir une condition), comme le rappelle la fiche « menaces » du site (données essentielles des infractions : sans l’ordre, ce n’est pas l’article 222-18 mais l’article 222-17). Point de vigilance documenté : le second alinéa de l’article 222-18 vise la menace de mort ; « je te fracasse la tête » menace une atteinte grave à l’intégrité dont le caractère mortel peut se discuter. La qualification retenue à titre principal est donc l’article 222-18 alinéa 2 (menace de mort avec condition), avec repli explicite sur l’alinéa 1 du même article si le magistrat ne retient pas la menace de mort — dans les deux cas, l’article 222-18 est le bon texte, pas l’article 222-17.',
        ],
      },
      {
        titre: 'Articulation attendue — Première soirée (6 novembre)',
        paragraphes: [],
        tableau: {
          colonnes: ['N°', 'Heure', 'Rédacteur (qualité)', 'Objet', 'Apport / piège'],
          lignes: [
          ['PV 01', '21 h 40', 'Agent de police judiciaire de la brigade anti-criminalité', 'saisine et transport au 42 rue Anatole France à Villeurbanne', 'appel de M. FELDMAN, description de l’auteur cagoulé et ganté, menaces, porte fracturée, recherches sur le véhicule AD-479-CZ (non signalé volé, au nom de Mme DARCY), diffusion du véhicule, avis à l’officier de police judiciaire.'],
          ['PV 02', '21 h 55', 'Officier de police judiciaire', 'transport et constatations au domicile de Mme LEROY', 'préservation des traces et indices, assistance de l’identité judiciaire, traces de pesée sur le chambranle au niveau de la serrure, avis au parquet et à la hiérarchie, annexes (plan des lieux, album photographique).'],
          ['PV 03', '22 h 15', 'Non précisé dans le corrigé', 'enquête de voisinage, négative, pas de vidéoprotection.', '—'],
          ['PV 04', '22 h 45', 'Officier de police judiciaire', 'audition et plainte de M. FELDMAN contre X pour les menaces', 'auteur non reconnaissable car cagoulé ; information des droits de la victime, remise du récépissé de déclaration et de la copie du procès-verbal.'],
          ['PV 05', '22 h 50', 'Non précisé dans le corrigé', 'recherches sur Mme DARCY, inconnue des services, mise en observation du véhicule au fichier des véhicules signalés.', '—'],
          ['PV 06', '23 h 20', 'Officier de police judiciaire', 'contact téléphonique avec Mme LEROY', 'lien entre Mme DARCY et son ex-concubin Arsène LEBLUY, séparation conflictuelle, machine à café Riviera & Bar réclamée, nouvelle adresse à Vienne, plainte annoncée le lendemain.'],
          ['PV 07', '23 h 30', 'Non précisé dans le corrigé', 'recherches sur M. LEBLUY, inconnu des services, vérification d’adresse auprès du service territorialement compétent.', '—'],
          ['PV 08', '23 h 40', 'Non précisé dans le corrigé', 'compte rendu au magistrat du parquet de Lyon et poursuite des investigations en extension de compétence au domicile de M. LEBLUY.', '—'],
          ['PV 09', '23 h 45', 'Non précisé dans le corrigé', 'avis au parquet de Vienne, demande d’assistance de l’officier de police judiciaire territorialement compétent (art. 18 alinéa 3 du code de procédure pénale). Piège classique : oublier l’un des deux parquets alors que les faits et le domicile du suspect relèvent de ressorts différents.', '—'],
          ],
        },
      },
      {
        titre: 'Articulation attendue — Interpellation et garde à vue (7 novembre au matin)',
        paragraphes: [],
        tableau: {
          colonnes: ['N°', 'Heure', 'Rédacteur (qualité)', 'Objet', 'Apport / piège'],
          lignes: [
          ['PV 10', '6 h 15', 'Officier de police judiciaire', 'transport et interpellation de M. LEBLUY à son domicile de Vienne, en extension de compétence, avec avis préalables aux parquets et assistance de l’officier territorialement compétent', 'véhicule stationné devant le domicile ; à 7 h 00, palpation négative et information verbale du placement en garde à vue.'],
          ['PV 11', '7 h 05', 'Non précisé dans le corrigé', 'notification du placement en garde à vue à compter de 7 h 00, pour les deux qualifications, avec les motifs de l’article 62-2 du code de procédure pénale (notamment permettre l’exécution des investigations, garantir la présentation devant le procureur et faire cesser ou prévenir le renouvellement de l’infraction), la durée maximale de 24 heures renouvelable une fois, et la notification complète des droits de l’article 63-1 : silence, interprète, avis d’un proche, de l’employeur ou des autorités consulaires, avocat, médecin, communication avec un tiers, consultation de certaines pièces et observations au magistrat', 'remise du formulaire de déclaration des droits ; demande d’avocat commis d’office actée.'],
          ['PV 12', '7 h 20', 'Non précisé dans le corrigé', 'avis au parquet de Lyon du placement en garde à vue (art. 63 du code de procédure pénale), à charge pour lui d’aviser le parquet de Vienne. Pièges de nullité : point de départ de la mesure à l’interpellation et non à l’arrivée au service, notification des droits sans délai, avis au procureur dès le placement.', '—'],
          ['PV 13', '7 h 30', 'Non précisé dans le corrigé', 'perquisition au domicile de M. LEBLUY, en sa présence constante et effective, avec assistance de l’officier territorialement compétent', 'découverte dans la cuisine de la machine à café Riviera & Bar, saisie et placée sous scellé numéro UN.'],
          ['PV 14', '8 h 00', 'Non précisé dans le corrigé', 'fouille du véhicule Toyota Yaris, procès-verbal rédigé intégralement (voir ci-dessous).', '—'],
          ['PV 15', '8 h 15', 'Non précisé dans le corrigé', 'convocation de Mme DARCY pour audition libre.', '—'],
          ['PV 16', '8 h 20', 'Non précisé dans le corrigé', 'compte rendu aux parquets de Vienne (fin des opérations sur son ressort) et de Lyon (investigations réalisées).', '—'],
          ['PV 17', '9 h 00', 'Non précisé dans le corrigé', 'entretien de M. LEBLUY avec son avocat, mise à disposition des pièces consultables, entretien de 30 minutes.', '—'],
          ['PV 18', '10 h 00', 'Non précisé dans le corrigé', 'première audition du gardé à vue, assisté de son avocat', 'il confirme être l’ex-compagnon de Mme LEROY mais refuse de s’exprimer sur les faits ; avis de la prochaine audition.'],
          ['PV 19', '11 h 00', 'Non précisé dans le corrigé', 'plainte de Mme LEROY contre M. LEBLUY pour le vol', 'présentation du scellé numéro UN, qu’elle reconnaît et dont elle demande la restitution ; droits de la victime, récépissé, facture annexée.'],
          ['PV 20', '12 h 00', 'Non précisé dans le corrigé', 'signalisation génétique du mis en cause, demande d’analyse et d’enregistrement annexée.', '—'],
          ],
        },
      },
      {
        titre: 'Articulation attendue — Audition libre, aveux et fin de garde à vue (7 novembre après-midi)',
        paragraphes: [],
        tableau: {
          colonnes: ['N°', 'Heure', 'Rédacteur (qualité)', 'Objet', 'Apport / piège'],
          lignes: [
          ['PV 21', '14 h 00', 'Non précisé dans le corrigé', 'notification des droits dans le cadre de l’audition libre de Mme DARCY, procès-verbal rédigé intégralement (voir ci-dessous).', '—'],
          ['PV 22', '14 h 15', 'Non précisé dans le corrigé', 'audition libre de Mme DARCY', 'prêt du véhicule en toute ignorance du projet de vol, présentation des scellés (aucun ne lui appartient), restitution de la clé de son véhicule. Son régime est celui du suspect entendu librement (art. 61-1), pas celui du simple témoin, car une complicité de vol est envisageable à ce stade.'],
          ['PV 23', '15 h 00', 'Non précisé dans le corrigé', 'deuxième audition de M. LEBLUY, assisté de son avocat', 'aveux circonstanciés, présentation des scellés UN à QUATRE, usage du pied-de-biche, gants et cagoule pour éviter l’identification, mensonge à Mme DARCY qui ignorait tout, menaces reconnues, accord pour la restitution de la machine à café.'],
          ['PV 24', '16 h 30', 'Non précisé dans le corrigé', 'compte rendu au magistrat', 'autorisation de restitution du scellé numéro UN à Mme LEROY, levée de la garde à vue à 18 h 00 avec remise d’une COPJ pour le 5 février 2024, classement sans suite envisagé pour Mme DARCY.'],
          ['PV 25', '17 h 00', 'Non précisé dans le corrigé', 'audition de Mme LEROY, bris du scellé numéro UN en sa présence, restitution de la machine à café, mise sous scellé numéro CINQ du bris de scellé.', '—'],
          ['PV 26', '17 h 30', 'Non précisé dans le corrigé', 'plainte de M. FELDMAN contre M. LEBLUY désormais identifié, droits de la victime, prise de connaissance de la décision du magistrat.', '—'],
          ['PV 27', '17 h 45', 'Non précisé dans le corrigé', 'notification du déroulement et de la fin de la garde à vue', 'rappel des diligences (avis à l’avocat, entretien, auditions) et fin de la mesure à 18 h 00 avec remise en liberté et COPJ. Au total, la procédure compte 27 procès-verbaux, transmis avec leur copie et les scellés.'],
          ],
        },
      },
      {
        titre: 'Procès-verbal attendu n° 1 — Fouille du véhicule Toyota Yaris AD-479-CZ',
        paragraphes: [
          'En-tête : République française, ministère de l’Intérieur, direction générale de la police nationale ; procès-verbal numéro 2023/9886/14 ; affaire contre Arsène LEBLUY, vol aggravé et menaces aggravées ; objet : fouille du véhicule Toyota Yaris immatriculé AD-479-CZ stationné au 6 avenue de Beauséjour à Vienne (38).',
          'Corps du procès-verbal : « L’an deux mille vingt-trois, le sept novembre, à huit heures, nous, Éric VERNIER, brigadier-chef de police en fonction à la brigade de sûreté urbaine de Villeurbanne, officier de police judiciaire en résidence à Villeurbanne, nous trouvant à hauteur du domicile de M. LEBLUY à Vienne, lieu de stationnement du véhicule, poursuivant l’enquête de flagrant délit, vu les articles 53 et suivants du code de procédure pénale, vu l’article 18 alinéa 3 du même code, assisté de… et de l’officier de police judiciaire territorialement compétent, en présence constante et effective d’Arsène LEBLUY, gardé à vue, qui nous indique qu’il s’agit du véhicule prêté par une amie, procédons à une fouille minutieuse du véhicule, ouvert à l’aide des clés fournies par M. LEBLUY. »',
          'Découvertes décrites une à une, avec interpellation de l’intéressé sur l’origine de chaque objet et ses déclarations entre guillemets : pied-de-biche dans le coffre, saisi et placé sous scellé numéro DEUX ; paire de gants en cuir noir, scellé numéro TROIS ; cagoule, scellé numéro QUATRE. Mention que la fouille, terminée sans incident à 8 h 15, ne permet de découvrir aucun autre objet, trace ou indice utile ; véhicule refermé à l’aide des clés.',
          'Clôture : après lecture faite personnellement, M. LEBLUY persiste et signe avec les assistants et l’officier de police judiciaire, le procès-verbal ainsi que les fiches des trois scellés constitués. Mentions à ne pas oublier : cadre juridique, extension de compétence, présence constante et effective, numérotation des scellés en lettres, heures de début et de fin, signatures.',
        ],
      },
      {
        titre: 'Procès-verbal attendu n° 2 — Notification des droits en audition libre de Mme DARCY',
        paragraphes: [
          'En-tête : procès-verbal numéro 2023/9886/21 ; affaire contre Arsène LEBLUY ; objet : notification des droits au suspect entendu librement, Mme Nina DARCY, 53 ans, coiffeuse, demeurant 32 rue de la Charité à Vienne (38). « L’an deux mille vingt-trois, le sept novembre, à quatorze heures, nous, Éric VERNIER…, étant au service, poursuivant l’enquête de flagrant délit, vu les articles 53 et suivants du code de procédure pénale, vu l’article 61-1 du même code, faisons comparaître devant nous Mme Nina DARCY. »',
          'Déclarations de l’intéressée, à la première personne : confirmation qu’elle est présente de son plein gré ; prise d’acte de la qualification, de la date et du lieu présumés de l’infraction soupçonnée, en l’espèce complicité de vol commis dans un local d’habitation en pénétrant dans les lieux par effraction par une personne dissimulant son visage, le 6 novembre 2023 à Villeurbanne.',
          'Droits notifiés un à un : être entendue librement ; quitter à tout moment les locaux ; assistance d’un interprète le cas échéant ; après avoir décliné son identité, faire des déclarations, répondre aux questions ou se taire ; être assistée d’un avocat dès le début ou à tout moment, choisi ou désigné d’office par le bâtonnier, avec entretien préalable, assistance aux auditions et confrontations, reconstitutions et séances d’identification ; frais à sa charge sauf aide juridictionnelle, notice remise ; possibilité d’accepter expressément d’être entendue hors la présence d’un avocat ; consultation des procès-verbaux de ses auditions et confrontations ; conseils juridiques gratuits dans une structure d’accès au droit.',
          'Choix exprimé : « Pour le moment, je ne désire pas bénéficier de l’assistance d’un avocat ; je prends acte que je peux revenir sur ma décision à tout moment », et rappel du dernier alinéa de l’article préliminaire du code de procédure pénale (aucune condamnation sur le seul fondement de déclarations faites sans avoir pu s’entretenir avec un avocat et être assistée par lui). Lecture faite par elle-même, Mme DARCY persiste et signe avec l’officier de police judiciaire à 14 h 10.',
        ],
      },
      {
        titre: 'Rapport de synthèse attendu — Structure et contenu',
        paragraphes: [
          'En-tête : Villeurbanne, le 7 novembre 2023 ; le brigadier-chef de police Éric VERNIER, en fonction à la brigade de sûreté urbaine de Villeurbanne, à Monsieur le procureur de la République près le tribunal judiciaire de Lyon, sous couvert de la voie hiérarchique. Objet : vol commis dans un local d’habitation en pénétrant dans les lieux par effraction par une personne dissimulant volontairement son visage ; menaces de mort avec ordre de remplir une condition. Affaire : contre Arsène LEBLUY. Références : vos instructions téléphoniques. Pièces jointes : la procédure 2023/9886 comprenant 27 procès-verbaux, sa copie et les scellés judiciaires transmis au greffe.',
          'Introduction : « J’ai l’honneur de vous rendre compte des résultats de l’enquête diligentée en flagrant délit avec l’assistance des effectifs du service, et pour laquelle vous avez été tenu régulièrement informé. »',
          'Les faits : le 6 novembre 2023 à 21 h 40, intervention au 40 rue Anatole France à Villeurbanne ; M. FELDMAN voit un individu cagoulé et ganté sortir du domicile de Mme LEROY avec une machine à café expresso, chargée dans le coffre de la Toyota Yaris AD-479-CZ ; il tente de le retenir, est menacé de mort, l’auteur prend la fuite ; le requérant, âgé de 80 ans, n’est pas blessé.',
          'L’enquête : diffusion du signalement et du véhicule ; constatations techniques sans indice exploitable, traces de pesée sur la porte ; voisinage négatif ; plainte de M. FELDMAN, incapable de reconnaître l’auteur cagoulé ; véhicule au nom de Mme DARCY ; contact avec Mme LEROY qui désigne son ex-concubin et la machine à café réclamée ; transport à Vienne en extension de compétence, interpellation et garde à vue le 7 novembre à 7 h 00 avec avocat commis d’office ; perquisition : machine à café saisie sous scellé UN ; fouille du véhicule : pied-de-biche, gants et cagoule sous scellés DEUX à QUATRE ; première audition sans déclaration sur les faits ; plainte de Mme LEROY qui reconnaît sa machine ; audition libre de Mme DARCY, qui ignorait le projet ; aveux circonstanciés de M. LEBLUY mettant Mme DARCY hors de cause ; décision du parquet : levée de garde à vue à 18 h 00, COPJ pour le 5 février 2024, classement sans suite pour Mme DARCY, restitution autorisée.',
          'Conclusion : « Des éléments rassemblés au cours de cette enquête, il ressort que M. Arsène LEBLUY pourrait être poursuivi pour : vol commis dans un local d’habitation en pénétrant dans les lieux par effraction, par une personne dissimulant volontairement son visage, faits prévus par les articles 311-4 et 311-5 du code pénal ; menaces de mort avec ordre de remplir une condition, faits prévus et réprimés par l’article 222-18 du code pénal. » Puis état civil complet du mis en cause, signature, « vu et transmis » daté, et destinataires (parquet de Lyon, service régional de police judiciaire, archives du service).',
        ],
      },
      {
        titre: 'Pièges de nullité et points de vigilance',
        paragraphes: [
          'Cadre : justifier la flagrance dès la saisine et la poursuivre sans rupture ; à défaut, basculer en enquête préliminaire changerait les pouvoirs (perquisition, garde à vue). Compétence territoriale : avis aux deux parquets et assistance de l’officier territorialement compétent pour les actes à Vienne, sur le fondement de l’article 18 alinéa 3.',
          'Garde à vue : motifs de l’article 62-2 énoncés, notification des droits immédiate et complète, avis au procureur dès le placement, avocat avisé sans délai, point de départ à l’interpellation, fin et déroulement notifiés par procès-verbal séparé. Audition libre : ne pas entendre Mme DARCY comme simple témoin alors qu’une complicité est envisageable ; notification des droits de l’article 61-1 avant toute question sur les faits.',
          'Actes matériels : présence constante et effective du gardé à vue à la perquisition et à la fouille du véhicule, description précise des objets, scellés numérotés et fiches signées, restitution seulement sur autorisation du magistrat avec bris de scellé acté. Victimes : droits notifiés, récépissé et copie remis à chaque plainte, y compris la seconde plainte de M. FELDMAN une fois l’auteur identifié.',
        ],
      },
    ],
    autoEvaluation: [
      'Mon articulation couvre-t-elle les deux soirées, sans trou chronologique, avec date, heure, rédacteur et objet pour chaque procès-verbal ?',
      'Ai-je justifié la flagrance et cité les articles 53 et suivants dès la saisine ?',
      'Ai-je pensé aux deux parquets (Lyon et Vienne) et à l’extension de compétence de l’article 18 alinéa 3 ?',
      'La garde à vue est-elle complète : motifs de l’article 62-2, droits de l’article 63-1, avis au procureur, avocat, fin notifiée ?',
      'Les deux procès-verbaux intégraux comportent-ils en-tête, cadre, mentions obligatoires, heures et signatures ?',
      'Ai-je traité Mme DARCY en audition libre de suspect (art. 61-1) et non en simple témoin ?',
      'Mon rapport suit-il la structure objet, affaire, références, pièces jointes, faits, enquête, conclusion qualifiée, vu et transmis ?',
      'Les qualifications finales sont-elles exactes : vol en habitation par effraction avec visage dissimulé, menaces de mort avec ordre de remplir une condition ?',
    ],
  },
  {
    id: 'oral',
    jeu: 'jeu-1',
    epreuve: 'Oral — Simulation de compte rendu téléphonique à un magistrat (préparation 40 min, entretien 20 min, coefficient 1)',
    titre: 'Scénario fictif d’entraînement — Compte rendu au magistrat de permanence : vol avec violences en supérette, suspect en garde à vue, complice en fuite',
    dureeMinutes: 40,
    coefficient: 1,
    consignes: [
      'Scénario d’entraînement fictif, créé pour la préparation : ce n’est ni un sujet officiel ni une annale.',
      'Préparation : 40 minutes. Entretien : 20 minutes de simulation d’appel téléphonique au magistrat de permanence, coefficient 1.',
      'Pendant la préparation, préparez une trame d’appel écrite : faits, qualification provisoire, mesures prises, éléments à charge et à décharge, points urgents, décisions proposées.',
      'Pendant l’appel : présentez-vous, allez à l’essentiel, annoncez vos propositions et attendez les instructions du magistrat. Répondez aux questions sans inventer d’éléments absents du scénario.',
    ],
    sujet: [
      {
        titre: 'Situation à rapporter (scénario fictif d’entraînement)',
        paragraphes: [
          'Vous êtes officier de police judiciaire de permanence. Ce samedi à 19 h 10, deux individus cagoulés pénètrent dans une supérette de votre circonscription. L’un d’eux, porteur d’un couteau de cuisine, menace la caissière et exige le contenu de la caisse ; le second surveille la porte. La caissière, Mme Diallo, 34 ans, remet environ 800 euros. En repartant, l’homme au couteau la bouscule ; elle chute et se blesse au poignet. Le certificat médical initial prévoit une incapacité totale de travail de 6 jours. Les deux auteurs fuient à pied.',
          'À 19 h 35, une patrouille interpelle, à quelques rues de là, un homme correspondant au signalement du porteur du couteau : Yanis K., 21 ans, inconnu des services. Il est porteur d’un couteau de cuisine et de 430 euros en billets. Il est placé en garde à vue à 19 h 40 et demande un avocat. La vidéosurveillance de la supérette est exploitable ; on y voit les deux auteurs, mais leurs visages sont dissimulés. Mme Diallo reconnaît la voix et la silhouette de Yanis K. sans pouvoir le reconnaître formellement au visage.',
          'Yanis K., entendu une première fois en présence de son avocat, nie les faits : il dit avoir trouvé le couteau et l’argent « dans la rue ». Le second auteur n’est pas identifié ; un témoin a relevé une partie de l’immatriculation d’une voiture stationnée à proximité, qui pourrait être liée à la fuite. La garde à vue court depuis 19 h 40 ; il est 22 h 15 lorsque vous appelez le magistrat de permanence.',
        ],
      },
      {
        titre: 'Ce que le magistrat attend de votre appel',
        paragraphes: [
          'Un compte rendu structuré : faits, qualification pénale provisoire, mesures déjà prises, éléments à charge et à décharge, état de la victime, recherches en cours pour le complice.',
          'Des décisions proposées et motivées : poursuite des investigations, prolongation éventuelle de la garde à vue, actes à accomplir (confrontation, perquisition, réquisitions vidéo), suites envisageables à l’issue de la mesure.',
          'Des réponses précises à ses questions probables : solidité de l’identification, valeur des aveux ou des dénégations, délais de garde à vue, sort du couteau et de l’argent saisis, protection de la victime.',
        ],
      },
    ],
    grille: [
      { critere: 'Présentation et clarté de l’appel', points: 3, attendu: 'Présentation (identité, service, qualité), objet de l’appel annoncé, plan suivi, propos concis et ordonné, vocabulaire professionnel.' },
      { critere: 'Faits et qualification provisoire', points: 5, attendu: 'Faits rapportés fidèlement, sans ajout ; qualification discutée : vol avec violences et avec usage ou menace d’une arme (art. 311-4 et suivants du code pénal — point de vigilance : l’articulation exacte des circonstances aggravantes est présentée comme en suspens, avec renvoi à la fiche « Vol » du site, voir le corrigé), ITT de 6 jours rapportée, caractère provisoire de la qualification assumé.' },
      { critere: 'Mesures prises, éléments à charge et à décharge', points: 4, attendu: 'Interpellation, garde à vue et droits, saisies, vidéo, reconnaissance partielle ; dénégations du suspect rapportées honnêtement ; limites de l’identification dites sans les minimiser ni les gonfler.' },
      { critere: 'Décisions proposées', points: 4, attendu: 'Propositions motivées et hiérarchisées : investigations restantes, recherche du complice, prolongation de garde à vue si nécessaire, suites (présentation au parquet, convocation) ; demandes d’instructions formulées clairement.' },
      { critere: 'Réponses aux questions du magistrat', points: 3, attendu: 'Réponses exactes sur les délais, les droits, les scellés et la victime ; « je ne sais pas encore, je vérifie » plutôt qu’une invention.' },
      { critere: 'Posture', points: 1, attendu: 'Ton respectueux, écoute, reformulation des instructions reçues en fin d’appel.' },
    ],
    grilleControleMethode: GRILLE_CONTROLE_METHODE_ORAL,
    corrige: [
      {
        titre: 'Trame d’appel attendue — Ouverture et faits',
        paragraphes: [
          'Corrigé d’entraînement fictif : une trame possible, pas un texte officiel. « Bonsoir Monsieur le procureur, brigadier-chef X, officier de police judiciaire de permanence à la brigade de sûreté urbaine de… Je vous appelle pour un vol avec violences et menace d’une arme commis ce soir à 19 h 10 dans une supérette de la circonscription, avec un suspect en garde à vue depuis 19 h 40 et un complice en fuite. Je vous expose les faits, les mesures prises, puis je vous proposerai la suite des investigations. »',
          'Faits, dans l’ordre : deux auteurs cagoulés, couteau de cuisine brandi, caisse vidée d’environ 800 euros, caissière bousculée, ITT initiale de 6 jours, fuite à pied ; interpellation à 19 h 35 de Yanis K. à proximité, porteur d’un couteau et de 430 euros ; vidéo exploitable mais visages dissimulés ; reconnaissance de la voix et de la silhouette par la victime, sans reconnaissance formelle du visage.',
        ],
      },
      {
        titre: 'Qualification provisoire et état de l’enquête',
        paragraphes: [
          'Qualification provisoire : vol commis avec violences et avec usage ou menace d’une arme. Point de vigilance documenté : les sources du site ne permettent pas de trancher l’articulation exacte des circonstances aggravantes des articles 311-4 et suivants pour ce cumul (violences avec ITT de 6 jours et menace d’une arme) — la fiche « Vol » (rubrique Infractions, section « Circonstances aggravantes (art. 311-4 et s.) ») donne le vol avec violences ayant entraîné une ITT supérieure à 8 jours (art. 311-5) et le vol avec arme (art. 311-8), sans couvrir expressément ce cumul à ITT de 6 jours. À l’oral, on présente donc la qualification comme provisoire et en suspens sur ce point, on dit ce qui la fera évoluer (identification du complice, exploitation vidéo, évolution médicale), et on ne double pas hâtivement les qualifications : les violences sont discutées dans le cadre du vol aggravé.',
          'Mesures prises : garde à vue notifiée avec droits, avocat demandé et présent à la première audition, couteau et numéraire saisis et placés sous scellés, plainte de Mme Diallo recueillie avec notification de ses droits, vidéo saisie pour exploitation, diffusion du signalement du complice. Éléments à charge : proximité temporelle et géographique, couteau et somme correspondant à une partie du butin, reconnaissance de voix et de silhouette. Éléments à décharge et limites : dénégations constantes, explication de la trouvaille invérifiée, pas de reconnaissance faciale, empreintes et ADN en attente.',
        ],
      },
      {
        titre: 'Décisions à proposer au magistrat',
        paragraphes: [
          'Propositions hiérarchisées : poursuivre l’exploitation vidéo et les réquisitions utiles ; identifier le véhicule partiellement relevé pour retrouver le complice ; procéder à une confrontation ou à une présentation dans les formes si le magistrat l’estime utile, en mesurant sa valeur vu la cagoule ; perquisition au domicile de Yanis K. dans le cadre de la flagrance si les conditions sont réunies ; nouvelle audition après retour des premiers résultats techniques.',
          'Sur la garde à vue : elle a débuté à 19 h 40, le délai initial court jusqu’au lendemain à la même heure ; proposer de faire le point avant son expiration et, si les investigations le justifient, de solliciter la prolongation dans les formes, plutôt que de la demander par principe dès cet appel. Suites envisageables à proposer sans les décider : présentation au parquet si les charges se confirment, à défaut décision du magistrat sur la remise en liberté et les poursuites. Terminer par : « Je reste à vos instructions, Monsieur le procureur », puis reformuler les instructions reçues.',
        ],
      },
      {
        titre: 'Réponses aux questions probables du magistrat',
        paragraphes: [
          '« L’identification tient-elle ? » : elle repose sur un faisceau (signalement, proximité, couteau, argent, voix et silhouette), pas sur une reconnaissance faciale ; c’est pour cela que vidéo, empreintes et recherche du complice sont déterminantes, et je ne vous présente pas le dossier comme bouclé.',
          '« Que dit le suspect ? » : il nie et invoque une trouvaille dans la rue ; il a été entendu avec son avocat, ses droits lui ont été notifiés, aucun élément ne corrobore encore son explication.',
          '« Où en est la victime ? » : ITT initiale de 6 jours, plainte déposée, droits notifiés, elle a pu rentrer chez elle ; je vous tiendrai informé de l’évolution médicale.',
          '« Quels délais ? » : garde à vue depuis 19 h 40 ce jour, point de départ à l’interpellation ; je vous rappellerai avant l’expiration du délai initial pour la prolongation éventuelle et les suites. « Et les scellés ? » : couteau et 430 euros saisis, placés sous scellés numérotés, en attente d’exploitation et de votre décision sur leur sort.',
        ],
      },
    ],
    autoEvaluation: [
      'Mon appel commence-t-il par ma présentation, l’objet et l’annonce de mes propositions ?',
      'Ai-je rapporté les faits fidèlement, sans ajouter d’élément absent du scénario ?',
      'Ma qualification est-elle présentée comme provisoire et motivée par les circonstances (violences, arme) ?',
      'Ai-je donné les éléments à charge et à décharge, y compris les limites de l’identification ?',
      'Ai-je indiqué le point de départ et l’échéance de la garde à vue sans erreur ?',
      'Mes propositions sont-elles hiérarchisées et soumises aux instructions du magistrat, sans décider à sa place ?',
      'Ai-je reformulé les instructions reçues en fin d’appel ?',
    ],
    jury: [
      {
        id: 'j1o-q1',
        membre: 'Magistrat',
        question: 'Votre qualification de vol avec violences et menace d’une arme tient-elle, alors que la victime n’a qu’une ITT de 6 jours ?',
        relances: [
          'Les violences sont-elles absorbées dans le vol aggravé, ou retenez-vous deux qualifications ?',
          'Qu’est-ce qui ferait basculer votre qualification ?',
        ],
        attendu: 'La qualification est présentée comme provisoire et motivée par les circonstances : soustraction, violences pour s’emparer du butin et fuir, menace d’une arme ; l’ITT de 6 jours est rapportée sans en faire le pivot de la qualification. Le candidat présente l’articulation des circonstances aggravantes des articles 311-4 et suivants du code pénal comme un point de vigilance en suspens (renvoi à la fiche « Vol » du site, qui ne couvre pas expressément ce cumul violences ITT de 6 jours / menace d’une arme), sans double qualification hâtive, et dit ce qui la ferait évoluer (identification du complice, exploitation vidéo, évolution médicale).',
      },
      {
        id: 'j1o-q2',
        membre: 'Commissaire',
        question: 'Le suspect nie et dit avoir trouvé le couteau et l’argent dans la rue. Comment traitez-vous cette dénégation ?',
        relances: [
          'Quels éléments à charge et à décharge présentez-vous au magistrat, sans les gonfler ?',
          'La reconnaissance de la voix et de la silhouette suffit-elle à identifier ?',
        ],
        attendu: 'Dénégations rapportées honnêtement, explication invérifiée signalée comme telle. Éléments à charge : proximité temporelle et géographique, couteau, somme correspondant à une partie du butin, reconnaissance de voix et de silhouette. Limites dites : pas de reconnaissance faciale, visages dissimulés sur la vidéo, empreintes et ADN en attente. L’identification repose sur un faisceau d’indices, pas sur un élément unique.',
      },
      {
        id: 'j1o-q3',
        membre: 'Magistrat',
        question: 'La garde à vue a commencé à 19 h 40. Quels délais devez-vous tenir, et que proposez-vous ?',
        relances: [
          'Demandez-vous la prolongation dès maintenant ? Pourquoi ?',
          'Quels droits ont été notifiés, et l’avocat a-t-il pu intervenir ?',
        ],
        attendu: 'Point de départ à l’interpellation, délai initial courant jusqu’au lendemain à la même heure, point d’étape proposé avant expiration plutôt que prolongation demandée par principe. Droits notifiés, avocat demandé et présent à la première audition, avis au procureur. La prolongation, si elle est sollicitée, est motivée par les investigations restantes et les objectifs de l’article 62-2 du code de procédure pénale.',
      },
      {
        id: 'j1o-q4',
        membre: 'Commissaire',
        question: 'Le complice est en fuite. Quelles investigations proposez-vous, dans quel ordre ?',
        relances: [
          'Le témoin n’a relevé qu’une partie de l’immatriculation : comment l’exploitez-vous ?',
          'Quelles réquisitions envisagez-vous, et dans quel cadre ?',
        ],
        attendu: 'Propositions hiérarchisées : exploitation de la vidéosurveillance saisie, identification du véhicule partiellement relevé, diffusion du signalement, réquisitions utiles dans le cadre de la flagrance, audition des témoins, perquisition éventuelle dans les formes si les conditions sont réunies. Chaque acte est rattaché à son cadre et soumis aux instructions du magistrat.',
      },
      {
        id: 'j1o-q5',
        membre: 'Magistrat',
        question: 'Que devient la victime, et que faites-vous des scellés ?',
        relances: [
          'L’ITT évolue à la hausse : qu’est-ce que cela change pour votre procédure ?',
          'L’argent saisi peut-il être restitué dès maintenant ?',
        ],
        attendu: 'État de la victime rapporté (ITT initiale de 6 jours, plainte, droits notifiés), évolution médicale suivie et portée à la connaissance du magistrat, sans préjuger de son effet sur la qualification. Couteau et numéraire saisis et placés sous scellés numérotés ; aucune restitution sans décision du magistrat, exploitation technique en attente.',
      },
      {
        id: 'j1o-q6',
        membre: 'Commissaire',
        question: 'À l’issue de la garde à vue, quelles suites proposez-vous au magistrat ?',
        relances: [
          'Et si les charges ne se confirment pas ?',
          'Comment terminez-vous votre appel ?',
        ],
        attendu: 'Suites proposées sans décider à la place du magistrat : présentation au parquet si les charges se confirment, à défaut décision du magistrat sur la remise en liberté et les poursuites. L’appel se termine par une demande d’instructions et la reformulation de celles reçues.',
      },
    ],
  },
];

/** Les deux jeux complets, dans l'ordre de passage conseillé. */
export const EXAMEN_BLANC_SUJETS: ExamenBlancSujet[] = [
  ...EXAMEN_BLANC_JEU1_SUJETS,
  ...EXAMEN_BLANC_JEU2_SUJETS,
];

export function getExamenBlancSujet(id: string): ExamenBlancSujet | undefined {
  return EXAMEN_BLANC_SUJETS.find((s) => s.id === id);
}

/**
 * DTO transmis au candidat Premium avant soumission : sujet, consignes et
 * questions du jury avec leurs relances, mais ni grille, ni corrigé, ni
 * auto-évaluation, ni attendus du jury. Ceux-ci ne sont livrés que par
 * l'API Premium, après soumission de la copie.
 */
export function toPublicSujet(sujet: ExamenBlancSujet): ExamenBlancSujetPublic {
  const {
    grille: _grille,
    grilleTitre: _grilleTitre,
    corrige: _corrige,
    autoEvaluation: _autoEvaluation,
    grilleControleMethode: _grilleControleMethode,
    jury,
    ...publicSujet
  } = sujet;
  return {
    ...publicSujet,
    ...(jury
      ? { juryQuestions: jury.map(({ attendu: _attendu, ...question }) => question) }
      : {}),
  };
}

export function toCorrection(sujet: ExamenBlancSujet): ExamenBlancCorrection {
  return {
    grille: sujet.grille,
    grilleTitre: sujet.grilleTitre,
    corrige: sujet.corrige,
    autoEvaluation: sujet.autoEvaluation,
    grilleControleMethode: sujet.grilleControleMethode,
    juryAttendus: (sujet.jury ?? []).map((q) => ({ id: q.id, attendu: q.attendu })),
  };
}
