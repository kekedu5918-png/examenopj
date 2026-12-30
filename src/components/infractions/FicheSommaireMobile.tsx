'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';

import { cn } from '@/utils/cn';

export type FicheSommaireItem = { id: string; label: string };

/**
 * Sommaire mobile de la fiche infraction (chantier 6, revue générale
 * 2026-12-23) : barre de sections sticky sous l'en-tête mobile (~61 px),
 * présente pendant tout le défilement de la fiche. Depuis le lot
 * « Par cœur d'abord » (2026-12-29), elle est rendue APRÈS le bloc
 * héros « À savoir par cœur » (qui ouvre la fiche) ; elle reste dans
 * le premier écran sur les fiches mesurées et redevient sticky au
 * défilement. Masquée dès lg, où le PageSommaire latéral (sticky)
 * prend le relais.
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
  // étaient invisibles à l'arrivée. Une flèche signale le défilement
  // restant et disparaît en fin de rangée. Le retour à la ligne a été
  // écarté : il triplerait la hauteur de cette barre épinglée pendant
  // tout le défilement de la fiche.
  //
  // Lot « Par cœur d'abord » (2026-12-29) : le fondu qui portait la
  // flèche MASQUAIT le texte du chip à moitié visible (« Élément
  // matérie… » lu par Kevin et par le diagnostic). La flèche vit
  // désormais HORS de la zone défilante (aucun chip n'est jamais
  // recouvert ni masqué). Limite assumée et documentée : au repos, le
  // chip au bord droit de la fenêtre peut être coupé PAR LE BORD de
  // l'écran — c'est l'indice visuel standard d'une rangée défilante ;
  // chaque libellé est entièrement atteignable par le défilement de
  // la barre, et le chip actif est centré par le `scrollTo` ci-dessous.
  //
  // Correctif M2 (évaluation du 2026-12-29) : le `snap-mandatory`
  // initial recalaît la barre sur un bord de chip après chaque
  // `scrollTo` — le centrage du chip actif était de fait annulé. Le
  // snap est retiré : le centrage est réel. Et l'emplacement de la
  // flèche est TOUJOURS monté, à largeur fixe : seule sa visibilité
  // bascule, la barre ne s'élargit plus d'un coup en fin de rangée
  // (micro-saut supprimé).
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
      <div className='flex items-center'>
      <nav
        ref={navRef}
        aria-label='Sommaire de la fiche'
        onScroll={updateScrollHint}
        className='flex min-w-0 flex-1 gap-2 overflow-x-auto px-4 py-1.5 [-ms-overflow-style:none] [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden sm:px-6 sm:py-2'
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
      {/* Emplacement à largeur fixe, toujours monté (correctif M2) :
          la flèche devient invisible en fin de rangée sans changer la
          largeur de la barre — aucun micro-saut de mise en page. */}
      <div
        aria-hidden
        data-testid='fiche-sommaire-scroll-hint'
        className='flex w-8 shrink-0 items-center pr-2'
      >
        <span
          className={cn(
            'flex h-6 w-6 items-center justify-center rounded-full bg-ij-accent text-white shadow transition-opacity',
            canScrollRight ? 'opacity-100' : 'invisible opacity-0',
          )}
        >
          <ChevronRight className='h-4 w-4' />
        </span>
      </div>
      </div>
    </div>
  );
}
