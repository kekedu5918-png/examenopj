'use client';

import { useState } from 'react';

import type { SyntheseAutoTestItem } from '@/data/syntheses-types';

/** Auto-test générique esprit Par cœur : masquer / révéler, cibles >= 44 px. */
export function SyntheseAutoTest({ items }: { items: SyntheseAutoTestItem[] }) {
  const [hideAll, setHideAll] = useState(true);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());

  const toggle = (id: string) =>
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap items-center gap-3'>
        <button
          type='button'
          onClick={() => {
            setHideAll((v) => !v);
            setRevealed(new Set());
          }}
          className='min-h-[44px] rounded-full border border-ij-border bg-ij-surface px-5 text-sm font-semibold text-ij-text'
        >
          {hideAll ? 'Tout révéler' : 'Masquer pour m’auto-tester'}
        </button>
        <span className='text-sm text-ij-text-muted'>
          {hideAll ? `${revealed.size}/${items.length} révélées` : 'Réponses visibles'}
        </span>
      </div>
      <ul className='space-y-3'>
        {items.map((item) => {
          const visible = !hideAll || revealed.has(item.id);
          return (
            <li key={item.id} className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
              <p className='font-semibold text-ij-text'>{item.question}</p>
              {visible ? (
                <div className='mt-2 space-y-1'>
                  <p className='text-sm leading-relaxed text-ij-text-muted'>{item.reponse}</p>
                  <p className='text-xs text-ij-text-subtle'>{item.source}</p>
                </div>
              ) : (
                <button
                  type='button'
                  onClick={() => toggle(item.id)}
                  className='mt-3 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-ij-accent-soft px-4 text-sm font-semibold text-ij-accent'
                >
                  Révéler
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
