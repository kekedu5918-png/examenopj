/**
 * Rubrique Méthodologie (lots 1-2) — données publiques de lecture.
 *
 * Frontière d'honnêteté, affichée sur les pages :
 * - Officiel (CPP, art. A13 à A22) : durées, coefficients, note éliminatoire,
 *   seuil de réussite, documents autorisés le jour J.
 * - Formation présentielle : méthode et barème de l'épreuve 1 (structure du
 *   devoir DPG-DPS), transmis par Kevin depuis sa formation OPJ en
 *   présentiel — source canonique dans data/methodo/methode-epreuve1.ts.
 * - Reconstruit (pédagogie) : découpages de temps, grilles des autres
 *   épreuves, attentes prêtées aux correcteurs. Aucun sujet ni rapport de
 *   jury n'est publié ; rien ici ne se présente comme officiel.
 */

export type EtapeParcours = {
  numero: number;
  titre: string;
  objectif: string;
  contenu: string;
  critereSortie: string;
  href: string;
  cta: string;
};

export const PARCOURS_ETAPES: readonly EtapeParcours[] = [
  {
    numero: 0,
    titre: 'Diagnostic',
    objectif: "Savoir d'où tu pars avant de réviser dans le désordre.",
    contenu:
      'Un fait à qualifier (15 min), une articulation de 5 cartouches (15 min), un QCM de méthode, une auto-notation guidée.',
    critereSortie: 'Ton profil s’affiche — connaissances / méthode / temps — avec ton étape d’entrée.',
    href: '/methodologie/diagnostic',
    cta: 'Faire le diagnostic (30 min)',
  },
  {
    numero: 1,
    titre: 'Les formes par cœur',
    objectif: 'Ne plus jamais perdre de points de forme.',
    contenu:
      'Cartouches, en-têtes, formules exactes, structure du rapport, plan type de l’épreuve 1, canevas d’oral : tout ce qui se récite mot pour mot.',
    critereSortie: 'Restituer chaque forme sans modèle, en temps limité.',
    href: '/methodologie/epreuve-1',
    cta: 'Voir la méthode épreuve 1 (plan type et phrases types)',
  },
  {
    numero: 2,
    titre: 'Les gestes, un par un',
    objectif: 'Maîtriser chaque geste isolément avant de les enchaîner.',
    contenu:
      'D’abord le geste central : relever les infractions d’un thème et démontrer chacune (matériel, moral, légal). Puis, un par un : choisir un cadre, statuer sur une personne, calculer un délai, rédiger une cartouche, un PV, un début de rapport, un chapeau d’oral de 20 secondes.',
    critereSortie: '3 exercices réussis par famille d’erreur du catalogue.',
    href: '/methodologie/erreurs',
    cta: 'Travailler par famille d’erreur',
  },
  {
    numero: 3,
    titre: 'Les sujets partiels chronométrés',
    objectif: 'Tenir le temps sur une partie d’épreuve.',
    contenu:
      'Articulation seule, rapport seul, épreuve 1 sur deux faits, oral simulé — grille d’auto-évaluation à chaque fois.',
    critereSortie: 'Finir dans le temps 2 fois de suite, au-dessus du seuil que tu t’es fixé.',
    href: '/methodologie/grilles',
    cta: 'Ouvrir les grilles /20',
  },
  {
    numero: 4,
    titre: 'Les sujets entiers en conditions réelles',
    objectif: 'Répéter le jour J, pas seulement le programme.',
    contenu:
      'Sur papier, code vierge, minuteur visible, téléphone éteint dans une autre pièce. Correction le lendemain, à froid, grille en main.',
    critereSortie: '2 sujets entiers à 10/20 minimum, notés honnêtement.',
    href: '/methodologie/jour-j',
    cta: 'Préparer les conditions réelles',
  },
  {
    numero: 5,
    titre: 'Affûtage',
    objectif: 'Convertir ce que tu sais, ne plus apprendre de neuf.',
    contenu:
      'Tes erreurs personnelles, les formes par cœur, un sujet entier par semaine maximum, un oral par semaine, la checklist jour J.',
    critereSortie: 'Checklist jour J validée. Rien de nouveau dans les 3 dernières semaines.',
    href: '/methodologie/jour-j',
    cta: 'Voir la checklist jour J',
  },
] as const;

export type SegmentTemps = {
  plage: string;
  debutMin: number;
  finMin: number;
  tache: string;
  detail: string;
};

export const DECOUPAGE_E1: readonly SegmentTemps[] = [
  {
    plage: '0:00 – 0:20',
    debutMin: 0,
    finMin: 20,
    tache: 'Brouillon : deux lectures et tableau contextualisation / conceptualisation',
    detail:
      'Pas de recto-verso, pages numérotées. Deux lectures du thème, puis le tableau à deux colonnes : contextualisation (les éléments du thème) face à conceptualisation (les éléments constitutifs).',
  },
  {
    plage: '0:20 – 0:35',
    debutMin: 20,
    finMin: 35,
    tache: 'Plan détaillé au brouillon',
    detail:
      'Un développement par infraction. Pour chacune, note au brouillon : aggravantes, degré de participation, causes d’irresponsabilité. Vérifie chaque qualification dans le code — jamais de mémoire approximative.',
  },
  {
    plage: '0:35 – 2:40',
    debutMin: 35,
    finMin: 160,
    tache: 'Rédaction, un développement par infraction',
    detail:
      'Budget de temps par développement proportionnel à son poids. Un développement qui déborde se clôt proprement : ne sacrifie jamais le dernier.',
  },
  {
    plage: '2:40 – 3:00',
    debutMin: 160,
    finMin: 180,
    tache: 'Relecture protégée',
    detail: 'Articles cités, noms, conclusion par personne, orthographe des qualifications. Ce temps ne se négocie pas.',
  },
] as const;

export const DECOUPAGE_E2: readonly SegmentTemps[] = [
  {
    plage: '0:00 – 0:25',
    debutMin: 0,
    finMin: 25,
    tache: 'Lecture active double',
    detail:
      'D’abord l’histoire (qui, quoi, quand, où), ensuite la procédure : cadre, statuts, délais, actes imposés par la consigne. Frise chronologique au brouillon, qualifications Q1, Q2… posées dès maintenant.',
  },
  {
    plage: '0:25 – 0:40',
    debutMin: 25,
    finMin: 40,
    tache: 'Squelette de l’articulation au brouillon',
    detail:
      'Liste numérotée des PV dans l’ordre chronologique, qualité du rédacteur, actes « par PV séparé », avis (parquet, avocat, médecin, famille), scellés.',
  },
  {
    plage: '0:40 – 2:10',
    debutMin: 40,
    finMin: 130,
    tache: 'Articulation au propre',
    detail:
      'La rédaction qui pèse le plus lourd en formation : sécurise-la d’abord. Cartouches télégraphiques, tirets, renvois aux qualifications.',
  },
  {
    plage: '2:10 – 3:00',
    debutMin: 130,
    finMin: 180,
    tache: 'PV rédigés intégralement demandés par la consigne',
    detail: 'Formes par cœur, cartouches complètes. Lis la consigne : le sujet peut demander d’autres PV que ceux que tu as répétés.',
  },
  {
    plage: '3:00 – 3:45',
    debutMin: 180,
    finMin: 225,
    tache: 'Rapport de synthèse',
    detail: 'Forme fixe mémorisée : en-tête, objet, affaire, références, pièces jointes, puis faits → enquête → conclusion qualifiée.',
  },
  {
    plage: '3:45 – 4:00',
    debutMin: 225,
    finMin: 240,
    tache: 'Relecture protégée',
    detail:
      'Cohérence du cadre du premier au dernier acte, heures et délais, numérotation, renvois, noms. Ce temps ne se négocie pas.',
  },
] as const;

/** Règle de repli épreuve 2 — recommandation pédagogique, pas une consigne officielle. */
export const REPLI_E2 =
  'À 3:00, articulation pas finie ? Clôture-la en télégraphique (cartouches courtes, numérotation continue) et passe au rapport. Un rapport absent coûte plus cher qu’une articulation raccourcie : on ne note pas une rédaction qui n’existe pas.';

export const DECOUPAGE_ORAL_PREP: readonly SegmentTemps[] = [
  {
    plage: '0 – 10 min',
    debutMin: 0,
    finMin: 10,
    tache: 'Lecture et qualifications',
    detail: 'Faits, personnes, qualifications avec articles. Ce qui n’est pas qualifié ne sera pas dit.',
  },
  {
    plage: '10 – 20 min',
    debutMin: 10,
    finMin: 20,
    tache: 'Cadre et actes',
    detail: 'Cadre d’enquête, statuts, actes accomplis et à accomplir, délais en cours et leur point de départ.',
  },
  {
    plage: '20 – 30 min',
    debutMin: 20,
    finMin: 30,
    tache: 'Canevas d’exposé — trame en 3 temps',
    detail: 'Trame officielle en 3 temps (chapeau → déroulé circonstancié → suites judiciaires), préparée avec l’aide-mémoire en 5 blocs qui en dérive : chapeau (qui je suis, service, affaire) → faits → qualifications → actes et état de l’enquête → demandes et suites proposées.',
  },
  {
    plage: '30 – 40 min',
    debutMin: 30,
    finMin: 40,
    tache: 'Anticipation des questions',
    detail:
      'Pourquoi ce cadre, pourquoi cette mesure, quid des droits, des scellés, de la victime, des suites. Vérification des articles dans le code.',
  },
] as const;

/**
 * Les 5 blocs de l’exposé oral : aide-mémoire dérivé de la trame officielle
 * en 3 temps (chapeau introductif → déroulé circonstancié → suites
 * judiciaires envisageables), qui reste la structure de référence.
 * Les blocs 2 à 4 détaillent le déroulé, le bloc 5 ouvre les suites.
 */
export const ORAL_BLOCS_EXPOSE: readonly { titre: string; detail: string }[] = [
  { titre: 'Chapeau', detail: 'Qui je suis, mon service, l’affaire — environ 20 secondes.' },
  { titre: 'Faits chronologiques', detail: 'Les faits, dans l’ordre, heures à l’appui, sans digression.' },
  { titre: 'Qualifications avec articles', detail: 'Chaque qualification nommée et sourcée par son article.' },
  { titre: 'Actes accomplis et état de l’enquête', detail: 'Ce qui est fait, ce qui est en cours, ce qui reste à faire.' },
  { titre: 'Demandes et suites proposées', detail: 'Demandes précises (prolongation, présentation, actes à accomplir) : tu proposes, le magistrat décide.' },
] as const;

/** Conduite pendant les questions du jury / du magistrat (méthode de base, gratuit). */
export const ORAL_CONDUITE_QUESTIONS: readonly string[] = [
  'Répondre court : une question, une réponse, puis s’arrêter.',
  'Justifier par le texte : citer l’article qui fonde la réponse.',
  'Savoir dire « je vérifie dans le code » plutôt que bluffer sur un point incertain.',
  'Reconnaître un point faible plutôt que l’inventer : ce qui n’est pas dans le dossier se dit comme tel.',
] as const;

export type FamilleErreur = {
  id: string;
  titre: string;
  exempleFautif: string;
  annotation: string;
  correction: string;
  fiche: { href: string; label: string };
  exercice: { href: string; label: string };
};

export const ERREUR_FAMILLES: readonly FamilleErreur[] = [
  {
    id: 'cadre',
    titre: 'Cadre d’enquête',
    exempleFautif: '« L’enquête de flagrance se poursuit trois jours après les faits, sans autre mention. »',
    annotation:
      'La flagrance suppose un critère de l’art. 53 CPP et une proximité dans le temps. Un cadre faux — ou qui change sans justification — contamine tous les actes qui suivent.',
    correction:
      'Annonce le cadre dès la première cartouche, justifie-le, tiens-le jusqu’au bout. S’il bascule, écris la bascule et sa base légale.',
    fiche: { href: '/fondamentaux/police-judiciaire-actes', label: 'Fiche fondamentaux — actes de police judiciaire' },
    exercice: { href: '/entrainement/parcours/cadres-enquetes', label: 'Parcours cadres d’enquête' },
  },
  {
    id: 'statut-personnes',
    titre: 'Statut des personnes',
    exempleFautif: '« Le suspect est entendu comme témoin, puis ses droits lui sont notifiés en fin d’audition. »',
    annotation:
      'Dès qu’il existe des raisons plausibles de la soupçonner, une personne ne s’entend plus comme témoin : audition libre ou garde à vue, droits notifiés avant les questions.',
    correction:
      'Pour chaque personne, écris son statut (victime, témoin, mis en cause) et le régime d’audition qui va avec, dès sa première apparition.',
    fiche: { href: '/fondamentaux/garde-a-vue-audition-libre', label: 'Fiche fondamentaux — garde à vue et audition libre' },
    exercice: { href: '/methodologie/epreuve-2', label: 'Méthode épreuve 2 — statuer sur chaque personne' },
  },
  {
    id: 'delais',
    titre: 'Délais et points de départ',
    exempleFautif: '« Placé en garde à vue à 14 h 00 (interpellation à 11 h 30), la mesure prend fin le lendemain à 14 h 00. »',
    annotation:
      'Le délai de garde à vue court à partir de l’heure de l’interpellation, pas de l’heure du placement formel. Un point de départ faux fausse toute la chronologie de la mesure.',
    correction: 'Horodate l’interpellation, fais courir le délai depuis cette heure, et écris l’heure de fin de mesure dans la cartouche.',
    fiche: { href: '/fondamentaux/garde-a-vue-audition-libre', label: 'Fiche fondamentaux — garde à vue et audition libre' },
    exercice: { href: '/entrainement/articulation', label: 'Exercice d’articulation' },
  },
  {
    id: 'droits',
    titre: 'Droits et notifications',
    exempleFautif: '« Il est procédé à l’audition du gardé à vue, qui reconnaît les faits. Ses droits lui ont été notifiés. »',
    annotation:
      'Une notification affirmée après coup, sans heure ni contenu, ne vaut pas notification. Le correcteur cherche : quels droits, à quelle heure, quelle réponse de l’intéressé.',
    correction: 'Notification immédiate, complète, horodatée, avec la réponse de la personne (avocat demandé ou non, personne à prévenir, médecin).',
    fiche: { href: '/fondamentaux/garde-a-vue-audition-libre', label: 'Fiche fondamentaux — garde à vue et audition libre' },
    exercice: { href: '/entrainement/redaction-pv', label: 'Atelier rédaction de PV' },
  },
  {
    id: 'fouilles-perquisitions',
    titre: 'Fouilles et perquisitions',
    exempleFautif: '« Perquisition au domicile du mis en cause à 22 h 40, en enquête préliminaire, sans autre mention. »',
    annotation:
      'Deux fautes en une phrase : en préliminaire, la perquisition exige en principe l’assentiment exprès de l’occupant ; et les heures légales doivent être respectées ou la dérogation justifiée.',
    correction: 'Écris le cadre, l’assentiment ou l’autorisation selon le cadre, les heures, les personnes présentes et les saisies opérées.',
    fiche: { href: '/fondamentaux/police-judiciaire-actes', label: 'Fiche fondamentaux — actes de police judiciaire' },
    exercice: { href: '/entrainement/redaction-pv', label: 'Atelier rédaction de PV' },
  },
  {
    id: 'qualifications-voisines',
    titre: 'Qualifications voisines',
    exempleFautif: '« En échangeant l’étiquette de prix avant de passer en caisse, l’auteur a commis un vol. »',
    annotation:
      'La remise par la caissière est volontaire mais trompée : la manœuvre qui la détermine, c’est l’escroquerie, pas le vol. Confondre les deux, c’est rater l’élément qui les distingue.',
    correction: 'Pour chaque voisine écartée, une phrase : l’élément qui la distingue, et pourquoi les faits le remplissent ou non.',
    fiche: { href: '/infractions', label: 'Référentiel des infractions' },
    exercice: { href: '/methodologie/diagnostic', label: 'Diagnostic — mini-sujet épreuve 1' },
  },
  {
    id: 'aggravantes',
    titre: 'Aggravantes non démontrées',
    exempleFautif: '« Les violences sont aggravées par la vulnérabilité de la victime, âgée de 74 ans. »',
    annotation: 'L’âge ne vaut pas vulnérabilité établie. Une aggravante affirmée sans démonstration à partir des faits ne rapporte rien — et décrédibilise le reste.',
    correction: 'Pour chaque aggravante : le texte, puis le fait précis qui la remplit (état apparent, connu de l’auteur, constaté). Sinon, écarte-la explicitement.',
    fiche: { href: '/fondamentaux/circonstances-aggravantes', label: 'Fiche fondamentaux — circonstances aggravantes' },
    exercice: { href: '/methodologie/epreuve-1', label: 'Méthode épreuve 1 — PRQC' },
  },
  {
    id: 'participation-tentative',
    titre: 'Participation et tentative',
    exempleFautif: '« Le second individu, qui faisait le guet, est coauteur du cambriolage. »',
    annotation:
      'Faire le guet, c’est en principe de la complicité par aide ou assistance, pas de la coaction. Et pas de tentative sans commencement d’exécution ni absence de désistement volontaire : les deux se discutent.',
    correction: 'Discute à chaque fois : auteur, coauteur ou complice (par quel mode) ; tentative (commencement d’exécution, désistement) dès que les faits la posent.',
    fiche: { href: '/infractions', label: 'Référentiel des infractions' },
    exercice: { href: '/methodologie/epreuve-1', label: 'Méthode épreuve 1 — PRQC' },
  },
  {
    id: 'avis-horodatages',
    titre: 'Avis et horodatages',
    exempleFautif: '« Le parquet est avisé. L’avocat commis d’office est contacté. »',
    annotation: 'Un avis sans heure est invérifiable, donc non noté. Parquet, avocat, médecin, famille : chaque avis se prouve par son horodatage et son résultat.',
    correction: 'Chaque avis = une ligne horodatée : qui, à quelle heure, par quel moyen, avec quelle réponse ou décision.',
    fiche: { href: '/fondamentaux/garde-a-vue-audition-libre', label: 'Fiche fondamentaux — garde à vue et audition libre' },
    exercice: { href: '/entrainement/articulation', label: 'Exercice d’articulation' },
  },
  {
    id: 'scelles',
    titre: 'Scellés et pièces jointes',
    exempleFautif: '« Le couteau retrouvé sur place est conservé au service. »',
    annotation: 'Un objet saisi qui n’est ni inventorié ni placé sous scellés est une chaîne de conservation rompue — et un point de régularité perdu.',
    correction: 'Saisie = inventaire, placement sous scellés numérotés, mention dans l’articulation et dans les pièces jointes du rapport.',
    fiche: { href: '/fondamentaux/police-judiciaire-actes', label: 'Fiche fondamentaux — actes de police judiciaire' },
    exercice: { href: '/entrainement/rapport-synthese', label: 'Atelier rapport de synthèse' },
  },
  {
    id: 'competence-territoriale',
    titre: 'Compétence territoriale',
    exempleFautif: '« Les constatations se poursuivent dans le département voisin, l’enquête suivant son cours. »',
    annotation:
      'Hors ressort, l’OPJ n’est pas automatiquement compétent : extension ou dessaisissement, ça se traite comme un point de droit, pas en silence.',
    correction: 'Un acte sort du ressort ? Écris la base de l’extension (conditions, avis au parquet) ou le renvoi au service compétent.',
    fiche: { href: '/fondamentaux/police-judiciaire-actes', label: 'Fiche fondamentaux — actes de police judiciaire' },
    exercice: { href: '/methodologie/epreuve-2', label: 'Méthode épreuve 2' },
  },
  {
    id: 'forme',
    titre: 'Forme des écrits',
    exempleFautif: 'Une cartouche d’articulation rédigée en phrases complètes, sans date, sans heure, sans qualité du rédacteur.',
    annotation:
      'L’articulation est télégraphique : numéro, date, heure, qualité, titre en capitales, tirets brefs. La forme narrative fait perdre du temps à écrire et des points à la lecture.',
    correction: 'Cartouches par cœur (étape 1), rédaction en tirets : saisine, constatations, actes, avis, renvois.',
    fiche: { href: '/methodologie/epreuve-2', label: 'Méthode épreuve 2 — cartouches' },
    exercice: { href: '/entrainement/articulation', label: 'Exercice d’articulation' },
  },
  {
    id: 'temps',
    titre: 'Gestion du temps',
    exempleFautif: 'Une copie d’épreuve 1 dont le dernier développement — le fait le plus grave — tient en quatre lignes bâclées.',
    annotation: 'Le temps n’a pas été budgété : les premiers développements ont tout absorbé. Le correcteur note ce qui est écrit, pas ce que tu savais.',
    correction: 'Budget par développement fixé au brouillon, montre visible, relecture protégée : un développement qui déborde se clôt, il ne dévore pas les autres.',
    fiche: { href: '/methodologie/epreuve-1', label: 'Méthode épreuve 1 — découpage des 3 h' },
    exercice: { href: '/entrainement/examen-blanc', label: 'Examen blanc chronométré' },
  },
  {
    id: 'posture-orale',
    titre: 'Posture orale',
    exempleFautif: '« Alors euh, en fait, on a été appelés pour un truc, et du coup on a mis le gars en garde à vue. »',
    annotation:
      'À l’oral, tu rends compte à un magistrat : chapeau complet, faits chronologiques, qualifications avec articles, demandes précises — sans familiarité et sans lire ton brouillon.',
    correction: 'Chapeau en 20 secondes, trame en 3 temps tenue (aide-mémoire en 5 blocs dans l’ordre), réponses courtes justifiées par le texte ; savoir dire « je vérifie dans le code » plutôt que bluffer.',
    fiche: { href: '/methodologie/epreuve-3', label: 'Méthode épreuve 3 — oral' },
    exercice: { href: '/methodologie/epreuve-3', label: 'S’entraîner à l’oral seul' },
  },
] as const;

export type CritereGrille = { label: string; max: number; aide: string };
export type Grille = {
  id: 'e1' | 'e2' | 'oral';
  titre: string;
  duree: string;
  criteres: readonly CritereGrille[];
  plafond: string;
};

export const GRILLES: readonly Grille[] = [
  {
    id: 'e1',
    titre: 'Épreuve 1 — Droit pénal général et spécial',
    duree: '3 h · coefficient 2',
    criteres: [
      {
        label: 'Démonstration (barème de formation)',
        max: 15,
        aide: 'Pour chaque infraction, dans l’ordre : matériel contextualisé, moral contextualisé, phrase légale PRQC (prévu, réprimé, qualification, classification), circonstances aggravantes démontrées une à une, degré de participation, responsabilité. −5 points par mauvaise infraction identifiée, à déduire du total.',
      },
      {
        label: 'Introduction',
        max: 1,
        aide: '« Dans le thème proposé, il est possible de relever les faits suivants : » puis la liste numérotée des infractions simples contextualisées, sans aggravation.',
      },
      {
        label: 'Présentation',
        max: 2,
        aide: 'Copie lisible et terminée dans les 3 heures, développements titrés comme dans l’introduction, transitions présentes.',
      },
      {
        label: 'Conclusion',
        max: 2,
        aide: 'Par personne (« X pourrait être poursuivi comme : auteur / coauteur / complice de… »), puis concours d’infractions (art. 132-2, 132-3 et 132-4 du code pénal) s’il y a lieu.',
      },
    ],
    plafond:
      'Barème de la formation présentielle DPG-DPS : démonstration 15, introduction 1, présentation 2, conclusion 2 — et −5 points par mauvaise infraction identifiée. Note de 5/20 ou moins : éliminatoire. Ce barème de formation n’est pas le barème du jury, qui n’est pas publié.',
  },
  {
    id: 'e2',
    titre: 'Épreuve 2 — Procédure pénale',
    duree: '4 h · coefficient 3',
    criteres: [
      {
        label: 'Articulation de la procédure (au sens large)',
        max: 12,
        aide: 'Tous les actes, dans l’ordre, numérotés, qualités indiquées ; cadre justifié au départ et tenu jusqu’au dernier acte ; avis horodatés (parquet, avocat, médecin, famille : heure et résultat) ; qualifications Q1, Q2… posées en toutes lettres à la saisine, réutilisées partout, nouveau numéro à chaque évolution. Repères internes indicatifs : chronologie et exhaustivité ≈ 6, cadre ≈ 3, avis et droits ≈ 2, cohérence interne de l’articulation ≈ 1.',
      },
      {
        label: 'PV rédigés intégralement : forme et régularité',
        max: 4,
        aide: 'Dans les examens blancs du site : 2 points par PV rédigé. Cartouches complètes, actes réguliers, aucun statut faux.',
      },
      {
        label: 'Rapport de synthèse : forme fixe, synthèse, qualifications',
        max: 4,
        aide: 'Il synthétise et qualifie ; il ne récite pas l’articulation. Articulation, PV et rapport racontent la même procédure.',
      },
    ],
    plafond:
      'Convention du site (reconstruction, pas le barème du jury, qui n’est pas publié) : articulation 12, PV rédigés 4, rapport 4 — la même pour cette grille, les copies de calibration et les examens blancs. Plafond de reconstruction : si le cadre est faux dès le départ, si le rapport est absent ou si la copie est inachevée, plafonne ta note à 9/20. Dans les exercices de formation, l’articulation pèse le plus lourd des trois rédactions : la grille reflète cet ordre de grandeur.',
  },
  {
    id: 'oral',
    titre: 'Épreuve 3 — Oral, compte rendu au magistrat',
    duree: '40 min de préparation + 20 min · coefficient 1',
    criteres: [
      { label: 'Chapeau complet', max: 2, aide: 'Qui je suis, service, affaire — en environ 20 secondes.' },
      { label: 'Faits chronologiques et qualifiés', max: 4, aide: 'Des faits, puis des qualifications avec articles.' },
      { label: 'Cadre et régularité des actes', max: 4, aide: 'Cadre annoncé, statuts justes, actes réguliers.' },
      { label: 'Délais maîtrisés', max: 3, aide: 'Points de départ et heures de fin énoncés sans hésitation.' },
      { label: 'Demandes précises au magistrat', max: 3, aide: 'Des demandes, pas des décisions prises à sa place.' },
      { label: 'Réponses aux questions', max: 2, aide: 'Court, justifié par le texte, sans bluff.' },
      { label: 'Posture et clarté', max: 2, aide: 'Ton de compte rendu, pas de lecture du brouillon.' },
    ],
    plafond: 'Plafond de reconstruction : si le cadre n’est jamais annoncé ou si un délai central est faux, plafonne ta note à 9/20.',
  },
] as const;

/** Seuils d’interprétation des grilles — reconstruction pédagogique, jamais officiels. */
export const GRILLE_SEUILS: readonly { min: number; label: string }[] = [
  { min: 14, label: 'Solide : convertis ce niveau en conditions réelles, sur un sujet entier.' },
  { min: 12, label: 'Niveau de passage plausible : la marge se joue sur la famille d’erreur dominante.' },
  { min: 10, label: 'Juste au seuil : une épreuve à 10 ne compense pas une note éliminatoire ailleurs.' },
  { min: 0, label: 'Sous le seuil : retravailler d’abord la famille d’erreur la plus coûteuse, pas tout le programme.' },
] as const;

export const REGLES_AUTO_NOTATION: readonly string[] = [
  'Note à froid, le lendemain, grille sous les yeux. Jamais à chaud.',
  'Aucun point pour « je le savais mais je ne l’ai pas écrit » : le correcteur ne note que la copie.',
  'Applique les plafonds avant d’additionner : une faute centrale plafonne, elle ne se compense pas.',
  'Copie limite (autour de 10) ? Note-la deux fois, à un jour d’intervalle, garde la plus basse — comme la seconde correction des notes éliminatoires.',
  'Chaque notation se termine par la famille d’erreur à retravailler. Une note sans ça ne sert à rien.',
] as const;

/* ------------------------------------------------------------------ */
/* Diagnostic d’entrée — parties rédactionnelles (auto-notation guidée) */
/* ------------------------------------------------------------------ */

export const DIAGNOSTIC_MINI_SUJET_E1 = {
  titre: 'Mini-sujet épreuve 1 — un fait à qualifier (15 min)',
  enonce:
    'Dans un magasin, L. détache l’étiquette d’un article affiché à 120 € et la remplace par celle d’un article à 30 €. Il présente l’article en caisse, paie 30 € à la caissière qui ne remarque rien, et quitte le magasin avec l’article.',
  consigne: 'En une dizaine de lignes : démontre la qualification dans l’ordre de la copie — élément matériel appliqué aux faits, élément moral, puis phrase légale PRQC (faits prévus par l’article…, réprimés par l’article…, constituent…, qui est un…). Discute la qualification voisine que tu écartes.',
  dureeMin: 15,
  attendus: [
    'L’article exact de l’escroquerie est cité (art. 313-1 du code pénal).',
    'La manœuvre frauduleuse est identifiée : la substitution d’étiquette.',
    'La remise est rattachée à la tromperie : la caissière remet l’article parce qu’elle est trompée sur le prix.',
    'L’élément moral est appliqué : L. agit sciemment, dans le but de payer un prix minoré.',
    'Le vol est écarté et justifié : pas de soustraction contre le gré du détenteur, la remise est volontaire mais viciée.',
    'La conclusion est nette : une qualification retenue, une écartée, sans fait de procédure glissé dans la copie.',
  ],
} as const;

export const DIAGNOSTIC_MINI_ARTICULATION = {
  titre: 'Mini-articulation — 5 cartouches (15 min)',
  enonce:
    'Le 3 mars à 9 h 12, Mme V. se présente au service pour déposer plainte : son téléphone a été volé la veille dans un café. Les images de vidéosurveillance du café, réquisitionnées le même jour, montrent un homme identifié comme M. D. Le 4 mars à 7 h 05, M. D. est interpellé à son domicile et placé en garde à vue ; le parquet est avisé à 7 h 20.',
  consigne: 'Rédige l’articulation de cette enquête en 5 cartouches numérotées, style télégraphique : date, heure, qualité du rédacteur, titre en capitales, tirets brefs.',
  dureeMin: 15,
  attendus: [
    'Numérotation continue des 5 cartouches, dans l’ordre chronologique.',
    'Chaque cartouche porte date, heure et qualité du rédacteur (OPJ / APJ).',
    'Titres en capitales et style télégraphique (tirets), pas de phrases narratives.',
    'La saisine et la plainte de la victime ouvrent l’articulation.',
    'L’avis au parquet est horodaté (7 h 20) dans la cartouche de placement en garde à vue.',
    'Les droits du gardé à vue sont mentionnés comme notifiés au placement.',
  ],
} as const;

export type ProfilDiagnostic = { connaissances: number; methode: number; temps: number };

/** Étape d’entrée recommandée à partir du profil (parts de 0 à 1 par axe). */
export function etapeRecommandee(profil: ProfilDiagnostic): { numero: number; message: string } {
  const axes = [profil.connaissances, profil.methode, profil.temps];
  if (axes.some((a) => a < 0.4)) {
    return {
      numero: 1,
      message:
        'Commence à l’étape 1 (formes par cœur) et consolide l’axe le plus faible avec les fiches liées dans le catalogue d’erreurs : sans formes ni bases, les sujets entiers ne servent à rien.',
    };
  }
  if (profil.methode < 0.7 || profil.temps < 0.7) {
    return {
      numero: 2,
      message: 'Tes bases tiennent : entre à l’étape 2 (les gestes, un par un) en ciblant les familles d’erreurs repérées dans le diagnostic.',
    };
  }
  return {
    numero: 3,
    message: 'Bases et méthode sont là : entre à l’étape 3 (sujets partiels chronométrés) et passe vite aux sujets entiers en conditions réelles.',
  };
}

export type RecommandationAxeDiagnostic = {
  axe: string;
  /** Score affiché tel quel : pourcentage, ou « Tenus » / « Non tenus » pour les délais. */
  score: string;
  action: string;
  href: string;
  cta: string;
};

const pct = (part: number) => `${Math.round(part * 100)} %`;

/**
 * Actions concrètes par axe, construites uniquement depuis les scores déjà
 * calculés par le diagnostic (aucune donnée nouvelle). L'ancien axe unique
 * « temps » est séparé en deux indicateurs honnêtes : le score du QCM
 * méthode (`scoreQcm`, pur) et le respect des délais des deux rédactions
 * (`finiATemps`, booléen — jamais converti en pourcentage fabriqué).
 * `profil.temps` reste calculé comme avant pour l'étape recommandée et
 * l'historique local : c'est le QCM plafonné à 50 % si un délai a sauté.
 */
export function recommandationsDiagnostic(
  profil: ProfilDiagnostic,
  details: { scoreQcm: number; finiATemps: boolean },
): RecommandationAxeDiagnostic[] {
  return [
    {
      axe: 'Connaissances (mini-sujet épreuve 1)',
      score: pct(profil.connaissances),
      action:
        profil.connaissances < 0.4
          ? 'Reprends les qualifications dans les fiches fondamentaux, puis refais un mini-sujet.'
          : profil.connaissances < 0.7
            ? 'Travaille la démonstration dans l’ordre de la copie (matériel, moral, phrase légale) avec la méthode de l’épreuve 1.'
            : 'Entretiens par des sujets partiels chronométrés, notés avec les grilles /20.',
      href: profil.connaissances < 0.4 ? '/fondamentaux' : profil.connaissances < 0.7 ? '/methodologie/epreuve-1' : '/methodologie/grilles',
      cta: profil.connaissances < 0.4 ? 'Ouvrir les fiches fondamentaux' : profil.connaissances < 0.7 ? 'Voir la méthode épreuve 1' : 'Ouvrir les grilles /20',
    },
    {
      axe: 'Méthode (mini-articulation)',
      score: pct(profil.methode),
      action:
        profil.methode < 0.4
          ? 'Reprends les formes par cœur : cartouches, en-têtes et plan type (étape 1 du parcours).'
          : profil.methode < 0.7
            ? 'Enchaîne les gestes un par un en ciblant tes familles d’erreurs dans le catalogue.'
            : 'Teste l’articulation en exercice chronométré, cartouches dans l’ordre.',
      href: profil.methode < 0.4 ? '/methodologie/epreuve-1' : profil.methode < 0.7 ? '/methodologie/erreurs' : '/entrainement/articulation',
      cta: profil.methode < 0.4 ? 'Voir les formes par cœur (épreuve 1)' : profil.methode < 0.7 ? 'Travailler mes familles d’erreurs' : 'Faire l’exercice d’articulation',
    },
    {
      axe: 'Réflexes méthode (QCM)',
      score: pct(details.scoreQcm),
      action:
        details.scoreQcm < 0.7
          ? 'Relis les découpages de temps et la règle de repli de l’épreuve 2, puis refais un diagnostic pour retester ces réflexes.'
          : 'Réflexes en place : maintiens-les en conditions réelles, minuteur visible.',
      href: details.scoreQcm < 0.7 ? '/methodologie/epreuve-2' : '/methodologie/jour-j',
      cta: details.scoreQcm < 0.7 ? 'Voir la méthode épreuve 2' : 'Préparer les conditions réelles',
    },
    {
      axe: 'Délais des rédactions',
      score: details.finiATemps ? 'Tenus' : 'Non tenus',
      action: details.finiATemps
        ? 'Les deux rédactions ont été finies dans le temps : conserve ce rythme sur un sujet entier.'
        : 'Au moins une rédaction a dépassé son délai : refais une partie chronométrée en t’arrêtant au minuteur, notée avec les grilles.',
      href: details.finiATemps ? '/methodologie/jour-j' : '/methodologie/grilles',
      cta: details.finiATemps ? 'Préparer un sujet entier' : 'Ouvrir les grilles /20',
    },
  ];
}
