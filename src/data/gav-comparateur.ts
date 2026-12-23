import { GAV_COMPARATIF_GAV_AL, GAV_DUREES } from '@/data/gav-audition-libre';

/**
 * Direction C « Comparer · Deviner · Vérifier » (lot apprentissage actif,
 * 2026-12-22) : données typées du comparateur GAV / audition libre.
 *
 * Les valeurs comparées sont celles de la fiche, sans réécriture : elles
 * sont lues dans `GAV_COMPARATIF_GAV_AL` (source unique) et appariées aux
 * articles par nom de critère — un test verrouille l'appariement pour
 * qu'un réordonnancement de la fiche casse le build plutôt que d'afficher
 * un article au mauvais critère. Les articles viennent du contenu de la
 * fiche elle-même (modules droits, placement, mineurs) ; quand la fiche
 * ne cite pas d'article pour un critère, le champ reste vide plutôt que
 * d'en inventer un.
 */

export type GavCritere = {
  /** Nom du critère, identique à la fiche. */
  nom: string;
  gav: string;
  gavArticle?: string;
  auditionLibre: string;
  auditionLibreArticle?: string;
  /** Indice de la flashcard comparatif du critère (`fc-proc-comp-<n>`). */
  flashcardIndex: number;
};

const ARTICLES: Record<string, { gav?: string; auditionLibre?: string }> = {
  Contrainte: { gav: 'Art. 62-2 CPP', auditionLibre: 'Art. 61-1 CPP' },
  Infractions: { gav: 'Art. 62-2 CPP', auditionLibre: 'Art. 61-1 CPP' },
  Durée: { gav: 'Art. 63 CPP', auditionLibre: 'Art. 61-1 CPP' },
  Avocat: { gav: 'Art. 63-3-1 CPP', auditionLibre: 'Art. 61-1, 5° CPP' },
  'Avis tiers / médecin': { gav: 'Art. 63-2 et 63-3 CPP', auditionLibre: 'Art. 61-1 CPP' },
  Silence: { gav: 'Art. 63-1 CPP', auditionLibre: 'Art. 61-1 CPP' },
  'Décision et autorité': { gav: 'Art. 62-3 et 154 CPP', auditionLibre: 'Art. 61-1 CPP' },
  'Point de départ du délai': { gav: 'Art. 63 CPP', auditionLibre: 'Art. 61-1 CPP' },
  'Droits notifiés': { gav: 'Art. 63-1 CPP', auditionLibre: 'Art. 61-1 CPP' },
  'Enregistrement audiovisuel': {
    gav: 'Art. 64-1 CPP · art. L. 413-12 CJPM',
    auditionLibre: 'Art. 61-1 CPP',
  },
  Mineurs: { auditionLibre: 'Art. 61-1 CPP' },
  Bascule: { gav: 'Art. 65 CPP', auditionLibre: 'Art. 61-1 CPP' },
  'Nullité et sanctions': { gav: 'Art. 62-3 et 63-3 CPP', auditionLibre: 'Art. 61-1, 5° CPP' },
};

export const GAV_CRITERES: GavCritere[] = GAV_COMPARATIF_GAV_AL.map((row, index) => {
  const nom = row['Critère']!;
  const articles = ARTICLES[nom] ?? {};
  return {
    nom,
    gav: row['Garde à vue']!,
    gavArticle: articles.gav,
    auditionLibre: row['Audition libre']!,
    auditionLibreArticle: articles.auditionLibre,
    flashcardIndex: index + 1,
  };
});

/* ── Entraînement : identifier le statut de mémoire ─────────────────── */

export type GavEntrainementQuestion = {
  /** Fait énoncé, repris du contenu de la fiche. */
  fait: string;
  /** Critère du comparatif auquel la question se rattache. */
  critere: string;
  /** 0 = garde à vue, 1 = audition libre. */
  reponse: 0 | 1;
  /** Règle en une phrase, affichée après la réponse. */
  pourquoi: string;
  /** Article qui source le feedback, repris de la fiche. */
  article: string;
};

/**
 * Questions d'identification de statut, rédigées à partir des valeurs de
 * la fiche (mêmes faits que la prévisualisation C validée par l'évaluation
 * du 2026-12-22, étendus le 2026-12-23 pour couvrir les 13 critères du
 * comparatif). Chaque question vise le critère du comparatif du même
 * nom : une erreur note la flashcard du critère dans le Par cœur SM-2.
 * Chaque feedback est sourcé par l'article porté par la fiche pour ce
 * critère (voir `ARTICLES` ci-dessus) ; équilibre 7 garde à vue /
 * 6 audition libre pour ne pas permettre de deviner par majorité.
 */
export const GAV_ENTRAINEMENT: GavEntrainementQuestion[] = [
  {
    fait: 'La personne peut quitter les locaux à tout moment.',
    critere: 'Contrainte',
    reponse: 1,
    pourquoi:
      'Art. 61-1 CPP : aucune contrainte en audition libre, la personne reste de son plein gré. Sous contrainte, seule la garde à vue peut la retenir.',
    article: 'Art. 61-1 CPP',
  },
  {
    fait: 'La personne est entendue pour une contravention : ce statut est le seul des deux qui soit possible.',
    critere: 'Infractions',
    reponse: 1,
    pourquoi:
      'Art. 61-1 CPP : l’audition libre couvre contravention, délit ou crime. La garde à vue (art. 62-2) exige un crime ou un délit puni d’emprisonnement — jamais une contravention.',
    article: 'Art. 61-1 et 62-2 CPP',
  },
  {
    fait: 'La mesure est limitée à 24 h, prolongeable selon le régime et la peine encourue.',
    critere: 'Durée',
    reponse: 0,
    pourquoi:
      'Art. 63 CPP : la garde à vue dure 24 h, prolongations selon régime. En audition libre, la durée est illimitée puisque la personne peut partir à tout moment.',
    article: 'Art. 63 CPP',
  },
  {
    fait: 'Avis à l’avocat sans délai, avec un délai de carence de 2 h avant la première audition.',
    critere: 'Avocat',
    reponse: 0,
    pourquoi:
      'La carence de 2 h est propre à la garde à vue (art. 63-3-1). En audition libre, aucun délai de carence légal.',
    article: 'Art. 63-3-1 CPP',
  },
  {
    fait: 'Diligences sous 3 h pour prévenir un proche et faire examiner la personne par un médecin.',
    critere: 'Avis tiers / médecin',
    reponse: 0,
    pourquoi:
      'Art. 63-2 et 63-3 : ces diligences sont des droits du gardé à vue. En audition libre, pas d’avis tiers (sauf représentant légal du mineur).',
    article: 'Art. 63-2 et 63-3 CPP',
  },
  {
    fait: 'Le droit de se taire est notifié avant l’audition, en même temps que le droit de quitter les locaux.',
    critere: 'Silence',
    reponse: 1,
    pourquoi:
      'Art. 61-1 CPP : en audition libre, le silence est notifié avant l’audition. En garde à vue, il est notifié au placement (art. 63-1).',
    article: 'Art. 61-1 CPP',
  },
  {
    fait: 'La mesure est décidée par l’OPJ et le procureur en est avisé dès le début.',
    critere: 'Décision et autorité',
    reponse: 0,
    pourquoi:
      'Art. 62-2 et 62-3 CPP : placement décidé par l’OPJ, d’office ou sur instruction du magistrat, avis au procureur dès le début et contrôle pendant toute la mesure. En audition libre, il n’y a pas de placement.',
    article: 'Art. 62-2 et 62-3 CPP',
  },
  {
    fait: 'Le délai de la mesure court dès la privation de liberté pour les mêmes faits.',
    critere: 'Point de départ du délai',
    reponse: 0,
    pourquoi:
      'Art. 63 : en garde à vue, le compteur démarre à l’appréhension ou au début de la contrainte — retenue douanière, vérification d’identité, etc. s’imputent.',
    article: 'Art. 63 CPP',
  },
  {
    fait: 'La personne peut consulter ses procès-verbaux d’audition antérieurs et bénéficier de conseils juridiques gratuits.',
    critere: 'Droits notifiés',
    reponse: 1,
    pourquoi:
      'Art. 61-1 CPP : ces droits sont notifiés en audition libre, dans le cas d’un crime ou d’un délit puni d’emprisonnement. En garde à vue, la déclaration écrite des droits remise est plus large (art. 63-1).',
    article: 'Art. 61-1 CPP',
  },
  {
    fait: 'En matière criminelle, les interrogatoires sont obligatoirement enregistrés en audiovisuel.',
    critere: 'Enregistrement audiovisuel',
    reponse: 0,
    pourquoi:
      'Art. 64-1 CPP : enregistrement obligatoire des interrogatoires de garde à vue en matière criminelle. En audition libre, aucun enregistrement obligatoire n’est attaché au statut de l’art. 61-1.',
    article: 'Art. 64-1 CPP',
  },
  {
    fait: 'Audition possible même avant 13 ans, représentants légaux informés.',
    critere: 'Mineurs',
    reponse: 1,
    pourquoi:
      'Art. 61-1 CPP : l’audition libre est possible à tout âge, même avant 13 ans. Avant 13 ans, pas de garde à vue : seulement une retenue exceptionnelle de 12 h + 12 h pour crime/délit ≥ 5 ans.',
    article: 'Art. 61-1 CPP',
  },
  {
    fait: 'Un témoin retenu sous contrainte devient suspect : il faut changer de statut.',
    critere: 'Bascule',
    reponse: 0,
    pourquoi:
      'Art. 62 CPP : le témoin ne peut être retenu sous contrainte que le temps strictement nécessaire, 4 h maximum ; devenu suspect, seule la garde à vue peut le retenir, délai décompté dès le début de la contrainte.',
    article: 'Art. 62 CPP',
  },
  {
    fait: 'Si l’avocat obligatoire n’a pas assisté la personne, l’audition est nulle.',
    critere: 'Nullité et sanctions',
    reponse: 1,
    pourquoi:
      'Art. 61-1, 5° CPP : en audition libre, l’assistance de l’avocat est obligatoire à peine de nullité de l’audition quand elle est prévue. Toute contrainte fait par ailleurs sortir du statut.',
    article: 'Art. 61-1, 5° CPP',
  },
];

/** Index de la flashcard comparatif d'un critère d'entraînement. */
export function flashcardIndexForCritere(critere: string): number | null {
  const found = GAV_CRITERES.find((c) => c.nom === critere);
  return found ? found.flashcardIndex : null;
}

/* ── Frise des délais : échelle linéaire vraie ──────────────────────── */

/** Plafond de l'échelle : 144 h (terrorisme), 100 % de la frise. */
export const GAV_FRISE_MAX_HEURES = 144;

export type GavRegimeFrise = {
  nom: string;
  /** Durée initiale en heures. */
  baseHeures: number;
  /** Prolongations possibles en heures, au-delà de la durée initiale. */
  prolongationHeures: number;
  plafondHeures: number;
  autorite: string;
  condition: string;
  /** Précision affichée quand le plafond simple ne dit pas tout. */
  note?: string;
};

/**
 * Durées converties en heures depuis `GAV_DUREES` (texte de la fiche,
 * apparié par nom de régime — verrouillé par test). La frise n'affiche
 * que des durées : une quantité homogène, à échelle linéaire vraie
 * (largeur = heures / 144). Aucune barre sur les pouvoirs ou les droits.
 */
const HEURES: Record<string, { base: number; prolongation: number; note?: string }> = {
  // Durée initiale : 24 h pour tous les régimes de garde à vue, y compris
  // dérogatoires — au-delà, ce ne sont que des prolongations (audit du
  // 2026-12-23, P1-14). Seule la retenue du mineur de 10–13 ans, qui n'est
  // pas une garde à vue, part de 12 h. Les plafonds restent ceux de la fiche.
  'Droit commun majeur': { base: 24, prolongation: 24 },
  'Criminalité organisée (706-73 sauf 21°)': { base: 24, prolongation: 72 },
  'Passeur stupéfiants « in corpore »': { base: 24, prolongation: 96 },
  'Terrorisme (706-73 11°)': { base: 24, prolongation: 120 },
  'Retenue mineur 10–13 ans': { base: 12, prolongation: 12 },
  'GAV mineur 13–16 ans': { base: 24, prolongation: 24 },
  'GAV mineur 16–18 ans': {
    base: 24,
    prolongation: 24,
    note: 'Dérogatoire criminalité organisée possible jusqu’à 96 h, seulement avec un majeur coauteur ou complice.',
  },
};

export const GAV_REGIMES_FRISE: GavRegimeFrise[] = GAV_DUREES.map((row) => {
  const nom = row['Régime']!;
  const heures = HEURES[nom] ?? { base: 0, prolongation: 0 };
  return {
    nom,
    baseHeures: heures.base,
    prolongationHeures: heures.prolongation,
    plafondHeures: heures.base + heures.prolongation,
    autorite: row['Autorité']!,
    condition: row['Condition']!,
    note: heures.note,
  };
});

/** Repères fixes de la frise, en heures depuis H0. */
export const GAV_FRISE_REPERES: ReadonlyArray<{ heures: number; label: string }> = [
  { heures: 0, label: 'H0' },
  { heures: 3, label: '3 h' },
  { heures: 24, label: '24 h' },
  { heures: 48, label: '48 h' },
  { heures: 96, label: '96 h' },
  { heures: 144, label: '144 h' },
];

/** Position sur la frise, en % — la seule conversion autorisée. */
export function frisePourcent(heures: number): number {
  return Math.min(100, Math.max(0, (heures / GAV_FRISE_MAX_HEURES) * 100));
}
