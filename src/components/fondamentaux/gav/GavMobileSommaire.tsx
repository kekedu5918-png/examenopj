'use client';

import { useEffect, useRef, useState } from 'react';

import { cn } from '@/utils/cn';

export type GavSommaireItem = { id: string; label: string };

/**
 * Sommaire mobile de la synthèse garde à vue (lot C retour) : barre de
 * sections sticky sous l'en-tête mobile (~61 px), section active suivie au
 * défilement et chip actif ramené dans la zone visible de la barre.
 * La synthèse fait ~23 écrans sur mobile : sans barre persistante, les
 * ancres du haut sont perdues dès le premier module. Desktop inchangé
 * (PageSommaire latéral dès lg). Ancres natives : aucun JS requis pour
 * naviguer, le JS ne fait que marquer la section courante.
 */
export function GavMobileSommaire({ items }: { items: GavSommaireItem[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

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
      // Bande de lecture sous l'en-tête mobile + barre de sections sticky.
      { rootMargin: '-150px 0px -60% 0px', threshold: 0 },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    if (!activeId || !navRef.current) return;
    const chip = navRef.current.querySelector<HTMLElement>(`[data-section="${activeId}"]`);
    if (!chip) return;
    // Défilement horizontal de la seule barre (jamais de la page).
    const nav = navRef.current;
    const left = chip.offsetLeft - (nav.clientWidth - chip.clientWidth) / 2;
    try {
      nav.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
    } catch {
      // Environnement sans défilement programmé (tests) : l'ancre native suffit.
    }
  }, [activeId]);

  return (
    <nav
      ref={navRef}
      aria-label='Sommaire de la synthèse'
      className='sticky top-[61px] z-40 -mx-4 mt-5 flex gap-2 overflow-x-auto bg-ij-bg/95 px-4 py-2 sm:-mx-6 sm:px-6 backdrop-blur [-ms-overflow-style:none] [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden lg:hidden'
    >
      {items.map((item) => {
        const active = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            data-section={item.id}
            aria-current={active ? 'true' : undefined}
            onClick={() => setActiveId(item.id)}
            className={cn(
              'inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent',
              active
                ? 'border-ij-accent bg-ij-accent text-white'
                : 'border-ij-border bg-ij-surface text-ij-text',
            )}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
