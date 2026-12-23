import { flashcardsData } from '@/data/flashcards-data';
import { quizQuestions } from '@/data/quiz-questions';

import { isValidQuizQuestion } from './server';

import 'server-only';

/**
 * Amorces publiques des pages quiz et flashcards (axe perf) : une vraie
 * question / une vraie carte, rendues côté serveur dans le HTML initial
 * pour que la page montre tout de suite à quoi ressemble l'entraînement,
 * au lieu d'un simple état de chargement.
 *
 * Lecture seule et sans réponse : pour le quiz, ni l'indice de la bonne
 * réponse, ni l'explication, ni l'article ne sont exposés (même règle que
 * les DTO de session) ; pour la flashcard, seul le recto (nom + cadre
 * légal affiché au recto) est montré, jamais le verso.
 */
export type QuizExemple = {
  question: string;
  options: string[];
};

export type FlashcardExemple = {
  nom: string;
  /** Cadre légal du recto, markdown retiré (texte plein). */
  legal: string;
};

export function getQuizExemple(): QuizExemple | null {
  const first = quizQuestions.find(isValidQuizQuestion);
  if (!first) return null;
  return { question: first.question, options: [...first.options] };
}

export function getFlashcardExemple(): FlashcardExemple | null {
  const first = flashcardsData.find((c) => c.nom.trim() && c.legal.trim());
  if (!first) return null;
  return {
    nom: first.nom,
    legal: first.legal.replace(/\*\*/g, '').replace(/\*/g, '').replace(/\s+/g, ' ').trim(),
  };
}
