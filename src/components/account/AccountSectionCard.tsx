import type { PropsWithChildren, ReactNode } from 'react';

import { cn } from '@/utils/cn';

type AccountSectionCardProps = PropsWithChildren<{
  id?: string;
  title: string;
  /** Sous-titre optionnel sous le titre */
  description?: string;
  footer?: ReactNode;
  className?: string;
}>;

/** Carte compte : relief, coins arrondis, cohérence dashboard / marketing. */
export function AccountSectionCard({ id, title, description, footer, children, className }: AccountSectionCardProps) {
  return (
    <section
      id={id}
      className={cn(
        'm-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-ij-border/90 bg-ij-surface shadow-sm ring-1 ring-ij-text/[0.04]',
        className,
      )}
    >
      <div className='p-5 sm:p-6'>
        <h2 className='[font-family:Georgia,serif] text-lg font-semibold tracking-tight text-ij-text sm:text-xl'>{title}</h2>
        {description ? <p className='mt-1.5 text-sm text-ij-text-subtle'>{description}</p> : null}
        <div className={cn(description ? 'mt-5' : 'mt-4')}>{children}</div>
      </div>
      {footer != null ? (
        <div className='flex justify-end border-t border-ij-border/80 bg-ij-bg/30 px-5 py-4'>
          {footer}
        </div>
      ) : null}
    </section>
  );
}
