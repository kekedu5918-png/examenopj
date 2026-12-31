import { cn } from '@/utils/cn';

type Props = {
  children: React.ReactNode;
  className?: string;
};

/** Bloc titre de section (h3 visuel). */
export function FormationH3({ children, className }: Props) {
  return (
    <h3 className={cn('mt-8 scroll-mt-24 font-display text-base font-bold tracking-normal [word-spacing:0.05em] text-ij-text first:mt-0 md:text-lg', className)}>
      {children}
    </h3>
  );
}

export function FormationH4({ children, className }: Props) {
  return <h4 className={cn('mt-5 text-sm font-bold text-ij-accent/95 md:text-base', className)}>{children}</h4>;
}

export function FormationH5({ children, className }: Props) {
  return <h5 className={cn('mt-4 text-xs font-bold uppercase tracking-wide text-ij-text-muted', className)}>{children}</h5>;
}

export function FormationP({ children, className }: Props) {
  return <p className={cn('mt-3 text-sm leading-relaxed text-ij-text md:text-[15px]', className)}>{children}</p>;
}

export function FormationUl({ children, className }: Props) {
  return (
    <ul className={cn('mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ij-text marker:text-ij-accent/80', className)}>
      {children}
    </ul>
  );
}

export function FormationOl({ children, className }: Props) {
  return (
    <ol className={cn('mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ij-text marker:font-medium marker:text-ij-text-muted', className)}>
      {children}
    </ol>
  );
}

export function FormationQuote({ children, className }: Props) {
  return (
    <blockquote
      className={cn(
        'mt-3 border-l-2 border-ij-accent/50 bg-ij-surface py-2 pl-4 text-sm italic leading-relaxed text-ij-text',
        className,
      )}
    >
      {children}
    </blockquote>
  );
}

/** Tableau responsive (scroll horizontal sur mobile). */
export function FormationTable({
  caption,
  headers,
  rows,
  className,
  fit,
}: {
  caption?: string;
  headers: string[];
  rows: string[][];
  className?: string;
  /**
   * `fit` : le tableau tient dans sa carte dès le mobile — pas de
   * largeur minimale de 520 px, les libellés se replient au lieu
   * d'être tronqués hors champ (audit 2026-12-31, point 6 : tableau
   * de pilotage Alpha illisible, fenêtre utile de 218 px sur 520).
   * À réserver aux tableaux à peu de colonnes courtes.
   */
  fit?: boolean;
}) {
  return (
    <div className={cn('mt-4 overflow-x-auto rounded-xl border border-ij-border bg-ij-text/20', className)}>
      <table
        className={cn(
          'w-full border-collapse text-left text-xs md:text-sm',
          fit ? 'min-w-0' : 'min-w-[520px] md:min-w-0',
        )}
      >
        {caption ? <caption className='border-b border-ij-border bg-ij-surface px-3 py-2 text-left text-[11px] font-semibold text-ij-text-muted'>{caption}</caption> : null}
        <thead>
          <tr className='border-b border-ij-border bg-ij-surface'>
            {headers.map((h) => (
              <th key={h} className='px-3 py-2.5 font-semibold text-ij-text'>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className='border-b border-ij-border last:border-0'>
              {row.map((cell, j) => (
                <td key={j} className='px-3 py-2.5 align-top text-ij-text'>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Chapitre repliable — mobile first, limiter la hauteur initiale. */
export function FormationChapter({
  id,
  title,
  badge,
  children,
  defaultOpen = false,
}: {
  id: string;
  title: string;
  badge?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details
      id={id}
      className='group rounded-2xl border border-ij-border bg-gradient-to-b from-ij-surface to-transparent open:border-ij-accent/25 open:shadow-lg open:shadow-ij-text/5'
      {...(defaultOpen ? { open: true } : {})}
    >
      <summary className='cursor-pointer list-none px-4 py-4 pr-12 marker:content-none md:px-5 md:py-5 [&::-webkit-details-marker]:hidden'>
        <span className='flex flex-wrap items-center gap-2'>
          {badge ? (
            <span className='rounded-full border border-ij-accent/35 bg-ij-accent-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ij-accent'>
              {badge}
            </span>
          ) : null}
          <span className='font-display text-base font-bold text-ij-text md:text-lg'>{title}</span>
        </span>
        <span className='mt-2 block text-xs text-ij-text-muted group-open:hidden'>Toucher pour développer</span>
      </summary>
      <div className='border-t border-ij-border px-4 pb-5 pt-2 md:px-5 md:pb-6'>{children}</div>
    </details>
  );
}
