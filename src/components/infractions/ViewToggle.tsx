'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { cn } from '@/utils/cn';

export type InfractionsViewMode = 'tableau' | 'liste' | 'mot-pour-mot';

const LS_KEY = 'infractions-view-mode';

export function parseInfractionsVue(v: string | null): InfractionsViewMode | null {
  if (v === 'tableau' || v === 'liste' || v === 'mot-pour-mot') return v;
  return null;
}

type Props = {
  className?: string;
};

export function ViewToggle({ className }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const vueFromUrl = useMemo(() => parseInfractionsVue(searchParams.get('vue')), [searchParams]);

  useEffect(() => {
    if (!mounted || vueFromUrl != null) return;
    const ls = parseInfractionsVue(window.localStorage.getItem(LS_KEY));
    if (ls && ls !== 'tableau') {
      const p = new URLSearchParams(searchParams.toString());
      p.set('vue', ls);
      router.replace(`${pathname}?${p.toString()}`, { scroll: false });
    }
  }, [mounted, pathname, router, searchParams, vueFromUrl]);

  const mode: InfractionsViewMode = vueFromUrl ?? 'tableau';

  const setMode = useCallback(
    (next: InfractionsViewMode) => {
      try {
        window.localStorage.setItem(LS_KEY, next);
      } catch {
        /* ignore */
      }
      const p = new URLSearchParams(searchParams.toString());
      if (next === 'tableau') p.delete('vue');
      else p.set('vue', next);
      const qs = p.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  /** Ancienne URL ?vue=flashcard : normaliser vers liste */
  useEffect(() => {
    const raw = searchParams.get('vue');
    if (raw === 'flashcard') {
      const p = new URLSearchParams(searchParams.toString());
      p.delete('vue');
      const qs = p.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }
  }, [pathname, router, searchParams]);

  const items: { id: InfractionsViewMode; label: string; icon: string }[] = [
    { id: 'tableau', label: 'Tableau', icon: '⊞' },
    { id: 'mot-pour-mot', label: 'Par cœur', icon: '♥' },
    { id: 'liste', label: 'Liste', icon: '☰' },
  ];

  return (
    <div
      className={cn(
        'grid w-full max-w-md grid-cols-3 rounded-full border border-ij-border bg-ij-surface p-1 sm:inline-flex sm:w-auto',
        className,
      )}
      role='tablist'
      aria-label='Mode d’affichage des infractions'
    >
      {items.map(({ id, label, icon }) => {
        const active = mode === id;
        return (
          <button
            key={id}
            type='button'
            role='tab'
            aria-selected={active}
            onClick={() => setMode(id)}
            className={cn(
              'inline-flex min-h-11 items-center justify-center rounded-full px-3 py-2 font-ij-sans text-sm font-semibold transition-colors duration-150 sm:px-4',
              active ? 'bg-ij-accent text-ij-bg' : 'text-ij-text-subtle hover:text-ij-text',
            )}
          >
            <span aria-hidden className='mr-1.5'>
              {icon}
            </span>
            {label}
          </button>
        );
      })}
    </div>
  );
}
