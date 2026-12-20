export type FormationPhase = 'early' | 'mid' | 'late';

export type DiagnosticLevel = 'Novice' | 'Débutant' | 'Intermédiaire' | 'Expert';

export type DiagnosticAnswer = {
  question_id: string;
  answer: string;
  correct: boolean;
};

export type PlanPhase = {
  phase_number: number;
  name: string;
  duration_weeks: number;
  daily_time_minutes: number;
  topics: Array<{
    id: string;
    name: string;
    items_per_week?: number;
    frequency?: string;
    count?: number;
    sessions?: string;
  }>;
};

export type PersonalizedPlan = {
  total_weeks: number;
  exam_date: string | null;
  phases: PlanPhase[];
};

export type DiagnosticResult = {
  level: DiagnosticLevel;
  score: number;
  score_percent: number;
  strengths: string[];
  weaknesses_feedback: string[];
  plan: PersonalizedPlan;
};

/** Question du diagnostic telle que distribuée par le serveur (sans réponse). */
export type DiagnosticQuestionDTO = {
  id: string;
  text: string;
  options: Array<{ id: string; text: string }>;
  category: string;
};

export type DiagnosticAnswerFeedback = {
  isCorrect: boolean;
  correctId: string;
  explanation: string;
};

/** Reprise du diagnostic après F5 / navigation (session navigateur uniquement). */
export const DIAGNOSTIC_SESSION_STORAGE_KEY = 'examenopj:diagnostic-eclair-v1';
