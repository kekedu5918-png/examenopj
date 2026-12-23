import { type QuizQuestion } from '@/data/types';

export const quizQuestionsF07: QuizQuestion[] = [
  {
    id: 'f07-q01',
    question: 'Les armes sont réparties depuis la loi 2012-304 en combien de catégories ?',
    options: ['2', '3', '4', '5'],
    correctIndex: 2,
    theme: 7,
    domaine: 'DPS',
    explication: 'Depuis la loi n° 2012-304 du 6 mars 2012, les armes sont réparties en quatre catégories : A (interdites), B (soumises à autorisation), C (soumises à déclaration) et D (enregistrement ou détention libre selon le type). Piège : l’ancien classement en huit catégories (1re à 8e) a disparu — toute réponse qui le conserve est périmée.',
  },
  {
    id: 'f07-q02',
    question: 'L’arme par nature est définie à l’article :',
    options: ['132-71 C.P.', '132-75 al.1 C.P.', '222-52 C.P.', 'L.317-1 C.S.I.'],
    correctIndex: 1,
    theme: 7,
    domaine: 'DPS',
    explication:
      "L'arme par nature est définie à l'art. 132-75 al. 1 C.P. : « tout objet conçu pour tuer ou blesser ». L'alinéa 2 vise l'arme par usage ou par destination, l'objet détourné de sa fonction.",
  },
  {
    id: 'f07-q03',
    question: 'L’acquisition, détention ou cession d’armes A ou B sans autorisation est à :',
    options: ['L.317-8 C.S.I.', '222-52 al.1 C.P.', '222-54 C.P.', '441-2 C.P.'],
    correctIndex: 1,
    theme: 7,
    domaine: 'DPS',
    explication: '222-52 C.P. (armes par nature).',
  },
  {
    id: 'f07-q04',
    question: 'Le port ou transport hors domicile sans motif légitime (armes A ou B) est réprimé par :',
    options: ['222-52 C.P.', '222-54 al.1 C.P.', 'L.317-8 C.S.I.', '227-15 C.P.'],
    correctIndex: 1,
    theme: 7,
    domaine: 'DPS',
    explication:
      "Porter ou transporter hors de son domicile, sans motif légitime, une arme de catégorie A ou B : art. 222-54 al. 1 C.P. L'art. 222-52 vise, lui, l'acquisition, la détention ou la cession sans autorisation.",
  },
  {
    id: 'f07-q05',
    question: 'Le port ou transport sans motif légitime d’armes de catégorie C relève de :',
    options: ['222-54 C.P.', 'L.317-8 2° C.S.I.', 'L.317-8 3° C.S.I.', '222-52 C.P.'],
    correctIndex: 1,
    theme: 7,
    domaine: 'DPS',
    explication:
      "Port ou transport hors domicile, sans motif légitime, d'une arme de catégorie C : art. L.317-8 2° C.S.I. Le code pénal ne prend le relais que pour les catégories A et B (222-54).",
  },
  {
    id: 'f07-q06',
    question: 'Le port ou transport sans motif légitime d’armes de catégorie D listées relève de :',
    options: ['222-54 C.P. seulement', 'L.317-8 3° C.S.I.', '441-1 C.P.', 'R.311-1 C.S.I. seul'],
    correctIndex: 1,
    theme: 7,
    domaine: 'DPS',
    explication:
      "Pour les armes de catégorie D figurant sur la liste, le port ou transport hors domicile sans motif légitime relève de l'art. L.317-8 3° C.S.I. Les armes de faible dangerosité listées échappent à cette incrimination.",
  },
  {
    id: 'f07-q07',
    question: 'La tentative d’acquisition / détention illicite d’armes A-B est notamment prévue par :',
    options: ['121-4 C.P.', '222-60 C.P.', '222-67 C.P.', '121-8 C.P.'],
    correctIndex: 1,
    theme: 7,
    domaine: 'DPS',
    explication: '222-60 C.P. (section armes).',
  },
  {
    id: 'f07-q08',
    question: 'Pour l’article 222-54 C.P., quelle distinction retient-on entre le port et le transport d’une arme ?',
    options: [
      'Le port suppose une arme démontée, le transport une arme prête à l’emploi immédiat',
      'Le port vise l’arme portée utilisable, le transport l’arme déplacée non utilisable immédiatement',
      'Le port concerne les armes de catégorie A, le transport celles de catégorie B uniquement',
      'Le port se commet au domicile, le transport uniquement hors du domicile de son auteur',
    ],
    correctIndex: 1,
    theme: 7,
    domaine: 'DPS',
    explication:
      'Le port, c’est l’arme portée sur soi et utilisable immédiatement ; le transport, c’est l’arme déplacée dans des conditions qui la rendent non utilisable immédiatement. L’art. 222-54 punit de 7 ans d’emprisonnement et 100 000 € d’amende le port ou le transport, hors domicile et sans autorisation ni motif légitime, d’armes de catégories A ou B. Le piège principal est l’inversion des deux notions : confondre port et transport, c’est risquer une mauvaise qualification dans le procès-verbal.',
  },
  {
    id: 'f07-q09',
    question: 'Un détenteur régulier d’arme B transporte son arme dans sa voiture sans motif légitime :',
    options: [
      'C’est toujours légal avec un permis de chasse',
      'Peut constituer un transport illicite si hors domicile sans autorisation / motif',
      'Aucune infraction : la détention régulière couvre aussi le transport',
      'Infraction seulement si l’arme est chargée et prête à l’usage immédiat',
    ],
    correctIndex: 1,
    theme: 7,
    domaine: 'DPS',
    article: 'Art. 222-54 C. pén.',
    explication:
      "Être détenteur régulier d'une arme de catégorie B n'autorise pas à la transporter librement : hors du domicile, sans autorisation de port ni motif légitime de transport, le transport en voiture peut constituer l'infraction de l'art. 222-54 C.P.",
  },
  {
    id: 'f07-q10',
    question:
      'Selon le cours armes et munitions (juin 2026), le port ou le transport sans motif légitime d’armes de catégories C ou D (listées) est principalement posé à l’élément légal suivant :',
    options: ['Art. L. 317-8 C.S.I.', 'Art. 222-51 C.P.', 'Art. 311-1 C.P.', 'Art. 434-10 C.P.'],
    correctIndex: 0,
    theme: 7,
    domaine: 'DPS',
    explication:
      'Le cours armes et munitions traite ce délit sous *L. 317-8 C.S.I.* (à l’exception des matériels de faible dangerosité listés). *222-51 C.P.* relève d’un autre socle (hors périmètre détaillé de ce support officiel).',
  },
  {
    id: 'f07-q11',
    question: 'La responsabilité des personnes morales pour 222-52 est prévue par :',
    options: ['121-2 C.P.', '222-61 C.P.', '131-39 C.P. seul', '227-28-1 C.P.'],
    correctIndex: 1,
    theme: 7,
    domaine: 'DPS',
    explication:
      "La responsabilité pénale des personnes morales pour ces infractions sur les armes est spécialement prévue par l'art. 222-61 C.P. (amende selon l'art. 131-38 et peines de l'art. 131-39).",
  },
  {
    id: 'f07-q12',
    question: 'Les dérogations au port peuvent notamment résulter de :',
    options: ['L.315-1 et L.315-2 C.S.I.', '515-9 C.civ.', '706-73 CPP', 'Rien, le port est libre'],
    correctIndex: 0,
    theme: 7,
    domaine: 'DPS',
    explication:
      "Les dérogations au port d'arme résultent notamment des art. L.315-1 et L.315-2 C.S.I. : certaines professions (militaires, policiers, transport de fonds…) peuvent être autorisées à s'armer, mais seulement pendant l'exercice de leurs fonctions.",
  },
  {
    id: 'f07-q13',
    question:
      'Deux individus sont interpellés alors qu’ils transportent ensemble, dans un même véhicule, des armes relevant de l’article 222-54 du code pénal. Quelle conséquence le code pénal attache-t-il à cette circonstance ?',
    options: [
      'Aucune : le nombre de personnes transportant les armes est sans effet sur la répression',
      'Elle constitue une circonstance aggravante du transport d’armes prévu à cet article',
      'Elle transforme les faits en association de malfaiteurs au sens de l’article 450-1',
      'Elle relève les faits de la bande organisée, circonstance prévue à l’article 132-71',
    ],
    correctIndex: 1,
    theme: 7,
    domaine: 'DPS',
    article: 'Art. 222-54 C. pén.',
    explication:
      'L’article 222-54, alinéa 3, du code pénal aggrave le transport d’armes effectué par au moins deux personnes, ou lorsque deux personnes au moins sont trouvées ensemble porteuses d’armes. Le piège de la bande organisée (art. 132-71) est faux ici : le texte spécial prévoit sa propre aggravation, sans qu’il soit besoin de recourir à cette circonstance générale ni à l’association de malfaiteurs, qui suppose un groupement préparant des infractions.',
  },
  {
    id: 'f07-q14',
    question: 'L.317-9 C.S.I. peut intervenir comme :',
    options: [
      'Définition de l’arme par usage',
      'Circonstance aggravée du transport (cat. C ou D)',
      "Une simple définition des catégories d'armes classées",
      'Circonstance aggravée du port d’armes (cat. A ou B)',
    ],
    correctIndex: 1,
    theme: 7,
    domaine: 'DPS',
    explication:
      "L'art. L.317-9 C.S.I. joue le rôle de circonstance aggravée du transport d'armes de catégorie C ou D lorsqu'il est effectué par au moins deux personnes (ou porteurs trouvés ensemble), en écho à l'art. 222-54 al. 3 pour les catégories A et B.",
  },
  {
    id: 'f07-q15',
    question: 'La catégorie A regroupe notamment :',
    options: [
      'Armes soumises à déclaration seulement',
      'Matériels de guerre et armes interdites à l’acquisition ou la détention',
      'Les armes soumises à simple déclaration auprès de la préfecture',
      'Les armes soumises à autorisation préfectorale préalable de détention (catégorie B)',
    ],
    correctIndex: 1,
    theme: 7,
    domaine: 'DPS',
    explication:
      "La catégorie A regroupe les matériels de guerre et les armes interdits à l'acquisition et à la détention (sauf autorisations dérogatoires). La catégorie B, elle, est soumise à autorisation, la C à déclaration.",
  },
  {
    id: 'f07-q16',
    question: 'Pour 222-54, la notion de « domicile » peut inclure selon la jurisprudence :',
    options: [
      'Uniquement la pièce à vivre déclarée en mairie',
      'Certains lieux assimilés (prolongement du domicile clos)',
      "Tout lieu où l'arme est entreposée, y compris un véhicule ouvert",
      'Les dépendances ouvertes et librement accessibles au public',
    ],
    correctIndex: 1,
    theme: 7,
    domaine: 'DPS',
    article: 'Art. 222-54 C. pén.',
    explication:
      "Pour l'art. 222-54 C.P., le domicile ne se limite pas au lieu d'habitation : la jurisprudence l'étend aux lieux clos qui en constituent le prolongement, dans l'enceinte ou à proximité immédiate de la maison, et qui ne sont pas librement accessibles.",
  },
];
