'use client';

import { useState } from 'react';

import { ME2_AUTOTEST, ME2_CAS_ORAL } from '@/data/me2-garde-a-vue-audition-libre';

/**
 * Auto-test ME2 esprit Par cœur : masquer / révéler les délais et seuils clés,
 * plus cas limites d'oral. Cibles tactiles >= 44 px, mobile d'abord.
 */
export function Me2AutoTest() {
  const [hideAll, setHideAll] = useState(true);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [revealedCas, setRevealedCas] = useState<Set<number>>(new Set());

  const toggle = (id: string) =>
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const toggleCas = (i: number) =>
    setRevealedCas((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className='space-y-6'>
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
          {hideAll ? `${revealed.size}/${ME2_AUTOTEST.length} révélées` : 'Réponses visibles'}
        </span>
      </div>

      <ul className='space-y-3'>
        {ME2_AUTOTEST.map((item) => {
          const visible = !hideAll || revealed.has(item.id);
          return (
            <li
              key={item.id}
              className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'
            >
              <p className='font-semibold text-ij-text'>{item.question}</p>
              {visible ? (
                <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>
                  {item.reponse}{' '}
                  <span className='whitespace-nowrap text-xs text-ij-text-subtle'>({item.source})</span>
                </p>
              ) : (
                <div aria-hidden className='mt-3 space-y-2'>
                  <div className='h-3 w-11/12 rounded bg-ij-text/15' />
                  <div className='h-3 w-2/3 rounded bg-ij-text/15' />
                </div>
              )}
              {hideAll ? (
                <button
                  type='button'
                  onClick={() => toggle(item.id)}
                  className='mt-3 min-h-[44px] w-full rounded-lg bg-ij-accent-soft px-4 text-sm font-semibold text-ij-accent'
                >
                  {visible ? 'Masquer' : 'Révéler'}
                </button>
              ) : null}
            </li>
          );
        })}
      </ul>

      <div>
        <h3 className='font-ij-display text-lg font-semibold text-ij-text'>
          Cas limites pour l’oral
        </h3>
        <ul className='mt-3 space-y-3'>
          {ME2_CAS_ORAL.map((item, i) => {
            const visible = revealedCas.has(i);
            return (
              <li
                key={item.cas}
                className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'
              >
                <p className='font-semibold text-ij-text'>{item.cas}</p>
                {visible ? (
                  <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>{item.reponse}</p>
                ) : null}
                <button
                  type='button'
                  onClick={() => toggleCas(i)}
                  className='mt-3 min-h-[44px] w-full rounded-lg bg-ij-accent-soft px-4 text-sm font-semibold text-ij-accent'
                >
                  {visible ? 'Masquer la réponse' : 'Voir la réponse attendue'}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
