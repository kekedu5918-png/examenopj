import { PropsWithChildren } from 'react';

import { cn } from '@/utils/cn';

export function LegalProse({
  title,
  children,
  className,
}: PropsWithChildren<{ title: string; className?: string }>) {
  return (
    <article className={cn('mx-auto max-w-3xl px-4 py-16 text-ij-text', className)}>
      <h1 className='mb-10 font-display text-3xl font-bold tracking-tight text-ij-text'>{title}</h1>
      <div className='space-y-6 text-sm leading-relaxed'>{children}</div>
    </article>
  );
}

/**
 * Valeur d'identité juridique : affiche la donnée quand elle est renseignée
 * dans `LEGAL_IDENTITY`, sinon un repère discret et sans ambiguïté.
 */
export function LegalValue({ value, label }: { value: string | null; label: string }) {
  if (value) return <>{value}</>;
  return (
    <span className='rounded border border-dashed border-ij-border px-1.5 py-0.5 text-xs text-ij-text-muted'>
      à compléter : {label}
    </span>
  );
}

export function LegalSection({ title, children }: PropsWithChildren<{ title: string }>) {
  return (
    <section className='space-y-3'>
      <h2 className='text-lg font-semibold text-ij-text'>{title}</h2>
      <div className='space-y-2'>{children}</div>
    </section>
  );
}
