'use client';

import Link from 'next/link';

/** Raccourci permanent — série courte flashcards (objectif ~10 min côté utilisateur). */
export function FloatingQuickFlashcards() {
  return (
    <Link
      href='/entrainement/flashcards'
      data-print-hide
      className='fixed bottom-5 right-4 z-40 flex items-center gap-2 rounded-full border border-ij-border bg-ij-surface px-4 py-2.5 text-sm font-semibold text-ij-text shadow-ij-card transition hover:border-ij-accent/50 hover:text-ij-accent focus-visible:outline focus-visible:ring-2 focus-visible:ring-ij-accent/50 md:bottom-8 md:right-6'
      title='Série flashcards rapide'
    >
      <span aria-hidden>⚡</span>
      <span>10 min</span>
    </Link>
  );
}
