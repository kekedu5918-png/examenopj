/**
 * Qualification en chaîne (lot 2) — types partagés.
 *
 * Séparation stricte, calquée sur l'examen blanc (`toPublicSujet` /
 * `toCorrection` dans `src/data/examen-blanc.ts`) :
 * - le sujet PUBLIC (faits + options de la direction A) peut partir au
 *   client : les options sont la question elle-même, elles ne contiennent
 *   ni bonne réponse, ni élément de corrigé ;
 * - le CORRIGÉ (qualification, article, éléments, PRQC, réfutation) vit
 *   dans un module `server-only` séparé et n'est servi que maillon par
 *   maillon, après réponse, par `/api/chaine/corrige`.
 */

export type ChaineExemple = {
  /** Élément matériel donné avec sa justification (exemple travaillé). */
  materiel?: string;
  /** Élément moral donné avec sa justification (exemple travaillé). */
  moral?: string;
};

export type ChaineMaillonPublic = {
  id: string;
  /** Faits du maillon, purement factuels : jamais une qualification. */
  faits: string;
  /** Direction A : qualifications voisines plausibles (la question). */
  options: readonly string[];
  /**
   * Exemple travaillé du premier maillon, présent seulement quand le
   * sujet en porte un (fading : complet sur le sujet témoin, partiel
   * ensuite, absent sur les derniers sujets). Ne nomme jamais la
   * qualification : seuls des éléments sont donnés, justifiés.
   */
  exemple?: ChaineExemple;
};

export type ChaineSujetPublic = {
  id: string;
  /** Titre factuel du sujet (lieu / situation), sans qualification. */
  titre: string;
  /** Grand domaine, pour le catalogue (jamais un nom de maillon). */
  theme: string;
  /** Introduction factuelle du sujet complet. */
  intro: string;
  maillons: readonly ChaineMaillonPublic[];
};

/** Sujet public pour la direction B : les options (la question A) sont retirées. */
export type ChaineSujetPublicLibre = Omit<ChaineSujetPublic, 'maillons'> & {
  maillons: readonly Omit<ChaineMaillonPublic, 'options'>[];
};

export type ChaineClassification = 'contravention' | 'délit' | 'crime';

export type ChaineCorrigeMaillon = {
  /** Qualification exacte, en toutes lettres. */
  qualification: string;
  /** Article(s) exact(s), ex. « art. 311-1 et 311-4 du code pénal ». */
  article: string;
  classification: ChaineClassification;
  /** Éléments dans l'ordre de la méthode : matériel, moral, légal. */
  materiel: string;
  moral: string;
  /** Phrase légale complète au format PRQC. */
  prqc: string;
  /** Le distracteur principal de la direction A, nommé pour être réfuté. */
  distracteurPrincipal: string;
  /** Réfutation du distracteur principal, en une phrase, sourcée. */
  refutation: string;
  /** Index de la bonne option dans `options` du maillon public. */
  bonneOption: number;
  /**
   * Nom exact de la fiche infractions du site (« Voir la fiche »), ou
   * `null` quand le catalogue des 168 fiches n'en contient aucune pour
   * cette qualification (cas du harcèlement moral au sein du couple) :
   * aucun lien n'est alors rendu, plutôt qu'un lien faux.
   */
  fiche: string | null;
  /** Point stable du registre d'erreurs (famille de qualification). */
  pointKey: string;
  pointLabel: string;
};

export type ChaineCorrigeSujet = {
  sujetId: string;
  maillons: readonly ChaineCorrigeMaillon[];
};
