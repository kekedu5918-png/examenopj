/**
 * QCM « méthode » du diagnostic d’entrée méthodologie : questions,
 * réponses et explications côté serveur uniquement. Le client reçoit
 * les questions sans réponse (GET) et la correction après chaque
 * réponse (POST), comme le diagnostic d’inscription et l’auto-test
 * des fondamentaux. Hors quota : questions fixes de méthode, pas la
 * banque de quiz.
 *
 * Limite assumée : les deux parties rédactionnelles du diagnostic
 * (mini-sujet épreuve 1, mini-articulation) sont auto-notées par le
 * candidat à partir des attendus affichés après sa rédaction — il n’y
 * a pas de correction automatique de texte libre dans l’offre gratuite.
 */
import type { MethodeAnswerFeedback, MethodeQuestionDTO } from './diagnostic-types';

import 'server-only';

export type { MethodeAnswerFeedback, MethodeQuestionDTO } from './diagnostic-types';

type MethodeQuestion = MethodeQuestionDTO & { correct: string; explanation: string };

const METHODE_QUESTIONS: MethodeQuestion[] = [
  {
    id: 'm1',
    text: 'En épreuve 2 (4 h), quelle rédaction sécuriser en premier ?',
    options: [
      { id: 'a', text: 'Le rapport de synthèse, parce qu’il clôt la copie' },
      { id: 'b', text: 'L’articulation de procédure, qui pèse le plus lourd' },
      { id: 'c', text: 'Le PV le plus long demandé par la consigne' },
      { id: 'd', text: 'Je ne sais pas' },
    ],
    correct: 'b',
    explanation:
      'Dans les exercices de formation, l’articulation est la rédaction la plus pondérée des trois. Stratégie : squelette au brouillon dès 0:25, rédaction au propre avant les PV et le rapport.',
    category: 'temps',
  },
  {
    id: 'm2',
    text: 'Épreuve 2, il est 3:00 et ton articulation n’est pas terminée. Règle de repli ?',
    options: [
      { id: 'a', text: 'Finir l’articulation en détail, tant pis pour le rapport' },
      { id: 'b', text: 'Sauter la fin de l’articulation et rédiger les PV demandés' },
      { id: 'c', text: 'Clore l’articulation en mode télégraphique et passer au rapport de synthèse' },
      { id: 'd', text: 'Je ne sais pas' },
    ],
    correct: 'c',
    explanation:
      'Un rapport absent coûte plus cher qu’une articulation raccourcie : on clôt en cartouches courtes, numérotation continue, et on rédige le rapport.',
    category: 'temps',
  },
  {
    id: 'm3',
    text: 'Le jour J, quels documents sont autorisés dans la salle ?',
    options: [
      { id: 'a', text: 'Les codes annotés par l’éditeur, non commentés — ni surlignés, ni soulignés, ni à onglets' },
      { id: 'b', text: 'Les codes personnels, surlignage autorisé s’il est ancien' },
      { id: 'c', text: 'Les codes et ses fiches de révision, sans commentaire manuscrit' },
      { id: 'd', text: 'Je ne sais pas' },
    ],
    correct: 'a',
    explanation:
      'Texte officiel (CPP, art. A13 à A22) : uniquement les codes non commentés et les impressions du Journal officiel non commentées. Codes surlignés, soulignés, annotés ou à onglets interdits, sous peine d’exclusion. D’où l’entraînement au code vierge.',
    category: 'jour-j',
  },
  {
    id: 'm4',
    text: 'Quelle est la règle d’auto-notation honnête ?',
    options: [
      { id: 'a', text: 'Se noter à chaud, tant que le sujet est frais' },
      { id: 'b', text: 'Se noter à froid, à J+1, grille sous les yeux, aucun point pour ce qui n’est pas écrit' },
      { id: 'c', text: 'S’accorder le bénéfice du doute sur les points « su mais non écrit »' },
      { id: 'd', text: 'Je ne sais pas' },
    ],
    correct: 'b',
    explanation:
      'Le correcteur ne note que la copie. Notation à froid, grille critère par critère, plafonds appliqués : c’est le seul retour fiable quand personne ne corrige.',
    category: 'notation',
  },
  {
    id: 'm5',
    text: 'Une note dans une épreuve est éliminatoire à partir de quel seuil ?',
    options: [
      { id: 'a', text: 'Inférieure ou égale à 5/20' },
      { id: 'b', text: 'Inférieure à 8/20' },
      { id: 'c', text: 'Inférieure à la moyenne de la session' },
      { id: 'd', text: 'Je ne sais pas' },
    ],
    correct: 'a',
    explanation:
      'Texte officiel : toute note inférieure ou égale à 5/20 dans une épreuve est éliminatoire. La réussite exige 60 points sur 120 (coefficients 2 + 3 + 1).',
    category: 'jour-j',
  },
  {
    id: 'm6',
    text: 'Épreuve 1 : un développement déborde sur son budget de temps. Que faire ?',
    options: [
      { id: 'a', text: 'Le finir complètement : un développement complet vaut mieux que deux partiels' },
      { id: 'b', text: 'Le clore proprement et passer au suivant, pour ne pas sacrifier le dernier développement' },
      { id: 'c', text: 'Sauter la relecture finale pour rattraper le retard' },
      { id: 'd', text: 'Je ne sais pas' },
    ],
    correct: 'b',
    explanation:
      'Le budget par développement se fixe au brouillon, proportionnel au poids de chaque infraction. La relecture des 20 dernières minutes est protégée : elle ne sert jamais de variable d’ajustement.',
    category: 'temps',
  },
];

export function methodeQuestionDTOs(): MethodeQuestionDTO[] {
  return METHODE_QUESTIONS.map(({ id, text, options, category }) => ({ id, text, options, category }));
}

export function gradeMethodeAnswer(questionId: string, answerId: string): MethodeAnswerFeedback | null {
  const question = METHODE_QUESTIONS.find((q) => q.id === questionId);
  if (!question) return null;
  return {
    isCorrect: answerId === question.correct,
    correctId: question.correct,
    explanation: question.explanation,
  };
}
