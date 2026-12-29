'use client';

import type { LucideIcon } from 'lucide-react';
import { Car, Crosshair, HeartHandshake, Landmark, Leaf, ShoppingBag, Users } from 'lucide-react';

import {
  INFRACTION_FAMILY_OPTIONS,
  type InfractionFamily,
} from '@/data/infractions-family-filter';
import type { InfractionFamilyId } from '@/data/infractions-public';
import { cn } from '@/utils/cn';

const FAMILY_SHORT_LABELS: Record<InfractionFamilyId, string> = {
  personnes: 'Personnes',
  biens: 'Biens',
  circulation: 'Circulation',
  'ordre-public': 'Ordre public',
  stupefiants: 'Stupéfiants',
  'mineurs-famille': 'Mineurs & famille',
  armes: 'Armes',
};

const FAMILY_ICONS: Record<InfractionFamilyId, LucideIcon> = {
  personnes: Users,
  biens: ShoppingBag,
  circulation: Car,
  'ordre-public': Landmark,
  stupefiants: Leaf,
  'mineurs-famille': HeartHandshake,
  armes: Crosshair,
};

type Props = {
  /** Effectifs par famille (double classement inclus, comme le filtre). */
  counts: Map<InfractionFamily, number>;
  activeFamily: InfractionFamily;
  total: number;
  onSelect: (family: InfractionFamilyId) => void;
};

/**
 * Entrée du référentiel : les 7 familles, et elles seules.
 * Toucher une bulle filtre la liste cherchable située dessous ;
 * la retoucher réaffiche tout le catalogue.
 */
export function InfractionsFamilyHub({ counts, activeFamily, total, onSelect }: Props) {
  const families = INFRACTION_FAMILY_OPTIONS.filter(
    (o): o is { id: InfractionFamilyId; label: string; hint: string } => o.id !== 'all',
  );

  return (
    <section aria-label='Familles d’infractions' className='mb-2 sm:mb-3'>
      <div className='mb-1.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5'>
        <h2 className='text-sm font-bold uppercase tracking-[0.12em] text-ij-accent'>
          Par famille
        </h2>
        <p className='text-sm text-ij-text-subtle' aria-live='polite'>
          {activeFamily === 'all'
            ? `${total} infractions dans la liste ci-dessous`
            : 'Touchez à nouveau la famille pour tout réafficher'}
        </p>
      </div>
      <div
        data-testid='infractions-family-hub'
        className='flex gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch] [scrollbar-width:thin] sm:grid sm:grid-cols-3 sm:gap-2.5 sm:overflow-visible sm:pb-0 lg:grid-cols-4'
        role='group'
        aria-label='Filtrer par famille'
      >
        {families.map((family) => {
          const Icon = FAMILY_ICONS[family.id];
          const active = activeFamily === family.id;
          const count = counts.get(family.id) ?? 0;
          return (
            <button
              key={family.id}
              type='button'
              data-testid='infraction-family-bubble'
              data-family={family.id}
              aria-pressed={active}
              onClick={() => onSelect(family.id)}
              className={cn(
                'flex min-h-12 shrink-0 items-center gap-2 rounded-full border py-2 pl-2 pr-2.5 text-left shadow-ij-card transition duration-200 motion-reduce:transition-none sm:min-h-[60px] sm:gap-2.5 sm:rounded-[1.25rem] sm:p-2.5',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/70 focus-visible:ring-offset-2',
                active
                  ? 'border-ij-accent bg-ij-accent text-white'
                  : 'border-ij-border bg-ij-surface text-ij-text hover:border-ij-accent/45 hover:bg-ij-accent-soft/60',
              )}
            >
              <span
                aria-hidden
                className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border sm:h-9 sm:w-9',
                  active
                    ? 'border-white/30 bg-white/15 text-white'
                    : 'border-ij-accent/20 bg-ij-accent-soft text-ij-accent',
                )}
              >
                <Icon className='h-4 w-4 sm:h-5 sm:w-5' />
              </span>
              <span className='min-w-0 flex-1'>
                <span className='block text-sm font-bold leading-tight'>
                  <span className='sm:hidden'>{FAMILY_SHORT_LABELS[family.id]}</span>
                  <span className='hidden sm:inline'>{family.label}</span>
                </span>
                <span
                  className={cn(
                    'mt-0.5 hidden text-xs leading-snug sm:line-clamp-1',
                    active ? 'text-white/80' : 'text-ij-text-subtle',
                  )}
                >
                  {family.hint}
                </span>
              </span>
              <span
                className={cn(
                  'shrink-0 rounded-full px-2 py-1 text-xs font-black tabular-nums',
                  active ? 'bg-white/20 text-white' : 'bg-ij-surface-3 text-ij-accent',
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
