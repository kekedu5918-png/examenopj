'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

type FlashcardResultProps = {
  know: number;
  review: number;
  dontKnow: number;
  /** Quota gratuit du jour atteint : relancer ne servirait aucune carte. */
  quotaExhausted?: boolean;
  quotaPerDay?: number | null;
  onReviewWeak: () => void;
  onRestartAll: () => void;
  onChangeFascicule: () => void;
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
        <circle cx='56' cy='56' r={r} fill='none' stroke='currentColor' strokeWidth='6' className='text-[#111113]/10' />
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
          className='fill-[#111113] [font-family:Georgia,serif] text-2xl font-bold'
        >
          {value}
        </text>
      </svg>
      <p className='max-w-[140px] text-sm text-[#5f5f64]'>{label}</p>
    </div>
  );
}

export function FlashcardResult({
  know,
  review,
  dontKnow,
  quotaExhausted = false,
  quotaPerDay = null,
  onReviewWeak,
  onRestartAll,
  onChangeFascicule,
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
        <h2 className='[font-family:Georgia,serif] text-2xl font-black text-[#111113]'>Session terminée</h2>
        <p className='mt-1 text-sm text-[#5f5f64]'>{total} carte{total > 1 ? 's' : ''} révisée{total > 1 ? 's' : ''} · {know} maîtrisée{know > 1 ? 's' : ''} · {review + dontKnow} à retravailler, déjà reprogrammée{review + dontKnow > 1 ? 's' : ''} en répétition espacée.</p>
      </div>
      <div className='flex flex-wrap items-start justify-center gap-8 md:gap-12'>
        <StatCircle
          value={know}
          total={total}
          label='cartes maîtrisées'
          strokeClass='stroke-[#1a7f4b]'
        />
        <StatCircle
          value={review}
          total={total}
          label='cartes à revoir'
          strokeClass='stroke-[#9a6b12]'
        />
        <StatCircle
          value={dontKnow}
          total={total}
          label='cartes à apprendre'
          strokeClass='stroke-[#c0392b]'
        />
      </div>
      <section aria-label='Et demain' className='mx-auto max-w-lg rounded-2xl border border-[#e6e6e1] bg-white px-5 py-4 shadow-ij-card'>
        <h3 className='[font-family:Georgia,serif] text-lg font-bold text-[#111113]'>Et demain</h3>
        <p className='mt-1 text-sm leading-relaxed text-[#5f5f64]'>
          {dontKnow > 0
            ? `Les ${dontKnow} carte${dontKnow > 1 ? 's' : ''} « je ne sais pas » reviennent demain. Les autres sont reprogrammées selon leur intervalle de répétition espacée — la session du jour vous dira ce qui est dû.`
            : 'Aucune carte « je ne sais pas » : rien ne revient demain pour cette session. Les cartes revues sont reprogrammées selon leur intervalle de répétition espacée.'}
        </p>
      </section>
      {quotaExhausted ? (
        <section aria-label='Quota du jour atteint' className='mx-auto max-w-lg rounded-2xl border border-[#9a6b12]/30 bg-white px-5 py-4 text-center shadow-ij-card'>
          <p className='text-sm leading-relaxed text-[#5f5f64]'>
            Quota gratuit du jour atteint{quotaPerDay != null ? ` (${quotaPerDay} cartes)` : ''} : les
            prochaines cartes reviennent demain. Premium débloque les flashcards en illimité.
          </p>
          <Link
            href='/pricing'
            className='mt-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#1b4d3e] px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-95'
          >
            Voir Premium
          </Link>
        </section>
      ) : null}
      <div className='flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center'>
        {!quotaExhausted && review + dontKnow > 0 ? (
          <button
            type='button'
            onClick={onReviewWeak}
            className='min-h-[52px] rounded-xl bg-[#1b4d3e] px-6 py-4 font-bold text-white text-sm transition hover:opacity-95'
          >
            Revoir les non maîtrisées maintenant
          </button>
        ) : null}
        {!quotaExhausted ? (
          <button
            type='button'
            onClick={onRestartAll}
            className='min-h-[52px] rounded-xl border border-[#e6e6e1] bg-[#ffffff] px-6 py-4 text-sm font-medium text-[#111113] transition hover:bg-[#f1f1ee]'
          >
            Recommencer tout
          </button>
        ) : null}
        <button
          type='button'
          onClick={onChangeFascicule}
          className='min-h-[52px] rounded-xl border border-[#e6e6e1] bg-[#ffffff] px-6 py-4 text-sm font-semibold text-[#111113] transition hover:bg-[#f1f1ee]'
        >
          Continuer
        </button>
      </div>
    </motion.div>
  );
}
