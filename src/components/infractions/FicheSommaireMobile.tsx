'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';

import { cn } from '@/utils/cn';

export type FicheSommaireItem = { id: string; label: string };

/**
 * Sommaire mobile de la fiche infraction (chantier 6, revue générale
 * 2026-12-23) : barre de sections sticky sous l'en-tête mobile (~61 px),
 * rendue juste après le titre — donc visible dès le premier écran — et
 * présente pendant tout le défilement de la fiche. Masquée dès lg, où le
 * PageSommaire latéral (sticky) prend le relais.
 *
 * Raison d'être : l'auto-test était enfoui au 3e écran (2 413 px
 * mesurés) et le premier écran n'offrait aucune action. Depuis le
 * chantier 3 (audit 2026-12-24, volet 3), la première production est
 * l'auto-test des éléments, placé juste après les éléments constitutifs
 * — le chip mis en avant (`highlightId`) pointe sur ce bloc précoce,
 * dans l'ordre réel de la fiche ; le bloc de synthèse « Vérifie que tu
 * sais » reste en fin de fiche.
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
  const [canScrollRight, setCanScrollRight] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  // D3 (audit mobile 2026-12-24) : la rangée fait 964 px pour 390 px
  // d'écran et la scrollbar est masquée — sans indice, 3 rubriques sur 6
  // étaient invisibles à l'arrivée. Un fondu + une flèche signalent le
  // défilement restant et disparaissent en fin de rangée. Le retour à la
  // ligne a été écarté : il triplerait la hauteur de cette barre épinglée
  // pendant tout le défilement de la fiche.
  const updateScrollHint = () => {
    const nav = navRef.current;
    if (nav) setCanScrollRight(nav.scrollWidth - nav.clientWidth - nav.scrollLeft > 4);
  };

  useEffect(() => {
    updateScrollHint();
    window.addEventListener('resize', updateScrollHint);
    return () => window.removeEventListener('resize', updateScrollHint);
  }, []);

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
    <div className='sticky top-[61px] z-40 -mx-4 mb-4 bg-ij-bg/95 backdrop-blur sm:-mx-6 lg:hidden'>
      <nav
        ref={navRef}
        aria-label='Sommaire de la fiche'
        onScroll={updateScrollHint}
        className='flex gap-2 overflow-x-auto px-4 py-2 pr-10 [-ms-overflow-style:none] [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden sm:px-6 sm:pr-12'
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
      {canScrollRight ? (
        <div
          aria-hidden
          data-testid='fiche-sommaire-scroll-hint'
          className='pointer-events-none absolute inset-y-0 right-0 flex items-center bg-gradient-to-l from-[#f7f7f5] via-[#f7f7f5]/90 to-transparent pl-8 pr-1'
        >
          <span className='flex h-6 w-6 items-center justify-center rounded-full bg-ij-accent text-white shadow'>
            <ChevronRight className='h-4 w-4' />
          </span>
        </div>
      ) : null}
    </div>
  );
}
