/**
 * Assemblage du bloc « Vérifie que tu sais » d'une fiche (lot
 * apprentissage actif, 2026-12-22) — serveur uniquement : ni les réponses
 * du quiz ni les versos des flashcards ne transitent avant réponse.
 *
 * Rattachement STRICT, auditable, aucun contenu inventé :
 * 1. Quiz QCM : question du MÊME fascicule que la fiche (thème) dont
 *    l'énoncé ou les propositions citent l'article principal de la fiche.
 *    (L'audit du rattachement, 2026-12-22, a écarté les signaux larges —
 *    article seul, nom seul, explication seule — qui rattachaient des
 *    questions d'infractions voisines : ex. conduite alcoolique rattachée
 *    au refus de dépistage.)
 * 2. Flashcard de la fiche : même fascicule, article principal cité dans
 *    le cadre légal ou la définition de la carte ; en cas d'égalité, le
 *    nom de carte le plus proche du nom de la fiche tranche.
 * 3. Piège (ou repère) documenté dans l'essentiel de la fiche : toujours
 *    disponible, il garantit au moins un item par fiche.
 *
 * Ordre de remplissage jusqu'à 3 items : quiz, puis piège, puis
 * flashcard. La couverture réelle est verrouillée par
 * `restitution-fiche.test.ts`.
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
  const found = legal.match(/\d{1,3}-\d{1,3}(?:-\d{1,2})?/g) ?? [];
  return [...new Set(found)];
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

/** Questions de quiz strictement rattachées à la fiche (signal audité). */
export function quizQuestionsForFiche(fiche: FicheRef): QuizQuestion[] {
  const article = articlesOf(fiche.legal)[0];
  if (!article) return [];
  const matches = quizQuestions.filter((q) => {
    if (q.theme !== ficheTheme(fiche) || !isValidQuiz(q)) return false;
    const inQuestion = normalize(q.question).includes(article);
    const inOptions = q.options.some((o) => normalize(o).includes(article));
    return inQuestion || inOptions;
  });
  // L'article dans l'énoncé d'abord (lien le plus direct), puis identifiant.
  return matches.sort((a, b) => {
    const aQ = normalize(a.question).includes(article) ? 0 : 1;
    const bQ = normalize(b.question).includes(article) ? 0 : 1;
    return aQ - bQ || a.id.localeCompare(b.id);
  });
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
    const haystack = normalize(
      `${card.legal} ${card.definitionCourte ?? ''} ${card.versoFooter ?? ''} ${card.nom}`,
    );
    return haystack.includes(article) && flashcardReveal(card) !== null;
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
  const items: RestitutionItem[] = [];

  for (const q of quizQuestionsForFiche(fiche).slice(0, MAX_ITEMS)) {
    const item: RestitutionQuizItem = {
      kind: 'quiz',
      id: publicItemId('quiz', q.id),
      question: q.question,
      options: seededShuffle(q.options, `${fiche.id}:${q.id}`),
    };
    items.push(item);
  }

  if (items.length < MAX_ITEMS) {
    const essentiel = getInfractionEssentiel(fiche.id);
    if (essentiel?.piege) {
      items.push({
        kind: 'piege',
        etiquette: essentiel.etiquettes?.includes('Piège') ? 'Piège' : 'Repère',
        reveal: essentiel.piege,
      });
    }
  }

  if (items.length < MAX_ITEMS) {
    const flashcard = flashcardForFiche(fiche);
    if (flashcard) items.push(flashcard);
  }

  return items.slice(0, MAX_ITEMS);
}
