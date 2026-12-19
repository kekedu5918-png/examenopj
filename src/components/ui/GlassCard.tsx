import { PropsWithChildren } from 'react';

import { cn } from '@/utils/cn';

type GlassCardProps = PropsWithChildren<{
  className?: string;
  hover?: boolean;
  padding?: string;
  /** Affiche un filet accent en bord supérieur */
  topGlow?: boolean;
  /** Rayon des coins — 3xl = style plus « produit » */
  radius?: '2xl' | '3xl';
}>;

export function GlassCard({
  children,
  className,
  hover = false,
  padding = 'p-6',
  topGlow = false,
  radius = '2xl',
}: GlassCardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden border border-ij-border bg-ij-surface text-ij-text',
        radius === '3xl' ? 'rounded-2xl' : 'rounded-lg',
        'shadow-ij-soft',
        hover && [
          'transition-[border-color,box-shadow] duration-300 motion-reduce:transition-none',
          'hover:border-ij-border-strong',
          'hover:shadow-ij-card',
        ],
        padding,
        className,
      )}
    >
      {/* Top glow accent */}
      {topGlow ? (
        <span
          className='pointer-events-none absolute left-0 right-0 top-0 h-[2px] bg-ij-accent'
          aria-hidden
        />
      ) : null}
      {children}
    </div>
  );
}
