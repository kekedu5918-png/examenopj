import Link from 'next/link';

import { cn } from '@/utils/cn';

/** Pastilles pleines / vides + libellé « X / max … aujourd’hui » (quiz ou flashcards). */
export function FreemiumDailyQuotaProgress({
  used,
  max,
  unit,
}: {
  used: number;
  max: number;
  unit: 'quiz' | 'flashcards';
}) {
  const label =
    unit === 'quiz'
      ? `${used} / ${max} questions utilisées aujourd'hui`
      : `${used} / ${max} flashcards vues aujourd'hui`;

  return (
    <div
      className='mb-6 flex flex-col items-center gap-3 rounded-xl border border-[#e6e6e1] bg-white px-4 py-4'
      role='status'
      aria-live='polite'
    >
      <div className='flex items-center justify-center gap-2' aria-hidden>
        {Array.from({ length: max }, (_, i) => (
          <span
            key={i}
            className={cn(
              'h-2.5 w-2.5 shrink-0 rounded-full',
              i < used ? 'bg-[#1b4d3e]' : 'border border-[#c9c9c2] bg-white',
            )}
          />
        ))}
      </div>
      <p className='text-center text-sm font-medium text-[#111113]'>{label}</p>
      <p className='text-center text-xs text-[#5f5f64]'>
        <Link href='/pricing' className='font-semibold text-[#1b4d3e] underline-offset-2 hover:underline'>
          Accès complet
        </Link>{' '}
        : illimité.
      </p>
    </div>
  );
}

/** Écran plein quand la limite quiz journalière est atteinte (remplace le formulaire de lancement). */
export function FreemiumQuizDailyLimitWall() {
  return (
    <div className='mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-[#e6e6e1] bg-white px-6 py-10 text-center'>
      <h2 className='[font-family:Georgia,serif] text-xl font-bold text-[#111113] md:text-2xl'>C&apos;est tout pour aujourd&apos;hui !</h2>
      <p className='mt-4 text-sm leading-relaxed text-[#5f5f64]'>
        Vous avez utilisé vos 5 questions du jour. Revenez demain pour continuer, ou passez à l&apos;accès complet pour
        réviser sans limite jusqu&apos;à l&apos;examen, avec le pass annuel.
      </p>
      <p className='mt-3 text-xs text-[#5f5f64]'>Remise à zéro automatique à minuit</p>
      <Link
        href='/pricing'
        className='mt-8 inline-flex min-h-11 items-center rounded-xl bg-[#111113] px-8 py-3 text-sm font-semibold text-[#f7f7f5] shadow-ij-card transition hover:opacity-95'
      >
        Accès complet →
      </Link>
      <p className='mt-6 text-sm text-[#5f5f64]'>Revenir demain</p>
    </div>
  );
}

/** Écran quand la limite flashcards est atteinte (remplace le formulaire de sélection). */
export function FreemiumFlashcardsDailyLimitWall() {
  return (
    <div className='mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-[#e6e6e1] bg-white px-6 py-10 text-center'>
      <h2 className='[font-family:Georgia,serif] text-xl font-bold text-[#111113] md:text-2xl'>C&apos;est tout pour aujourd&apos;hui !</h2>
      <p className='mt-4 text-sm leading-relaxed text-[#5f5f64]'>
        Vous avez vu vos 5 flashcards du jour. Revenez demain ou passez à l&apos;accès complet.
      </p>
      <p className='mt-3 text-xs text-[#5f5f64]'>Remise à zéro automatique à minuit</p>
      <Link
        href='/pricing'
        className='mt-8 inline-flex min-h-11 items-center rounded-xl bg-[#111113] px-8 py-3 text-sm font-semibold text-[#f7f7f5] shadow-ij-card transition hover:opacity-95'
      >
        Accès complet →
      </Link>
      <p className='mt-6 text-sm text-[#5f5f64]'>Revenir demain</p>
    </div>
  );
}
