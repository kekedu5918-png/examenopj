'use client';

import { type ReactNode, useState } from 'react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

/**
 * Coquille interactive des cartouches de PV (épreuve 2, Premium).
 *
 * Ne contient aucun contenu de méthodologie : les libellés d'onglets et les
 * panneaux sont fournis par le composant serveur `PVCartouchesSection`
 * (panneaux en `ReactNode`), donc absents des bundles JS publics.
 */

export type PVCartoucheTabOption = { value: string; label: string };

const tabTriggerClass =
  'shrink-0 rounded-lg px-2.5 py-2 text-[11px] leading-tight data-[state=active]:bg-ij-accent data-[state=active]:text-ij-text data-[state=inactive]:text-ij-text-muted sm:px-3 sm:text-xs md:text-sm';

type PVCartouchesTabsProps = {
  options: readonly PVCartoucheTabOption[];
  lockCategory?: string;
  panels: Record<string, ReactNode>;
};

export function PVCartouchesTabs({ options, lockCategory, panels }: PVCartouchesTabsProps) {
  const [tab, setTab] = useState<string>(lockCategory ?? options[0]?.value ?? '');
  const active = lockCategory ?? tab;
  const showNav = !lockCategory;

  return (
    <Tabs value={active} onValueChange={showNav ? setTab : () => {}} className='w-full'>
      {showNav ? (
        <div className='mb-4 md:hidden'>
          <label htmlFor='epreuve2-pv-category' className='mb-2 block text-xs font-medium text-ij-text-muted'>
            Catégorie de PV
          </label>
          <select
            id='epreuve2-pv-category'
            value={tab}
            onChange={(e) => setTab(e.target.value)}
            className='w-full rounded-xl border border-ij-border bg-ij-surface px-3 py-3 text-sm text-ij-text shadow-inner focus:border-ij-accent/50 focus:outline-none focus:ring-2 focus:ring-ij-accent/30'
          >
            {options.map((o) => (
              <option key={o.value} value={o.value} className='bg-ij-surface'>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      {showNav ? (
        <TabsList className='mb-6 hidden h-auto w-full min-w-0 flex-wrap justify-start gap-1 rounded-xl border border-ij-border bg-ij-surface p-1.5 md:flex'>
          {options.map((o) => (
            <TabsTrigger key={o.value} value={o.value} className={tabTriggerClass}>
              {o.label}
            </TabsTrigger>
          ))}
        </TabsList>
      ) : null}

      {options.map((o) => (
        <TabsContent key={o.value} value={o.value} className='mt-0 focus-visible:outline-none'>
          {panels[o.value]}
        </TabsContent>
      ))}
    </Tabs>
  );
}
