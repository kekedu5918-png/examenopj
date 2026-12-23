'use client';

import { cn } from '@/utils/cn';

export type InfractionsViewMode = 'tableau' | 'liste' | 'mot-pour-mot';

export function parseInfractionsVue(v: string | null): InfractionsViewMode | null {
  if (v === 'tableau' || v === 'liste' || v === 'mot-pour-mot') return v;
  return null;
}

type Props = {
  className?: string;
  /** Vue active, portée par le parent (état client, initialisé après montage). */
  mode: InfractionsViewMode;
  onChange: (next: InfractionsViewMode) => void;
};

/**
 * Bascule Cartes / Tableau / Par cœur — composant CONTRÔLÉ (lot cap-9
 * SEO/SSR) : il ne lit plus `useSearchParams`. Ce hook forçait un bailout
 * CSR de toute la page /infractions : le HTML servi ne contenait que le
 * fallback « Chargement… », sans h1 ni lien de fiche. La vue initiale
 * (?vue=) est désormais lue par le parent après montage, depuis
 * `window.location`, et les changements passent par `history.replaceState`
 * (même mécanisme que les filtres q/famille/priorite/nature de la page).
 */
export function ViewToggle({ className, mode, onChange }: Props) {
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
            onClick={() => onChange(id)}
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
