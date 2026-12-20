'use client';

import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

import { CONTENT_REVIEW, LEGIFRANCE_HOME } from '@/data/content-review-meta';
import { cn } from '@/utils/cn';

type Props = {
  className?: string;
  compact?: boolean;
};

/**
 * Rappel : relecture pédagogique datée + obligation de contrôle Légifrance / fascicule officiel.
 */
export function ContentReviewStrip({ className, compact }: Props) {
  // Pas de date affichée : la dernière passe datée connue (2026-04-05) ne
  // reflète plus le contenu en ligne. Réafficher une date seulement après
  // une passe éditoriale réelle, en mettant à jour CONTENT_REVIEW.

  if (compact) {
    return (
      <p
        className={cn(
          'flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-ij-text-muted',
          className,
        )}
      >
        <ShieldCheck className='h-3.5 w-3.5 shrink-0 text-ij-accent/80' aria-hidden />
        <span>
          Relecture pédagogique —{' '}
          {CONTENT_REVIEW.scopeShort}{' '}
          <Link href={LEGIFRANCE_HOME} className='text-ij-accent hover:underline' target='_blank' rel='noopener noreferrer'>
            Légifrance
          </Link>
        </span>
      </p>
    );
  }

  return (
    <div
      className={cn(
        'rounded-xl border border-ij-accent/25 bg-gradient-to-r from-ij-accent-soft to-transparent px-4 py-3 text-sm text-ij-text',
        className,
      )}
    >
      <div className='flex flex-wrap items-start gap-3'>
        <ShieldCheck className='mt-0.5 h-5 w-5 shrink-0 text-ij-accent/90' aria-hidden />
        <div className='min-w-0 flex-1 space-y-1'>
          <p className='font-semibold text-ij-accent'>Contrôle des contenus</p>
          <p className='text-xs leading-relaxed text-ij-text-muted'>
            Passe éditoriale —{' '}
            {CONTENT_REVIEW.scopeShort} La référence reste votre <strong className='text-ij-text'>support institutionnel</strong> et les{' '}
            <Link href={LEGIFRANCE_HOME} className='font-medium text-ij-accent hover:underline' target='_blank' rel='noopener noreferrer'>
              textes en vigueur sur Légifrance
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
