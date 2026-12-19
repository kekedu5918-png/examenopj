'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

import { cn } from '@/utils/cn';

interface CopyBoxProps {
  label: string;
  tag?: string;
  text: string;
  note?: string;
}

export function CopyBox({ label, tag, text, note }: CopyBoxProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className='overflow-hidden rounded-xl border border-ij-border bg-ij-surface'>
      <div className='flex items-center justify-between border-b border-ij-border bg-ij-surface/50 px-4 py-2.5'>
        <div className='flex min-w-0 items-center gap-2'>
          {tag ? (
            <span className='rounded-md bg-ij-surface px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-ij-text-muted'>
              {tag}
            </span>
          ) : null}
          <span className='truncate text-xs font-medium text-ij-text-muted'>{label}</span>
        </div>
        <button
          type='button'
          onClick={copy}
          className={cn(
            'flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs transition-all',
            copied
              ? 'border-ij-success/30 bg-ij-success/10 text-ij-success'
              : 'border-ij-border bg-ij-surface text-ij-text-muted hover:border-ij-border hover:text-ij-text'
          )}
        >
          {copied ? <Check className='h-3 w-3' /> : <Copy className='h-3 w-3' />}
          {copied ? 'Copié !' : 'Copier'}
        </button>
      </div>
      <div className='px-4 py-3'>
        <pre className='whitespace-pre-wrap font-mono text-sm leading-relaxed text-ij-text'>{text}</pre>
      </div>
      {note ? (
        <div className='px-4 pb-3 pt-0'>
          <p className='text-xs italic text-ij-text-muted'>{note}</p>
        </div>
      ) : null}
    </div>
  );
}
