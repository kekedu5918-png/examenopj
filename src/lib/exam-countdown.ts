import { EXAM_DATE_NOTICE, EXAM_OFFICIAL_DATE } from '@/constants/site';

/**
 * Jours restants avant le prochain examen daté (8 janvier 2027).
 */
export function getDaysUntilExam(date: Date | null = EXAM_OFFICIAL_DATE): number | null {
  if (!date) return null;
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfExam = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  return Math.max(0, Math.ceil((startOfExam - startOfToday) / (24 * 60 * 60 * 1000)));
}

export function formatExamCountdownBadge(): string {
  const d = getDaysUntilExam();
  if (d === null) return EXAM_DATE_NOTICE;
  return `Session 2027 — J-${d} avant l'examen`;
}
