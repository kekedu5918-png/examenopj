'use client';

import { motion, useReducedMotion } from 'framer-motion';

import { SessionReturnPanel } from '@/components/session/SessionReturnPanel';
import type { SessionReturnSummary } from '@/lib/session-return';

type FlashcardResultProps = {
  know: number;
  review: number;
  dontKnow: number;
  /** Quota gratuit du jour atteint : relancer ne servirait aucune carte. */
  quotaExhausted?: boolean;
  quotaPerDay?: number | null;
  /** Bilan retour (lot A) : sécurisé, demain, point faible, progression. */
  retour?: SessionReturnSummary;
  onReviewWeak: () => void;
  onRestartAll: () => void;
  onChangeTheme: () => void;
};

function StatCircle({
  value,
  total,
  label,
  strokeClass,
}: {
  value: number;
  total: number;
  label: string;
  strokeClass: string;
}) {
  const r = 44;
  const c = 2 * Math.PI * r;
  const ratio = total > 0 ? value / total : 0;
  const dash = ratio * c;
  return (
    <div className='flex flex-col items-center gap-2 text-center'>
      <svg width={112} height={112} viewBox='0 0 112 112' className='shrink-0'>
        <circle cx='56' cy='56' r={r} fill='none' stroke='currentColor' strokeWidth='6' className='text-ij-text/10' />
        <circle
          cx='56'
          cy='56'
          r={r}
          fill='none'
          strokeWidth='6'
          strokeLinecap='round'
          strokeDasharray={`${dash} ${c}`}
          transform='rotate(-90 56 56)'
          className={strokeClass}
        />
        <text
          x='56'
          y='56'
          textAnchor='middle'
          dominantBaseline='central'
          className='fill-ij-text [font-family:Georgia,serif] text-2xl font-bold'
        >
          {value}
        </text>
      </svg>
      <p className='max-w-[140px] text-sm text-ij-text-subtle'>{label}</p>
    </div>
  );
}

export function FlashcardResult({
  know,
  review,
  dontKnow,
  quotaExhausted = false,
  quotaPerDay = null,
  retour,
  onReviewWeak,
  onRestartAll,
  onChangeTheme,
}: FlashcardResultProps) {
  const total = know + review + dontKnow;
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className='mx-auto max-w-2xl space-y-10 px-4 py-8'
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.3, ease: 'easeOut' }}
    >
      <div className='text-center'>
        <h2 className='[font-family:Georgia,serif] text-2xl font-black text-ij-text'>Session terminée</h2>
        <p className='mt-1 text-sm text-ij-text-subtle'>{total} carte{total > 1 ? 's' : ''} révisée{total > 1 ? 's' : ''} · {know} maîtrisée{know > 1 ? 's' : ''} · {review + dontKnow} à retravailler, déjà reprogrammée{review + dontKnow > 1 ? 's' : ''} en répétition espacée.</p>
      </div>
      <div className='flex flex-wrap items-start justify-center gap-8 md:gap-12'>
        <StatCircle
          value={know}
          total={total}
          label='cartes maîtrisées'
          strokeClass='stroke-ij-accent'
        />
        <StatCircle
          value={review}
          total={total}
          label='cartes à revoir'
          strokeClass='stroke-ij-warning'
        />
        <StatCircle
          value={dontKnow}
          total={total}
          label='cartes à apprendre'
          strokeClass='stroke-ij-danger'
        />
      </div>
      {retour ? (
        <SessionReturnPanel
          summary={retour}
          className='mx-auto max-w-lg'
          nextAction={
            quotaExhausted
              ? {
                  label: 'Voir Premium',
                  detail: `Quota gratuit du jour atteint${quotaPerDay != null ? ` (${quotaPerDay} cartes)` : ''} : les prochaines cartes reviennent demain, Premium débloque l’illimité.`,
                  href: '/pricing',
                }
              : review + dontKnow > 0
                ? {
                    label: 'Revoir les non maîtrisées maintenant',
                    detail: 'Ou demain, à froid : elles sont déjà reprogrammées.',
                    onClick: onReviewWeak,
                  }
                : {
                    label: 'Continuer',
                    detail: 'Session bouclée sans carte à retravailler.',
                    onClick: onChangeTheme,
                  }
          }
        />
      ) : null}
      <div className='flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center'>
        {!retour && !quotaExhausted && review + dontKnow > 0 ? (
          <button
            type='button'
            onClick={onReviewWeak}
            className='min-h-[52px] rounded-xl bg-ij-accent px-6 py-4 font-bold text-white text-sm transition hover:opacity-95'
          >
            Revoir les non maîtrisées maintenant
          </button>
        ) : null}
        {!quotaExhausted ? (
          <button
            type='button'
            onClick={onRestartAll}
            className='min-h-[52px] rounded-xl border border-ij-border bg-ij-surface px-6 py-4 text-sm font-medium text-ij-text transition hover:bg-ij-surface-3'
          >
            Recommencer tout
          </button>
        ) : null}
        {retour && !quotaExhausted && review + dontKnow === 0 ? null : (
          <button
            type='button'
            onClick={onChangeTheme}
            className='min-h-[52px] rounded-xl border border-ij-border bg-ij-surface px-6 py-4 text-sm font-semibold text-ij-text transition hover:bg-ij-surface-3'
          >
            Continuer
          </button>
        )}
      </div>
    </motion.div>
  );
}
