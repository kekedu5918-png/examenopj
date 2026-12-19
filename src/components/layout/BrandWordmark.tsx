import Link from 'next/link';

import { cn } from '@/utils/cn';

type BrandWordmarkProps = {
  href: string;
  className?: string;
  /** Header (défaut) ou version plus compacte pour le pied de page */
  size?: 'header' | 'footer';
};

/**
 * Marque texte sobre (type Apple / Duolingo) : « EXAMEN OPJ » + badge session 2027.
 */
export function BrandWordmark({ href, className, size = 'header' }: BrandWordmarkProps) {
  const compact = size === 'footer';
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex max-w-full min-w-0 items-center gap-2 rounded-lg no-underline outline-none transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ij-bg',
        className,
      )}
      aria-label='Examen OPJ — accueil'
    >
      <span
        className={cn(
          'whitespace-nowrap font-ij-display font-bold tracking-[0.1em] text-ij-text sm:tracking-[0.14em]',
          compact ? 'text-xs' : 'text-xs sm:text-sm',
        )}
      >
        EXAMEN{' '}
        <span className={cn('font-semibold text-ij-accent', compact ? 'tracking-[0.1em]' : 'tracking-[0.12em]')}>
          OPJ
        </span>
      </span>
      <span
        className={cn(
          'inline-flex shrink-0 items-center rounded-sm border border-ij-border bg-ij-surface font-ij-sans font-bold tabular-nums text-ij-text-muted',
          compact ? 'px-1.5 py-px text-[9px] tracking-wide' : 'px-2 py-0.5 text-[10px] tracking-[0.08em]',
        )}
      >
        2027
      </span>
    </Link>
  );
}
