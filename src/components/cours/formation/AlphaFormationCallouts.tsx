import { AlertTriangle, BookMarked, Lightbulb } from 'lucide-react';

import { cn } from '@/utils/cn';

type BaseProps = {
  children: React.ReactNode;
  className?: string;
};

/** Piège examen — mise en avant sans modifier le fond juridique. */
export function FormationExamTrap({ children, className }: BaseProps) {
  return (
    <aside
      className={cn(
        'rounded-xl border border-ij-warning/35 bg-gradient-to-br from-ij-warning/15 to-ij-warning/5 p-4 shadow-[0_0_24px_-8px_rgba(18,26,43,0.10)]',
        className,
      )}
    >
      <div className='flex gap-3'>
        <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ij-warning/20 text-ij-warning'>
          <AlertTriangle className='h-4 w-4' aria-hidden />
        </span>
        <div className='min-w-0 text-sm leading-relaxed text-ij-warning/95 [&_strong]:text-ij-warning'>
          <p className='mb-1.5 text-[11px] font-bold uppercase tracking-wider text-ij-warning/90'>Piège examen</p>
          {children}
        </div>
      </div>
    </aside>
  );
}

export function FormationTip({ children, className }: BaseProps) {
  return (
    <aside
      className={cn(
        'rounded-xl border border-ij-accent/30 bg-gradient-to-br from-ij-accent-soft to-ij-surface-2/40 p-4',
        className,
      )}
    >
      <div className='flex gap-3'>
        <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ij-accent-soft text-ij-accent'>
          <Lightbulb className='h-4 w-4' aria-hidden />
        </span>
        <div className='min-w-0 text-sm leading-relaxed text-ij-text [&_strong]:text-ij-text'>{children}</div>
      </div>
    </aside>
  );
}

export function FormationKeyJuris({ title, children, className }: BaseProps & { title?: string }) {
  return (
    <aside
      className={cn(
        'rounded-xl border border-ij-accent/30 bg-gradient-to-br from-ij-accent-soft to-ij-surface-2/50 p-4',
        className,
      )}
    >
      <div className='flex gap-3'>
        <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ij-accent-soft text-ij-accent'>
          <BookMarked className='h-4 w-4' aria-hidden />
        </span>
        <div className='min-w-0 text-sm leading-relaxed text-ij-text'>
          {title ? <p className='mb-1.5 font-semibold text-ij-accent'>{title}</p> : null}
          {children}
        </div>
      </div>
    </aside>
  );
}
