/**
 * Assemblage du bloc « Vérifie que tu sais » d'une fiche (lot
 * apprentissage actif, 2026-12-22 ; corrections entraînements,
 * 2026-12-23) — serveur uniquement : ni les réponses du quiz ni les
 * versos des flashcards ne transitent avant réponse.
 *
 * Rattachement STRICT, auditable, aucun contenu inventé :
 * 1. Quiz QCM : question du MÊME fascicule que la fiche (thème) citant
 *    l'article principal de la fiche à FRONTIÈRES STRICTES (voir
 *    `citesArticle`) dans l'énoncé ou les propositions. Avant le lot du
 *    2026-12-23, un simple `includes(article)` rattachait par collision
 *    de préfixe des questions d'autres infractions (tortures 222-1 ←
 *    222-15, 222-15-1, 222-13/14 ; harcèlement sexuel 222-33 ←
 *    222-33-3 ; ASN 222-15 ← 222-15-1).
 *    Une question qui ne cite l'article QUE dans une proposition
 *    (distracteur portant sur une infraction voisine, ex. meurtre ←
 *    question assassinat citant 221-1 en option) est rattachée avec
 *    l'étiquette « distinction » et présentée comme telle.
 * 2. Flashcard de la fiche : même fascicule, article principal cité à
 *    frontières strictes dans le cadre légal ou la définition de la
 *    carte ; en cas d'égalité, le nom de carte le plus proche du nom de
 *    la fiche tranche.
 * 3. Piège (ou repère) documenté dans l'essentiel de la fiche : toujours
 *    disponible, il garantit au moins un item par fiche — sauf
 *    révélation « vide » (instruction ou remarque méta, voir
 *    `REVELATION_VIDE`), remplacée par la définition de la fiche
 *    (`essentiel.quoi`, déjà affichée sur la fiche).
 *
 * Règle d'ordre de SÉLECTION (plafond de 3 items) — la flashcard propre
 * à la fiche, item le plus spécifique, n'est jamais évincée :
 *   1. la flashcard de la fiche ;
 *   2. le piège/repère, sauf s'il double la flashcard (même contenu :
 *      on garde la flashcard, plus riche, et on complète avec le quiz) ;
 *   3. les questions de quiz, directes d'abord, puis de distinction.
 * L'ordre d'AFFICHAGE reste quiz → piège → flashcard, comme avant.
 * La couverture réelle est verrouillée par `restitution-fiche.test.ts`.
 */
import type {
  RestitutionFlashcardItem,
  RestitutionItem,
  RestitutionQuizItem,
} from '@/components/infractions/restitution-types';
import { flashcardsData } from '@/data/flashcards-data';
import type { Flashcard } from '@/data/flashcards-types';
import { getInfractionEssentiel } from '@/data/infractions-essentiel';
import type { PublicInfractionItem } from '@/data/infractions-public';
import { quizQuestions } from '@/data/quiz-questions';
import type { QuizQuestion } from '@/data/types';
import { publicItemId } from '@/features/entrainement/token';

import 'server-only';

type FicheRef = Pick<PublicInfractionItem, 'id' | 'infraction' | 'legal'> & {
  /** Fascicule de la fiche au catalogue ('F01'…'F07'). */
  fascicule: string;
};

/** Numéro de fascicule (= thème quiz/flashcards) d'une fiche. */
export function ficheTheme(fiche: FicheRef): number {
  return Number.parseInt(fiche.fascicule.replace(/\D/g, ''), 10);
}

const MAX_ITEMS = 3;

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[*_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Articles cités dans le texte légal d'une fiche, dans l'ordre (« 311-1 »…). */
export function articlesOf(legal: string): string[] {
  // Premier segment jusqu'à 4 chiffres : « L. 3421-1 » (C.S.P.) ne doit
  // pas être tronqué en « 421-1 » — l'ancien `includes` masquait cette
  // troncature, les frontières strictes la rendent visible.
  const found = legal.match(/\d{1,4}-\d{1,3}(?:-\d{1,2})?/g) ?? [];
  return [...new Set(found)];
}

/**
 * Vrai si `text` cite exactement `article`, à frontières strictes :
 * le numéro ne doit être ni précédé ni suivi d'un chiffre ou d'un
 * tiret, pour ne pas confondre « 222-1 » avec « 222-15 », « 222-1-1 »
 * ou « 1222-1 ». Le texte est comparé sous forme normalisée.
 */
export function citesArticle(text: string, article: string): boolean {
  const escaped = article.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?<![0-9-])${escaped}(?![0-9-])`).test(normalize(text));
}

function isValidQuiz(q: QuizQuestion): boolean {
  return (
    typeof q.question === 'string' &&
    q.question.trim().length >= 8 &&
    Array.isArray(q.options) &&
    q.options.length >= 4 &&
    q.options.every((o) => typeof o === 'string' && o.trim().length > 0) &&
    q.correctIndex >= 0 &&
    q.correctIndex < q.options.length
  );
}

/** Rattachement d'une question de quiz à une fiche. */
export type QuizRattachement = {
  question: QuizQuestion;
  /**
   * Vrai quand l'article de la fiche n'est cité que dans une
   * proposition (distracteur sur une infraction voisine), pas dans
   * l'énoncé : la question vaut comme distinction, pas comme question
   * directe de la fiche.
   */
  distinction: boolean;
};

/** Questions de quiz strictement rattachées à la fiche (signal audité). */
export function quizRattachementsForFiche(fiche: FicheRef): QuizRattachement[] {
  const article = articlesOf(fiche.legal)[0];
  if (!article) return [];
  const matches: QuizRattachement[] = [];
  for (const q of quizQuestions) {
    if (q.theme !== ficheTheme(fiche) || !isValidQuiz(q)) continue;
    const inQuestion = citesArticle(q.question, article);
    const inOptions = q.options.some((o) => citesArticle(o, article));
    if (inQuestion) matches.push({ question: q, distinction: false });
    else if (inOptions) matches.push({ question: q, distinction: true });
  }
  // Directes d'abord (lien le plus fort), puis distinctions, puis id.
  return matches.sort(
    (a, b) =>
      Number(a.distinction) - Number(b.distinction) ||
      a.question.id.localeCompare(b.question.id),
  );
}

/** Questions de quiz strictement rattachées à la fiche (signal audité). */
export function quizQuestionsForFiche(fiche: FicheRef): QuizQuestion[] {
  return quizRattachementsForFiche(fiche).map((r) => r.question);
}

const STOPWORDS = new Set([
  'le', 'la', 'les', 'de', 'des', 'du', 'et', 'en', 'a', 'au', 'aux', 'sur',
  'par', 'pour', 'dans', 'une', 'un', 'ayant', 'entraine', 'sans',
]);

function nameTokens(value: string): Set<string> {
  return new Set(
    normalize(value)
      .split(/[^a-z0-9-]+/)
      .filter((t) => t.length > 2 && !STOPWORDS.has(t)),
  );
}

function flashcardReveal(card: Flashcard): string | null {
  if (card.materielMoralComplet && card.materielMoralComplet.trim()) {
    return card.materielMoralComplet;
  }
  const lines: string[] = [];
  if (card.materiel.length > 0) {
    lines.push(`**ÉLÉMENT MATÉRIEL :**\n${card.materiel.map((l) => `- ${l}`).join('\n')}`);
  }
  if (card.moral.trim()) lines.push(`**ÉLÉMENT MORAL :** ${card.moral}`);
  if (lines.length > 0) return lines.join('\n\n');
  if (card.legal.trim()) return card.legal;
  return null;
}

/** Meilleure flashcard de la fiche, ou null si aucun rattachement strict. */
export function flashcardForFiche(fiche: FicheRef): RestitutionFlashcardItem | null {
  const article = articlesOf(fiche.legal)[0];
  if (!article) return null;
  const ficheTokens = nameTokens(fiche.infraction);
  const candidates = flashcardsData.filter((card) => {
    if (card.theme !== ficheTheme(fiche)) return false;
    const haystack = `${card.legal} ${card.definitionCourte ?? ''} ${card.versoFooter ?? ''} ${card.nom}`;
    return citesArticle(haystack, article) && flashcardReveal(card) !== null;
  });
  if (candidates.length === 0) return null;

  const scored = candidates.map((card) => {
    const cardTokens = nameTokens(card.nom);
    let overlap = 0;
    for (const t of cardTokens) if (ficheTokens.has(t)) overlap += 1;
    // La carte matériel+moral est la plus utile en restitution.
    const facetBonus = card.materielMoralComplet ? 0.5 : 0;
    return { card, score: overlap + facetBonus };
  });
  scored.sort((a, b) => b.score - a.score || a.card.id.localeCompare(b.card.id));
  const best = scored[0]!.card;
  return {
    kind: 'flashcard',
    id: publicItemId('flashcard', best.id),
    scope: best.categorieSlug ? `c:${best.categorieSlug}` : String(best.theme),
    nom: best.nom,
    reveal: flashcardReveal(best)!,
  };
}

/**
 * Révélations piège/repère « vides » : une instruction au candidat ou
 * une remarque méta sur les sujets d'examen, sans contenu juridique à
 * vérifier (audit 2026-12-23, P1-12 : meurtre « Socle programme — citez
 * la définition au mot près », usurpation de titres « Très classique en
 * sujet… »). Ces révélations sont remplacées par la définition de la
 * fiche elle-même (`essentiel.quoi`) — aucun contenu nouveau.
 */
const REVELATION_VIDE: RegExp[] = [
  /^socle programme\b/i,
  /au mot près/i,
  /^très (classique|fréquent)\b/i,
];

export function isRevelationVide(reveal: string): boolean {
  const trimmed = reveal.trim();
  return REVELATION_VIDE.some((re) => re.test(trimmed));
}

/** Contenu comparable d'une révélation (markdown et casse neutralisés). */
function revealKey(value: string): string {
  return normalize(value).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}

/**
 * Vrai si deux révélations portent le même contenu (égalité ou
 * inclusion, après normalisation) : le bloc n'affiche alors que la
 * flashcard, plus riche, et complète avec l'item suivant.
 */
export function sameReveal(a: string, b: string): boolean {
  const ka = revealKey(a);
  const kb = revealKey(b);
  if (ka.length < 20 || kb.length < 20) return ka === kb;
  return ka === kb || ka.includes(kb) || kb.includes(ka);
}

/** Mélange déterministe (stable serveur/client) par graine textuelle. */
function seededShuffle<T>(items: readonly T[], seedText: string): T[] {
  let state = 0;
  for (let i = 0; i < seedText.length; i += 1) {
    state = (state * 31 + seedText.charCodeAt(i)) >>> 0;
  }
  const random = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** Les items de restitution d'une fiche : 1 à 3, jamais inventés. */
export function buildRestitutionFiche(fiche: FicheRef): RestitutionItem[] {
  const essentiel = getInfractionEssentiel(fiche.id);
  const flashcard = flashcardForFiche(fiche);

  // Piège/repère de la fiche ; révélation vide → définition de la fiche.
  let piege: RestitutionItem | null = null;
  if (essentiel?.piege) {
    const reveal = isRevelationVide(essentiel.piege)
      ? (essentiel.quoi?.trim() ?? '')
      : essentiel.piege;
    if (reveal) {
      piege = {
        kind: 'piege',
        etiquette: essentiel.etiquettes?.includes('Piège') ? 'Piège' : 'Repère',
        reveal,
      };
    }
  }
  // Déduplication : même contenu que la flashcard → on garde la
  // flashcard (plus riche) et le quiz complètera le bloc.
  if (piege && flashcard && sameReveal(piege.reveal, flashcard.reveal)) {
    piege = null;
  }

  // Sélection (voir la règle d'ordre en tête de fichier) : flashcard,
  // puis piège, puis quiz — la flashcard n'est jamais évincée.
  const quizItems: RestitutionQuizItem[] = quizRattachementsForFiche(fiche).map((r) => ({
    kind: 'quiz',
    id: publicItemId('quiz', r.question.id),
    question: r.question.question,
    options: seededShuffle(r.question.options, `${fiche.id}:${r.question.id}`),
    distinction: r.distinction,
  }));

  const selected: RestitutionItem[] = [];
  if (flashcard) selected.push(flashcard);
  if (piege) selected.push(piege);
  for (const item of quizItems) {
    if (selected.length >= MAX_ITEMS) break;
    selected.push(item);
  }

  // Affichage : quiz d'abord, puis piège, puis flashcard (inchangé).
  const rank = (item: RestitutionItem) =>
    item.kind === 'quiz' ? 0 : item.kind === 'piege' ? 1 : 2;
  return selected.sort((a, b) => rank(a) - rank(b)).slice(0, MAX_ITEMS);
}
