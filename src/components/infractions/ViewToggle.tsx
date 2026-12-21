'use client';

import { useCallback, useEffect, useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { cn } from '@/utils/cn';

export type InfractionsViewMode = 'tableau' | 'liste' | 'mot-pour-mot';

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
  const vueFromUrl = useMemo(() => parseInfractionsVue(searchParams.get('vue')), [searchParams]);

  // Entrée par défaut : hub familles + cartes. Tableau et Par cœur restent
  // accessibles explicitement (?vue=tableau / ?vue=mot-pour-mot), sans
  // redirection silencieuse depuis une ancienne préférence locale.
  const mode: InfractionsViewMode = vueFromUrl ?? 'liste';

  const setMode = useCallback(
    (next: InfractionsViewMode) => {
      const p = new URLSearchParams(searchParams.toString());
      if (next === 'liste') p.delete('vue');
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
    { id: 'liste', label: 'Cartes', icon: '☰' },
    { id: 'tableau', label: 'Tableau', icon: '⊞' },
    { id: 'mot-pour-mot', label: 'Par cœur', icon: '♥' },
  ];

  return (
    <div
      className={cn(
        'grid w-full max-w-md grid-cols-3 rounded-full border border-[#e6e6e1] bg-[#ffffff] p-1 sm:inline-flex sm:w-auto',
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
              active ? 'bg-[#1b4d3e] text-[#f7f7f5]' : 'text-[#6b6b70] hover:text-[#111113]',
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
