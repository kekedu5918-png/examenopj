export type ElementConstitutif = {
  titre: string;
  description: string;
  sousElements?: {
    titre: string;
    description: string;
  }[];
};

export type Infraction = {
  id: string;
  nom: string;
  theme: number;
  legal: {
    article: string;
    description: string;
  };
  materiel: ElementConstitutif[];
  moral: {
    titre: string;
    description: string;
  };
  circonstancesAggravantes:
    | {
        nom: string;
        article: string;
        description: string;
      }[]
    | null;
  repression: {
    qualification: string;
    classification: string;
    article: string;
    peinesPrincipales: string[];
  }[];
  tentative: boolean;
  complicite: boolean;
  immunite: boolean | string;
};

export type Fascicule = {
  numero: number;
  titre: string;
  domaine: 'DPS' | 'DPG' | 'Procédure pénale';
  pages: number;
  infractions: Infraction[];
  notionsCles?: string[];
};

export type QuizCadreEnquete = 'flagrance' | 'preliminaire' | 'cr' | 'transversal';

export type QuizEnqueteCode =
  | 'alpha'
  | 'bravo'
  | 'charlie'
  | 'delta'
  | 'echo'
  | 'foxtrot'
  | 'golf'
  | 'india'
  | 'accident'
  | 'patrimoniale';

/** Tableau de synthèse compact affiché en feedback, sur les clusters comparatifs du quiz. */
export type QuizSynthese = {
  titre: string;
  colonnes: string[];
  lignes: string[][];
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  theme: number;
  domaine: 'DPS' | 'DPG' | 'Procédure pénale';
  explication?: string;
  /**
   * Référence textuelle (CPP / CP / CSI / Légifrance) à afficher en feedback de réponse.
   * Format libre, ex. « Art. 62-2 CPP », « Art. 311-1 CP », « 78-2 et s. CPP ».
   */
  article?: string;
  /** Tableau de synthèse de cluster, révélé uniquement après réponse (comme l’explication). */
  synthese?: QuizSynthese;
  /**
   * Mode réponse libre : formulations alternatives acceptées après normalisation
   * (synonymes, « art. » vs « article », abréviations courantes).
   */
  hardcoreAliases?: string[];
  /** Ciblage pédagogique — filtrage quiz par épreuve. */
  epreuveCible?: 1 | 2 | 3;
  cadreEnquete?: QuizCadreEnquete;
  enqueteCode?: QuizEnqueteCode;
  /** Lien vers rubrique fondamentaux (`/fondamentaux/[id]`). */
  fondamentalSlug?: string;
  /**
   * Slug de la notion précise testée par la question (banque
   * Fondamentaux). Sert à la règle de distribution des sessions :
   * une même session ne contient jamais deux questions portant la
   * même `notion` (voir `dedupeByNotion` dans
   * `features/entrainement/selection.ts`). Les questions historiques
   * sans notion ne sont pas contraintes par cette règle.
   */
  notion?: string;
  /**
   * Ancre de section dans la fiche liée par `fondamentalSlug`
   * (`/fondamentaux/{fondamentalSlug}#{ficheSection}`) : le slug
   * canonique du titre de la section, calculé par `sectionAnchorSlug`
   * (source de vérité unique, `src/lib/fiche-section-anchor.ts`).
   * À l'arrivée, les accordéons des fiches (cours et synthèses) et
   * les ancres natives de `MarkdownArticle` (fiches legacy) résolvent
   * ce slug vers la section, l'ouvrent et y défilent — résolution
   * verrouillée par `src/data/quiz-fiche-ancres.test.ts` et par
   * l'E2E `e2e/quiz-revoir-fiche.spec.ts`. Révélée au client
   * uniquement après réponse, via le DTO de correction.
   */
  ficheSection?: string;
};
