import type { PropsWithChildren } from 'react';

import { cn } from '@/utils/cn';

type Props = PropsWithChildren<{
  className?: string;
  /** `relaxed` : espacement vertical plus large (pages denses). */
  spacing?: 'normal' | 'relaxed';
}>;

/**
 * Shell visuel unifié pour l’espace compte / dashboard : tokens `--ds-*` + variantes dark
 * pour cohérence clair / sombre (évite `bg-[#ffffff]` figé).
 */
export function AccountDashboardSection({ children, className, spacing = 'normal' }: Props) {
  return (
    <section
      className={cn(
        spacing === 'relaxed' ? 'space-y-6' : 'space-y-4',
        'rounded-xl border border-[#e6e6e1] bg-[#ffffff] p-6 text-[#111113] shadow-sm',
        '  ',
        className,
      )}
    >
      {children}
    </section>
  );
}
