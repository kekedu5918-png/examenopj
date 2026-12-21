import Link from 'next/link';

import { cn } from '@/utils/cn';

type BrandWordmarkProps = {
  href: string;
  className?: string;
  /** Sidebar/en-tête (défaut) ou version plus compacte pour le pied de page */
  size?: 'header' | 'footer';
  /** Barre mobile compacte : mot-symbole seul, sans mention (gain de hauteur). */
  compact?: boolean;
};

/** Marque H : « examenopj.fr » en serif Georgia + mention préparation OPJ. */
export function BrandWordmark({ href, className, size = 'header', compact: compactBar = false }: BrandWordmarkProps) {
  const compact = size === 'footer';
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex max-w-full min-w-0 flex-col rounded-lg no-underline outline-none transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ij-bg',
        className,
      )}
    >
      <span
        className={cn(
          'whitespace-nowrap font-ij-serif font-bold leading-none tracking-tight text-ij-text',
          compact || compactBar ? 'text-base' : 'text-lg',
        )}
      >
        examenopj.fr
      </span>
      <span
        className={cn(
          compactBar && 'hidden',
          'mt-1 font-ij-sans font-bold uppercase leading-none tracking-[0.14em] text-ij-accent',
          'text-xs',
        )}
      >
        Préparation OPJ
      </span>
    </Link>
  );
}
