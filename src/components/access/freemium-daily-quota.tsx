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
      className='mb-6 flex flex-col items-center gap-3 rounded-xl border border-ij-border bg-ij-surface px-4 py-4'
      role='status'
      aria-live='polite'
    >
      <div className='flex items-center justify-center gap-2' aria-hidden>
        {Array.from({ length: max }, (_, i) => (
          <span
            key={i}
            className={cn(
              'h-2.5 w-2.5 shrink-0 rounded-full',
              i < used ? 'bg-ij-accent' : 'border border-ij-border-medium bg-ij-surface',
            )}
          />
        ))}
      </div>
      <p className='text-center text-sm font-medium text-ij-text'>{label}</p>
      {/*
        Un libellé par état : le compteur ci-dessus décrit l'état gratuit
        actuel ; l'illimité est attribué nommément à l'accès complet, pour
        ne plus lire « 0 / 5 » et « illimité » comme un même état.
      */}
      <p className='text-center text-xs text-ij-text-subtle'>
        Avec l’
        <Link href='/pricing' className='font-semibold text-ij-accent underline-offset-2 hover:underline'>
          accès complet
        </Link>{' '}
        : {unit === 'quiz' ? 'questions' : 'flashcards'} illimitées, sans compteur.
      </p>
    </div>
  );
}

/** Écran plein quand la limite quiz journalière est atteinte (remplace le formulaire de lancement). */
export function FreemiumQuizDailyLimitWall() {
  return (
    <div className='mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-ij-border bg-ij-surface px-6 py-10 text-center'>
      <h2 className='[font-family:Georgia,serif] text-xl font-bold text-ij-text md:text-2xl'>C&apos;est tout pour aujourd&apos;hui !</h2>
      <p className='mt-4 text-sm leading-relaxed text-ij-text-subtle'>
        Tu as utilisé tes 5 questions du jour. Reviens demain pour continuer, ou passe à l&apos;accès complet pour
        réviser sans limite jusqu&apos;à l&apos;examen, avec le pass annuel.
      </p>
      <p className='mt-3 text-xs text-ij-text-subtle'>Remise à zéro automatique à minuit</p>
      <Link
        href='/pricing'
        className='mt-8 inline-flex min-h-11 items-center rounded-xl bg-ij-text px-8 py-3 text-sm font-semibold text-ij-bg shadow-ij-card transition hover:opacity-95'
      >
        Accès complet →
      </Link>
      <p className='mt-6 text-sm text-ij-text-subtle'>Revenir demain</p>
    </div>
  );
}

/** Écran quand la limite flashcards est atteinte (remplace le formulaire de sélection). */
export function FreemiumFlashcardsDailyLimitWall() {
  return (
    <div className='mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-ij-border bg-ij-surface px-6 py-10 text-center'>
      <h2 className='[font-family:Georgia,serif] text-xl font-bold text-ij-text md:text-2xl'>C&apos;est tout pour aujourd&apos;hui !</h2>
      <p className='mt-4 text-sm leading-relaxed text-ij-text-subtle'>
        Tu as vu tes 5 flashcards du jour. Reviens demain ou passe à l&apos;accès complet.
      </p>
      <p className='mt-3 text-xs text-ij-text-subtle'>Remise à zéro automatique à minuit</p>
      <Link
        href='/pricing'
        className='mt-8 inline-flex min-h-11 items-center rounded-xl bg-ij-text px-8 py-3 text-sm font-semibold text-ij-bg shadow-ij-card transition hover:opacity-95'
      >
        Accès complet →
      </Link>
      <p className='mt-6 text-sm text-ij-text-subtle'>Revenir demain</p>
    </div>
  );
}
