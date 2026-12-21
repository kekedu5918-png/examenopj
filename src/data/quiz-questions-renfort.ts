import { type QuizQuestion } from '@/data/types';

/**
 * Renfort des thèmes faibles de la banque quiz (audit 2026-12-20 :
 * nullités 4 questions, nation/paix publique 6, armes 7, circulation,
 * stupéfiants et mineurs/famille 8, biens 10 — contre 34 pour le thème
 * le mieux fourni). Chaque thème est porté à au moins 10 questions.
 *
 * Sources : cours officiels fournis par Kevin (nullités des actes de
 * procédure, nation/État/paix publique, armes et munitions, circulation
 * routière, stupéfiants, mineurs et famille, biens — versions au
 * 01/12/2025) croisés avec les fiches de synthèse du site
 * (`content/cours/*.md`). Aucun fait inventé : chaque bonne réponse est
 * reprise d'un repère explicite du cours ou de la fiche, citée dans
 * l'explication. Les libellés candidat ne contiennent aucun code interne.
 */
export const quizQuestionsRenfort: QuizQuestion[] = [
  // ── Nullités des actes de procédure (4 → 10) ──────────────────────────
  {
    id: 'renfort-nullites-01',
    question: 'Une nullité « textuelle » est une nullité…',
    options: [
      'Prévue expressément par la loi, qui prescrit la formalité à peine de nullité',
      'Prononcée uniquement par le tribunal de police',
      "Toujours relevée d'office, même sans grief pour la partie concernée",
      'Prononcée uniquement à la demande du ministère public, jamais des parties privées',
    ],
    correctIndex: 0,
    theme: 15,
    domaine: 'Procédure pénale',
    article: 'Art. 59, 802 C.P.P.',
    explication:
      'La nullité textuelle est celle que la loi prévoit expressément (« à peine de nullité »), par exemple pour les perquisitions (art. 59 C.P.P.). Hors ordre public, elle suppose une atteinte aux intérêts de la partie concernée (art. 802 C.P.P.).',
  },
  {
    id: 'renfort-nullites-02',
    question: 'Une nullité d’ordre public se distingue d’une nullité d’ordre privé en ce qu’elle…',
    options: [
      'Exige la démonstration d’un grief personnel',
      'Peut être relevée d’office, sans démonstration de grief',
      'Elle est purgée dès la première audience de jugement au fond',
      'Ne peut être soulevée que par la partie justifiant d’un grief',
    ],
    correctIndex: 1,
    theme: 15,
    domaine: 'Procédure pénale',
    article: 'Art. 802 C.P.P.',
    explication:
      'Les nullités d’ordre public protègent les règles fondamentales du fonctionnement du système répressif (organisation, composition et compétences des juridictions, par exemple) : elles peuvent être relevées d’office, sans grief, contrairement aux nullités d’ordre privé soumises à l’art. 802 C.P.P.',
  },
  {
    id: 'renfort-nullites-03',
    question: 'Lorsqu’un acte est annulé, les pièces annulées sont…',
    options: [
      'Conservées au dossier avec une mention d’annulation',
      "Détruites immédiatement par le greffe dès la décision d'annulation",
      'Retirées du dossier et classées au greffe de la cour d’appel',
      'Retirées du dossier et classées au greffe du tribunal correctionnel',
    ],
    correctIndex: 2,
    theme: 15,
    domaine: 'Procédure pénale',
    article: 'Art. 174 C.P.P.',
    explication:
      'Art. 174 C.P.P. : les actes annulés sont retirés du dossier d’information et classés au greffe de la cour d’appel ; il est interdit d’y puiser aucun renseignement contre les parties. Les actes partiellement annulés sont « cancellés » (rayés ou bâtonnés).',
  },
  {
    id: 'renfort-nullites-04',
    question: 'Qui décide si l’annulation s’étend à tout ou partie de la procédure ultérieure ?',
    options: [
      'Le procureur de la République',
      'L’officier de police judiciaire chargé de l’enquête',
      'Le juge des libertés et de la détention',
      'La chambre de l’instruction',
    ],
    correctIndex: 3,
    theme: 15,
    domaine: 'Procédure pénale',
    article: 'Art. 174 C.P.P.',
    explication:
      'Art. 174 C.P.P. : la chambre de l’instruction décide si l’annulation doit être limitée à tout ou partie des actes ou pièces viciés ou s’étendre à tout ou partie de la procédure ultérieure ; elle peut ensuite évoquer l’affaire ou renvoyer le dossier au juge d’instruction.',
  },
  {
    id: 'renfort-nullites-05',
    question: 'Depuis le 30 septembre 2025, le dernier mémoire déposé devant la chambre de l’instruction doit…',
    options: [
      'Récapituler l’ensemble des moyens de nullité, à défaut de quoi ils sont réputés abandonnés',
      "Être déposé uniquement par le ministère public avant l'audience",
      'Ne reprendre que les moyens nouveaux, les moyens anciens étant réputés maintenus',
      'Être visé par le juge d’instruction avant dépôt',
    ],
    correctIndex: 0,
    theme: 15,
    domaine: 'Procédure pénale',
    article: 'Art. 198 C.P.P.',
    explication:
      'Art. 198 C.P.P. modifié, applicable depuis le 30/09/2025 : le dernier mémoire déposé par une partie récapitule l’ensemble des moyens pris de la nullité de la procédure, à défaut de quoi ils sont réputés avoir été abandonnés.',
  },
  {
    id: 'renfort-nullites-06',
    question: 'Après l’avis de fin d’information, le délai pour soulever les nullités est de…',
    options: [
      'Huit jours dans tous les cas, que la personne soit détenue ou libre',
      'Un mois si la personne mise en examen est détenue, trois mois dans les autres cas',
      'Deux mois si la personne mise en examen est détenue, six mois dans les autres cas',
      'Quinze jours si la personne est détenue, un mois sinon',
    ],
    correctIndex: 1,
    theme: 15,
    domaine: 'Procédure pénale',
    article: 'Art. 175 C.P.P.',
    explication:
      'Art. 175 C.P.P. : à l’expiration d’un délai d’un mois si la personne mise en examen est détenue ou de trois mois dans les autres cas, à compter de l’avis de fin d’information, les parties ne sont plus recevables à soulever les nullités (forclusion).',
  },
  // ── Nation, État et paix publique (6 → 10) ────────────────────────────
  {
    id: 'renfort-nation-01',
    question: 'La corruption passive d’un agent public suppose notamment…',
    options: [
      'Un simple retard dans le traitement d’un dossier',
      'La sollicitation ou l’agrément d’offres, promesses, dons ou avantages pour accomplir ou s’abstenir d’accomplir un acte de sa fonction',
      'La personne est l’ascendant, le descendant, le frère, la sœur ou le conjoint de l’auteur, ou tenue au secret professionnel',
      'Percevoir une somme indue au titre d’impôt ou taxe, ou accorder illégalement une exonération ou franchise de droits, contributions, impôts ou taxes publics',
    ],
    correctIndex: 1,
    theme: 4,
    domaine: 'DPS',
    article: 'Art. 432-11 C. pén.',
    explication:
      'Art. 432-11 C. pén. : la corruption passive est le fait, pour une personne dépositaire de l’autorité publique ou chargée d’une mission de service public, de solliciter ou d’agréer des offres, promesses, dons, présents ou avantages pour accomplir ou s’abstenir d’accomplir un acte de sa fonction (10 ans d’emprisonnement et 1 000 000 € d’amende).',
  },
  {
    id: 'renfort-nation-02',
    question: 'Le favoritisme sanctionne le fait, pour un agent public, de…',
    options: [
      'L’outrage est constitué par des paroles, gestes, menaces, écrits ou envois non publics portant atteinte à la dignité ou au respect dû à la fonction, sans violence physique',
      'Procurer ou tenter de procurer à autrui un avantage injustifié dans l’attribution d’un marché public, en méconnaissant les règles garantissant la liberté d’accès et l’égalité des candidats',
      'Signer un marché sans l’avis du comptable public',
      'Percevoir une somme indue au titre d’impôt ou taxe, ou accorder illégalement une exonération ou franchise de droits, contributions, impôts ou taxes publics',
    ],
    correctIndex: 1,
    theme: 4,
    domaine: 'DPS',
    article: 'Art. 432-14 C. pén.',
    explication:
      'Art. 432-14 C. pén. : procurer ou tenter de procurer à autrui un avantage injustifié par un acte contraire aux dispositions législatives ou réglementaires garantissant la liberté d’accès et l’égalité des candidats dans les marchés publics et délégations de service public (2 ans et 200 000 €).',
  },
  {
    id: 'renfort-nation-03',
    question: 'La non-dénonciation de crime n’est pas punissable lorsque…',
    options: [
      'Le crime est déjà connu des services de police',
      'La personne est l’ascendant, le descendant, le frère, la sœur ou le conjoint de l’auteur, ou tenue au secret professionnel',
      "Le crime a été commis à l'étranger par un ressortissant étranger, même si ses effets peuvent encore être prévenus en France par les autorités",
      'La personne est le cousin germain de l’auteur, élevé avec lui au sein du même foyer familial',
    ],
    correctIndex: 1,
    theme: 4,
    domaine: 'DPS',
    article: 'Art. 434-1 C. pén.',
    explication:
      'Art. 434-1 C. pén. : la non-dénonciation d’un crime dont il est encore possible de prévenir ou limiter les effets est punie de 3 ans et 45 000 €, mais elle ne s’applique pas aux ascendants, descendants, frères et sœurs et conjoint de l’auteur, ni aux personnes tenues au secret professionnel ; encore faut-il avoir pu aviser sans risque pour soi ou ses proches.',
  },
  {
    id: 'renfort-nation-04',
    question: 'L’outrage à personne dépositaire de l’autorité publique se distingue de la rébellion en ce que…',
    options: [
      'L’outrage suppose une résistance par violence ou voie de fait',
      'L’outrage est constitué par des paroles, gestes, menaces, écrits ou envois non publics portant atteinte à la dignité ou au respect dû à la fonction, sans violence physique',
      "L'outrage exige des propos rendus publics par voie de presse, quand la rébellion se commet par des paroles non publiques adressées à l'agent",
      'L’outrage est constitué par des propos tenus devant des tiers, sans être adressés à l’agent, dès lors qu’ils portent atteinte à sa dignité ou au respect dû à sa fonction et qu’ils sont portés à sa connaissance',
    ],
    correctIndex: 1,
    theme: 4,
    domaine: 'DPS',
    article: 'Art. 433-5 et 433-6 C. pén.',
    explication:
      'Art. 433-5 C. pén. : l’outrage vise des propos ou actes non publics portant atteinte à la dignité ou au respect dû à la fonction (1 an et 15 000 € pour un dépositaire de l’autorité publique). La rébellion (art. 433-6) suppose au contraire une résistance par violence ou voie de fait.',
  },
  // ── Armes et munitions (7 → 10) ───────────────────────────────────────
  {
    id: 'renfort-armes-01',
    question: 'Dans la classification des armes, la catégorie B correspond aux armes…',
    options: [
      'En acquisition et détention libres',
      'Soumises à déclaration',
      'Soumises à autorisation',
      'Interdites à l’acquisition et à la détention',
    ],
    correctIndex: 2,
    theme: 7,
    domaine: 'DPS',
    article: 'Art. R. 311-2 C.S.I.',
    explication:
      'Classification de l’art. R. 311-2 C.S.I. : catégorie A interdite (A1) ou matériels de guerre (A2), catégorie B soumise à autorisation, catégorie C soumise à déclaration, catégorie D en acquisition et détention libres (pour les armes qui y sont classées).',
  },
  {
    id: 'renfort-armes-02',
    question: 'La catégorie C correspond aux armes…',
    options: [
      'Soumises à déclaration',
      'Soumises à autorisation préfectorale',
      'Réservées aux forces de l’ordre',
      'Libres, sans aucune formalité',
    ],
    correctIndex: 0,
    theme: 7,
    domaine: 'DPS',
    article: 'Art. R. 311-2 C.S.I.',
    explication:
      'Art. R. 311-2 C.S.I. : les armes de catégorie C sont soumises à déclaration (par exemple certaines armes semi-automatiques à faible capacité ou à répétition manuelle), entre la catégorie B (autorisation) et la catégorie D (libre).',
  },
  {
    id: 'renfort-armes-03',
    question:
      'Un individu détient chez lui, sans aucune autorisation, un pistolet de catégorie B. Cette acquisition ou détention non autorisée d’une arme de catégorie A ou B est sanctionnée par…',
    options: [
      'Une contravention de 5e classe, punie d’une amende, sans aucune peine d’emprisonnement encourue pour ces faits',
      'Un délit puni de 5 à 7 ans d’emprisonnement et de 75 000 à 100 000 € d’amende, selon les cas prévus par la loi',
      'Un délit puni de 2 ans d’emprisonnement et de 30 000 € d’amende, comme le port sans motif d’une arme de catégorie C',
      'Un délit puni de 7 ans d’emprisonnement et de 100 000 € d’amende, comme le port sans motif d’une arme de catégorie B',
    ],
    correctIndex: 1,
    theme: 7,
    domaine: 'DPS',
    article: 'Art. 222-52 C. pén.',
    explication:
      'Tu retiens l’art. 222-52 C.P. : l’acquisition ou la détention non autorisée d’une arme de catégorie A ou B est un délit puni de 5 à 7 ans d’emprisonnement et de 75 000 à 100 000 € d’amende, selon les cas. Le piège principal est la dernière option : 7 ans et 100 000 €, c’est la peine du port ou du transport sans motif légitime d’une arme de catégorie A ou B (art. 222-54 C.P.), pas celle de la simple détention non autorisée.',
  },
  // ── Circulation routière (8 → 10) ─────────────────────────────────────
  {
    id: 'renfort-circulation-01',
    question: 'Le refus d’obtempérer « dangereux » se distingue du refus simple notamment par…',
    options: [
      'Le seul fait de ne pas s’arrêter immédiatement',
      'L’exposition d’autrui à un risque de mort ou de blessures, avec une peine aggravée',
      "L'absence de permis de conduire valable au moment du contrôle routier",
      'La durée de la fuite, supérieure à un kilomètre après les sommations des forces de l’ordre',
    ],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    article: 'Art. L. 233-1 et L. 233-1-1 C. route',
    explication:
      'Refus d’obtempérer simple : art. L. 233-1 du code de la route (2 ans et 15 000 €). Refus dangereux, exposant autrui à un risque de mort ou de blessures : art. L. 233-1-1 (5 ans et 75 000 €).',
  },
  {
    id: 'renfort-circulation-02',
    question: 'La conduite après usage de stupéfiants est sanctionnée…',
    options: [
      'Uniquement si un seuil chiffré de concentration est dépassé',
      'Par le code de la route, dès que l’usage est établi par les analyses, et plus lourdement si elle se cumule avec l’alcool',
      "Par une simple contravention, uniquement en cas d'accident corporel causé aux autres usagers de la route",
      'Par le code pénal, dès que l’usage est établi par les analyses toxicologiques, et plus lourdement si elle se cumule avec l’alcool',
    ],
    correctIndex: 1,
    theme: 3,
    domaine: 'DPS',
    article: 'Art. L. 235-1 C. route',
    explication:
      'Art. L. 235-1 du code de la route : conduire après avoir fait usage de stupéfiants est un délit (3 ans et 9 000 €), porté à 5 ans et 15 000 € lorsque la conduite sous stupéfiants se cumule avec l’alcool, sans seuil chiffré comparable à celui de l’alcoolémie.',
  },
  // ── Stupéfiants (8 → 10) ──────────────────────────────────────────────
  {
    id: 'renfort-stupefiants-01',
    question: 'Le régime dérogatoire de la criminalité organisée s’applique…',
    options: [
      'À l’usage simple de stupéfiants',
      'Au trafic de stupéfiants, pas à l’usage simple',
      'À toutes les infractions du code de la santé publique',
      'Uniquement aux infractions commises en bande organisée',
    ],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    article: 'Art. 706-73 C.P.P.',
    explication:
      'Art. 706-73 3° C.P.P. : le trafic de stupéfiants (art. 222-34 à 222-40 C. pén.) relève du régime dérogatoire de la criminalité organisée (garde à vue pouvant aller jusqu’à 96 heures) ; l’usage simple, prévu par le code de la santé publique, n’en relève pas.',
  },
  {
    id: 'renfort-stupefiants-02',
    question: 'L’usage illicite de stupéfiants est prévu par…',
    options: [
      'Le code pénal, au même titre que le trafic',
      'Le code de la santé publique, avec une amende forfaitaire possible',
      'Le code de la route, au même titre que la conduite en état alcoolique caractérisé',
      'Le code des douanes, avec une amende forfaitaire possible',
    ],
    correctIndex: 1,
    theme: 5,
    domaine: 'DPS',
    article: 'Art. L. 3421-1 C.S.P.',
    explication:
      'Art. L. 3421-1 du code de la santé publique : l’usage illicite de stupéfiants est puni d’1 an d’emprisonnement et 3 750 € d’amende, avec une amende forfaitaire délictuelle de 200 € possible ; le trafic relève, lui, du code pénal.',
  },
  // ── Mineurs et famille (8 → 10) ───────────────────────────────────────
  {
    id: 'renfort-mineurs-01',
    question: 'Pour un mineur de 13 à 16 ans, l’atténuation de peine est…',
    options: [
      'Facultative, et ne peut être écartée que sur motivation spéciale du juge',
      'Obligatoire : la peine maximale encourue est réduite de moitié',
      'Obligatoire : la peine maximale encourue est réduite d’un tiers',
      'Laissée à l’appréciation du procureur',
    ],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPG',
    article: 'Art. L. 121-5 C.J.P.M.',
    explication:
      'Art. L. 121-5 du code de la justice pénale des mineurs : pour les 13-16 ans, l’atténuation est obligatoire (maximum légal réduit de moitié). Pour les 16-18 ans, elle est facultative et ne peut être écartée que par motivation spéciale (art. L. 121-7).',
  },
  {
    id: 'renfort-mineurs-02',
    question: 'Un mineur de moins de 13 ans est…',
    options: [
      'Présumé capable de discernement et jugé comme un majeur pour les crimes',
      'Présumé non capable de discernement : aucune peine ne peut être prononcée contre lui',
      'Jugé comme un majeur pour les crimes',
      'Présumé capable de discernement : seule une peine réduite de moitié peut être prononcée',
    ],
    correctIndex: 1,
    theme: 6,
    domaine: 'DPG',
    article: 'Art. L. 11-1 C.J.P.M.',
    explication:
      'Art. L. 11-1 du code de la justice pénale des mineurs : les mineurs de moins de 13 ans sont présumés ne pas être capables de discernement ; aucune peine ne peut être prononcée, seules des mesures éducatives sont possibles si le discernement est établi.',
  },
  // ── Biens (10 → 12, thème historiquement le plus faible en couverture) ─
  {
    id: 'renfort-biens-01',
    question: 'L’extorsion se distingue du vol en ce qu’elle suppose…',
    options: [
      'L’usage d’un faux nom ou d’une fausse qualité, l’abus d’une qualité vraie ou des manœuvres frauduleuses, déterminant une remise au préjudice d’autrui',
      'L’obtention, par violence, menace de violence ou contrainte, d’une signature, d’un engagement, d’une renonciation, d’un secret ou d’un bien',
      'La conscience de l’origine criminelle du bien (crime ou délit) et un comportement de recel (détention, transport…)',
      'Le détournement d’un bien remis à titre de confiance',
    ],
    correctIndex: 1,
    theme: 2,
    domaine: 'DPS',
    article: 'Art. 312-1 C. pén.',
    explication:
      'Art. 312-1 C. pén. : l’extorsion est le fait d’obtenir par violence, menace de violence ou contrainte soit une signature, un engagement ou une renonciation, soit la révélation d’un secret, soit la remise de fonds, valeurs ou d’un bien (7 ans et 100 000 € pour l’extorsion simple).',
  },
  {
    id: 'renfort-biens-02',
    question: 'L’escroquerie suppose, pour être constituée…',
    options: [
      'Une simple mensonge sans manœuvre',
      'L’usage d’un faux nom ou d’une fausse qualité, l’abus d’une qualité vraie ou des manœuvres frauduleuses, déterminant une remise au préjudice d’autrui',
      'Une soustraction de la chose d’autrui',
      'Un détournement de fonds remis en dépôt',
    ],
    correctIndex: 1,
    theme: 2,
    domaine: 'DPS',
    article: 'Art. 313-1 C. pén.',
    explication:
      'Art. 313-1 C. pén. : l’escroquerie est le fait, par l’usage d’un faux nom ou d’une fausse qualité, par l’abus d’une qualité vraie ou par l’emploi de manœuvres frauduleuses, de tromper une personne et de la déterminer à remettre des fonds, valeurs ou biens, à fournir un service ou à consentir un acte opérant obligation ou décharge (5 ans et 375 000 €).',
  },
];
