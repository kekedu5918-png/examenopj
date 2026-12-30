'use client';

import { useEffect, useState } from 'react';

import { cn } from '@/utils/cn';

export type PageSommaireItem = {
  id: string;
  label: string;
  /** Entrée de second niveau (section du plan détaillé, accordéon). */
  indent?: boolean;
};

/** Événement écouté par les accordéons (FicheAccordion, SyntheseAccordion) pour ouvrir la section ciblée. */
export const OPEN_ACCORDION_EVENT = 'opj:open-accordion';

/**
 * Sommaire desktop (lot A) : colonne sticky à droite dès 1024px, liens
 * tactiles ≥ 44px, état actif suivi au défilement. Un clic sur une section
 * du plan détaillé ouvre l'accordéon ciblé avant l'arrivée sur l'ancre
 * (FicheAccordion écoute OPEN_ACCORDION_EVENT et le hash).
 */
export function PageSommaire({
  items,
  className,
}: {
  items: PageSommaireItem[];
  className?: string;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      // Bande de lecture sous l'en-tête + onglets sticky.
      { rootMargin: '-140px 0px -65% 0px', threshold: 0 },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  if (items.length < 2) return null;
  return (
    <nav aria-label='Sommaire' className={cn('hidden lg:block', className)}>
      <div className='sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-ij-border bg-ij-surface p-3'>
        <p className='px-2 text-xs font-bold uppercase tracking-[0.14em] text-ij-accent'>Sommaire</p>
        <ul className='mt-2 space-y-0.5'>
          {items.map((item) => {
            const active = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active ? 'true' : undefined}
                  onClick={() => {
                    setActiveId(item.id);
                    // Tout accordéon de la page peut écouter cet événement
                    // (FicheAccordion pour `fiche-section-*`, SyntheseAccordion
                    // pour les ids de sections des synthèses) ; les autres
                    // ancres l'ignorent.
                    window.dispatchEvent(
                      new CustomEvent(OPEN_ACCORDION_EVENT, { detail: item.id }),
                    );
                  }}
                  className={cn(
                    'flex min-h-11 items-center rounded-lg px-2.5 py-2 text-sm leading-snug transition-colors hover:bg-ij-surface-2 hover:text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60',
                    active
                      ? 'bg-ij-accent-soft font-semibold text-ij-accent'
                      : 'text-ij-text-muted',
                    item.indent && 'ml-3 text-[13px]',
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
