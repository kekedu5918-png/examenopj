'use client';

import { useCallback, useRef } from 'react';
import { Expand, FileDown } from 'lucide-react';

import { cn } from '@/utils/cn';

type DocumentSheetProps = {
  pdfHref: string;
  children: React.ReactNode;
  /** 'paper' : feuille blanche (PV, rapport). 'cream' : sujet. 'dark' : articulation tableau. */
  variant?: 'paper' | 'cream' | 'dark';
  className?: string;
};

export function DocumentSheet({ pdfHref, children, variant = 'paper', className }: DocumentSheetProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  const enterFs = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    void el.requestFullscreen?.().catch(() => undefined);
  }, []);

  const shell =
    variant === 'paper'
      ? 'border border-ij-text/10 bg-ij-surface text-ij-text shadow-ij-card shadow-ij-text/10'
      : variant === 'cream'
        ? 'border border-ij-warning/15 bg-ij-surface text-ij-text shadow-ij-card shadow-ij-text/10'
        : 'border border-ij-border bg-ij-surface text-ij-text shadow-ij-card';

  return (
    <div ref={wrapRef} className={cn('overflow-hidden rounded-xl', shell, className)}>
      <div className='flex flex-wrap items-center justify-end gap-2 border-b border-ij-text/5 bg-ij-text/[0.03] px-3 py-2'>
        <button
          type='button'
          onClick={enterFs}
          className='inline-flex items-center gap-1.5 rounded-lg border border-ij-text/10 bg-ij-surface px-2.5 py-1.5 text-xs font-medium text-ij-text transition hover:bg-ij-text/[0.03]'
        >
          <Expand className='size-3.5' aria-hidden />
          Plein écran
        </button>
        <a
          href={pdfHref}
          download
          target='_blank'
          rel='noopener noreferrer'
          className='inline-flex items-center gap-1.5 rounded-lg border border-ij-warning/40 bg-ij-surface px-2.5 py-1.5 text-xs font-semibold text-ij-warning transition hover:bg-ij-surface '
        >
          <FileDown className='size-3.5' aria-hidden />
          Télécharger le PDF
        </a>
      </div>
      <div className='p-4 md:p-8'>{children}</div>
    </div>
  );
}
