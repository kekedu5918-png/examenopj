'use client';

import * as React from 'react';
import { ChevronDown } from 'lucide-react';

import { OPEN_ACCORDION_EVENT } from '@/components/layout/PageSommaire';
import { resolveFicheSectionId } from '@/lib/fiche-section-anchor';
import { cn } from '@/utils/cn';
import * as AccordionPrimitive from '@radix-ui/react-accordion';

export type SyntheseAccordionItem = {
  /** Id d'ancre historique de la section (ex. `commission-rogatoire`) : conservé tel quel. */
  id: string;
  /** Titre affiché verbatim (numérotation incluse par l'appelant, comme les H2 d'origine). */
  title: string;
  content: React.ReactNode;
};

export type SyntheseAccordionProps = {
  items: SyntheseAccordionItem[];
  className?: string;
};

/**
 * Plan détaillé des pages synthèse, au gabarit des fiches chapitres
 * (FicheAccordion) : sections fermées par défaut, une seule ouverte.
 * L'id d'ancre de chaque section est celui que les sommaires (mobile et
 * desktop) et les liens profonds utilisaient déjà quand la section était
 * déroulée : un hash `#<id>` — ou l'événement du sommaire desktop —
 * ouvre l'accordéon ciblé puis laisse l'ancre positionner la lecture.
 */
export function SyntheseAccordion({ items, className }: SyntheseAccordionProps) {
  const [openValue, setOpenValue] = React.useState<string>('');

  React.useEffect(() => {
    const openFromId = (domId: string) => {
      // Résolution partagée (`resolveFicheSectionId`) : id propre de
      // la section, ou slug canonique de son titre — le format que la
      // banque quiz stocke dans `ficheSection` (« Revoir la fiche »),
      // y compris sans la numérotation « N. » préfixée à l'affichage.
      const value = resolveFicheSectionId(domId, items);
      if (!value) return;
      setOpenValue(value);
      window.setTimeout(() => {
        document.getElementById(value)?.scrollIntoView({ block: 'start' });
      }, 60);
    };
    const onHash = () => openFromId(window.location.hash.slice(1));
    const onEvent = (e: Event) => openFromId(String((e as CustomEvent).detail ?? ''));
    onHash();
    window.addEventListener('hashchange', onHash);
    window.addEventListener(OPEN_ACCORDION_EVENT, onEvent);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener(OPEN_ACCORDION_EVENT, onEvent);
    };
  }, [items]);

  return (
    <AccordionPrimitive.Root
      type='single'
      collapsible
      value={openValue}
      onValueChange={setOpenValue}
      className={cn('space-y-2', className)}
    >
      {items.map((item) => (
        <AccordionPrimitive.Item
          key={item.id}
          value={item.id}
          id={item.id}
          className='scroll-mt-32 rounded-xl border border-ij-border/40 bg-ij-surface/40'
          data-testid={`synthese-accordion-item-${item.id}`}
        >
          <AccordionPrimitive.Header className='flex'>
            <AccordionPrimitive.Trigger
              className={cn(
                'flex min-h-11 flex-1 items-center justify-between gap-3 px-4 py-3 text-left',
                'text-[15px] font-medium text-ij-text transition-colors',
                'hover:bg-ij-surface-2/50 [&[data-state=open]>svg]:rotate-180',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/45',
              )}
            >
              {item.title}
              <ChevronDown
                className='h-4 w-4 shrink-0 text-ij-text-muted motion-safe:transition-transform motion-safe:duration-200 motion-reduce:transition-none'
                strokeWidth={2}
                aria-hidden
              />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content
            className={cn(
              'overflow-hidden motion-safe:data-[state=closed]:animate-accordion-up motion-safe:data-[state=open]:animate-accordion-down',
              'motion-reduce:data-[state=closed]:animate-none motion-reduce:data-[state=open]:animate-none',
            )}
          >
            <div className='border-t border-ij-border/30 px-4 pb-4 pt-2'>{item.content}</div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
