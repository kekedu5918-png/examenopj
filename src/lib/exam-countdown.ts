import { EXAM_DATE_NOTICE } from '@/constants/site';

/**
 * Jours restants avant une date d'épreuve EXPLICITE.
 *
 * Depuis le chantier « date et phase unifiées » (2026-12-28), il n'y a
 * plus de date par défaut : chaque appelant passe la date effective de
 * la session visée par le candidat, résolue par `exam-session.ts`
 * (source unique). Le défaut historique — la constante janvier —
 * faisait afficher J-11 à un candidat de juin dans le header.
 */
export function getDaysUntilExam(date: Date | null): number | null {
  if (!date) return null;
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfExam = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  return Math.max(0, Math.ceil((startOfExam - startOfToday) / (24 * 60 * 60 * 1000)));
}

export function formatExamCountdownBadge(date: Date | null): string {
  const d = getDaysUntilExam(date);
  if (d === null) return EXAM_DATE_NOTICE;
  return `Session 2027 — J-${d} avant l'examen`;
}
