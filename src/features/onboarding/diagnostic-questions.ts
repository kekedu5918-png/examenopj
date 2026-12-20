import type { DiagnosticAnswerFeedback, DiagnosticQuestionDTO } from './types';

import 'server-only';

/**
 * Diagnostic d'inscription : questions, réponses et explications côté
 * serveur uniquement. Le client reçoit les questions sans réponse et la
 * correction après chaque réponse, comme le quiz d'entraînement. Hors
 * quota gratuit : ce sont 5 questions fixes de diagnostic, pas la banque.
 */
type DiagnosticQuestion = DiagnosticQuestionDTO & {
  correct: string;
  explanation: string;
};

/**
 * 5 questions ciblées procédure pénale (GAV, auditions, perquisitions) — aligné révision OPJ / épreuve 2.
 */
const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'q1',
    text: 'La durée initiale maximale de la garde à vue de droit commun, avant toute prolongation, est de :',
    options: [
      { id: 'a', text: '12 heures' },
      { id: 'b', text: '24 heures' },
      { id: 'c', text: '48 heures' },
      { id: 'd', text: 'Je ne sais pas' },
    ],
    correct: 'b',
    explanation:
      'En droit commun, la GAV est au plus de 24 h avant décision de prolongation (art. 63 et s. CPP). Des prolongations et un régime spécial (ex. 96 h) existent dans des cas précis.',
    category: 'gav',
  },
  {
    id: 'q2',
    text: 'Pour l’audition d’une personne placée en garde à vue, le code prévoit en principe :',
    options: [
      { id: 'a', text: 'L’absence totale d’assistance juridique pour accélérer la mesure' },
      { id: 'b', text: 'L’assistance d’un avocat, sauf renonciation ou cas prévus par la loi' },
      { id: 'c', text: 'La présence obligatoire d’un magistrat du parquet à chaque audition' },
      { id: 'd', text: 'Je ne sais pas' },
    ],
    correct: 'b',
    explanation:
      'Les droits de la personne gardée à vue incluent l’assistance d’un avocat dans les conditions prévues par le CPP (renonciation, garde à vue provisoire, etc.).',
    category: 'audition',
  },
  {
    id: 'q3',
    text: 'Les perquisitions et saisies au cours d’une enquête de flagrance (matière criminelle) relèvent notamment de l’article :',
    options: [
      { id: 'a', text: 'Art. 56 CPP' },
      { id: 'b', text: 'Art. 76 CPP' },
      { id: 'c', text: 'Art. 100 CPP' },
      { id: 'd', text: 'Je ne sais pas' },
    ],
    correct: 'a',
    explanation:
      'L’art. 56 CPP encadre perquisitions et saisies en flagrance. L’art. 76 concerne l’enquête préliminaire ; l’art. 100, les réquisitions et procédures connexes selon contexte.',
    category: 'perquisition',
  },
  {
    id: 'q4',
    text: 'En droit commun, la durée totale maximale usuelle de la garde à vue après une première prolongation « standard » (sans prolongation exceptionnelle type 96 h) est le plus souvent de :',
    options: [
      { id: 'a', text: '24 heures' },
      { id: 'b', text: '48 heures' },
      { id: 'c', text: '72 heures' },
      { id: 'd', text: 'Je ne sais pas' },
    ],
    correct: 'b',
    explanation:
      'Schéma courant : 24 h initiales + renouvellement de 24 h = 48 h, hors cas spéciaux (ex. criminalité organisée, prolongations exceptionnelles).',
    category: 'gav',
  },
  {
    id: 'q5',
    text: 'Pour une perquisition au domicile d’une personne dans le cadre d’une enquête préliminaire, la règle générale impose en principe :',
    options: [
      { id: 'a', text: 'Uniquement l’accord oral du propriétaire des lieux' },
      { id: 'b', text: 'Une décision du juge des libertés et de la détention (sauf cas prévus par la loi)' },
      { id: 'c', text: 'La seule qualité d’officier de police judiciaire, sans autorisation judiciaire' },
      { id: 'd', text: 'Je ne sais pas' },
    ],
    correct: 'b',
    explanation:
      'En EP, l’accès au domicile est en principe encadré par une autorisation du JLD (art. 76 et s. CPP), sous réserves d’exceptions prévues par le texte.',
    category: 'perquisition',
  },
];

export function diagnosticQuestionDTOs(): DiagnosticQuestionDTO[] {
  return DIAGNOSTIC_QUESTIONS.map(({ id, text, options, category }) => ({
    id,
    text,
    options,
    category,
  }));
}

export function gradeDiagnosticAnswer(
  questionId: string,
  answerId: string,
): DiagnosticAnswerFeedback | null {
  const question = DIAGNOSTIC_QUESTIONS.find((q) => q.id === questionId);
  if (!question) return null;
  return {
    isCorrect: answerId === question.correct,
    correctId: question.correct,
    explanation: question.explanation,
  };
}

/** Recalcule la justesse côté serveur, sans croire le drapeau client. */
export function isDiagnosticAnswerCorrect(questionId: string, answerId: string): boolean {
  return gradeDiagnosticAnswer(questionId, answerId)?.isCorrect ?? false;
}
