'use client';

import { EXAM_DATE_NOTICE, EXAM_OFFICIAL_DATE } from '@/constants/site';
import { getDaysUntilExam } from '@/lib/exam-countdown';

/**
 * Affichages liés aux dates de session.
 * Tant que la date officielle de l'examen 2027 n'est pas publiée
 * (EXAM_OFFICIAL_DATE = null), aucun compte à rebours n'est affiché :
 * on annonce honnêtement que la date est à paraître.
 */

export function WrittenExamDaysCount({ className }: { className?: string }) {
  const days = getDaysUntilExam();
  return <span className={className}>{days === null ? '—' : days}</span>;
}

export function EcritsBlancsCardContent() {
  return (
    <p className='mt-6 text-lg font-semibold text-ij-text-muted'>
      Dates à programmer pour la session 2027
    </p>
  );
}

export function CountdownWrittenExamBlock() {
  const days = getDaysUntilExam();
  if (days === null) {
    return <p className='relative mt-6 text-lg font-semibold text-gold-400'>{EXAM_DATE_NOTICE}</p>;
  }
  if (days <= 0) {
    return <p className='relative mt-6 text-lg font-semibold text-emerald-400'>Jour J</p>;
  }
  return (
    <p className='relative mt-6 font-ij-display text-4xl font-bold tabular-nums'>
      <span className='inline-block animate-countdown-pulse text-gold-400 will-change-transform'>
        {days} jours restants
      </span>
    </p>
  );
}

export function OralFirstSlotDayCount() {
  if (!EXAM_OFFICIAL_DATE) {
    return (
      <p className='mt-6 text-lg font-semibold text-ij-text-muted'>
        Créneaux d&apos;oraux 2027 à paraître
      </p>
    );
  }
  return (
    <p className='mt-6 font-ij-display text-2xl font-bold tabular-nums text-ij-text'>
      <span className='text-ij-text-muted'>—</span>
    </p>
  );
}
