'use client';

import type { DashboardStats } from '@/lib/supabase/dashboard-queries';

type Props = {
  stats: DashboardStats;
};

/**
 * Indice de préparation H : barres sobres vert bouteille, données réelles du
 * compte uniquement. Pas de score composite inventé : chaque barre dit ce
 * qu'elle mesure, et la rédaction n'est pas mesurée.
 */
export function DashboardStatsGauges({ stats }: Props) {
  const bars = [
    {
      pct: stats.fiches.progress,
      label: 'Fiches parcours (leçons validées)',
      detail: `${stats.fiches.done} / ${stats.fiches.total} leçons`,
    },
    {
      pct: stats.quiz.scoreMoyen,
      label: 'Score quiz moyen',
      detail: `${stats.quiz.attemptCount} session${stats.quiz.attemptCount > 1 ? 's' : ''}`,
    },
    {
      pct: stats.parcours.progress,
      label: 'Parcours cadres',
      detail: `${stats.parcours.done} / ${stats.parcours.total} étapes`,
    },
  ];

  return (
    <section className='h-card p-5 sm:p-6' aria-labelledby='dashboard-indice-title'>
      <div className='flex flex-wrap items-end justify-between gap-3'>
        <div>
          <p className='h-eyebrow'>Indice de préparation</p>
          <h2 id='dashboard-indice-title' className='mt-1.5 text-xl font-bold tracking-tight text-ij-text'>
            Où vous en êtes, sans flou
          </h2>
        </div>
        <div className='flex flex-wrap gap-2 text-[13px] text-ij-text-muted'>
          <span className='rounded-full border border-ij-border px-3 py-1'>
            Série <strong className='tabular-nums text-ij-text'>{stats.streak.current}</strong> jour{stats.streak.current > 1 ? 's' : ''}
          </span>
          <span className='rounded-full border border-ij-border px-3 py-1'>
            <strong className='tabular-nums text-ij-text'>{stats.xp.toLocaleString('fr-FR')}</strong> XP
          </span>
          <span className='rounded-full border border-ij-border px-3 py-1'>
            Badges <strong className='tabular-nums text-ij-text'>{stats.badges.count}</strong>
          </span>
          <span className='rounded-full border border-ij-border px-3 py-1'>
            Cartes maîtrisées <strong className='tabular-nums text-ij-text'>{stats.flashcards.mastered}</strong>
          </span>
        </div>
      </div>
      <div className='mt-5 space-y-4'>
        {bars.map((bar) => {
          const clamped = Math.min(100, Math.max(0, Math.round(bar.pct)));
          return (
            <div key={bar.label}>
              <div className='flex flex-wrap items-baseline justify-between gap-2 text-sm'>
                <span className='font-medium text-ij-text'>{bar.label}</span>
                <span className='text-ij-text-muted'>
                  {bar.detail} · <strong className='tabular-nums text-ij-text'>{clamped} %</strong>
                </span>
              </div>
              <div
                className='mt-1.5 h-2 overflow-hidden rounded-full bg-ij-accent-soft'
                role='progressbar'
                aria-valuenow={clamped}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${bar.label} : ${clamped} %`}
              >
                <div
                  className='h-full origin-left rounded-full bg-ij-accent transition-transform duration-700 ease-out motion-reduce:transition-none'
                  style={{ transform: `scaleX(${clamped / 100})`, width: '100%' }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <p className='mt-4 text-[13px] leading-relaxed text-ij-text-muted'>
        Calculé depuis vos résultats réels. Ce n’est pas une probabilité de réussite : la rédaction n’est pas mesurée.
      </p>
    </section>
  );
}
