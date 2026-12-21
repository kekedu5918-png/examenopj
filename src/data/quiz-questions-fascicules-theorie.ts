import type { QuizQuestion } from '@/data/types';

/**
 * QCM dérivés des supports officiels F08–F14 (programme juin 2026) : formulations interrogatives,
 * pas de pseudo-définitions du type « X est : ». Bonne réponse en position B (index 1) pour ~65 % des items.
 */
export const quizQuestionsFasciculesTheorie: QuizQuestion[] = [
  // ─── F08 Libertés publiques ───
  {
    id: 'f08-q-001',
    question:
      'Face à une ingérence de l’autorité publique dans une liberté fondamentale, quel test le juge européen retient-il en substance pour valider la mesure ?',
    options: [
      'De la légalité des délits et des peines (DDHC et jurisprudence CEDH / Conseil constitutionnel)',
      'Elle doit être prévue par la loi, poursuivre un but légitime et être nécessaire et proportionnée',
      'Elle n’est jamais justiciable devant un juge si le ministre l’a signée',
      'Que l’ingérence soit adaptée au but poursuivi et n’aille pas au-delà du nécessaire',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      "Toute ingérence dans une liberté conventionnelle doit passer un triple test : prévue par la loi accessible et prévisible, poursuivant un but légitime, et nécessaire dans une société démocratique, c'est-à-dire proportionnée au but visé.",
  },
  {
    id: 'f08-q-002',
    question:
      'Le principe « nul ne peut être soumis qu’à la peine prévue… avant la commission de l’infraction » relève surtout de quel ensemble de garanties ?',
    options: [
      'De la légalité des délits et des peines (DDHC et jurisprudence CEDH / Conseil constitutionnel)',
      'Elle doit être prévue par la loi, poursuivre un but légitime et être nécessaire et proportionnée',
      'Que l’ingérence soit adaptée au but poursuivi et n’aille pas au-delà du nécessaire',
      'Des seules contraventions de police',
    ],
    correctIndex: 0,
    theme: 8,
    domaine: 'DPS',
    explication:
      "C'est le principe de légalité des délits et des peines : art. 8 de la Déclaration de 1789, art. 7 de la Convention européenne des droits de l'homme et art. 111-3 du Code pénal. Nul ne peut être puni d'une peine non prévue par la loi avant les faits.",
  },
  {
    id: 'f08-q-003',
    question:
      'À quoi sert principalement la Question prioritaire de constitutionnalité (Q.P.C.) dans la pratique du droit répressif ?',
    options: [
      'Parce que la responsabilité de l’État du fait du service de la justice peut être engagée, en principe pour faute lourde, et sans faute pour une détention provisoire injustifiée',
      'Faire contrôler une disposition légale déjà en vigueur : le juge du fond transmet la question à la Cour de cassation ou au Conseil d’État, qui peut la renvoyer au Conseil constitutionnel',
      'Suspendre automatiquement toute procédure pénale pendant cinq ans',
      'Visiter, souvent de façon inopinée, les lieux de privation de liberté et rendre compte des conditions de détention (protection contre les traitements inhumains ou dégradants)',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      "Art. 61-1 de la Constitution : le juge du fond transmet la QPC à la Cour de cassation ou au Conseil d'État, qui décide du renvoi au Conseil constitutionnel.",
  },
  {
    id: 'f08-q-004',
    question:
      'Lorsqu’un justiciable invoque l’article 5 § 1 de la CEDH (droit à la liberté et à la sûreté), quel garde-fou structure le contrôle de la privation de liberté en France ?',
    options: [
      'Le contrôle judiciaire par une autorité judiciaire, notamment le JLD pour les mesures privatives de liberté',
      'Parce qu’il faut concilier libertés, ordre public et proportionnalité des mesures de dispersion ou d’interdiction',
      'La seule possibilité de saisiner est le défenseur des droits',
      'Le respect du droit au respect de la vie privée ; les ingérences doivent être prévues par la loi et proportionnées',
    ],
    correctIndex: 0,
    theme: 8,
    domaine: 'DPS',
    explication:
      "L'art. 66 de la Constitution fait de l'autorité judiciaire la gardienne de la liberté individuelle : le procureur contrôle la garde à vue et le juge des libertés et de la détention statue sur les privations de liberté les plus lourdes, comme la détention provisoire.",
  },
  {
    id: 'f08-q-005',
    question:
      'En quoi le contrôle d’identité diffère-t-il fondamentalement d’une vérification d’identité au sens des articles 78-2 et 78-3 C.P.P. ?',
    options: [
      'Ce sont deux expressions strictement interchangeables',
      'Le contrôle d’identité ne suppose pas la rétention de la personne ; la vérification peut conduire à une rétention encadrée (quatre heures max)',
      'Lorsqu’il existe des raisons plausibles de soupçonner que la personne a commis ou tenté une infraction, ou peut fournir des renseignements utiles',
      'Protège notamment le droit à la vie, à la liberté et à la sécurité, le respect de la vie privée et familiale ; les juridictions françaises en tiennent compte',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      "Le contrôle d'identité (art. 78-2 C.P.P.) est une simple demande de justification, sans rétention ; si la personne ne peut ou ne veut justifier son identité, la vérification (art. 78-3) permet une rétention de 4 heures maximum, le procureur étant avisé dès le début.",
  },
  {
    id: 'f08-q-006',
    question:
      'Quel est le rôle institutionnel majeur du Contrôleur général des lieux de privation de liberté (C.G.L.P.L.) évoqué dans l’esprit des supports officiels sur les libertés ?',
    options: [
      'Parce que la responsabilité de l’État du fait du service de la justice peut être engagée, en principe pour faute lourde, et sans faute pour une détention provisoire injustifiée',
      'Visiter, souvent de façon inopinée, les lieux de privation de liberté et rendre compte des conditions de détention (protection contre les traitements inhumains ou dégradants)',
      'Faire contrôler une disposition légale déjà en vigueur : le juge du fond transmet la question à la Cour de cassation ou au Conseil d’État, qui peut la renvoyer au Conseil constitutionnel',
      'Remplacer le procureur de la République lors des GAV',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      'Le Contrôleur général visite les lieux de privation de liberté, souvent de façon inopinée, pour prévenir les traitements inhumains ou dégradants et formuler des recommandations.',
  },
  {
    id: 'f08-q-007',
    question:
      'Pourquoi le principe de laïcité et la liberté de manifester sont-ils souvent croisés dans une copie sur les libertés publiques ?',
    options: [
      'Le respect du droit au respect de la vie privée ; les ingérences doivent être prévues par la loi et proportionnées',
      'Parce qu’il faut concilier libertés, ordre public et proportionnalité des mesures de dispersion ou d’interdiction',
      'Parce que seuls les préfets peuvent en décider sans texte',
      'Le contrôle judiciaire par une autorité judiciaire, notamment le JLD pour les mesures privatives de liberté',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      "Liberté de manifestation et laïcité ne sont pas absolues : l'autorité de police peut encadrer, voire interdire, mais seulement par des mesures nécessaires et proportionnées à un risque réel de trouble à l'ordre public, sous contrôle du juge.",
  },
  {
    id: 'f08-q-008',
    question:
      'Que garantit essentiellement l’article 8 CEDH dans les dossiers où l’OPJ met en œuvre des techniques d’écoute ou de géolocalisation ?',
    options: [
      'Parce qu’il faut concilier libertés, ordre public et proportionnalité des mesures de dispersion ou d’interdiction',
      'Le respect du droit au respect de la vie privée ; les ingérences doivent être prévues par la loi et proportionnées',
      'Qu’aucun juge n’est nécessaire avant les écoutes',
      'Le contrôle judiciaire par une autorité judiciaire, notamment le JLD pour les mesures privatives de liberté',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      "L'art. 8 de la Convention européenne protège la vie privée : écoutes et géolocalisation sont des ingérences qui exigent une base légale précise, une autorisation judiciaire selon le cadre (art. 100 et 230-32 C.P.P.) et une stricte proportionnalité.",
  },

  // ─── F09 Loi pénale & responsabilité ───
  {
    id: 'f09-q-010',
    question:
      'Un candidat distingue crime, délit et contravention : quelle conséquence procédurale majeure découle de cette tripartition du point de vue de la juridiction de jugement ?',
    options: [
      'La loi nouvelle la plus favorable au prévenu peut s’appliquer immédiatement aux faits antérieurs (sous réserves d’ordre public)',
      'En principe, crimes → cour d’assises (ou C.C.D. selon le cas), délits → tribunal correctionnel, contraventions → tribunal de police',
      'Seules les contraventions passent devant la cour d’assises',
      'La tentative de crime est toujours punissable (même peine que l’infraction consommée, sous réserve de dispositions spéciales)',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "La classification tripartite (art. 111-1 C.P.) commande la juridiction : crimes devant la cour d'assises (ou la cour criminelle départementale pour les crimes punis de 15 ou 20 ans commis par des majeurs), délits devant le tribunal correctionnel, contraventions devant le tribunal de police.",
  },
  {
    id: 'f09-q-011',
    question:
      'Comment le Code pénal sanctionne-t-il en principe la tentative d’un crime, sans circonstances particulières le modifiant ?',
    options: [
      'La loi nouvelle la plus favorable au prévenu peut s’appliquer immédiatement aux faits antérieurs (sous réserves d’ordre public)',
      'La tentative de crime est toujours punissable (même peine que l’infraction consommée, sous réserve de dispositions spéciales)',
      'Elle n’est punie que si le juge en convient discrétionnairement',
      'En principe, crimes → cour d’assises (ou C.C.D. selon le cas), délits → tribunal correctionnel, contraventions → tribunal de police',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "L'art. 121-4 C.P. dispose que la tentative de crime est toujours punissable, dès lors qu'elle est caractérisée par un commencement d'exécution interrompu indépendamment de la volonté de l'auteur (art. 121-5).",
  },
  {
    id: 'f09-q-012',
    question: 'Pour un délit, dans quelle hypothèse la tentative devient-elle en principe punissable ?',
    options: [
      'Une tentative punissable si les autres conditions sont réunies',
      'Uniquement si le texte incriminant la tentative l’exprès prévoit',
      'Un acte matériel unique réalisant plusieurs infractions',
      'Seulement si la victime est un magistrat',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "Pour les délits, l'art. 121-4 al. 2 C.P. exige que la tentative soit expressément prévue par le texte d'incrimination ; à défaut, elle n'est pas punissable.",
  },
  {
    id: 'f09-q-013',
    question:
      'Deux personnes se concertent : l’une commet le vol, l’autre garde le véhicule moteur sans entrer dans l’appartement. Comment qualifier le rôle du conducteur en droit pénal général ?',
    options: [
      'Oui, selon les conditions de l’article 121-2 C.P., cumul possible avec la sanction de la personne physique',
      'Il peut être complice par aide ou assistance si les conditions de l’article 121-7 C.P. sont réunies',
      'Il n’y a jamais de complicité sans présence physique sur les lieux',
      'L’irresponsabilité pénale peut être retenue et conduire à une mesure de sûreté ou un suivi adapté selon les cas',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "Le conducteur qui facilite sciemment l'infraction est complice par aide ou assistance au sens de l'art. 121-7 C.P., sans qu'une présence sur les lieux soit exigée ; le complice encourt les peines prévues pour l'auteur (art. 121-6).",
  },
  {
    id: 'f09-q-014',
    question: 'Quelle affirmation reflète le mieux la *lex mitius* en droit pénal français ?',
    options: [
      'Toute loi nouvelle plus douce s’applique rétroactivement aux faits déjà commis au profit du condamné',
      'La loi nouvelle la plus favorable au prévenu peut s’appliquer immédiatement aux faits antérieurs (sous réserves d’ordre public)',
      'La tentative de crime est toujours punissable (même peine que l’infraction consommée, sous réserve de dispositions spéciales)',
      'En principe, crimes → cour d’assises (ou C.C.D. selon le cas), délits → tribunal correctionnel, contraventions → tribunal de police',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "L'art. 112-1 al. 3 C.P. (rétroactivité in mitius) rend la loi pénale nouvelle plus douce applicable aux faits antérieurs non encore jugés définitivement ; une condamnation passée en force de chose jugée n'est en revanche pas remise en cause.",
  },
  {
    id: 'f09-q-015',
    question:
      'Une personne morale peut-elle encourir une sanction pénale autonome pour des faits commis pour son compte par un dirigeant ?',
    options: [
      'Non, le droit pénal français ignore les personnes morales',
      'Oui, selon les conditions de l’article 121-2 C.P., cumul possible avec la sanction de la personne physique',
      'L’irresponsabilité pénale peut être retenue et conduire à une mesure de sûreté ou un suivi adapté selon les cas',
      'Il peut être complice par aide ou assistance si les conditions de l’article 121-7 C.P. sont réunies',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "L'art. 121-2 C.P. engage la responsabilité pénale des personnes morales pour les infractions commises pour leur compte par leurs organes ou représentants, sans exclure celle des personnes physiques auteurs ou complices des mêmes faits.",
  },
  {
    id: 'f09-q-016',
    question:
      'En cas de trouble psychique ayant aboli le discernement au moment des faits, quelle logique retient classiquement le code pénal ?',
    options: [
      'Non, la circulaire n’a pas valeur normative pénale ; l’incrimination vient de la loi (ou texte assimilé habilité)',
      'L’irresponsabilité pénale peut être retenue et conduire à une mesure de sûreté ou un suivi adapté selon les cas',
      'Un début d’exécution de l’infraction lorsque la loi la sanctionne (exceptions pour infractions purement formelles)',
      'Seul le prévenu peut invoquer la légitime défense',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "L'art. 122-1 al. 1 C.P. prévoit l'irresponsabilité pénale lorsque le trouble psychique a aboli le discernement ou le contrôle des actes ; la juridiction peut alors prononcer des mesures de sûreté (art. 706-135 C.P.P.), comme l'hospitalisation complète ou des interdictions.",
  },
  {
    id: 'f09-q-017',
    question: 'Pourquoi distingue-t-on concours réel et concours idéal dans une copie sur la sanction ?',
    options: [
      'En principe, crimes → cour d’assises (ou C.C.D. selon le cas), délits → tribunal correctionnel, contraventions → tribunal de police',
      'Parce que le concours idéal vise une pluralité de qualifications d’un même fait matériel, le concours réel une pluralité d’infraction distinctes',
      'La loi nouvelle la plus favorable au prévenu peut s’appliquer immédiatement aux faits antérieurs (sous réserves d’ordre public)',
      'Le concours réel suppose toujours une seule peine de prison à vie',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      'Concours idéal : un même fait matériel reçoit plusieurs qualifications, on retient la plus sévère. Concours réel : plusieurs infractions distinctes commises avant toute condamnation définitive, régies par les art. 132-2 et suivants C.P.',
  },

  // ─── F10 Sanction ───
  {
    id: 'f10-q-020',
    question:
      'Avant de parler de « récidive légale », quel élément temporel et juridique impose-t-on en général par rapport à une condamnation antérieure ?',
    options: [
      'Une confusion méthodologique lourde : l’une atténue la peine si elle est retenue, l’autre peut exclure l’imputabilité',
      'Une condamnation définitive antérieure respectant le délai légal entre les deux infractions, selon les cas (crime / délit)',
      'Une plainte de la victime suffit',
      'Absorption au profit de l’infraction la plus sévère (concours idéal), sous contrôle de la légalité des peines',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    explication:
      'La récidive légale (art. 132-8 à 132-11 C.P.) suppose une première condamnation définitive, puis une nouvelle infraction dans le délai légal (10 ans ou 5 ans selon les cas) et, pour la récidive spéciale, de même nature ou assimilée.',
  },
  {
    id: 'f10-q-021',
    question:
      'Le juge estime qu’un même geste matériel réalise plusieurs incriminations : quelle technique utilise-t-il le plus souvent pour fixer la peine ?',
    options: [
      'Adapter la peine à l’auteur et aux circonstances des faits dans les limites légales (art. 132-24 C. pén.)',
      'Absorption au profit de l’infraction la plus sévère (concours idéal), sous contrôle de la légalité des peines',
      'Une confusion méthodologique lourde : l’une atténue la peine si elle est retenue, l’autre peut exclure l’imputabilité',
      'Il demande l’avis du procureur général uniquement pour les contraventions',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    explication:
      "En concours idéal de qualifications, un seul fait matériel ne peut fonder qu'une seule peine : le juge retient la qualification la plus sévère, c'est la règle de l'absorption, dans le respect de la légalité des peines.",
  },
  {
    id: 'f10-q-022',
    question:
      'En quoi la « réitération » diffère-t-elle typiquement de la « récidive légale » au tableau de la personnalisation de la peine ?',
    options: [
      'Une mesure visant la dangerosité ou la réinsertion sans être une peine au sens strict (ex. suivi socio-judiciaire, rétention de sûreté selon textes)',
      'La réitération suppose une condamnation définitive antérieure, mais hors des conditions de délai et de nature exigées pour la récidive légale',
      'La réitération impose automatiquement la perpétuité',
      'Réalise plusieurs infractions mais n’en constitue juridiquement qu’une seule pour l’application des peines (cumul juridique avec maximum légal le plus élevé)',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    explication:
      'Art. 132-16-7 C.P. : la réitération suppose une condamnation définitive antérieure, mais hors des conditions de délai et de nature de la récidive légale ; le maximum légal encouru est doublé.',
  },
  {
    id: 'f10-q-023',
    question:
      'Que vise principalement une peine complémentaire telle qu’une interdiction d’exercer une activité professionnelle ?',
    options: [
      'Remplacer systématiquement l’emprisonnement',
      'Prévenir un risque de réitération ou protéger une victime ou la société, après condamnation',
      'Il applique la peine la plus forte sauf textes spéciaux de cumul (art. 132-3 et s. C.P.)',
      'Adapter la peine à l’auteur et aux circonstances des faits dans les limites légales (art. 132-24 C. pén.)',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    explication:
      "La peine complémentaire (art. 131-10 C.P.), comme l'interdiction d'exercer une activité professionnelle, s'ajoute à la peine principale pour prévenir la réitération et protéger les victimes ou la société ; elle ne peut être prononcée que si un texte la prévoit.",
  },

  // ─── F11 Actes PJ / cadres ───
  {
    id: 'f11-q-030',
    question:
      'Un OPJ veut contrôler un piéton uniquairement parce qu’il est « visiblement étranger » sans autre motif : que risque juridiquement cette pratique au vu de la jurisprudence et des supports officiels ?',
    options: [
      'Doit décliner son identité et dire la vérité, sans avocat systématique ; ses droits diffèrent de ceux du gardé à vue',
      'Elle est illicite : le contrôle sur la « seule apparence » ou le profilage ethnique viole les garanties fondamentales',
      'Recueillir sa déclaration dans le respect du droit au silence et de l’assistance d’un avocat selon le cadre légal',
      'Elle est automatiquement couverte par la zone frontalière',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "Un contrôle d'identité fondé sur la seule apparence ou l'origine supposée est discriminatoire et illégal : l'art. 78-2 C.P.P. exige des motifs objectifs, comme des raisons plausibles de soupçonner une infraction ou un comportement en lien avec l'ordre public.",
  },
  {
    id: 'f11-q-031',
    question:
      'En enquête préliminaire au domicile, l’occupant refuse l’accès aux forces de l’ordre : en l’absence de consentement exprès, qui peut en principe autoriser une perquisition chez lui ?',
    options: [
      'Être écrite, motivée et circonscrite aux nécessités de l’enquête, avec mention de l’autorité de saisine',
      'Le juge des libertés et de la détention, par décision écrite et motivée dans les cas prévus par la loi',
      'Assurer que la personne comprend la nature de la mesure et les droits applicables (loyauté et lisibilité)',
      'Aucune autorisation n’est jamais nécessaire en préliminaire',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "En enquête préliminaire, la perquisition sans assentiment exprès exige l'autorisation écrite et motivée du juge des libertés et de la détention (art. 76 al. 4 C.P.P.), pour un crime, un délit puni d'au moins 3 ans d'emprisonnement ou la recherche de biens confiscables.",
  },
  {
    id: 'f11-q-032',
    question:
      'Pourquoi l’OPJ doit-il distinguer soigneusement le cadre de la garde à vue de celui de l’enquête de flagrance ?',
    options: [
      'Parce qu’ils portent exactement les mêmes durées toujours',
      'Parce que la durée maximale de la procédure de flagrance (huit jours, prolongation encadrée) ne se confond pas avec le plafond de privation de liberté en GAV de droit commun',
      'Il s’agit d’un crime, d’un délit puni d’au moins 3 ans d’emprisonnement ou de la recherche de biens passibles de confiscation (art. 131-21 C. pén.), sous décision écrite et motivée (art. 76 al. 4 C.P.P.)',
      'Uniquement si l’infraction est un crime ou un délit puni d’au moins 5 ans d’emprisonnement et si les investigations ne peuvent être différées',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "L'enquête de flagrance dure 8 jours, prolongeables de 8 jours sous conditions (art. 53 C.P.P.), alors que la garde à vue de droit commun est plafonnée à 24 heures renouvelables une fois : ce sont deux délais distincts, l'un de cadre d'enquête, l'autre de privation de liberté.",
  },
  {
    id: 'f11-q-033',
    question:
      'Lors d’une perquisition au cabinet d’un avocat, quel formalisme majeur le support officiel et le C.P.P. rappellent-ils systématiquement ?',
    options: [
      'Oui, notamment en cas de crime (périmètre à vérifier au texte applicable au moment des faits)',
      'Présence du bâtonnier ou de son délégué et respect du secret professionnel (art. 56-1 C.P.P.)',
      'Lorsque l’acte dépasse ses pouvoirs propres et que le texte exige l’accord préalable du parquet',
      'Interdiction absolue de tout acte d’enquête',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "La perquisition au cabinet ou au domicile d'un avocat ne peut être faite que par un magistrat, en présence du bâtonnier ou de son délégué, et seuls les documents sans lien avec l'exercice des droits de la défense peuvent être saisis (art. 56-1 C.P.P.).",
  },
  {
    id: 'f11-q-034',
    question:
      'Une personne est entendue en audition libre : quel droit matériel la distingue d’un gardé à vue dans la rédaction du procès-verbal ?',
    options: [
      'Vers l’enquête préliminaire ou une autre forme prévue par le dossier et le parquet',
      'Elle peut quitter les lieux à tout moment puisqu’elle n’est pas privée de liberté',
      'Respecter la spécialité de la mesure et documenter le lien avec les faits visés',
      'La durée est plafonnée à trente minutes sans exception',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "La personne entendue librement n'est pas contrainte : elle est informée qu'elle peut quitter les lieux à tout moment (art. 61-1 C.P.P.) et, si elle est soupçonnée, bénéficie notamment du droit à l'assistance d'un avocat.",
  },
  {
    id: 'f11-q-035',
    question:
      'Qui délivre exclusivement une commission rogatoire destinée à habiliter un OPJ à accomplir des actes au nom du juge d’instruction ?',
    options: [
      'Le procureur de la République',
      'Le juge d’instruction',
      'Le président du tribunal judiciaire dans tous les cas',
      'Le préfet de police',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "La commission rogatoire est délivrée par le seul juge d'instruction, qui délègue une partie de ses pouvoirs d'investigation à l'officier de police judiciaire (art. 151 C.P.P.) ; le procureur, lui, dirige l'enquête de police mais ne décerne pas de commission rogatoire.",
  },
  {
    id: 'f11-q-036',
    question:
      'Pendant l’exécution d’un acte sur le fondement d’une commission rogatoire, que doit exhiber l’OPJ selon les exigences réitérées dans les supports officiels ?',
    options: [
      'À l’heure d’appréhension ou d’immobilisation de la personne',
      'L’original de la commission rogatoire lors des actes concernés',
      'De la placer en garde à vue dès qu’elle est trouvée (art. 122 al. 2 C.P.P.)',
      'Un mandat d’arrêt systématique',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "L'officier agissant sur commission rogatoire doit exhiber l'original de la commission lors des actes accomplis en vertu de cette délégation (art. 152 C.P.P.) ; le procès-verbal en fait mention.",
  },
  {
    id: 'f11-q-037',
    question: 'En flagrance, une perquisition au domicile d’un tiers peut-elle intervenir la nuit ?',
    options: [
      'Présence du bâtonnier ou de son délégué et respect du secret professionnel (art. 56-1 C.P.P.)',
      'Oui, notamment en cas de crime (périmètre à vérifier au texte applicable au moment des faits)',
      'Lorsque l’acte dépasse ses pouvoirs propres et que le texte exige l’accord préalable du parquet',
      'Seulement entre midi et quatorze heures',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "Les perquisitions domiciliaires sont en principe interdites entre 21 h et 6 h (art. 59 C.P.P.), mais l'art. 59-1 permet, en flagrance de crime contre les personnes, une perquisition de nuit autorisée par le juge des libertés et de la détention s'il existe un risque imminent pour la vie ou l'intégrité, ou de disparition immédiate des preuves.",
  },
  {
    id: 'f11-q-038',
    question:
      'Dans quel cadre l’officier de police judiciaire doit-il en principe solliciter une autorisation écrite du procureur avant certaines réquisitions en préliminaire ?',
    options: [
      'Faciliter l’enquête (auditions, confrontations, etc.) dans le respect des droits de la personne',
      'Lorsque l’acte dépasse ses pouvoirs propres et que le texte exige l’accord préalable du parquet',
      'Uniquement pour les contraventions de stationnement',
      'Présence du bâtonnier ou de son délégué et respect du secret professionnel (art. 56-1 C.P.P.)',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "Certains actes d'enquête préliminaire dépassent les pouvoirs propres de l'officier et exigent l'autorisation préalable du procureur, voire du juge des libertés et de la détention selon l'acte et sa durée (réquisitions de données, géolocalisation) ; à défaut, l'acte est exposé à la nullité.",
  },
  {
    id: 'f11-q-039',
    question:
      'Un mineur de quinze ans est entendu sur des faits graves : quel impératif traverse généralement les auditions et GAV mineurs dans les supports officiels procédure ?',
    options: [
      'Traiter le mineur comme un majeur sans aucune formalité',
      'Respecter les règles spécifiques du CJPM (représentants légaux, avocat, magistrat, durées…)',
      'Présence du bâtonnier ou de son délégué et respect du secret professionnel (art. 56-1 C.P.P.)',
      'Oui, notamment en cas de crime (périmètre à vérifier au texte applicable au moment des faits)',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "Le mineur bénéficie des garanties du code de la justice pénale des mineurs : information des représentants légaux, assistance obligatoire d'un avocat, examen médical et durées de garde à vue adaptées selon l'âge et la peine encourue.",
  },
  {
    id: 'f11-q-040',
    question: 'Que doit contenir un procès-verbal d’audition pour conserver une forte valeur probante devant le juge ?',
    options: [
      'Uniquement le opinions de l’OPJ sur la culpabilité',
      'Les mentions légales des droits notifiés, l’identité des personnes et le compte rendu fidèle des déclarations',
      'Parce que le cadre juridique, les autorités compétentes et les garanties diffèrent selon l’infraction invoquée',
      'Recueillir sa déclaration dans le respect du droit au silence et de l’assistance d’un avocat selon le cadre légal',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "Le procès-verbal doit mentionner l'identité des personnes, les droits notifiés et l'heure des actes, et relater fidèlement les déclarations, signées après relecture : c'est ce formalisme qui lui donne valeur probante (art. 429 C.P.P.).",
  },

  // ─── F12 Instruction, mandats, CJ, ARSE, DP ───
  {
    id: 'f12-q-050',
    question:
      'Quels trois caractères classiques de l’instruction préparatoire retient-on dans les manuels et supports de cours (avant d’aborder les réformes de détail) ?',
    options: [
      'Oral, public, contradictoire',
      'Écrit, secret, non contradictoire',
      'Écrit, public, toujours contradictoire',
      'Oral, secret, contradictoire',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "L'instruction préparatoire est classiquement écrite, secrète (art. 11 C.P.P.) et non contradictoire, même si les droits des parties et le contradictoire ont été renforcés, notamment en fin d'information (art. 175).",
  },
  {
    id: 'f12-q-051',
    question:
      'Parmi les cinq mandats traditionnellement étudiés pour l’examen OPJ, lequel permet de conduire la personne devant le juge sans pour autant signifier une incarcération immédiate comme effet propre ?',
    options: ['Le mandat d’arrêt', 'Le mandat d’amener', 'Le mandat de dépôt', 'Le mandat de recherche'],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "Le mandat d'amener (art. 122 al. 5 C.P.P.) ordonne de conduire la personne devant le juge d'instruction pour être interrogée ; si l'interrogatoire immédiat est impossible, la rétention ne peut excéder 24 heures, sans équivaloir à une détention provisoire.",
  },
  {
    id: 'f12-q-052',
    question: 'Qui peut décerner un mandat de recherche (art. 122 al. 2 C.P.P.) ?',
    options: [
      'Le juge d’instruction dans l’information, et le procureur de la République en flagrance (art. 70) ou en préliminaire (art. 77-4) pour un crime ou délit puni d’au moins trois ans',
      'Le procureur de la République uniquement, jamais le juge d’instruction',
      'L’OPJ, dès qu’une personne est introuvable',
      'Le préfet, par mesure administrative',
    ],
    correctIndex: 0,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "Le mandat de recherche (art. 122 al. 2 C.P.P.) est décerné par le juge d'instruction dans l'information, et par le procureur en flagrance (art. 70) ou en préliminaire (art. 77-4) pour un crime ou un délit puni d'au moins 3 ans d'emprisonnement.",
  },
  {
    id: 'f12-q-053',
    question:
      'Le contrôle judiciaire peut-il imposer à une personne physique toute obligation imaginable que le juge estimerait utile ?',
    options: [
      'Le représentant légal et, selon les cas, l’autorité judiciaire ou administrative compétente',
      'Non, la liste des obligations est limitative aux textes (art. 138 C.P.P. et prolongements)',
      'La placer en garde à vue, le procureur de la République étant avisé dès le début de la mesure',
      'Uniquement pour les personnes morales',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication: 'Les 17 obligations du contrôle judiciaire pour les personnes physiques : liste limitative.',
  },
  {
    id: 'f12-q-054',
    question:
      'L’assignation à résidence avec surveillance électronique (A.R.S.E.) peut-elle être ordonnée pour n’importe quel délit mineur sans condition de peine encourue ?',
    options: [
      'L’avis de fin d’information ouvre un délai pour les soulever devant la chambre de l’instruction ; passé ce délai, elles sont purgées',
      'Non, elle suppose notamment une infraction punie d’au moins deux ans d’emprisonnement (cadre légal à vérifier au moment de l’examen)',
      'Le juge des libertés et de la détention, en exécution de l’ordonnance de placement en détention provisoire (art. 145)',
      'Non, elle est réservée aux témoins',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "L'assignation à résidence avec surveillance électronique (art. 142-5 C.P.P.) suppose une infraction punie d'au moins 2 ans d'emprisonnement et ne peut être ordonnée que si le contrôle judiciaire est insuffisant, comme alternative à la détention provisoire.",
  },
  {
    id: 'f12-q-055',
    question:
      'Qui statue en principe sur une demande de placement en détention provisoire à l’issue d’une mise en examen ?',
    options: [
      'Le juge d’instruction seul, sans autre magistrat',
      'Le juge des libertés et de la détention, saisi sur réquisitions ou observations',
      'Le juge d’instruction par ordonnance de renvoi devant la juridiction compétente',
      'De mettre face à face des personnes dont les dépositions doivent être comparées',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "La détention provisoire est ordonnée par le juge des libertés et de la détention, saisi par le juge d'instruction ou sur réquisitions du procureur, après un débat contradictoire (art. 145 C.P.P.).",
  },
  {
    id: 'f12-q-056',
    question: 'La détention provisoire est-elle possible pour tout simple délit de signalisation routière ?',
    options: [
      'L’avis de fin d’information ouvre un délai pour les soulever devant la chambre de l’instruction ; passé ce délai, elles sont purgées',
      'Non, elle suppose notamment un crime ou un délit puni d’au moins trois ans d’emprisonnement et l’une des finalités légales (art. 144 C.P.P.)',
      'Le juge des libertés et de la détention, en exécution de l’ordonnance de placement en détention provisoire (art. 145)',
      'Uniquement pour les contraventions',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "La détention provisoire exige un crime ou un délit puni d'au moins 3 ans d'emprisonnement (art. 143-1 C.P.P.) et doit être l'unique moyen de parvenir à l'une des finalités de l'art. 144, comme empêcher la disparition des preuves ou la réitération.",
  },
  {
    id: 'f12-q-057',
    question: 'Que se passe-t-il pour les nullités à l’approche de la clôture de l’information ?',
    options: [
      'À classer le dossier sans jamais informer les parties',
      'L’avis de fin d’information ouvre un délai pour les soulever devant la chambre de l’instruction ; passé ce délai, elles sont purgées',
      'Non, elle suppose notamment une infraction punie d’au moins deux ans d’emprisonnement (cadre légal à vérifier au moment de l’examen)',
      'Non, elle suppose notamment un crime ou un délit puni d’au moins trois ans d’emprisonnement et l’une des finalités légales (art. 144 C.P.P.)',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "Art. 175 C.P.P. : l'avis de fin d'information ouvre le délai pour soulever les nullités devant la chambre de l'instruction ; ensuite, elles sont purgées.",
  },
  {
    id: 'f12-q-058',
    question:
      'Le juge d’instruction a-t-il le pouvoir de placer lui-même et seul un mis en examen en détention provisoire sans intervention du JLD ?',
    options: [
      'Le juge d’instruction par ordonnance de renvoi devant la juridiction compétente',
      'Non, la détention provisoire est ordonnée par le JLD saisi dans les formes légales',
      'Oui, mais uniquement pour les crimes fiscaux',
      'De mettre face à face des personnes dont les dépositions doivent être comparées',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "Depuis la création du juge des libertés et de la détention, le juge d'instruction ne peut plus placer seul en détention provisoire : il saisit le juge des libertés, qui statue après débat contradictoire (art. 145 C.P.P.).",
  },
  {
    id: 'f12-q-059',
    question:
      'Après une enquête de police, à qui le ministère public adresse-t-il son réquisitoire pour ouvrir une information ?',
    options: [
      'Le juge des libertés et de la détention, en exécution de l’ordonnance de placement en détention provisoire (art. 145)',
      'Au juge d’instruction, par réquisitoire introductif ; c’est lui qui décide ensuite d’une éventuelle mise en examen',
      'Non, elle suppose notamment une infraction punie d’au moins deux ans d’emprisonnement (cadre légal à vérifier au moment de l’examen)',
      'La cour d’appel en premier ressort',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "Art. 80 C.P.P. : le procureur requiert l'ouverture d'une information par réquisitoire introductif adressé au juge d'instruction, qui décide seul de la mise en examen.",
  },

  // ─── F13 Juridictions & exécution ───
  {
    id: 'f13-q-070',
    question: 'Pourquoi dit-on que le pourvoi en cassation n’est pas un « troisième examen du fond » des faits ?',
    options: [
      'Oui, en principe la cour d’assises est compétente pour les crimes devant un jury (sauf dévolution légale)',
      'Parce qu’il contrôle la légalité, pas l’appréciation souveraine des juges du fond sur la conviction des faits',
      'Parce qu’il est réservé aux avocats parisiens',
      'Rendre compte clairement au parquet / au magistrat instructeur avec les éléments factuels décisifs',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication:
      'La Cour de cassation est juge du droit : elle contrôle la légalité de la décision et la motivation, mais ne réexamine pas les faits, souverainement appréciés par les juges du fond.',
  },
  {
    id: 'f13-q-071',
    question:
      'Un justiciable veut contester un jugement pénal contradictoire en temps utile : quel réflexe de droit commun retient-on en procédure pénale ?',
    options: [
      'L’opposition devant le même juge, dans les dix jours du prononcé si jugement par défaut non applicable ici',
      'L’appel dans le délai légal à compter du prononcé (sauf cas spéciaux)',
      'Le recours gracieux au préfet',
      'La saisine du juge aux affaires familiales',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication: 'Appel : art. 498 C.P.P. (10 jours en règle générale au prononcé).',
  },
  {
    id: 'f13-q-072',
    question:
      'À quel magistrat ou juridiction associe-t-on en principe l’exécution des peines privatives de liberté après jugement définitif ?',
    options: [
      'De 15 à 20 ans d’emprisonnement, par cinq magistrats professionnels sans jurés',
      'Le juge de l’application des peines (J.A.P.) et les services pénitentiaires',
      'Le procureur général de cassation seul',
      'L’appel dans le délai légal à compter du prononcé (sauf cas spéciaux)',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication:
      "L'exécution des peines privatives de liberté relève du juge de l'application des peines (art. 712-1 C.P.P.), qui décide notamment des aménagements, avec les services pénitentiaires d'insertion et de probation.",
  },
  {
    id: 'f13-q-073',
    question:
      'Les crimes relèvent-ils en principe de la cour d’assises pour leur jugement au fond (hors cas spéciaux type C.C.D.) ?',
    options: [
      'Non, le tribunal de police juge toujours les crimes',
      'Oui, en principe la cour d’assises est compétente pour les crimes devant un jury (sauf dévolution légale)',
      'Parce qu’il contrôle la légalité, pas l’appréciation souveraine des juges du fond sur la conviction des faits',
      'Rendre compte clairement au parquet / au magistrat instructeur avec les éléments factuels décisifs',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication:
      "La cour d'assises est en principe compétente pour juger les crimes (art. 231 C.P.P.), la cour criminelle départementale connaissant certains crimes punis de 15 ou 20 ans de réclusion commis par des majeurs.",
  },
  {
    id: 'f13-q-074',
    question:
      'Que signifie qu’une décision pénale « a passé en force de chose jugée » pour l’action publique sur les mêmes faits ?',
    options: [
      'Parce qu’elle permet, dans un cadre légal restreint, une sanction sans audience contradictoire préalable dans les hypothèses prévues',
      'Que l’autorité de la chose jugée au pénal fait obstacle à une nouvelle poursuite pour les mêmes faits et la même qualification',
      'Certaines mesures d’enquête ou de coopération dans les limites prévues par le code (à ne pas confondre avec l’instruction préparatoire)',
      'Que le prévenu est automatiquement innocenté une seconde fois',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication:
      "L'autorité de la chose jugée au pénal interdit de poursuivre à nouveau la même personne pour les mêmes faits, même sous une qualification différente (art. 368 C.P.P. pour l'acquittement) : c'est le principe non bis in idem.",
  },

  // ─── F14 Action publique / PJ / contrôle ───
  {
    id: 'f14-q-080',
    question:
      'Un riverain découvre un cambriolage et souhaite obtenir réparation de son préjudice devant le tribunal répressif : quel couple d’actions doit-il distinguer dans sa stratégie ?',
    options: [
      'La constatation des infractions, la recherche des preuves et des auteurs, et la transmission à la justice',
      'L’action publique (répression) poussée par le parquet et éventuellement l’action civile (indemnisation)',
      'Offrir une vision structurée des faits, des investigations et des pièces pour le parquet / la juridiction',
      'Uniquement un recours devant le tribunal des prud’hommes',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "L'action publique, exercée au nom de la société pour la répression (art. 1er C.P.P.), se distingue de l'action civile, qui vise la réparation du dommage subi par la victime (art. 2) et peut être portée devant la juridiction répressive.",
  },
  {
    id: 'f14-q-081',
    question:
      'Qui dispose en principe du pouvoir d’apprécier l’opportunité des poursuites au stade de l’enquête et de la poursuite ?',
    options: [
      'L’action publique et peut renoncer à l’action publique dans les cas prévus par la loi',
      'Le ministère public (procureur de la République et hiérarchie) dans le cadre légal',
      'Elle met en mouvement l’action publique dans les cas où la loi l’exige pour poursuivre',
      'Le Conseil constitutionnel',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "Le procureur de la République apprécie l'opportunité des poursuites (art. 40-1 C.P.P.) : poursuivre, mettre en œuvre une alternative aux poursuites ou classer sans suite, sous le contrôle hiérarchique du procureur général.",
  },
  {
    id: 'f14-q-082',
    question:
      'Que recouvre l’article 14 C.P.P. lorsqu’on décrit la mission de la police judiciaire à un jury d’examens ?',
    options: [
      'Le maintien exclusif de l’ordre public lors des matchs',
      'La constatation des infractions, la recherche des preuves et des auteurs, et la transmission à la justice',
      'Offrir une vision structurée des faits, des investigations et des pièces pour le parquet / la juridiction',
      'Transmettre sans retard les éléments utiles au procureur de la République pour apprécier la suite à donner',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "L'art. 14 C.P.P. charge la police judiciaire de constater les infractions, d'en rassembler les preuves et d'en rechercher les auteurs, tant qu'une information n'est pas ouverte, puis d'exécuter les délégations du juge d'instruction.",
  },
  {
    id: 'f14-q-083',
    question:
      'Quelle autorité « surveille » l’activité des officiers de police judiciaire au sens large du contrôle prévu par le code et les supports officiels ?',
    options: [
      'Devient partie au pénal et peut demander réparation du préjudice devant la juridiction répressive',
      'Le procureur général, sans exclure les contrôles disciplinaires (chambre de l’instruction, etc.)',
      'L’inspection générale des finances uniquement',
      'Non, ces voies sont régies par des articles précis du C.P.P. (alternatives aux poursuites)',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "Le procureur général surveille l'activité des officiers et agents de police judiciaire dans le ressort de la cour d'appel (art. 13 C.P.P.), la chambre de l'instruction exerçant en outre un contrôle disciplinaire (art. 224 et suivants).",
  },
  {
    id: 'f14-q-084',
    question:
      'Pourquoi l’officier de police judiciaire doit-il justifier d’une habilitation pour accomplir certains actes coercitifs ?',
    options: [
      'Dès la mise en mouvement ou le refus de poursuite : le ministère public orchestre l’action publique au nom de la société',
      'Parce que l’habilitation du procureur général conditionne l’exercice des attributions d’OPJ ; sans elle, les actes sont exposés à la nullité',
      'Parce que l’habilitation remplace le code pénal',
      'De mise en mouvement / poursuite : informer et contraindre la personne à se présenter devant la juridiction compétente',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "Art. 16-1 C.P.P. : l'OPJ ne peut exercer ses attributions que s'il est habilité par le procureur général ; à défaut, ses actes sont exposés à la nullité.",
  },
  {
    id: 'f14-q-085',
    question:
      'Une victime veut participer au procès pénal pour obtenir des dommages-intérêts : quel mécanisme retient-on au support officiel sur l’action civile ?',
    options: [
      'Un simple courriel au parquet sans autre formalité',
      'La constitution de partie civile dans les formes prévues par le C.P.P.',
      'Constater les infractions, rassembler les preuves, rechercher les auteurs',
      'Au ministère public, sous le contrôle du juge pour certains cas spécifiques',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "La victime se constitue partie civile devant la juridiction répressive (art. 85 C.P.P. devant le juge d'instruction, art. 418 devant le tribunal) pour demander réparation de son préjudice dans le procès pénal.",
  },
  {
    id: 'f14-q-086',
    question:
      'Le parquet peut-il proposer une médiation pénale ou une composition pénale sans que le texte encadre la procédure ?',
    options: [
      'Oui, de façon entièrement discrétionnaire sans texte',
      'Non, ces voies sont régies par des articles précis du C.P.P. (alternatives aux poursuites)',
      'Reposer sur les faits constatés et laisser place à la saisine du parquet pour affinements',
      'Elle met en mouvement l’action publique dans les cas où la loi l’exige pour poursuivre',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      'Médiation et composition pénales sont des alternatives aux poursuites strictement encadrées par les art. 41-1 et 41-2 C.P.P., la composition devant en outre être validée par un juge.',
  },
  {
    id: 'f14-q-087',
    question:
      'Lorsqu’un agent de police judiciaire constate une infraction et transmet au parquet, à quel moment la notion d’« action publique » devient-elle centrale dans la copie ?',
    options: [
      'Devant la juridiction répressive saisie, avec le ministère public ou devant le juge civil si fixation des indemnités',
      'Dès la mise en mouvement ou le refus de poursuite : le ministère public orchestre l’action publique au nom de la société',
      'Uniquement après exécution définitive de la peine',
      'Faits → qualification(s) → cadre procédural → actes réalisés ou à réaliser → suites judiciaires pertinentes',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "Dès la transmission du procès-verbal, c'est le ministère public qui décide de la suite : l'action publique, exercée au nom de la société (art. 1er C.P.P.), est mise en mouvement ou écartée par le procureur selon l'opportunité des poursuites.",
  },

  // ─── Variété d’indices corrects + renfort volume (toujours questions complètes) ───
  {
    id: 'f08-q-090',
    question:
      'Selon la logique des libertés publiques, pourquoi les maires disposent-ils encore de pouvoirs de police mais ne « jugent » pas les crimes ?',
    options: [
      'Consacrent des principes (légalité, proportionnalité des peines, garanties fondamentales) invoqués devant les juridictions',
      'Parce que la police du maire vise surtout l’ordre public local, distincte du procès pénal devant les juridictions répressives',
      'Le respect du droit au respect de la vie privée ; les ingérences doivent être prévues par la loi et proportionnées',
      'Parce qu’il fixe seul les peines de cour d’assises',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      "Le maire exerce un pouvoir de police administrative pour l'ordre public local (art. L2212-1 du code général des collectivités territoriales) ; même s'il a la qualité d'officier de police judiciaire (art. 16 C.P.P.), il ne juge pas, le jugement relevant des juridictions répressives.",
  },
  {
    id: 'f09-q-091',
    question:
      'Un avocat vous demande où trouver la définition de la complicité : quel article cite-t-on en premier lieu au tableau du cours loi pénale et responsabilité pénale ?',
    options: [
      'L’article 121-5 du Code pénal',
      'L’article 121-7 du Code pénal',
      'L’article 132-2 du Code pénal',
      'L’article 111-1 du Code pénal',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "La complicité est définie à l'art. 121-7 C.P. : aide ou assistance, provocation ou instructions données pour commettre l'infraction, en connaissance de cause.",
  },
  {
    id: 'f09-q-092',
    question:
      'Peut-on cumuler pour une même personne physique une condamnation de la personne morale et une condamnation personnelle pour les mêmes faits ?',
    options: [
      'L’irresponsabilité pénale peut être retenue et conduire à une mesure de sûreté ou un suivi adapté selon les cas',
      'Oui, le cumul des sanctions est possible lorsque les conditions de chaque qualité d’auteur sont réunies',
      'Non, la circulaire n’a pas valeur normative pénale ; l’incrimination vient de la loi (ou texte assimilé habilité)',
      'Oui, mais seulement pour les contraventions de Vᵉ classe',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "L'art. 121-2 al. 3 C.P. précise que la responsabilité pénale des personnes morales n'exclut pas celle des personnes physiques auteurs ou complices des mêmes faits : les deux condamnations peuvent se cumuler.",
  },
  {
    id: 'f09-q-093',
    question:
      'L’élément légal d’une infraction renvoie-t-il aux circulaires ministérielles comme source directe de l’incrimination ?',
    options: [
      'Un début d’exécution de l’infraction lorsque la loi la sanctionne (exceptions pour infractions purement formelles)',
      'Non, la circulaire n’a pas valeur normative pénale ; l’incrimination vient de la loi (ou texte assimilé habilité)',
      'L’irresponsabilité pénale peut être retenue et conduire à une mesure de sûreté ou un suivi adapté selon les cas',
      'Uniquement si le préfet l’approuve',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "Seule la loi (ou le règlement pour les contraventions) crée l'incrimination, en vertu du principe de légalité (art. 111-2 et 111-3 C.P.) ; une circulaire ministérielle ne fait qu'interpréter le texte et n'a pas de valeur normative pénale.",
  },
  {
    id: 'f10-q-094',
    question:
      'Que risque un candidat qui confond « circonstances atténuantes » et « cause d’irresponsabilité » dans une copie sur la sanction ?',
    options: [
      'Aucun risque, ce sont des synonymes absolus',
      'Une confusion méthodologique lourde : l’une atténue la peine si elle est retenue, l’autre peut exclure l’imputabilité',
      'Une condamnation définitive antérieure respectant le délai légal entre les deux infractions, selon les cas (crime / délit)',
      'Absorption au profit de l’infraction la plus sévère (concours idéal), sous contrôle de la légalité des peines',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    explication:
      "L'irresponsabilité (art. 122-1 C.P.) exclut l'imputabilité et donc la peine, tandis que les circonstances favorables au prévenu relèvent aujourd'hui de la personnalisation de la peine (art. 132-1 C.P.) et ne font que l'atténuer.",
  },
  {
    id: 'f11-q-095',
    question:
      'Dans l’esprit du cours cadres et actes de police judiciaire, après expiration du délai maximal de l’enquête de flagrance sans poursuites adaptées, vers quel régime bascule-t-on en principe ?',
    options: [
      'Elle peut quitter les lieux à tout moment puisqu’elle n’est pas privée de liberté',
      'Vers l’enquête préliminaire ou une autre forme prévue par le dossier et le parquet',
      'Respecter la spécialité de la mesure et documenter le lien avec les faits visés',
      'Vers une procédure administrative préfectorale exclusive',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "À l'expiration du délai de flagrance (8 jours, prolongeable de 8 jours sous conditions, art. 53 C.P.P.), l'enquête se poursuit en principe sous le régime préliminaire (art. 75), sauf ouverture d'une information ou poursuites par le parquet.",
  },
  {
    id: 'f11-q-096',
    question:
      'Pourquoi le support officiel insiste-t-il sur la distinction entre contrôle de régularité du séjour et contrôle judiciaire d’identité ?',
    options: [
      'Les mentions légales des droits notifiés, l’identité des personnes et le compte rendu fidèle des déclarations',
      'Parce que le cadre juridique, les autorités compétentes et les garanties diffèrent selon l’infraction invoquée',
      'Recueillir sa déclaration dans le respect du droit au silence et de l’assistance d’un avocat selon le cadre légal',
      'Parce que seuls les douaniers contrôlent les Français',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "Le contrôle de la régularité du séjour repose sur le code de l'entrée et du séjour des étrangers, avec ses propres conditions et garanties, alors que le contrôle judiciaire d'identité relève de l'art. 78-2 C.P.P. : cadre, motifs et suites diffèrent.",
  },
  {
    id: 'f11-q-097',
    question:
      'En matière de saisie pénale au cours d’une perquisition, quel principe doit guider l’OPJ pour éviter les nullités pour « pêche au large » ?',
    options: [
      'Saisir tout objet sans lien avec l’infraction poursuivie',
      'Respecter la spécialité de la mesure et documenter le lien avec les faits visés',
      'Dès le début de la mesure, de façon compréhensible, avant toute audition utile',
      'Elle peut quitter les lieux à tout moment puisqu’elle n’est pas privée de liberté',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      'La saisie ne peut porter que sur les objets utiles à la manifestation de la vérité et en lien avec les faits visés (art. 56 C.P.P.) ; chaque objet est inventorié et placé sous scellé, ce qui exclut toute « pêche au large ».',
  },
  {
    id: 'f12-q-098',
    question:
      'Parmi les mandats de l’article 122 C.P.P., lequel est décerné par le JLD pour faire détenir la personne mise en examen placée en détention provisoire ?',
    options: ['Le mandat de recherche', 'Le mandat de comparution', 'Le mandat de dépôt', 'L’assignation à résidence'],
    correctIndex: 2,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      'Mandat de dépôt : art. 122 al. 8 C.P.P., ordre du JLD au chef d’établissement pénitentiaire, en exécution de l’ordonnance de placement en détention provisoire (art. 145).',
  },
  {
    id: 'f12-q-099',
    question: 'Le mandat d’arrêt vise surtout quelle situation au regard du support officiel sur les mandats ?',
    options: [
      'La simple audition libre sans contrainte',
      'Les personnes en fuite ou résidant à l’étranger dans les hypothèses légales',
      'L’assentiment de la personne ou une autorisation judiciaire selon les cas',
      'Le juge des libertés et de la détention, saisi sur réquisitions ou observations',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "Le mandat d'arrêt (art. 122 al. 6 C.P.P.), décerné par le juge d'instruction, vise la personne en fuite ou résidant à l'étranger, pour un fait puni d'un emprisonnement correctionnel ou d'une peine plus grave, afin de la conduire en maison d'arrêt.",
  },
  {
    id: 'f12-q-100',
    question:
      'Une fois la personne trouvée sur le fondement d’un mandat de recherche délivré par le procureur, que prescrit en substance le C.P.P. pour la suite immédiate ?',
    options: [
      'Des perquisitions ou mesures coercitives lorsque la loi exige un contrôle judiciaire préalable',
      'La placer en garde à vue, le procureur de la République étant avisé dès le début de la mesure',
      'La renvoyer devant le tribunal administratif',
      'Prendre connaissance des moyens et pièces essentielles selon les garanties du procès équitable',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      'Art. 70 C.P.P. : la personne découverte sur mandat de recherche du procureur est placée en garde à vue, le procureur étant avisé dès le début de la mesure.',
  },
  {
    id: 'f13-q-101',
    question:
      'Pourquoi l’ordonnance pénale est-elle évoquée dans les supports officiels sur les juridictions comme une voie spécifique ?',
    options: [
      'Parce qu’elle remplace toujours l’assises',
      'Parce qu’elle permet, dans un cadre légal restreint, une sanction sans audience contradictoire préalable dans les hypothèses prévues',
      'Certaines mesures d’enquête ou de coopération dans les limites prévues par le code (à ne pas confondre avec l’instruction préparatoire)',
      'Que l’autorité de la chose jugée au pénal fait obstacle à une nouvelle poursuite pour les mêmes faits et la même qualification',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication:
      "L'ordonnance pénale permet au juge, pour les contraventions (art. 524 C.P.P.) et certains délits limitativement énumérés (art. 495-1), de prononcer une peine sans audience préalable, le prévenu pouvant former opposition et obtenir un débat contradictoire.",
  },
  {
    id: 'f13-q-102',
    question:
      'Que peut demander une juridiction de jugement si elle estime utile de prolonger une mesure d’instruction pendant qu’elle statue au fond ?',
    options: [
      'Parce qu’elle permet, dans un cadre légal restreint, une sanction sans audience contradictoire préalable dans les hypothèses prévues',
      'Certaines mesures d’enquête ou de coopération dans les limites prévues par le code (à ne pas confondre avec l’instruction préparatoire)',
      'Une commission rogatoire internationale seule sans juge',
      'Que l’autorité de la chose jugée au pénal fait obstacle à une nouvelle poursuite pour les mêmes faits et la même qualification',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication:
      "La juridiction de jugement peut ordonner un supplément d'information (art. 463 C.P.P. pour le tribunal correctionnel), confié à l'un de ses membres ou à un juge d'instruction, sans rouvrir une instruction préparatoire complète.",
  },
  {
    id: 'f14-q-103',
    question:
      'En cas de plainte avec constitution de partie civile, quel effet majeur sur l’action publique retient-on d’après le cours action publique et action civile ?',
    options: [
      'Elle éteint systématiquement l’action civile',
      'Elle met en mouvement l’action publique dans les cas où la loi l’exige pour poursuivre',
      'Reposer sur les faits constatés et laisser place à la saisine du parquet pour affinements',
      'Le ministère public (procureur de la République et hiérarchie) dans le cadre légal',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "La plainte avec constitution de partie civile met en mouvement l'action publique (art. 1er al. 2 et 85 C.P.P.) si elle est recevable, notamment après plainte préalable au procureur restée sans suite ou délai de 3 mois écoulé, et consignation éventuelle.",
  },
  {
    id: 'f14-q-104',
    question:
      'Un OPJ constate une infraction et rédige un procès-verbal transmis au procureur : à qui incombe-t-il en principe d’engager ou de classer les poursuites ?',
    options: [
      'Constater les infractions, rassembler les preuves, rechercher les auteurs',
      'Au ministère public, sous le contrôle du juge pour certains cas spécifiques',
      'Non, leur catalogue d’actes est limité par la loi (art. 21 C.P.P. et doctrine)',
      'Au médiateur de la République',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "L'officier transmet la procédure au procureur de la République (art. 19 C.P.P.), qui décide seul des suites : poursuites, alternative ou classement sans suite (art. 40-1).",
  },
  {
    id: 'f11-q-105',
    question:
      'Quelle durée initiale de garde à vue pour un majeur en droit commun est le repère cardinal rappelé dans tous les supports officiels procédure ?',
    options: ['Douze heures', 'Vingt-quatre heures', 'Quarante-huit heures d’emblée', 'Une semaine'],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "La garde à vue de droit commun d'un majeur dure 24 heures maximum (art. 63 C.P.P.), prolongeable de 24 heures par le procureur si l'infraction est punie d'au moins 1 an d'emprisonnement et que la prolongation est nécessaire aux investigations.",
  },
  {
    id: 'f08-q-106',
    question: 'L’article 3 de la CEDH prohibe la torture : peut-on l’écarter au motif d’une situation de crise ?',
    options: [
      'Que l’ingérence soit adaptée au but poursuivi et n’aille pas au-delà du nécessaire',
      'Non, l’interdiction est absolue ; aucune dérogation n’est admise',
      'De la légalité des délits et des peines (DDHC et jurisprudence CEDH / Conseil constitutionnel)',
      'Oui, si le ministre de la Justice l’ordonne',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      "L'interdiction de la torture et des traitements inhumains ou dégradants (art. 3 de la Convention européenne) est absolue : l'art. 15 § 2 n'autorise aucune dérogation, même en cas de guerre ou de danger public.",
  },
  {
    id: 'f09-q-107',
    question:
      'Comment qualifieriez-vous le commencement d’exécution d’un crime interrompu par des circonstances extérieures indépendantes de la volonté de l’auteur ?',
    options: [
      'Uniquement si le texte incriminant la tentative l’exprès prévoit',
      'Une tentative punissable si les autres conditions sont réunies',
      'Un fait justificatif automatique',
      'Un acte matériel unique réalisant plusieurs infractions',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "Commencement d'exécution interrompu par des circonstances indépendantes de la volonté de l'auteur : c'est la tentative punissable de l'art. 121-5 C.P., punissable toujours pour les crimes et pour les délits lorsque le texte le prévoit.",
  },
  {
    id: 'f10-q-108',
    question:
      'En matière de concours réel de plusieurs infractions, que fait le juge lorsque les peines privatives de liberté sont de même nature ?',
    options: [
      'Prévenir un risque de réitération ou protéger une victime ou la société, après condamnation',
      'Il applique la peine la plus forte sauf textes spéciaux de cumul (art. 132-3 et s. C.P.)',
      'Adapter la peine à l’auteur et aux circonstances des faits dans les limites légales (art. 132-24 C. pén.)',
      'Il renvoie le dossier au tribunal administratif',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    explication:
      'En concours réel, les peines de même nature ne se cumulent pas au-delà du maximum légal le plus élevé (art. 132-3 C.P.) ; seules les peines de nature différente peuvent se cumuler dans les limites légales.',
  },
  {
    id: 'f12-q-109',
    question:
      'Le cours instruction préparatoire et mandats rappelle que le JLD intervient aussi pendant l’enquête : pour autoriser quoi, entre autres, sur demande motivée ?',
    options: [
      'Prendre connaissance des moyens et pièces essentielles selon les garanties du procès équitable',
      'Des perquisitions ou mesures coercitives lorsque la loi exige un contrôle judiciaire préalable',
      'La placer en garde à vue, le procureur de la République étant avisé dès le début de la mesure',
      'La dissolution du syndicat des avocats',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "Pendant l'enquête, le juge des libertés et de la détention autorise notamment les perquisitions sans assentiment en préliminaire (art. 76 C.P.P.), les prolongations dérogatoires de garde à vue et certaines mesures de géolocalisation.",
  },
  {
    id: 'f14-q-110',
    question:
      'Que doit faire un OPJ qui constate une infraction et est tenu par la loi de la signaler au parquet sans délai (logique de l’art. 40 C.P.P.) ?',
    options: [
      'La constatation des infractions, la recherche des preuves et des auteurs, et la transmission à la justice',
      'Transmettre sans retard les éléments utiles au procureur de la République pour apprécier la suite à donner',
      'Offrir une vision structurée des faits, des investigations et des pièces pour le parquet / la juridiction',
      'Prononcer la peine sur-le-champ',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      "L'officier de police judiciaire informe sans délai le procureur de la République des infractions dont il a connaissance (art. 19 C.P.P.) et lui transmet la procédure ; la décision de poursuivre ou de classer appartient au parquet.",
  },
  {
    id: 'f09-q-111',
    question:
      'Où situeriez-vous en premier la légitime défense dans le code montré aux candidats (cours loi pénale et responsabilité pénale) ?',
    options: [
      'Article 122-7 du Code pénal',
      'Article 122-5 du Code pénal',
      'Article 121-2 du Code pénal',
      'Article 113-2 du Code pénal',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    explication:
      "La légitime défense des personnes et des biens est prévue à l'art. 122-5 C.P. : riposte concomitante, nécessaire et proportionnée à une atteinte injustifiée.",
  },
  {
    id: 'f09-q-112',
    question: 'L’état de nécessité est édité à quel article du Code pénal général ?',
    options: ['122-4', '122-5', '122-7', '122-9'],
    correctIndex: 2,
    theme: 9,
    domaine: 'DPG',
    explication:
      "L'état de nécessité est prévu à l'art. 122-7 C.P. : l'acte nécessaire à la sauvegarde d'une personne ou d'un bien face à un danger actuel ou imminent n'engage pas la responsabilité si les moyens sont proportionnés à la gravité de la menace.",
  },
  {
    id: 'f11-q-113',
    question:
      'À partir de quel moment compte-t-on en général les vingt-quatre premières heures de garde à vue pour un majeur ?',
    options: [
      'L’original de la commission rogatoire lors des actes concernés',
      'À l’heure d’appréhension ou d’immobilisation de la personne',
      'De la placer en garde à vue dès qu’elle est trouvée (art. 122 al. 2 C.P.P.)',
      'Après la signature du conseil municipal',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "La durée de la garde à vue se décompte à partir de l'heure d'appréhension ou d'immobilisation de la personne, et les temps de rétention antérieurs, comme une vérification d'identité, s'imputent sur cette durée.",
  },
  {
    id: 'f12-q-114',
    question: 'Le mandat de comparution vise à obtenir quoi de la personne concernée ?',
    options: [
      'Son incarcération immédiate sans débat',
      'Sa comparution volontaire à une date fixée devant le juge d’instruction',
      'L’assentiment de la personne ou une autorisation judiciaire selon les cas',
      'Les personnes en fuite ou résidant à l’étranger dans les hypothèses légales',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "Le mandat de comparution (art. 122 al. 4 C.P.P.) met en demeure la personne de se présenter devant le juge d'instruction à la date et à l'heure fixées, sans contrainte physique immédiate.",
  },
  {
    id: 'f13-q-115',
    question: 'Qui exerce en principe le ministère public devant le tribunal correctionnel ?',
    options: [
      'Par défaut (prononcé en l’absence du condamné), dans le délai légal',
      'Le procureur de la République ou ses substituts',
      'L’appel dans le délai légal à compter du prononcé (sauf cas spéciaux)',
      'Le préfet de département',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    explication:
      "Le ministère public devant le tribunal correctionnel est exercé par le procureur de la République ou ses substituts, qui requièrent l'application de la loi au nom de la société.",
  },
  {
    id: 'f08-q-116',
    question: 'Pourquoi l’État peut-il être condamné civilement après une arrestation ou une garde à vue irrégulière ?',
    options: [
      'Visiter, souvent de façon inopinée, les lieux de privation de liberté et rendre compte des conditions de détention (protection contre les traitements inhumains ou dégradants)',
      'Parce que la responsabilité de l’État du fait du service de la justice peut être engagée, en principe pour faute lourde, et sans faute pour une détention provisoire injustifiée',
      'Parce que tout prévenu obtient automatiquement des dommages-intérêts',
      'Faire contrôler une disposition légale déjà en vigueur : le juge du fond transmet la question à la Cour de cassation ou au Conseil d’État, qui peut la renvoyer au Conseil constitutionnel',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      "Responsabilité de l'État du fait du service de la justice : faute lourde en principe (art. L141-1 du code de l'organisation judiciaire), indemnisation sans faute après détention provisoire injustifiée (art. 149 C.P.P.).",
  },
  {
    id: 'f10-q-117',
    question: 'Qu’appelle-t-on « mesure de sûreté » par opposition à une peine classique ?',
    options: [
      'La réitération suppose une condamnation définitive antérieure, mais hors des conditions de délai et de nature exigées pour la récidive légale',
      'Une mesure visant la dangerosité ou la réinsertion sans être une peine au sens strict (ex. suivi socio-judiciaire, rétention de sûreté selon textes)',
      'Réalise plusieurs infractions mais n’en constitue juridiquement qu’une seule pour l’application des peines (cumul juridique avec maximum légal le plus élevé)',
      'Une mesure réservée au droit commercial',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    explication:
      'La mesure de sûreté vise à prévenir la récidive en neutralisant, surveillant ou traitant une personne dangereuse, sans être une peine rétributive : suivi socio-judiciaire (art. 131-36-1 C.P.) ou, dans les cas les plus graves, rétention de sûreté (art. 706-53-13 C.P.P.).',
  },
  {
    id: 'f14-q-118',
    question:
      'Les agents de police judiciaire adjoints peuvent-ils accomplir tous les actes d’un officier de police judiciaire ?',
    options: [
      'Au ministère public, sous le contrôle du juge pour certains cas spécifiques',
      'Non, leur catalogue d’actes est limité par la loi (art. 21 C.P.P. et doctrine)',
      'Oui, dès qu’ils portent un brassard',
      'Le ministère public (procureur de la République et hiérarchie) dans le cadre légal',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    explication:
      'Les agents de police judiciaire adjoints (art. 21 C.P.P.) secondent les officiers et agents de police judiciaire dans leurs missions ; ils ne peuvent ni placer en garde à vue ni accomplir seuls les actes réservés aux officiers.',
  },
  {
    id: 'f11-q-119',
    question:
      'Dans le thème des réquisitions bancaires simplifié pour l’oral, qui est titulaire du pouvoir de réquisition en flagrance selon le tableau général du support officiel ?',
    options: [
      'Uniquement si l’infraction est un crime ou un délit puni d’au moins 5 ans d’emprisonnement et si les investigations ne peuvent être différées',
      'L’OPJ, par réquisition de l’article 60-1 C.P.P. adressée notamment aux établissements bancaires, sans autorisation préalable du procureur',
      'Non : certaines formalités (garde à vue, perquisitions au domicile, etc.) relèvent de cadres et niveaux d’habilitation précis',
      'Aucun acteur ne peut réquisitionner',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      "Art. 60-1 C.P.P. : en flagrance, l'OPJ peut requérir la remise d'informations, notamment auprès des établissements bancaires, sans autorisation préalable du procureur.",
  },
  {
    id: 'f12-q-120',
    question:
      'Qui clôt juridiquement l’information après instruction si le juge estime la mise en cause suffisamment établie pour renvoyer ?',
    options: [
      'Le juge des libertés et de la détention, saisi sur réquisitions ou observations',
      'Le juge d’instruction par ordonnance de renvoi devant la juridiction compétente',
      'L’OPJ qui a rédigé le PV',
      'De mettre face à face des personnes dont les dépositions doivent être comparées',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    explication:
      "En fin d'information, le juge d'instruction rend une ordonnance de règlement : renvoi devant le tribunal correctionnel ou de police (art. 179 C.P.P.), mise en accusation devant la cour d'assises (art. 181) ou non-lieu.",
  },
];
