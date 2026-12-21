'use client';

import Link from 'next/link';

import { cn } from '@/utils/cn';

export type FicheHeroProps = {
  title: string;
  chapitre: number;
  partie: number;
  loi2025: boolean;
  breadcrumbItems: { href: string; label: string }[];
  /** Durée indicative optionnelle (méta hero). */
  dureeIndicative?: string;
};

/**
 * Hero compact : fil d'Ariane en une ligne (sans répéter le titre),
 * méta chapitre/partie en une ligne, titre. Pas de description : la ligne
 * Quoi de l'essentiel, juste en dessous, la remplace (doublon supprimé) ;
 * l'essentiel reste ainsi au premier écran mobile.
 */
export function FicheHero({
  title,
  chapitre,
  partie,
  loi2025,
  breadcrumbItems,
  dureeIndicative,
}: FicheHeroProps) {
  const parent = breadcrumbItems[0];
  const meta = [
    `Chapitre ${chapitre}`,
    `Partie ${partie}`,
    ...(loi2025 ? ['MAJ 2025'] : []),
    ...(dureeIndicative ? [dureeIndicative] : []),
  ].join(' · ');

  return (
    <header className='h-card relative overflow-hidden px-4 py-4 sm:px-8 sm:py-6' data-testid='fiche-hero'>
      <div className='relative'>
        {parent ? (
          <nav aria-label='Fil d’Ariane' className='text-sm text-ij-text-muted'>
            <Link
              href={parent.href}
              className='inline-flex min-h-11 items-center gap-1 text-ij-accent transition-colors hover:text-ij-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
            >
              <span aria-hidden>←</span> {parent.label}
            </Link>
          </nav>
        ) : null}
        <p className='mt-1 text-xs font-medium uppercase tracking-wide text-ij-text-muted'>{meta}</p>
        <h1
          id='fiche-hero-title'
          className={cn('mt-1.5 font-ij-serif text-[26px] font-bold leading-tight tracking-tight text-ij-text sm:text-4xl')}
        >
          {title}
        </h1>
      </div>
    </header>
  );
}
