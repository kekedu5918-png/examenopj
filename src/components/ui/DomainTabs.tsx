'use client';

import { cn } from '@/utils/cn';

export type DomainFilter = 'ALL' | 'DPS' | 'DPG' | 'PROCEDURE';

type Tab = {
  value: DomainFilter;
  label: string;
  color: string;
  activeColor: string;
};

const TABS: Tab[] = [
  {
    value: 'ALL',
    label: 'Tous',
    color: 'border-ij-border text-ij-text-muted hover:border-ij-border-strong hover:text-ij-text',
    activeColor: 'border-ij-accent/50 bg-ij-accent-soft text-ij-accent',
  },
  {
    value: 'DPS',
    label: 'Droit pénal spécial',
    color: 'border-ij-border text-ij-text-muted hover:border-ij-danger/20 hover:text-ij-danger',
    activeColor: 'border-ij-danger/50 bg-ij-danger/10 text-ij-danger',
  },
  {
    value: 'DPG',
    label: 'Droit pénal général',
    color: 'border-ij-border text-ij-text-muted hover:border-ij-accent/20 hover:text-ij-accent',
    activeColor: 'border-ij-accent/50 bg-ij-accent-soft text-ij-accent',
  },
  {
    value: 'PROCEDURE',
    label: 'Procédure pénale',
    color: 'border-ij-border text-ij-text-muted hover:border-ij-accent/20 hover:text-ij-accent',
    activeColor: 'border-ij-accent/50 bg-ij-accent-soft text-ij-accent',
  },
];

type Props = {
  value: DomainFilter;
  onChange: (v: DomainFilter) => void;
  counts?: Partial<Record<DomainFilter, number>>;
  className?: string;
};

export function DomainTabs({ value, onChange, counts, className }: Props) {
  return (
    <div
      className={cn(
        'flex flex-wrap gap-2 rounded-xl border border-ij-border bg-ij-surface p-2',
        className,
      )}
      role='tablist'
      aria-label='Filtrer par domaine'
    >
      {TABS.map((tab) => {
        const active = value === tab.value;
        const count = counts?.[tab.value];
        return (
          <button
            key={tab.value}
            type='button'
            role='tab'
            aria-selected={active}
            onClick={() => onChange(tab.value)}
            className={cn(
              'relative rounded-lg border px-3 py-1.5 text-sm font-medium transition-all duration-150',
              active ? tab.activeColor : tab.color,
            )}
          >
            {tab.label}
            {count != null && (
              <span
                className={cn(
                  'ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums',
                  active ? 'bg-ij-surface text-inherit' : 'bg-ij-surface text-ij-text-muted',
                )}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
