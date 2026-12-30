'use client';

import * as React from 'react';
import { ChevronDown } from 'lucide-react';

import { OPEN_ACCORDION_EVENT } from '@/components/layout/PageSommaire';
import { ficheSectionDomId, resolveFicheSectionId } from '@/lib/fiche-section-anchor';
import { cn } from '@/utils/cn';
import * as AccordionPrimitive from '@radix-ui/react-accordion';

export type FicheAccordionItem = {
  id: string;
  title: string;
  content: React.ReactNode;
};

export type FicheAccordionProps = {
  items: FicheAccordionItem[];
};

export function FicheAccordion({ items }: FicheAccordionProps) {
  const [openValue, setOpenValue] = React.useState<string>('');

  // Ancre sommaire / lien partagé / « Revoir la fiche » du quiz :
  // résoudre le hash vers la section (source de vérité unique
  // `resolveFicheSectionId` : id DOM préfixé, slug canonique du titre
  // — le format de la banque quiz — ou id nu), ouvrir l'accordéon
  // ciblé, puis laisser l'ancre (scroll-mt) positionner la lecture.
  React.useEffect(() => {
    const openFromId = (domId: string) => {
      const value = resolveFicheSectionId(domId, items);
      if (!value) return;
      setOpenValue(value);
      window.setTimeout(() => {
        document.getElementById(ficheSectionDomId(value))?.scrollIntoView({ block: 'start' });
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
      className='mt-8 space-y-2'
    >
      {items.map((item) => (
        <AccordionPrimitive.Item
          key={item.id}
          value={item.id}
          id={ficheSectionDomId(item.id)}
          className='scroll-mt-32 rounded-xl border border-ij-border/40 bg-ij-surface/40'
          data-testid={`fiche-accordion-item-${item.id}`}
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
            <div className='border-t border-ij-border/30 px-4 pb-4 pt-2 text-base leading-[1.75] text-ij-text-muted'>
              {item.content}
            </div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
