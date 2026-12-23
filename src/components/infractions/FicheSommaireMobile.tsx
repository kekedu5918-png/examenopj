'use client';

import { useEffect, useRef, useState } from 'react';

import { cn } from '@/utils/cn';

export type FicheSommaireItem = { id: string; label: string };

/**
 * Sommaire mobile de la fiche infraction (chantier 6, revue générale
 * 2026-12-23) : barre de sections sticky sous l'en-tête mobile (~61 px),
 * rendue juste après le titre — donc visible dès le premier écran — et
 * présente pendant tout le défilement de la fiche. Masquée dès lg, où le
 * PageSommaire latéral (sticky) prend le relais.
 *
 * Raison d'être : l'auto-test « Vérifie que tu sais » reste à sa place,
 * après le contenu, mais il était enfoui au 3e écran (2 413 px mesurés)
 * et le premier écran n'offrait aucune action. Le chip mis en avant
 * (`highlightId`) y mène en 1 tap, par défilement fluide vers l'ancre du
 * bloc existant — le bloc n'est ni déplacé ni dupliqué.
 *
 * Ancres natives en repli : le JS ne fait que le défilement fluide, la
 * mise à jour du hash et le suivi de la section courante.
 */
export function FicheSommaireMobile({
  items,
  highlightId,
}: {
  items: FicheSommaireItem[];
  /** Section mise en avant (accent) : l'accès anticipé à l'auto-test. */
  highlightId?: string;
}) {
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

  if (items.length < 2) return null;
  return (
    <nav
      ref={navRef}
      aria-label='Sommaire de la fiche'
      className='sticky top-[61px] z-40 -mx-4 mb-4 flex gap-2 overflow-x-auto bg-ij-bg/95 px-4 py-2 backdrop-blur [-ms-overflow-style:none] [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 lg:hidden'
    >
      {items.map((item) => {
        const active = activeId === item.id;
        const highlighted = highlightId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            data-section={item.id}
            aria-current={active ? 'true' : undefined}
            onClick={(event) => {
              setActiveId(item.id);
              const target = document.getElementById(item.id);
              if (target && typeof target.scrollIntoView === 'function') {
                event.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                try {
                  window.history.pushState(null, '', `#${item.id}`);
                } catch {
                  // Hash non mis à jour : le défilement a déjà eu lieu.
                }
              }
            }}
            className={cn(
              'inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent',
              active
                ? 'border-ij-accent bg-ij-accent text-white'
                : highlighted
                  ? 'border-ij-accent bg-ij-accent-soft text-ij-accent'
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
