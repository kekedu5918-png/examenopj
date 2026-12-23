import { SYNTHESE_APPEL_OPPOSITION, SYNTHESE_MANDATS, SYNTHESE_PERQUISITIONS, SYNTHESE_TENTATIVE } from '@/data/quiz-syntheses';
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
      'Elle doit être prévue par la loi et nécessaire et proportionnée, même si elle ne poursuit aucun but légitime',
      'Elle doit être prévue par la loi, poursuivre un but légitime et être nécessaire et proportionnée',
      'Elle doit être prévue par la loi et poursuivre un but légitime, la proportionnalité n’étant pas contrôlée',
      'Elle doit poursuivre un but légitime et être proportionnée, même si aucun texte ne la prévoit',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      'Toute ingérence dans une liberté conventionnelle doit passer un triple test cumulatif : être prévue par une loi accessible et prévisible, poursuivre un but légitime, et être nécessaire dans une société démocratique, c’est-à-dire proportionnée au but visé. Le piège principal est la version sans proportionnalité : une mesure légale et poursuivant un but légitime échoue quand même au test si elle va au-delà de ce qu’exige ce but — chaque critère manquant fait tomber la mesure.',
  },
  {
    id: 'f08-q-002',
    question:
      'Le principe « nul ne peut être soumis qu’à la peine prévue… avant la commission de l’infraction » relève surtout de quel ensemble de garanties ?',
    options: [
      'De la légalité des délits et des peines (DDHC et jurisprudence CEDH / Conseil constitutionnel)',
      'De la présomption d’innocence des personnes mises en cause (DDHC et jurisprudence CEDH / Conseil constitutionnel)',
      'Des droits de la défense des personnes poursuivies (DDHC et jurisprudence CEDH / Conseil constitutionnel)',
      'De la proportionnalité des peines prononcées par le juge (DDHC et jurisprudence CEDH / Conseil constitutionnel)',
    ],
    correctIndex: 0,
    theme: 8,
    domaine: 'DPS',
    article: 'Art. 111-3 C. pén.',
    explication:
      'C’est le principe de légalité des délits et des peines : art. 8 de la Déclaration de 1789, art. 7 de la Convention européenne des droits de l’homme et art. 111-3 du Code pénal. Nul ne peut être puni d’une peine non prévue par la loi avant les faits. Le piège principal est la proportionnalité : elle contrôle l’adéquation de la peine aux faits, mais elle ne dit pas que la peine doit avoir été prévue avant la commission de l’infraction — c’est la légalité, avec sa dimension de non-rétroactivité.',
  },
  {
    id: 'f08-q-003',
    question:
      'À quoi sert principalement la Question prioritaire de constitutionnalité (Q.P.C.) dans la pratique du droit répressif ?',
    options: [
      'Saisir directement le Conseil constitutionnel pour faire annuler une loi déjà promulguée, sans passer par le juge du fond ni par une juridiction suprême',
      'Faire contrôler une disposition légale déjà en vigueur : le juge du fond transmet la question à la Cour de cassation ou au Conseil d’État, qui peut la renvoyer au Conseil constitutionnel',
      'Suspendre automatiquement toute procédure pénale pendant cinq ans',
      'Faire contrôler une loi avant sa promulgation : le juge du fond saisit directement le Conseil constitutionnel, qui statue avant toute application du texte',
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
      "La possibilité pour l'administration de prolonger seule la mesure sans aucun juge",
      'La seule possibilité de saisiner est le défenseur des droits',
      'Le contrôle préfectoral exercé par le préfet du département, notamment pour les mesures privatives de liberté les plus lourdes',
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
      'Le contrôle peut déboucher sur une rétention de vingt-quatre heures au commissariat, la vérification restant une simple demande sans rétention possible',
      'Le contrôle d’identité peut conduire à une rétention de quatre heures ; la vérification reste une simple demande sans rétention',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    article: 'Art. 78-2 C.P.P.',
    explication:
      "Le contrôle d'identité (art. 78-2 C.P.P.) est une simple demande de justification, sans rétention ; si la personne ne peut ou ne veut justifier son identité, la vérification (art. 78-3) permet une rétention de 4 heures maximum, le procureur étant avisé dès le début.",
  },
  {
    id: 'f08-q-006',
    question:
      'Quel est le rôle institutionnel majeur du Contrôleur général des lieux de privation de liberté (C.G.L.P.L.) ?',
    options: [
      'Contrôler la gestion administrative des établissements pénitentiaires et prononcer les sanctions disciplinaires des détenus',
      'Visiter, souvent de façon inopinée, les lieux de privation de liberté et rendre compte des conditions de détention',
      'Superviser les gardes à vue en cours et contrôler directement les actes d’enquête menés par les services de police',
      'Recevoir les recours des personnes détenues et statuer, en lieu et place du juge, sur les demandes de mise en liberté',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      'Le Contrôleur général visite les lieux de privation de liberté, souvent de façon inopinée, pour prévenir les traitements inhumains ou dégradants et formuler des recommandations. Le piège de la gestion administrative pénitentiaire est faux : il rend compte des conditions de détention, il ne gère pas les établissements et ne sanctionne pas les détenus.',
  },
  {
    id: 'f08-q-007',
    question:
      'Un maire interdit par arrêté toute manifestation sur la voie publique comportant une procession religieuse, au seul motif de la laïcité. Cette interdiction est-elle régulière ?',
    options: [
      'Oui : la laïcité interdit par principe toute expression religieuse sur la voie publique',
      'Non : il faut un risque réel de trouble à l’ordre public et une mesure nécessaire et proportionnée',
      'Oui : le maire peut interdire toute manifestation religieuse sans avoir à motiver sa décision',
      'Non : une manifestation ne peut jamais être interdite, même en cas de risque de trouble à l’ordre public',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    explication:
      'Non : la liberté de manifestation et la liberté religieuse ne peuvent être limitées que par des mesures nécessaires et proportionnées à un risque réel de trouble à l’ordre public, sous le contrôle du juge ; la laïcité, à elle seule, ne justifie pas une interdiction générale. Le piège principal est l’idée que la laïcité interdirait toute expression religieuse dans l’espace public : la loi de 1905 garantit au contraire le libre exercice des cultes, et c’est l’ordre public, pas la laïcité, qui fonde les pouvoirs de police du maire.',
  },
  {
    id: 'f08-q-008',
    question:
      'Que garantit essentiellement l’article 8 CEDH dans les dossiers où l’OPJ met en œuvre des techniques d’écoute ou de géolocalisation ?',
    options: [
      "Que les écoutes et la géolocalisation échappent à tout cadre légal dès lors qu'elles sont utiles à l'enquête",
      'Le respect du droit au respect de la vie privée ; les ingérences doivent être prévues par la loi et proportionnées',
      'Qu’aucun juge n’est nécessaire avant les écoutes',
      'Le respect de la liberté de réunion ; les ingérences doivent être prévues par la loi et proportionnées',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    article: 'Art. 100 et 230-32 C.P.P.',
    explication:
      "L'art. 8 de la Convention européenne protège la vie privée : écoutes et géolocalisation sont des ingérences qui exigent une base légale précise, une autorisation judiciaire selon le cadre (art. 100 et 230-32 C.P.P.) et une stricte proportionnalité.",
  },

  // ─── F09 Loi pénale & responsabilité ───
  {
    id: 'f09-q-010',
    question:
      'Un candidat distingue crime, délit et contravention : quelle conséquence procédurale majeure découle de cette tripartition du point de vue de la juridiction de jugement ?',
    options: [
      'Toutes les infractions, quelle que soit leur gravité, relèvent du seul tribunal correctionnel statuant à juge unique',
      'En principe, crimes → cour d’assises (ou C.C.D. selon le cas), délits → tribunal correctionnel, contraventions → tribunal de police',
      'Seules les contraventions passent devant la cour d’assises',
      'En principe, crimes → tribunal correctionnel, délits → cour d’assises, contraventions → tribunal de police',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 111-1 C. pén.',
    explication:
      "La classification tripartite (art. 111-1 C.P.) commande la juridiction : crimes devant la cour d'assises (ou la cour criminelle départementale pour les crimes punis de 15 ou 20 ans commis par des majeurs), délits devant le tribunal correctionnel, contraventions devant le tribunal de police.",
  },
  {
    id: 'f09-q-011',
    question:
      'Comment le Code pénal sanctionne-t-il en principe la tentative d’un crime, sans circonstances particulières le modifiant ?',
    options: [
      "Elle n'est jamais punissable : seul l'acte consommé peut donner lieu à une condamnation pénale",
      'La tentative de crime est toujours punissable (même peine que l’infraction consommée, sous réserve de dispositions spéciales)',
      'Elle n’est punie que si le juge en convient discrétionnairement',
      'La tentative de crime n’est punissable que si un texte spécial le prévoit expressément, crime par crime, dans le code pénal en vigueur',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 121-4 C. pén.',
    explication:
      "L'art. 121-4 C.P. dispose que la tentative de crime est toujours punissable, dès lors qu'elle est caractérisée par un commencement d'exécution interrompu indépendamment de la volonté de l'auteur (art. 121-5).",
  },
  {
    id: 'f09-q-012',
    question:
      'Un individu commence l’exécution d’un délit, mais le texte qui incrimine ce délit ne dit rien de la tentative. Cette tentative est-elle punissable ?',
    options: [
      'Oui : pour un délit, la tentative est punissable dès qu’il y a commencement d’exécution des faits',
      'Non : pour un délit, la tentative n’est punissable que si le texte d’incrimination le prévoit expressément',
      'Oui : pour un délit, la tentative est punissable dès qu’il est puni d’au moins cinq ans d’emprisonnement',
      'Non : pour un délit, la tentative n’est jamais punissable, même lorsqu’un texte spécial le prévoit',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 121-4 C. pén.',
    explication:
      'Pour les délits, l’art. 121-4 du code pénal exige que la tentative soit expressément prévue par le texte d’incrimination ; à défaut, elle n’est pas punissable, même avec un commencement d’exécution. Le piège principal transpose la règle des crimes, où la tentative est toujours punissable : ce qui vaut pour les crimes ne vaut pas pour les délits.',
  },
  {
    id: 'f09-q-013',
    question:
      'Deux personnes se concertent : l’une commet le vol, l’autre garde le véhicule moteur sans entrer dans l’appartement. Comment qualifier le rôle du conducteur en droit pénal général ?',
    options: [
      "Il est auteur principal, car il participe matériellement à l'exécution du vol",
      'Il peut être complice par aide ou assistance si les conditions de l’article 121-7 C.P. sont réunies',
      'Il n’y a jamais de complicité sans présence physique sur les lieux',
      'Il peut être complice par provocation à l’infraction si les conditions posées par l’article 121-7 C.P. sont réunies',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 121-7 C. pén.',
    explication:
      "Le conducteur qui facilite sciemment l'infraction est complice par aide ou assistance au sens de l'art. 121-7 C.P., sans qu'une présence sur les lieux soit exigée ; le complice encourt les peines prévues pour l'auteur (art. 121-6).",
  },
  {
    id: 'f09-q-014',
    question: 'Quelle affirmation reflète le mieux la *lex mitius* en droit pénal français ?',
    options: [
      'Toute loi nouvelle plus douce s’applique rétroactivement aux faits déjà commis au profit du condamné',
      'La loi nouvelle la plus favorable au prévenu peut s’appliquer immédiatement aux faits antérieurs (sous réserves d’ordre public)',
      "Seule la loi nouvelle plus sévère peut s'appliquer aux faits commis avant son entrée en vigueur",
      'La loi nouvelle la plus favorable au prévenu s’applique seulement aux faits commis après son entrée en vigueur et jamais aux faits antérieurs',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 112-1 C. pén.',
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
      'Oui, mais uniquement si le dirigeant a été définitivement condamné au préalable',
      'Oui, selon les conditions prévues par l’article 121-2 C.P., mais seulement si la personne physique mise en cause est exonérée',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 121-2 C. pén.',
    explication:
      "L'art. 121-2 C.P. engage la responsabilité pénale des personnes morales pour les infractions commises pour leur compte par leurs organes ou représentants, sans exclure celle des personnes physiques auteurs ou complices des mêmes faits.",
  },
  {
    id: 'f09-q-016',
    question:
      'Un expert psychiatre conclut que, au moment des faits, le trouble psychique de l’auteur a aboli son discernement. Quelle est la conséquence prévue par le code pénal ?',
    options: [
      'Il reste responsable, mais sa peine de prison est réduite d’un tiers',
      'Il n’est pas pénalement responsable des faits qu’il a commis',
      'Il est irresponsable pour les crimes, mais reste responsable pour les délits',
      'Il reste responsable, le trouble ne jouant qu’à l’exécution de la peine',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 122-1 C. pén.',
    explication:
      'L’article 122-1, alinéa 1, du code pénal prévoit l’irresponsabilité pénale quand le trouble psychique a aboli le discernement ou le contrôle des actes au moment des faits. Le piège principal correspond à l’alinéa 2 : quand le discernement est seulement altéré, la personne reste responsable et sa peine privative de liberté est réduite d’un tiers. Ici, l’expert conclut à une abolition, pas à une simple altération.',
  },
  {
    id: 'f09-q-017',
    question: 'Pourquoi distingue-t-on concours réel et concours idéal dans une copie sur la sanction ?',
    options: [
      "Parce que le concours idéal suppose plusieurs faits distincts, quand le concours réel ne vise qu'un seul et même fait matériel",
      'Parce que le concours idéal vise une pluralité de qualifications d’un même fait matériel, le concours réel une pluralité d’infraction distinctes',
      'Parce que le concours idéal impose le cumul intégral des peines, quand le concours réel impose l’absorption par la peine la plus sévère',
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
      'Un homme a été condamné pour un délit il y a trois ans, mais l’appel qu’il avait formé n’a jamais été jugé : la condamnation n’est donc pas définitive. Peut-on déjà parler de récidive légale pour la nouvelle infraction qu’il vient de commettre ?',
    options: [
      'Oui : une condamnation antérieure suffit, même si elle n’est pas encore devenue définitive',
      'Non : il faut une condamnation définitive antérieure, puis une nouvelle infraction dans le délai légal',
      'Oui : un procès-verbal antérieur suffit, dès lors que la nouvelle infraction survient dans le délai légal',
      'Non : il faut en plus que la victime de la première infraction ait déposé une plainte contre lui',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    article: 'Art. 132-8 à 132-11 C. pén.',
    explication:
      'La récidive légale (art. 132-8 à 132-11 du code pénal) suppose une première condamnation définitive, puis une nouvelle infraction commise dans le délai légal — dix ans ou cinq ans selon les cas. Le piège principal se contente d’une condamnation non définitive : tant qu’une voie de recours reste ouverte, le premier terme de la récidive n’est pas acquis.',
  },
  {
    id: 'f10-q-021',
    question:
      'Le juge estime qu’un même geste matériel réalise plusieurs incriminations : quelle technique utilise-t-il le plus souvent pour fixer la peine ?',
    options: [
      'Il additionne l’ensemble des peines encourues pour chacune des qualifications retenues, sans plafond ni maximum légal applicable',
      'Absorption au profit de l’infraction la plus sévère (concours idéal), sous contrôle de la légalité des peines',
      'Il retient toutes les qualifications et prononce une peine distincte pour chacune d’elles',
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
      'La réitération suppose une première infraction non encore jugée, quand la récidive exige deux condamnations définitives',
      'La réitération suppose une condamnation définitive antérieure, mais hors des conditions de délai et de nature exigées pour la récidive légale',
      'La réitération impose automatiquement la perpétuité',
      'La réitération suppose une nouvelle infraction de même nature, commise dans le délai légal précisément prévu pour caractériser la récidive légale',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    article: 'Art. 132-16-7 C. pén.',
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
      "Remplacer la peine principale chaque fois que le juge l'estime plus adaptée au profil",
      'Indemniser la victime en réparant intégralement le préjudice matériel causé par l’infraction',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    article: 'Art. 131-10 C. pén.',
    explication:
      "La peine complémentaire (art. 131-10 C.P.), comme l'interdiction d'exercer une activité professionnelle, s'ajoute à la peine principale pour prévenir la réitération et protéger les victimes ou la société ; elle ne peut être prononcée que si un texte la prévoit.",
  },

  // ─── F11 Actes PJ / cadres ───
  {
    id: 'f11-q-030',
    question:
      'Un OPJ veut contrôler un piéton uniquement parce qu’il lui paraît « visiblement étranger », sans aucun autre élément. Ce contrôle est-il régulier ?',
    options: [
      'Oui, si le contrôle a lieu dans une zone où les contrôles sont renforcés',
      'Non, un contrôle ne peut pas reposer sur la seule apparence de la personne contrôlée',
      'Oui, si l’OPJ décrit cette apparence de façon détaillée dans son procès-verbal',
      'Non, car tout contrôle d’identité suppose l’accord préalable du procureur',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    article: 'Art. 78-2 C.P.P.',
    explication:
      'Un contrôle d’identité fondé sur la seule apparence ou l’origine supposée est discriminatoire et illégal : l’article 78-2 du code de procédure pénale exige des motifs objectifs, comme des raisons plausibles de soupçonner une infraction. Le piège de l’accord préalable du procureur est faux : ce n’est pas son absence qui rend ce contrôle irrégulier, mais l’absence de tout motif objectif, et détailler l’apparence au procès-verbal n’y change rien.',
  },
  {
    id: 'f11-q-031',
    question:
      'En enquête préliminaire au domicile, l’occupant refuse l’accès aux forces de l’ordre : en l’absence de consentement exprès, qui peut en principe autoriser une perquisition chez lui ?',
    options: [
      "Le procureur de la République seul, par simple autorisation verbale donnée à l'OPJ",
      'Le juge des libertés et de la détention, par décision écrite et motivée dans les cas prévus par la loi',
      'Le juge d’instruction saisi du dossier, par ordonnance écrite et motivée rendue dans les cas prévus par la loi',
      'Aucune autorisation n’est jamais nécessaire en préliminaire',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    synthese: SYNTHESE_PERQUISITIONS,
    article: 'Art. 76 C.P.P.',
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
      "Parce que la garde à vue et la flagrance obéissent à des durées différentes : la première est un cadre d'enquête de huit jours, la seconde une privation de liberté de vingt-quatre heures",
      'Parce que la flagrance supprime les droits de la défense en garde à vue, qui ne s’appliquent qu’en enquête préliminaire seulement',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    article: 'Art. 53 C.P.P.',
    explication:
      "L'enquête de flagrance dure 8 jours, prolongeables de 8 jours sous conditions (art. 53 C.P.P.), alors que la garde à vue de droit commun est plafonnée à 24 heures renouvelables une fois : ce sont deux délais distincts, l'un de cadre d'enquête, l'autre de privation de liberté.",
  },
  {
    id: 'f11-q-033',
    question:
      'Lors d’une perquisition au cabinet d’un avocat, quel formalisme majeur le support officiel et le C.P.P. rappellent-ils systématiquement ?',
    options: [
      "Aucune protection particulière : le cabinet d'avocat est traité comme tout autre local professionnel",
      'Présence du bâtonnier ou de son délégué et respect du secret professionnel (art. 56-1 C.P.P.)',
      'Présence du procureur de la République et respect du secret de l’instruction (art. 56-1 C.P.P.)',
      'Interdiction absolue de tout acte d’enquête',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    synthese: SYNTHESE_PERQUISITIONS,
    article: 'Art. 56-1 C.P.P.',
    explication:
      "La perquisition au cabinet ou au domicile d'un avocat ne peut être faite que par un magistrat, en présence du bâtonnier ou de son délégué, et seuls les documents sans lien avec l'exercice des droits de la défense peuvent être saisis (art. 56-1 C.P.P.).",
  },
  {
    id: 'f11-q-034',
    question:
      'Une personne est entendue en audition libre : quel droit matériel la distingue d’un gardé à vue dans la rédaction du procès-verbal ?',
    options: [
      "Elle est tenue de rester dans les locaux jusqu'à la fin de toutes les vérifications utiles",
      'Elle peut quitter les lieux à tout moment puisqu’elle n’est pas privée de liberté',
      'Elle doit obligatoirement être assistée d’un avocat pendant toute la durée de l’audition',
      'La durée est plafonnée à trente minutes sans exception',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    article: 'Art. 61-1 C.P.P.',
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
    article: 'Art. 151 C.P.P.',
    explication:
      "La commission rogatoire est délivrée par le seul juge d'instruction, qui délègue une partie de ses pouvoirs d'investigation à l'officier de police judiciaire (art. 151 C.P.P.) ; le procureur, lui, dirige l'enquête de police mais ne décerne pas de commission rogatoire.",
  },
  {
    id: 'f11-q-036',
    question:
      'Pendant l’exécution d’un acte sur le fondement d’une commission rogatoire, que doit exhiber l’OPJ selon les exigences réitérées dans les supports officiels ?',
    options: [
      "La seule carte professionnelle de l'officier, sans autre pièce à présenter",
      'L’original de la commission rogatoire lors des actes concernés',
      'Une copie de la commission rogatoire lors des actes concernés',
      'Un mandat d’arrêt systématique',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    article: 'Art. 152 C.P.P.',
    explication:
      "L'officier agissant sur commission rogatoire doit exhiber l'original de la commission lors des actes accomplis en vertu de cette délégation (art. 152 C.P.P.) ; le procès-verbal en fait mention.",
  },
  {
    id: 'f11-q-037',
    question: 'En flagrance, une perquisition au domicile d’un tiers peut-elle intervenir la nuit ?',
    options: [
      'Non, jamais : les perquisitions de nuit sont interdites même en flagrance de crime',
      'Oui, notamment en cas de crime (périmètre à vérifier au texte applicable au moment des faits)',
      'Oui, uniquement sur autorisation écrite du procureur de la République, même sans risque particulier',
      'Seulement entre midi et quatorze heures',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    synthese: SYNTHESE_PERQUISITIONS,
    article: 'Art. 59 C.P.P.',
    explication:
      "Les perquisitions domiciliaires sont en principe interdites entre 21 h et 6 h (art. 59 C.P.P.), mais l'art. 59-1 permet, en flagrance de crime contre les personnes, une perquisition de nuit autorisée par le juge des libertés et de la détention s'il existe un risque imminent pour la vie ou l'intégrité, ou de disparition immédiate des preuves.",
  },
  {
    id: 'f11-q-038',
    question:
      'En enquête préliminaire, tu veux obtenir des données de connexion auprès d’un opérateur. Dans quel cas dois-tu d’abord solliciter une autorisation du procureur, voire du juge des libertés et de la détention ?',
    options: [
      'Jamais : en préliminaire, tu disposes de pouvoirs propres qui couvrent toutes les réquisitions utiles',
      'Lorsque l’acte dépasse tes pouvoirs propres et que le texte exige l’accord préalable du parquet ou du juge',
      'Uniquement lorsque tu agis en dehors du ressort territorial habituel de ta compétence d’officier',
      'Uniquement pour les contraventions, les délits relevant toujours de tes seuls pouvoirs propres d’enquête',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    explication:
      'Certains actes d’enquête préliminaire dépassent tes pouvoirs propres et exigent l’autorisation préalable du procureur, voire du juge des libertés et de la détention selon l’acte et sa durée — réquisitions de données ou géolocalisation, par exemple ; à défaut, l’acte est exposé à la nullité. Le piège principal affirme des pouvoirs illimités en préliminaire : c’est le cadre le plus encadré, contrairement à la flagrance.',
  },
  {
    id: 'f11-q-039',
    question:
      'Un mineur de quinze ans est entendu sur des faits graves : quel impératif traverse généralement les auditions et GAV mineurs dans les supports officiels procédure ?',
    options: [
      'Traiter le mineur comme un majeur sans aucune formalité',
      'Respecter les règles spécifiques du CJPM (représentants légaux, avocat, magistrat, durées…)',
      "Informer uniquement le mineur, sans aviser ses représentants légaux ni prévoir d'avocat",
      'Respecter les règles spécifiques du CJPM (avocat facultatif, parents informés après l’audition…)',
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
      "La seule signature de l'OPJ, sans mention des droits ni des déclarations recueillies",
      'Les mentions légales des droits notifiés, l’identité complète des personnes et les conclusions personnelles de l’OPJ sur les faits',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    article: 'Art. 429 C.P.P.',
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
    article: 'Art. 11 C.P.P.',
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
    synthese: SYNTHESE_MANDATS,
    article: 'Art. 122 C.P.P.',
    explication:
      "Le mandat d'amener (art. 122 al. 5 C.P.P.) ordonne de conduire la personne devant le juge d'instruction pour être interrogée ; si l'interrogatoire immédiat est impossible, la rétention ne peut excéder 24 heures, sans équivaloir à une détention provisoire.",
  },
  {
    id: 'f12-q-052',
    question: 'Qui peut décerner un mandat de recherche (art. 122 al. 2 C.P.P.) ?',
    options: [
      'Le juge d’instruction dans l’information, et le procureur de la République en flagrance (art. 70) ou en préliminaire (art. 77-4) pour un crime ou délit puni d’au moins trois ans',
      'Le procureur de la République dans l’information, et le juge d’instruction en flagrance (art. 70) ou en préliminaire (art. 77-4) pour un crime ou délit puni d’au moins trois ans',
      'Le juge des libertés et de la détention dans l’information, et le procureur de la République en flagrance ou en préliminaire pour un crime ou délit puni d’au moins trois ans',
      'Le président de la chambre de l’instruction dans l’information, et le juge d’instruction en flagrance ou en préliminaire pour un crime ou délit puni d’au moins trois ans',
    ],
    correctIndex: 0,
    theme: 12,
    domaine: 'Procédure pénale',
    synthese: SYNTHESE_MANDATS,
    article: 'Art. 122 C.P.P.',
    explication:
      'Tu retiens l’art. 122 al. 2 C.P.P. : le mandat de recherche est décerné par le juge d’instruction dans l’information, et par le procureur de la République en flagrance (art. 70) ou en préliminaire (art. 77-4), pour un crime ou un délit puni d’au moins 3 ans d’emprisonnement. Le piège principal est l’inversion des deux magistrats : en flagrance et en préliminaire, c’est le procureur qui décerne, pas le juge d’instruction.',
  },
  {
    id: 'f12-q-053',
    question:
      'Un juge d’instruction envisage d’imposer à une personne mise en examen une obligation qui ne figure dans aucun texte, mais qu’il estime très utile. Le contrôle judiciaire le lui permet-il ?',
    options: [
      'Oui : le juge peut ajouter toute obligation qu’il estime utile à celles que prévoient les textes',
      'Non : la liste des obligations du contrôle judiciaire est limitative et fixée par les textes',
      'Oui : le juge peut créer une obligation nouvelle si elle ressemble à l’une de celles des textes',
      'Non : les obligations du contrôle judiciaire ne peuvent viser que les seules personnes morales',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    article: 'Art. 138 C.P.P.',
    explication:
      'Les obligations du contrôle judiciaire des personnes physiques forment une liste limitative, fixée par l’art. 138 du code de procédure pénale et ses prolongements : le juge choisit dans la liste, il ne peut pas en inventer. Le piège principal admet une obligation « ressemblante » : la ressemblance ne suffit pas, seule compte la présence dans le texte.',
  },
  {
    id: 'f12-q-054',
    question:
      'L’assignation à résidence avec surveillance électronique (A.R.S.E.) peut-elle être ordonnée pour n’importe quel délit mineur sans condition de peine encourue ?',
    options: [
      "Oui, systématiquement, pour tout délit puni d'emprisonnement, sans condition de peine encourue particulière",
      'Non, elle suppose notamment une infraction punie d’au moins deux ans d’emprisonnement (cadre légal à vérifier au moment de l’examen)',
      'Non, elle suppose notamment une infraction punie d’au moins trois ans d’emprisonnement effectif (cadre légal à vérifier au moment de l’examen)',
      'Non, elle est réservée aux témoins',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    article: 'Art. 142-5 C.P.P.',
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
      'Le procureur de la République, sur simple réquisitoire écrit',
      'La chambre de l’instruction de la cour d’appel, saisie sur réquisitions ou observations',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    article: 'Art. 145 C.P.P.',
    explication:
      "La détention provisoire est ordonnée par le juge des libertés et de la détention, saisi par le juge d'instruction ou sur réquisitions du procureur, après un débat contradictoire (art. 145 C.P.P.).",
  },
  {
    id: 'f12-q-056',
    question: 'La détention provisoire est-elle possible pour tout simple délit de signalisation routière ?',
    options: [
      "Oui, pour tout délit, dès lors que le procureur l'estime utile aux besoins de l'enquête en cours et le demande",
      'Non, elle suppose notamment un crime ou un délit puni d’au moins trois ans d’emprisonnement et l’une des finalités légales (art. 144 C.P.P.)',
      'Non, elle suppose notamment un crime ou un délit puni d’au moins deux ans d’emprisonnement et l’une des finalités légales (art. 144 C.P.P.)',
      'Uniquement pour les contraventions',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    article: 'Art. 143-1 C.P.P.',
    explication:
      "La détention provisoire exige un crime ou un délit puni d'au moins 3 ans d'emprisonnement (art. 143-1 C.P.P.) et doit être l'unique moyen de parvenir à l'une des finalités de l'art. 144, comme empêcher la disparition des preuves ou la réitération.",
  },
  {
    id: 'f12-q-057',
    question:
      'L’information touche à sa fin et le juge d’instruction adresse aux parties l’avis de fin d’information. Que peuvent encore faire les parties au sujet des nullités ?',
    options: [
      'Les soulever devant le tribunal correctionnel, qui statuera avant tout jugement au fond',
      'Les soulever devant la chambre de l’instruction dans le délai ouvert par cet avis',
      'Les soulever devant la chambre de l’instruction, sans délai, jusqu’au jugement définitif',
      'Les soulever devant le juge d’instruction, qui peut annuler lui-même ses propres actes',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    article: 'Art. 175 C.P.P.',
    explication:
      'L’article 175 du code de procédure pénale ouvre, à compter de l’avis de fin d’information, un délai pour soulever les nullités devant la chambre de l’instruction : un mois si la personne mise en examen est détenue, trois mois dans les autres cas. Passé ce délai, les nullités sont purgées. Le piège de l’absence de délai est donc faux : sans saisine dans les temps, la partie est forclose.',
  },
  {
    id: 'f12-q-058',
    question:
      'Le juge d’instruction a-t-il le pouvoir de placer lui-même et seul un mis en examen en détention provisoire sans intervention du JLD ?',
    options: [
      'Oui, dans tous les dossiers, dès lors que les charges lui paraissent suffisantes',
      'Non, la détention provisoire est ordonnée par le JLD saisi dans les formes légales',
      'Oui, mais uniquement pour les crimes fiscaux',
      'Non, la détention provisoire est ordonnée par le procureur de la République saisi dans les formes légales',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    article: 'Art. 145 C.P.P.',
    explication:
      "Depuis la création du juge des libertés et de la détention, le juge d'instruction ne peut plus placer seul en détention provisoire : il saisit le juge des libertés, qui statue après débat contradictoire (art. 145 C.P.P.).",
  },
  {
    id: 'f12-q-059',
    question:
      'Après une enquête de police, à qui le ministère public adresse-t-il son réquisitoire pour ouvrir une information ?',
    options: [
      "Au procureur général, qui ouvre lui-même l'information et désigne le magistrat instructeur chargé du dossier",
      'Au juge d’instruction, par réquisitoire introductif ; c’est lui qui décide ensuite d’une éventuelle mise en examen',
      'Au président du tribunal judiciaire, par réquisitoire introductif ; c’est lui qui décide ensuite d’une éventuelle mise en examen',
      'La cour d’appel en premier ressort',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    article: 'Art. 80 C.P.P.',
    explication:
      "Art. 80 C.P.P. : le procureur requiert l'ouverture d'une information par réquisitoire introductif adressé au juge d'instruction, qui décide seul de la mise en examen.",
  },

  // ─── F13 Juridictions & exécution ───
  {
    id: 'f13-q-070',
    question: 'Pourquoi dit-on que le pourvoi en cassation n’est pas un « troisième examen du fond » des faits ?',
    options: [
      "Parce qu'il permet un troisième examen complet des faits par des juges du fond",
      'Parce qu’il contrôle la légalité, pas l’appréciation souveraine des juges du fond sur la conviction des faits',
      'Parce qu’il est réservé aux avocats parisiens',
      'Parce qu’il ne réexamine les faits que lorsque la peine prononcée dépasse un certain seuil légal',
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
      'L’opposition devant la même juridiction, dans les dix jours de la signification du jugement',
      'L’appel dans le délai légal de dix jours à compter du prononcé (sauf cas spéciaux)',
      'Le pourvoi en cassation, qui fait rejuger les faits par la Cour de cassation',
      'La révision, ouverte dès le prononcé du jugement contradictoire rendu contre lui',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    synthese: SYNTHESE_APPEL_OPPOSITION,
    article: 'Art. 498 C.P.P.',
    explication:
      'Contre un jugement contradictoire, la voie de droit commun est l’appel, interjeté dans le délai de dix jours à compter du prononcé (art. 498 C.P.P.) ; il fait rejuger l’affaire au fond par la cour d’appel. Le piège principal est l’opposition : elle existe bien et son délai est aussi de dix jours, mais elle ne vise que le jugement rendu par défaut, contre une personne absente (art. 489 C.P.P.) — elle est donc fermée contre un jugement contradictoire. Le pourvoi, lui, ne fait pas rejuger les faits : la Cour de cassation ne contrôle que le droit.',
  },
  {
    id: 'f13-q-072',
    question:
      'À quel magistrat ou juridiction associe-t-on en principe l’exécution des peines privatives de liberté après jugement définitif ?',
    options: [
      'Le procureur général près la Cour de cassation, en dernier ressort',
      'Le juge de l’application des peines (J.A.P.) et les services pénitentiaires',
      'Le procureur général de cassation seul',
      'Le juge d’instruction qui a mené l’information et ordonné le renvoi en jugement',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    article: 'Art. 712-1 C.P.P.',
    explication:
      "L'exécution des peines privatives de liberté relève du juge de l'application des peines (art. 712-1 C.P.P.), qui décide notamment des aménagements, avec les services pénitentiaires d'insertion et de probation.",
  },
  {
    id: 'f13-q-073',
    question: 'Quelle juridiction juge en principe les crimes au fond ?',
    options: [
      'Le tribunal correctionnel, qui juge les crimes comme les délits les plus graves',
      'La cour d’assises, sauf les cas où la loi les attribue à une autre juridiction',
      'La cour criminelle départementale, pour tous les crimes quelle que soit la peine encourue',
      'Le tribunal correctionnel, après correctionnalisation décidée par le procureur',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    article: 'Art. 231 C.P.P.',
    explication:
      'En principe, la cour d’assises est compétente pour juger les crimes (art. 231 du code de procédure pénale). Le piège principal est la cour criminelle départementale : elle ne connaît que certains crimes punis de 15 ou 20 ans de réclusion, commis par des majeurs hors récidive légale, et non de tous les crimes. La correctionnalisation, elle, ne change pas la compétence de principe.',
  },
  {
    id: 'f13-q-074',
    question:
      'Que signifie qu’une décision pénale « a passé en force de chose jugée » pour l’action publique sur les mêmes faits ?',
    options: [
      'Que le ministère public peut toujours rouvrir les poursuites pour les mêmes faits, sans aucune limite de délai',
      'Que l’autorité de la chose jugée au pénal fait obstacle à une nouvelle poursuite pour les mêmes faits et la même qualification',
      'Que la décision devient exécutoire, mais peut être remise en cause à tout moment par le parquet pour les mêmes faits, même après l’expiration des voies de recours',
      'Que le prévenu est automatiquement innocenté une seconde fois',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    article: 'Art. 368 C.P.P.',
    explication:
      "L'autorité de la chose jugée au pénal interdit de poursuivre à nouveau la même personne pour les mêmes faits, même sous une qualification différente (art. 368 C.P.P. pour l'acquittement) : c'est le principe non bis in idem.",
  },

  // ─── F14 Action publique / PJ / contrôle ───
  {
    id: 'f14-q-080',
    question:
      'Un riverain découvre un cambriolage chez lui et veut à la fois la punition de l’auteur et le remboursement de ce qui lui a été volé. Quelles sont les deux actions à distinguer ?',
    options: [
      'L’action publique, exercée par la victime pour la répression, et l’action civile, exercée par le parquet',
      'L’action publique, exercée par le parquet pour la répression, et l’action civile, pour son indemnisation',
      'L’action civile, exercée par le parquet pour l’indemnisation, et l’action publique, exercée par la victime',
      'L’action publique, qui s’éteint dès que la victime est indemnisée, et l’action civile, qui la remplace',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    article: 'Art. 1 C.P.P.',
    explication:
      'L’action publique, exercée au nom de la société pour la répression (art. 1er du code de procédure pénale), se distingue de l’action civile, qui vise la réparation du dommage subi par la victime (art. 2) et peut être portée devant la juridiction répressive. Le piège principal inverse les rôles : c’est le parquet qui pousse la répression, et la victime qui demande réparation.',
  },
  {
    id: 'f14-q-081',
    question:
      'Qui dispose en principe du pouvoir d’apprécier l’opportunité des poursuites au stade de l’enquête et de la poursuite ?',
    options: [
      "La victime, qui décide seule des poursuites à engager contre l'auteur",
      'Le ministère public (procureur de la République et hiérarchie) dans le cadre légal',
      'Le juge d’instruction saisi des faits, qui décide seul de l’opportunité des poursuites',
      'Le Conseil constitutionnel',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    article: 'Art. 40-1 C.P.P.',
    explication:
      "Le procureur de la République apprécie l'opportunité des poursuites (art. 40-1 C.P.P.) : poursuivre, mettre en œuvre une alternative aux poursuites ou classer sans suite, sous le contrôle hiérarchique du procureur général.",
  },
  {
    id: 'f14-q-082',
    question:
      'Que recouvre l’article 14 C.P.P. lorsqu’on décrit la mission de la police judiciaire à un jury d’examens ?',
    options: [
      'Le maintien de l’ordre public et la prévention des troubles lors des manifestations',
      'La constatation des infractions, la recherche des preuves et des auteurs, et la transmission à la justice',
      'La direction de l’action publique et la décision d’engager ou de classer les poursuites',
      'Le jugement des infractions et le prononcé des peines à l’encontre de leurs auteurs',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    article: 'Art. 14 C.P.P.',
    explication:
      'L’art. 14 C.P.P. charge la police judiciaire de constater les infractions, d’en rassembler les preuves et d’en rechercher les auteurs, tant qu’une information n’est pas ouverte, puis d’exécuter les délégations du juge d’instruction. Le piège principal est la direction de l’action publique : décider de poursuivre, d’ordonner une alternative ou de classer appartient au ministère public (art. 40-1 C.P.P.), pas à la police judiciaire — de même que le maintien de l’ordre relève de la police administrative et le jugement des juridictions répressives.',
  },
  {
    id: 'f14-q-083',
    question:
      'Quelle autorité « surveille » l’activité des officiers de police judiciaire au sens large du contrôle prévu par le code et les supports officiels ?',
    options: [
      'Le procureur de la République, qui dirige leur activité d’enquête au quotidien',
      'Le procureur général, sans exclure les contrôles disciplinaires (chambre de l’instruction, etc.)',
      'La chambre de l’instruction, qui exercerait seule l’ensemble de ce contrôle',
      'Le premier président de la cour d’appel, dans le ressort de laquelle ils exercent',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    article: 'Art. 13 C.P.P.',
    explication:
      'Le procureur général surveille l’activité des officiers et agents de police judiciaire dans le ressort de la cour d’appel (art. 13 C.P.P.), la chambre de l’instruction exerçant en outre un contrôle disciplinaire (art. 224 et suivants). Le piège principal est le procureur de la République : il dirige l’enquête et l’activité des OPJ au quotidien, mais la surveillance au sens de l’art. 13 appartient au procureur général.',
  },
  {
    id: 'f14-q-084',
    question:
      'Un OPJ accomplit des actes de police judiciaire alors qu’il n’a pas reçu l’habilitation du procureur général. Que risquent ces actes ?',
    options: [
      'Rien : l’habilitation n’est exigée que pour les actes accomplis en flagrance',
      'La nullité, car l’habilitation conditionne l’exercice des attributions d’OPJ',
      'Une simple régularisation, le procureur de la République pouvant habiliter après coup',
      'L’annulation de la seule garde à vue, les autres actes restant pleinement valables',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    article: 'Art. 16-1 C.P.P.',
    explication:
      'L’article 16-1 du code de procédure pénale subordonne l’exercice des attributions d’OPJ à l’habilitation délivrée par le procureur général : sans elle, les actes sont exposés à la nullité. Le piège principal est faux sur deux points : l’habilitation ne vient pas du procureur de la République, mais du procureur général, et elle ne se régularise pas après coup.',
  },
  {
    id: 'f14-q-085',
    question:
      'Une victime de cambriolage veut obtenir des dommages-intérêts à l’occasion du procès pénal de l’auteur : quel mécanisme retient-on pour l’action civile ?',
    options: [
      'Déposer une plainte simple au parquet, qui vaut automatiquement demande de dommages-intérêts au procès',
      'La constitution de partie civile, dans les formes prévues par le C.P.P., devant la juridiction répressive',
      'Saisir le juge d’instruction par une action civile séparée, sans aucun lien avec le procès pénal en cours',
      'Adresser une demande à un fonds d’indemnisation, qui la représente automatiquement au procès pénal',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    article: 'Art. 85 C.P.P.',
    explication:
      'Tu retiens la constitution de partie civile : c’est elle qui permet à la victime de demander réparation de son préjudice devant la juridiction répressive (art. 85 C.P.P. devant le juge d’instruction, art. 418 devant le tribunal). Le piège principal est la plainte simple : elle signale les faits au parquet et peut déclencher les poursuites, mais elle ne vaut pas demande de dommages-intérêts.',
  },
  {
    id: 'f14-q-086',
    question:
      'Le procureur envisage une médiation pénale pour un petit délit, puis une composition pénale pour un autre dossier. Ces deux voies sont-elles libres de tout cadre textuel ?',
    options: [
      'Oui : le parquet les met en œuvre librement, dès lors que l’auteur des faits donne son accord',
      'Non : médiation et composition pénales sont encadrées par des articles précis du code de procédure pénale',
      'Non pour la composition, mais oui pour la médiation, qui reste libre de tout cadre textuel légal',
      'Oui pour la médiation comme pour la composition, sauf lorsque la victime s’oppose à la mesure proposée',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    article: 'Art. 41-1 et 41-2 C.P.P.',
    explication:
      'Médiation et composition pénales sont des alternatives aux poursuites strictement encadrées par les art. 41-1 et 41-2 du code de procédure pénale, la composition devant en outre être validée par un juge. Le piège principal libère la médiation de tout texte : elle figure elle aussi dans l’art. 41-1, avec ses conditions.',
  },
  {
    id: 'f14-q-087',
    question:
      'Lorsqu’un agent de police judiciaire constate une infraction et transmet au parquet, à quel moment la notion d’« action publique » devient-elle centrale dans la copie ?',
    options: [
      'Seulement au stade du jugement, une fois la culpabilité définitivement établie par la juridiction saisie',
      'Dès la mise en mouvement ou le refus de poursuite : le ministère public orchestre l’action publique au nom de la société',
      'Uniquement après exécution définitive de la peine',
      'Dès la constatation de l’infraction par l’APJ : l’action publique est alors automatiquement mise en mouvement',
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
      'Parce que le maire exerce une police judiciaire de jugement qui le dispense de saisir les juridictions répressives',
      'Parce que la police du maire vise surtout l’ordre public local, distincte du procès pénal devant les juridictions répressives',
      'Parce que la police du maire vise uniquement la circulation et le stationnement, sans aucun lien avec l’ordre public local',
      'Parce qu’il fixe seul les peines de cour d’assises',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    article: 'Art. 16 C.P.P.',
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
      'Non, la condamnation de la personne morale absorbe toujours celle de la personne physique',
      'Oui, le cumul des sanctions est possible lorsque les conditions de chaque qualité d’auteur sont réunies',
      'Oui, mais seulement si la personne physique a agi en dehors de ses fonctions au sein de la personne morale',
      'Oui, mais seulement pour les contraventions de Vᵉ classe',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    article: 'Art. 121-2 C. pén.',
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
      'Dans une copie, un candidat écrit qu’un prévenu au discernement aboli « bénéficiera de circonstances atténuantes ». Quelle erreur commet-il ?',
    options: [
      'Aucune : l’abolition du discernement fait partie des circonstances atténuantes',
      'Il confond atténuation de la peine et irresponsabilité, qui exclut l’imputabilité',
      'Il inverse les notions : c’est l’atténuation qui exclut toute condamnation pénale',
      'Il confond la peine encourue et la peine prononcée par la juridiction de jugement',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    article: 'Art. 122-1 C. pén.',
    explication:
      'L’irresponsabilité (art. 122-1 du code pénal) exclut l’imputabilité et donc la peine, tandis que ce qui atténue relève de la personnalisation de la peine (art. 132-1) et suppose une responsabilité déjà établie. Le piège de l’inversion est faux : ce n’est pas l’atténuation qui exclut la condamnation, c’est l’irresponsabilité qui empêche même de prononcer une peine.',
  },
  {
    id: 'f11-q-095',
    question:
      'Dans l’esprit du cours cadres et actes de police judiciaire, après expiration du délai maximal de l’enquête de flagrance sans poursuites adaptées, vers quel régime bascule-t-on en principe ?',
    options: [
      "Vers l'extinction automatique de l'action publique et le classement du dossier",
      'Vers l’enquête préliminaire ou une autre forme prévue par le dossier et le parquet',
      'Vers une prolongation automatique de la flagrance pour une durée identique, sans décision du parquet',
      'Vers une procédure administrative préfectorale exclusive',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    article: 'Art. 53 C.P.P.',
    explication:
      "À l'expiration du délai de flagrance (8 jours, prolongeable de 8 jours sous conditions, art. 53 C.P.P.), l'enquête se poursuit en principe sous le régime préliminaire (art. 75), sauf ouverture d'une information ou poursuites par le parquet.",
  },
  {
    id: 'f11-q-096',
    question:
      'Pourquoi le support officiel insiste-t-il sur la distinction entre contrôle de régularité du séjour et contrôle judiciaire d’identité ?',
    options: [
      'Parce que les deux contrôles relèvent du même article du C.P.P. et produisent des effets strictement identiques',
      'Parce que le cadre juridique, les autorités compétentes et les garanties diffèrent selon l’infraction invoquée',
      'Parce que le contrôle de séjour relève du juge judiciaire, tandis que le contrôle d’identité relève du seul préfet',
      'Parce que seuls les douaniers contrôlent les Français',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    article: 'Art. 78-2 C.P.P.',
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
      'Élargir la saisie à tous les biens du mis en cause pour faire pression sur lui',
      'Documenter le lien avec les faits uniquement pour les objets saisis au domicile du mis en cause',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    article: 'Art. 56 C.P.P.',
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
    synthese: SYNTHESE_MANDATS,
    article: 'Art. 122 C.P.P.',
    explication:
      'Mandat de dépôt : art. 122 al. 8 C.P.P., ordre du JLD au chef d’établissement pénitentiaire, en exécution de l’ordonnance de placement en détention provisoire (art. 145).',
  },
  {
    id: 'f12-q-099',
    question: 'Le mandat d’arrêt vise surtout quelle situation au regard du support officiel sur les mandats ?',
    options: [
      'La simple audition libre sans contrainte',
      'Les personnes en fuite ou résidant à l’étranger dans les hypothèses légales',
      "Les simples témoins dont la comparution est jugée utile à l'enquête",
      'Les personnes dont l’adresse est connue et qui refusent une simple convocation écrite',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    synthese: SYNTHESE_MANDATS,
    article: 'Art. 122 C.P.P.',
    explication:
      "Le mandat d'arrêt (art. 122 al. 6 C.P.P.), décerné par le juge d'instruction, vise la personne en fuite ou résidant à l'étranger, pour un fait puni d'un emprisonnement correctionnel ou d'une peine plus grave, afin de la conduire en maison d'arrêt.",
  },
  {
    id: 'f12-q-100',
    question:
      'Une fois la personne trouvée sur le fondement d’un mandat de recherche délivré par le procureur, que prescrit en substance le C.P.P. pour la suite immédiate ?',
    options: [
      'La libérer immédiatement, après simple vérification de son identité',
      'La placer en garde à vue, le procureur de la République étant avisé dès le début de la mesure',
      'La renvoyer devant le tribunal administratif',
      'La placer en détention provisoire, le juge d’instruction étant avisé dès le début de la mesure',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    synthese: SYNTHESE_MANDATS,
    article: 'Art. 70 C.P.P.',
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
      "Parce qu'elle permet de juger les crimes les plus graves sans audience ni débat contradictoire préalable",
      'Parce qu’elle permet, dans un cadre légal restreint, une sanction prononcée par le seul procureur, sans intervention d’un juge ni débat préalable',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    article: 'Art. 524 C.P.P.',
    explication:
      "L'ordonnance pénale permet au juge, pour les contraventions (art. 524 C.P.P.) et certains délits limitativement énumérés (art. 495-1), de prononcer une peine sans audience préalable, le prévenu pouvant former opposition et obtenir un débat contradictoire.",
  },
  {
    id: 'f13-q-102',
    question:
      'En plein procès correctionnel, la juridiction de jugement estime qu’un point essentiel du dossier n’a pas été éclairci pendant l’enquête. Que peut-elle ordonner ?',
    options: [
      'L’annulation des procès-verbaux d’enquête et la reprise complète de l’instruction préparatoire du dossier',
      'Un supplément d’information, confié à l’un de ses membres ou à un juge d’instruction désigné à cette fin',
      'Le renvoi du dossier au procureur, chargé de reprendre l’enquête depuis son tout premier acte accompli',
      'Une commission rogatoire internationale, seule mesure encore possible une fois l’audience de jugement ouverte',
    ],
    correctIndex: 1,
    theme: 13,
    domaine: 'Procédure pénale',
    article: 'Art. 463 C.P.P.',
    explication:
      'La juridiction de jugement peut ordonner un supplément d’information (art. 463 du code de procédure pénale pour le tribunal correctionnel), confié à l’un de ses membres ou à un juge d’instruction, sans rouvrir une instruction préparatoire complète. Le piège principal renvoie tout au procureur : le supplément d’information est une mesure de la juridiction de jugement elle-même, pas une nouvelle enquête de police.',
  },
  {
    id: 'f14-q-103',
    question:
      'En cas de plainte avec constitution de partie civile, quel effet majeur sur l’action publique retient-on d’après le cours action publique et action civile ?',
    options: [
      'Elle éteint systématiquement l’action civile',
      'Elle met en mouvement l’action publique dans les cas où la loi l’exige pour poursuivre',
      "Elle interdit au parquet de poursuivre l'enquête sur les faits dénoncés",
      'Elle transfère au juge d’instruction le pouvoir d’apprécier l’opportunité des poursuites à la place du parquet',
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
      "À l'officier de police judiciaire qui a constaté l'infraction initiale",
      'Au ministère public, sous le contrôle du juge pour certains cas spécifiques',
      'Au juge d’instruction du tribunal saisi, qui engage ou classe systématiquement les poursuites',
      'Au médiateur de la République',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    article: 'Art. 19 C.P.P.',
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
    article: 'Art. 63 C.P.P.',
    explication:
      "La garde à vue de droit commun d'un majeur dure 24 heures maximum (art. 63 C.P.P.), prolongeable de 24 heures par le procureur si l'infraction est punie d'au moins 1 an d'emprisonnement et que la prolongation est nécessaire aux investigations.",
  },
  {
    id: 'f08-q-106',
    question: 'L’article 3 de la CEDH prohibe la torture : peut-on l’écarter au motif d’une situation de crise ?',
    options: [
      'Oui, si la crise est déclarée par le préfet du département',
      'Non, l’interdiction est absolue ; aucune dérogation n’est admise',
      'Oui, en cas de danger public, après autorisation du Conseil constitutionnel',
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
      'Un simple acte préparatoire, jamais punissable en matière criminelle',
      'Une tentative punissable si les autres conditions sont réunies',
      'Un fait justificatif automatique',
      'Une infraction consommée, dès lors que l’auteur a commencé l’exécution des faits',
    ],
    correctIndex: 1,
    theme: 9,
    domaine: 'DPG',
    synthese: SYNTHESE_TENTATIVE,
    article: 'Art. 121-5 C. pén.',
    explication:
      "Commencement d'exécution interrompu par des circonstances indépendantes de la volonté de l'auteur : c'est la tentative punissable de l'art. 121-5 C.P., punissable toujours pour les crimes et pour les délits lorsque le texte le prévoit.",
  },
  {
    id: 'f10-q-108',
    question:
      'Un prévenu est reconnu coupable de trois délits commis en concours réel, tous punis d’emprisonnement. Comment le juge fixe-t-il la peine privative de liberté ?',
    options: [
      'Il additionne les trois peines encourues, le total pouvant dépasser le maximum légal le plus élevé',
      'Il reste plafonné au maximum légal le plus élevé, sauf textes spéciaux prévoyant un cumul des peines',
      'Il prononce une peine unique égale à la moyenne des trois peines encourues pour les infractions',
      'Il additionne les trois peines, le cumul intégral s’imposant dès que les faits sont de dates différentes',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    article: 'Art. 132-3 C. pén.',
    explication:
      'En concours réel, les peines privatives de liberté de même nature ne se cumulent pas au-delà du maximum légal le plus élevé (art. 132-3 du code pénal) ; seules les peines de nature différente peuvent se cumuler dans les limites légales. Le piège principal additionne tout : le plafond du maximum le plus élevé est précisément la règle du concours réel.',
  },
  {
    id: 'f12-q-109',
    question:
      'Le cours instruction préparatoire et mandats rappelle que le JLD intervient aussi pendant l’enquête : pour autoriser quoi, entre autres, sur demande motivée ?',
    options: [
      'L’ouverture d’une information judiciaire, à la demande du procureur de la République ou de l’OPJ',
      'Des perquisitions ou mesures coercitives lorsque la loi exige un contrôle judiciaire préalable',
      'La prolongation de la garde à vue au-delà de vingt-quatre heures, dans le cadre de droit commun',
      'La mise en examen d’une personne, lorsque les indices recueillis la désignent comme auteur des faits',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    article: 'Art. 76 C.P.P.',
    explication:
      'Pendant l’enquête, le juge des libertés et de la détention autorise notamment les perquisitions sans assentiment en préliminaire (art. 76 C.P.P.), les prolongations dérogatoires de garde à vue et certaines mesures de géolocalisation. Le piège de la prolongation de garde à vue de droit commun est faux : en droit commun, c’est le procureur de la République qui la décide, pas le JLD.',
  },
  {
    id: 'f14-q-110',
    question:
      'Que doit faire un OPJ qui constate une infraction et est tenu par la loi de la signaler au parquet sans délai (logique de l’art. 40 C.P.P.) ?',
    options: [
      "Classer lui-même l'affaire, sans transmission ni avis au procureur de la République",
      'Transmettre sans retard les éléments utiles au procureur de la République pour apprécier la suite à donner',
      'Transmettre sans retard les éléments utiles au juge d’instruction, qui appréciera seul la suite à donner au dossier',
      'Prononcer la peine sur-le-champ',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    article: 'Art. 19 C.P.P.',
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
    article: 'Art. 122-5 C. pén.',
    explication:
      "La légitime défense des personnes et des biens est prévue à l'art. 122-5 C.P. : riposte concomitante, nécessaire et proportionnée à une atteinte injustifiée.",
  },
  {
    id: 'f11-q-113',
    question:
      'À partir de quel moment compte-t-on en général les vingt-quatre premières heures de garde à vue pour un majeur ?',
    options: [
      "À l'arrivée de la personne dans les locaux du service de police",
      'À l’heure d’appréhension ou d’immobilisation de la personne',
      'À l’heure de la notification formelle des droits dans les locaux de police',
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
      'Sa comparution contrainte par la force dès le premier jour fixé',
      'Son placement sous contrôle judiciaire dès la réception du mandat par les services',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    article: 'Art. 122 C.P.P.',
    explication:
      "Le mandat de comparution (art. 122 al. 4 C.P.P.) met en demeure la personne de se présenter devant le juge d'instruction à la date et à l'heure fixées, sans contrainte physique immédiate.",
  },
  {
    id: 'f13-q-115',
    question: 'Qui exerce en principe le ministère public devant le tribunal correctionnel ?',
    options: [
      "Le juge d'instruction chargé du dossier d'information",
      'Le procureur de la République ou ses substituts',
      'Le procureur général ou ses avocats généraux',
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
      "Parce que toute arrestation irrégulière engage automatiquement la responsabilité personnelle du magistrat qui l'a ordonnée, sans condition de faute",
      'Parce que la responsabilité de l’État du fait du service de la justice peut être engagée, en principe pour faute lourde, et sans faute pour une détention provisoire injustifiée',
      'Parce que tout prévenu obtient automatiquement des dommages-intérêts',
      'Parce que la responsabilité de l’État est engagée sans faute pour toute irrégularité de procédure, même sans préjudice démontré pour la personne concernée, quelle que soit la gravité du manquement constaté',
    ],
    correctIndex: 1,
    theme: 8,
    domaine: 'DPS',
    article: 'Art. 149 C.P.P.',
    explication:
      "Responsabilité de l'État du fait du service de la justice : faute lourde en principe (art. L141-1 du code de l'organisation judiciaire), indemnisation sans faute après détention provisoire injustifiée (art. 149 C.P.P.).",
  },
  {
    id: 'f10-q-117',
    question: 'Qu’appelle-t-on « mesure de sûreté » par opposition à une peine classique ?',
    options: [
      'Une mesure qui sanctionne la faute commise par l’auteur, en proportion de la gravité des faits et de sa culpabilité',
      'Une mesure visant la dangerosité ou la réinsertion sans être une peine au sens strict (ex. suivi socio-judiciaire, rétention de sûreté selon textes)',
      'Une mesure qui répare le préjudice subi par la victime, par le versement d’une indemnisation à la hauteur du dommage',
      'Une mesure qui éteint l’action publique par l’écoulement d’un délai fixé par la loi, sans examen de la dangerosité',
    ],
    correctIndex: 1,
    theme: 10,
    domaine: 'DPG',
    article: 'Art. 131-36-1 C. pén.',
    explication:
      'La mesure de sûreté vise à prévenir la récidive en neutralisant, surveillant ou traitant une personne dangereuse, sans être une peine rétributive : suivi socio-judiciaire (art. 131-36-1 C.P.) ou, dans les cas les plus graves, rétention de sûreté (art. 706-53-13 C.P.P.). Le piège principal est la sanction proportionnée à la faute : c’est la logique de la peine, tournée vers le passé, alors que la mesure de sûreté est tournée vers l’avenir et la dangerosité.',
  },
  {
    id: 'f14-q-118',
    question:
      'Au cours d’une enquête, un agent de police judiciaire adjoint peut-il, à lui seul, placer une personne en garde à vue ?',
    options: [
      'Oui, dès lors qu’il agit sous le contrôle d’un officier de police judiciaire',
      'Non, la garde à vue fait partie des actes réservés aux officiers de police judiciaire',
      'Oui, dès lors qu’il a reçu une délégation écrite du procureur de la République',
      'Non, car un adjoint ne peut accomplir aucun acte, même sous le contrôle d’un officier',
    ],
    correctIndex: 1,
    theme: 14,
    domaine: 'Procédure pénale',
    article: 'Art. 21 C.P.P.',
    explication:
      'Les agents de police judiciaire adjoints (art. 21 du code de procédure pénale) secondent les officiers et agents de police judiciaire : leur catalogue d’actes est limité et ils ne peuvent pas placer en garde à vue. Le piège de la délégation du procureur est faux : une délégation ne confère pas la qualité d’officier de police judiciaire, à laquelle la garde à vue est réservée.',
  },
  {
    id: 'f11-q-119',
    question:
      'Dans le thème des réquisitions bancaires simplifié pour l’oral, qui est titulaire du pouvoir de réquisition en flagrance selon le tableau général du support officiel ?',
    options: [
      "Le juge d'instruction, qui doit autoriser préalablement toute réquisition bancaire, même en flagrance",
      'L’OPJ, par réquisition de l’article 60-1 C.P.P. adressée notamment aux établissements bancaires, sans autorisation préalable du procureur',
      'Le procureur de la République, par réquisition de l’article 60-1 C.P.P., l’OPJ ne pouvant agir qu’après son autorisation écrite préalable',
      'Aucun acteur ne peut réquisitionner',
    ],
    correctIndex: 1,
    theme: 11,
    domaine: 'Procédure pénale',
    article: 'Art. 60-1 C.P.P.',
    explication:
      "Art. 60-1 C.P.P. : en flagrance, l'OPJ peut requérir la remise d'informations, notamment auprès des établissements bancaires, sans autorisation préalable du procureur.",
  },
  {
    id: 'f12-q-120',
    question:
      'Qui clôt juridiquement l’information après instruction si le juge estime la mise en cause suffisamment établie pour renvoyer ?',
    options: [
      'Le procureur de la République, par réquisitoire définitif de renvoi',
      'Le juge d’instruction par ordonnance de renvoi devant la juridiction compétente',
      'L’OPJ qui a rédigé le PV',
      'Le juge des libertés et de la détention par ordonnance de renvoi devant la juridiction compétente',
    ],
    correctIndex: 1,
    theme: 12,
    domaine: 'Procédure pénale',
    article: 'Art. 179 C.P.P.',
    explication:
      "En fin d'information, le juge d'instruction rend une ordonnance de règlement : renvoi devant le tribunal correctionnel ou de police (art. 179 C.P.P.), mise en accusation devant la cour d'assises (art. 181) ou non-lieu.",
  },
];
