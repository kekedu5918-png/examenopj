'use client';

import Link from 'next/link';
import { ClipboardCopy, PenLine, Printer } from 'lucide-react';

import { modelePVToPlainText } from '@/lib/modele-pv-plaintext';
import type { ModelePV } from '@/types/pv';
import { cn } from '@/utils/cn';

type Props = {
  modele: ModelePV;
  canCopyFull: boolean;
};

export function ModelePVStickyActions({ modele, canCopyFull }: Props) {
  async function copy() {
    if (!canCopyFull) return;
    const text = modelePVToPlainText(modele);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* ignore */
    }
  }

  function printPv() {
    window.print();
  }

  const trainHref = `/entrainement/redaction-pv?modele=${encodeURIComponent(modele.id)}`;

  return (
    <div
      className={cn(
        'flex flex-col gap-2 border-t border-ij-border bg-ij-bg/95 px-4 py-3 backdrop-blur-md md:flex-row md:flex-wrap md:justify-center md:rounded-xl md:border md:border-ij-border md:py-3 print:hidden',
        'fixed inset-x-0 bottom-0 z-40 md:static md:mt-8',
      )}
    >
      <button
        type='button'
        onClick={() => void copy()}
        disabled={!canCopyFull}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition',
          canCopyFull
            ? 'bg-ij-accent text-ij-bg hover:bg-ij-accent'
            : 'cursor-not-allowed bg-ij-surface text-ij-text-muted',
        )}
      >
        <ClipboardCopy className='h-4 w-4' aria-hidden />
        Copier le modèle
      </button>
      <button
        type='button'
        onClick={printPv}
        className='inline-flex items-center justify-center gap-2 rounded-lg border border-ij-border bg-ij-surface px-4 py-3 text-sm font-semibold text-ij-text transition hover:bg-ij-surface-2'
      >
        <Printer className='h-4 w-4' aria-hidden />
        Imprimer
      </button>
      <Link
        href={trainHref}
        className='inline-flex items-center justify-center gap-2 rounded-lg border border-ij-primary/35 bg-ij-primary/15 px-4 py-3 text-sm font-semibold text-ij-accent transition hover:bg-ij-primary/25'
      >
        <PenLine className='h-4 w-4' aria-hidden />
        S&apos;entraîner avec ce PV
      </Link>
    </div>
  );
}
