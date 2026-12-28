'use client';

import { useExamSession } from '@/components/account/ExamSessionPicker';
import { EXAM_DATE_NOTICE } from '@/constants/site';
import { examContextForResolved } from '@/lib/exam-session';

/**
 * Affichages liés aux dates de session.
 *
 * Depuis le chantier « date et phase unifiées » (2026-12-28), ces
 * compteurs consomment la session visée par le candidat (source unique
 * `exam-session.ts`) : un candidat de juin voit le compte à rebours de
 * son repère de planification — étiqueté comme tel — jamais celui de
 * la session de janvier.
 */

export function WrittenExamDaysCount({ className }: { className?: string }) {
  const { resolved, loaded } = useExamSession();
  const { signedDays } = examContextForResolved(resolved, new Date());
  const days = loaded && signedDays !== null && signedDays >= 0 ? signedDays : null;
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
  const { resolved, loaded } = useExamSession();
  const context = examContextForResolved(resolved, new Date());
  const days = loaded ? context.signedDays : null;
  if (days === null || days < 0) {
    return <p className='relative mt-6 text-lg font-semibold text-gold-400'>{EXAM_DATE_NOTICE}</p>;
  }
  if (days === 0) {
    return (
      <p className='relative mt-6 text-lg font-semibold text-emerald-400'>
        {context.isPlanningAnchor
          ? 'Jour du repère de planification (1er juin) — jour officiel de la session de juin non communiqué'
          : 'Jour J'}
      </p>
    );
  }
  return (
    <p className='relative mt-6 font-ij-display text-4xl font-bold tabular-nums'>
      <span className='inline-block animate-countdown-pulse text-gold-400 will-change-transform'>
        {days} jours restants
      </span>
      {context.isPlanningAnchor ? (
        <span className='mt-2 block font-ij-sans text-sm font-semibold text-ij-text-muted'>
          avant le repère de planification du 1er juin (session de juin 2027 — jour officiel non
          communiqué)
        </span>
      ) : null}
    </p>
  );
}

export function OralFirstSlotDayCount() {
  return (
    <p className='mt-6 font-ij-display text-2xl font-bold tabular-nums text-ij-text'>
      <span className='text-ij-text-muted'>—</span>
    </p>
  );
}
