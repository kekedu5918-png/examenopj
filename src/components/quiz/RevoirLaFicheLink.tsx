import Link from 'next/link';
import { BookOpen } from 'lucide-react';

import type { QuizAnswerResponse } from '@/features/entrainement/types';

/**
 * Lien « Revoir la fiche » du feedback quiz (lot exceptionnel
 * 2026-12-30) : affiché uniquement à partir du DTO de correction,
 * donc uniquement après la réponse du candidat — le slug et l'ancre
 * de section ne transitent jamais dans le DTO de session. Cible la
 * fiche fondamentaux de la question, ancrée sur la section testée
 * quand la banque en fournit une.
 */
export function RevoirLaFicheLink({
  fondamentalSlug,
  ficheSection,
}: Pick<QuizAnswerResponse, 'fondamentalSlug' | 'ficheSection'>) {
  if (!fondamentalSlug) return null;
  const href = ficheSection
    ? `/fondamentaux/${fondamentalSlug}#${ficheSection}`
    : `/fondamentaux/${fondamentalSlug}`;
  return (
    <Link
      href={href}
      className='inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-ij-accent/40 bg-ij-accent-soft px-4 py-2 text-sm font-semibold text-ij-accent transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
    >
      <BookOpen className='h-4 w-4 shrink-0' aria-hidden />
      Revoir la fiche
    </Link>
  );
}
