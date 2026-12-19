import type { PropsWithChildren, ReactNode } from 'react';

import { cn } from '@/utils/cn';

/** Encadré « À retenir » — remplace les pavés de texte sur les pages pédagogiques. */
export function RetenirCard({
  title = 'À retenir',
  children,
  className,
}: PropsWithChildren<{ title?: string; className?: string }>) {
  return (
    <aside
      className={cn(
        'rounded-2xl border border-ij-warning/25 bg-ij-warning/[0.07] px-4 py-3 text-sm text-ij-warning',
        className,
      )}
    >
      <p className='mb-2 text-xs font-bold uppercase tracking-wider text-ij-warning/90'>{title}</p>
      <div className='space-y-2 leading-relaxed text-ij-warning/95'>{children}</div>
    </aside>
  );
}

/** Liste checklist avec cases (affichage uniquement). */
export function ChecklistSynthèse({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('space-y-2 text-sm text-ij-text', className)}>
      {items.map((t) => (
        <li key={t} className='flex gap-2'>
          <span className='mt-0.5 text-ij-success' aria-hidden>
            ✓
          </span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Tableau comparatif simple (2 colonnes max). */
export function SynthèseTable({
  headers,
  rows,
  className,
}: {
  headers: [string, string];
  rows: [ReactNode, ReactNode][];
  className?: string;
}) {
  return (
    <div className={cn('overflow-x-auto rounded-xl border border-ij-border', className)}>
      <table className='w-full border-collapse text-left text-sm'>
        <thead>
          <tr className='border-b border-ij-border bg-ij-surface'>
            <th className='px-3 py-2 font-semibold text-ij-text'>{headers[0]}</th>
            <th className='px-3 py-2 font-semibold text-ij-text'>{headers[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className='border-b border-ij-border last:border-0'>
              <td className='px-3 py-2 align-top text-ij-text'>{row[0]}</td>
              <td className='px-3 py-2 align-top text-ij-text-muted'>{row[1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
