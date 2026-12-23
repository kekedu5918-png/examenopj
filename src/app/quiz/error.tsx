'use client';

import { useEffect } from 'react';
import Link from 'next/link';

import { ErrorFallbackLayout } from '@/components/ui/error-fallback-layout';

export default function QuizError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error('[quiz] error:', error);
  }, [error]);

  return (
    <ErrorFallbackLayout>
      <p className='text-sm font-semibold uppercase tracking-wide text-ij-warning '>Erreur</p>
      <h2 className='[font-family:Georgia,serif] mt-3 text-xl font-bold text-[#111113]'>Le quiz n&apos;a pas pu démarrer</h2>
      <p className='mt-2 max-w-sm text-sm text-[#5f5f64]'>
        Une erreur s&apos;est produite lors du chargement du quiz. Ta progression précédente est sauvegardée.
      </p>
      <div className='mt-6 flex flex-wrap items-center justify-center gap-3'>
        <button
          type='button'
          onClick={() => reset()}
          className='rounded-xl bg-[#1b4d3e] px-5 py-2.5 text-sm font-semibold text-[#f7f7f5] transition hover:opacity-90'
        >
          Réessayer
        </button>
        <Link
          href='/entrainement'
          className='rounded-xl border border-[#e6e6e1] bg-[#ffffff] px-5 py-2.5 text-sm font-semibold text-[#111113] transition hover:bg-[#f1f1ee]'
        >
          Retour à l&apos;entraînement
        </Link>
      </div>
    </ErrorFallbackLayout>
  );
}
