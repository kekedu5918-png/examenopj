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
};

/**
 * Questions d'identification de statut, rédigées à partir des valeurs de
 * la fiche (mêmes faits que la prévisualisation C validée par l'évaluation
 * du 2026-12-22). Chaque question vise le critère du comparatif du même
 * nom : une erreur note la flashcard du critère dans le Par cœur SM-2.
 */
export const GAV_ENTRAINEMENT: GavEntrainementQuestion[] = [
  {
    fait: 'La personne peut quitter les locaux à tout moment.',
    critere: 'Contrainte',
    reponse: 1,
    pourquoi:
      'Aucune contrainte en audition libre : la personne reste de son plein gré. Sous contrainte, seule la garde à vue peut la retenir.',
  },
  {
    fait: 'Avis à l’avocat sans délai, avec un délai de carence de 2 h avant la première audition.',
    critere: 'Avocat',
    reponse: 0,
    pourquoi:
      'La carence de 2 h est propre à la garde à vue (art. 63-3-1). En audition libre, aucun délai de carence légal.',
  },
  {
    fait: 'Diligences sous 3 h pour prévenir un proche et faire examiner la personne par un médecin.',
    critere: 'Avis tiers / médecin',
    reponse: 0,
    pourquoi:
      'Art. 63-2 et 63-3 : ces diligences sont des droits du gardé à vue. En audition libre, pas d’avis tiers (sauf représentant légal du mineur).',
  },
  {
    fait: 'Audition possible même avant 13 ans, représentants légaux informés.',
    critere: 'Mineurs',
    reponse: 1,
    pourquoi:
      'L’audition libre est possible à tout âge. Avant 13 ans, pas de garde à vue : seulement une retenue exceptionnelle de 12 h + 12 h pour crime/délit ≥ 5 ans.',
  },
  {
    fait: 'Le délai de la mesure court dès la privation de liberté pour les mêmes faits.',
    critere: 'Point de départ du délai',
    reponse: 0,
    pourquoi:
      'Art. 63 : en garde à vue, le compteur démarre à l’appréhension ou au début de la contrainte — retenue douanière, vérification d’identité, etc. s’imputent.',
  },
  {
    fait: 'Un témoin retenu sous contrainte devient suspect : il faut changer de statut.',
    critere: 'Bascule',
    reponse: 0,
    pourquoi:
      'Témoin retenu sous contrainte devenu suspect : garde à vue uniquement. Le délai se décompte dès le début de la contrainte.',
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
  'Droit commun majeur': { base: 24, prolongation: 24 },
  'Criminalité organisée (706-73 sauf 21°)': { base: 48, prolongation: 48 },
  'Passeur stupéfiants « in corpore »': { base: 96, prolongation: 24 },
  'Terrorisme (706-73 11°)': { base: 96, prolongation: 48 },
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
