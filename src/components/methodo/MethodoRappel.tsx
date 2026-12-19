import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

type Variant = 'default' | 'accent' | 'warn';

const variantClass: Record<Variant, string> = {
  default: 'border-ij-border bg-ij-surface text-ij-text',
  /** Fond plus dense que emerald/10 pour que le texte passe le ratio AA sur le canvas marine. */
  accent: 'border-ij-success/35 bg-ij-surface text-ij-text',
  warn: 'border-ij-warning/35 bg-ij-surface text-ij-text',
};

type Props = {
  title: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** id pour ancres / aria */
  id?: string;
};

/**
 * Encadré méthodo court réutilisable (PRQC, qualification verbatim, consignes épreuve 2).
 */
export function MethodoRappel({ title, children, variant = 'default', className, id }: Props) {
  return (
    <aside
      id={id}
      className={cn(
        'rounded-xl border px-4 py-3 text-sm leading-relaxed',
        variantClass[variant],
        className,
      )}
      aria-label={title}
    >
      <p
        className={cn(
          'font-display text-xs font-bold uppercase tracking-wide',
          variant === 'accent' && 'text-ij-success',
          variant === 'warn' && 'text-ij-warning',
          variant === 'default' && 'text-ij-text',
        )}
      >
        {title}
      </p>
      <div className='mt-2 space-y-2 [&_strong]:text-ij-text [&_ul]:list-inside [&_ul]:list-disc [&_ul]:space-y-1'>
        {children}
      </div>
    </aside>
  );
}
