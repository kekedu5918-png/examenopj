'use server';

import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { quizQuestionsForFiche } from '@/data/restitution-fiche';
import { publicItemId } from '@/features/entrainement/token';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';

export type RestitutionAnswerResult =
  | { ok: false }
  | {
      ok: true;
      isCorrect: boolean;
      /** Bonne réponse, révélée seulement après la réponse du candidat. */
      correctOption: string;
      /** Règle en retour immédiat : explication de la banque, telle quelle. */
      explanation: string;
      article: string | null;
    };

/**
 * Correction d'une question du bloc « Vérifie que tu sais » d'une fiche.
 * La question est revérifiée dans l'ensemble strictement rattaché à la
 * fiche (même assemblage que l'affichage) : impossible de faire corriger
 * une question qui n'appartient pas à cette fiche. La réponse n'existe
 * que dans la banque serveur ; le client ne reçoit la bonne réponse
 * qu'après avoir répondu.
 */
export async function answerRestitutionQuizAction(input: {
  infractionId: string;
  questionPublicId: string;
  chosenOption: string;
}): Promise<RestitutionAnswerResult> {
  const catalog = enrichInfractionCatalog(getInfractionsCatalog());
  const fiche = catalog.find((item) => item.id === input.infractionId);
  if (!fiche) return { ok: false };

  const question = quizQuestionsForFiche(fiche).find(
    (q) => publicItemId('quiz', q.id) === input.questionPublicId,
  );
  if (!question) return { ok: false };
  if (!question.options.includes(input.chosenOption)) return { ok: false };

  const correctOption = question.options[question.correctIndex]!;
  return {
    ok: true,
    isCorrect: input.chosenOption === correctOption,
    correctOption,
    explanation: question.explication ?? '',
    article: question.article ?? null,
  };
}
