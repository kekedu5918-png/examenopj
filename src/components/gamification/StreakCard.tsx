import { Flame } from 'lucide-react';

import type { StreakData } from '@/features/gamification/controllers/get-gamification-data';
import { parisDayId } from '@/lib/habit';

/**
 * Série quotidienne, DA H : source unique journal d'activité, repos
 * protégé, ton sans culpabilisation.
 */
export function StreakCard({ streak }: { streak: StreakData }) {
  const hasStudiedToday = streak.lastSessionDate === parisDayId();
  const progressToNext = streak.nextMilestone
    ? Math.min(100, Math.round((streak.currentStreak / streak.nextMilestone.days) * 100))
    : 100;

  return (
    <section className='h-card p-5 sm:p-6' aria-labelledby='serie-title'>
      <div className='flex flex-wrap items-center gap-2'>
        <Flame className='size-5 text-ij-accent' aria-hidden />
        <h2 id='serie-title' className='font-ij-serif text-lg font-bold text-ij-text'>
          Série quotidienne
        </h2>
        {hasStudiedToday ? (
          <span className='rounded-full bg-ij-accent-soft px-2.5 py-0.5 text-xs font-semibold text-ij-accent'>
            Aujourd’hui validé
          </span>
        ) : null}
      </div>
      <div className='mt-4 flex items-end gap-2'>
        <span className='font-ij-serif text-5xl font-bold leading-none tabular-nums text-ij-text'>
          {streak.currentStreak}
        </span>
        <span className='mb-1 text-sm text-ij-text-muted'>
          jour{streak.currentStreak > 1 ? 's' : ''} d’activité
        </span>
      </div>
      {streak.currentMilestoneBadge ? (
        <p className='mt-3 text-sm text-ij-text-muted'>
          Palier atteint :{' '}
          <span className='font-semibold text-ij-accent'>{streak.currentMilestoneBadge}</span>
        </p>
      ) : null}
      {streak.nextMilestone ? (
        <div className='mt-4'>
          <div className='mb-1.5 flex flex-wrap justify-between gap-2 text-xs text-ij-text-muted'>
            <span>
              {streak.currentStreak}/{streak.nextMilestone.days} jours pour «{' '}
              {streak.nextMilestone.badge} »
            </span>
            <span className='tabular-nums'>{progressToNext} %</span>
          </div>
          <div
            className='h-2 overflow-hidden rounded-full bg-ij-accent-soft'
            role='progressbar'
            aria-valuenow={progressToNext}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progression vers le palier ${streak.nextMilestone.badge} : ${progressToNext} %`}
          >
            <div
              className='h-full origin-left rounded-full bg-ij-accent'
              style={{ transform: `scaleX(${progressToNext / 100})`, width: '100%' }}
            />
          </div>
        </div>
      ) : null}
      {streak.longestStreak > 0 ? (
        <p className='mt-3 text-xs text-ij-text-muted'>
          Plus longue série :{' '}
          <span className='font-medium text-ij-text'>{streak.longestStreak} jours</span>
        </p>
      ) : null}
      {!hasStudiedToday && streak.currentStreak > 0 ? (
        <p className='mt-3 text-[13px] leading-relaxed text-ij-text-muted'>
          Un jour de repos ne casse pas la série : une courte session aujourd’hui ou demain la
          prolonge, sans pression.
        </p>
      ) : null}
    </section>
  );
}
