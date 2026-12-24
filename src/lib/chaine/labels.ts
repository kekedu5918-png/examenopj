import type { ChaineSujetPublic } from '@/data/chaine/chaine-types';

/**
 * Libellés d'écran de la qualification en chaîne — source unique,
 * utilisée par les composants A et B et balayée par le test anti-fuite.
 *
 * RÈGLE ANTI-FUITE (v3, invariant testé) : avant la résolution d'un
 * maillon, aucun libellé rendu — fil de chaîne, titre d'écran,
 * sous-titre, badge, bouton, aperçu du maillon suivant, feedback du
 * maillon précédent — ne nomme la famille de la qualification de ce
 * maillon ni d'aucun maillon suivant. Les maillons non résolus n'ont
 * qu'une étiquette neutre « Qn » + leur état. L'étiquette complète
 * (thème + qualification + article) n'existe que pour un maillon
 * résolu, et elle est fournie par le corrigé, jamais par le sujet
 * public : ce module ne connaît donc aucun nom de qualification.
 */

export type ChaineMaillonEtat = 'resolu' | 'en-cours' | 'a-venir';

export function etatMaillon(index: number, current: number, resolvedCount: number): ChaineMaillonEtat {
  if (index < resolvedCount) return 'resolu';
  if (index === current) return 'en-cours';
  return 'a-venir';
}

const ETAT_LIBELLES: Record<ChaineMaillonEtat, string> = {
  'resolu': 'Résolu',
  'en-cours': 'En cours',
  'a-venir': 'À venir',
};

/** Étiquette d'un nœud du fil : « Qn » + état, et rien d'autre. */
export function filNodeLabel(index: number, etat: ChaineMaillonEtat): string {
  return `Q${index + 1} · ${ETAT_LIBELLES[etat]}`;
}

/** Titre d'écran du maillon en cours (direction A) : toujours neutre. */
export function titreMaillonEnCours(index: number, total: number): string {
  return index === 0 ? 'Qualification en chaîne' : `Q${index + 1} : la suite des faits.`;
}

/** Bouton de passage au maillon suivant : « Passer à Qn → », jamais un thème. */
export function boutonSuivant(index: number): string {
  return `Passer à Q${index + 1} →`;
}

/** Libellé de la carte d'aperçu du maillon suivant : que des faits. */
export function apercuSuivantLabel(index: number): string {
  return `Q${index + 1} · Aperçu`;
}

/** En-tête de la carte de question (direction A). */
export function questionLabel(index: number): string {
  return `À toi · Q${index + 1} — Quelle qualification ?`;
}

/** En-tête de la carte de production (direction B). */
export function productionLabel(index: number): string {
  return `Ta qualification · Q${index + 1}`;
}

/** Bouton de révélation du corrigé (direction B). */
export function boutonReveler(index: number): string {
  return `Révéler le corrigé de Q${index + 1}`;
}

/**
 * Tous les libellés d'INTERFACE rendus sur l'écran du maillon `current`
 * (fil, titres, boutons, intro) — hors faits (la matière de la question)
 * et hors options (la question elle-même), exactement la surface que la
 * v3 a vérifiée écran par écran et que balaie le test anti-fuite. Les
 * étiquettes complètes des maillons résolus ne sont pas produites ici :
 * elles viennent des corrigés déjà reçus et sont autorisées par la règle.
 */
export function screenLabelsBeforeResolution(
  sujet: ChaineSujetPublic,
  current: number,
  resolvedCount: number,
): string[] {
  const total = sujet.maillons.length;
  const labels: string[] = [sujet.titre, sujet.intro, titreMaillonEnCours(current, total)];
  for (let i = 0; i < total; i += 1) {
    labels.push(filNodeLabel(i, etatMaillon(i, current, resolvedCount)));
  }
  labels.push(questionLabel(current), productionLabel(current), boutonReveler(current));
  if (current > 0) labels.push(boutonSuivant(current));
  if (current + 1 < total) labels.push(apercuSuivantLabel(current + 1));
  return labels;
}

/**
 * Mots de famille interdits avant résolution, dérivés des corrigés par
 * l'appelant (le test) : pour chaque maillon non résolu, aucun de ses
 * mots de qualification ne doit apparaître dans les libellés ci-dessus,
 * hors options de la question en cours (la question elle-même) et hors
 * faits (la matière). Cette fonction ne sert qu'au test.
 */
export function familyKeywords(qualification: string): string[] {
  const stop = new Set([
    'de', 'du', 'des', 'la', 'le', 'les', 'un', 'une', 'à', 'au', 'aux', 'et', 'en',
    'ayant', 'entraîné', 'commise', 'commises', 'commis', 'par', 'sur', 'sans',
    'illicite', 'illicites', 'volontaire', 'volontaires', 'inférieure', 'supérieure',
    'égale', 'jours', 'ou',
    // Vocabulaire juridique générique, présent partout (faits, feedbacks
    // d'autres maillons) sans nommer une famille d'infraction.
    'dans', 'infraction', 'chose', 'provenant', 'appartenant', 'autrui', 'aucune',
    'distincte', 'personne',
  ]);
  return qualification
    .toLowerCase()
    .replace(/[’']/g, ' ')
    .split(/[^a-zàâäéèêëîïôöùûüç-]+/i)
    .map((w) => w.trim())
    .filter((w) => w.length >= 4 && !stop.has(w));
}
