'use client';

import {
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';

import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import { cellulesDifferentes } from '@/lib/fondamentaux/comparatifs-plein-ecran';
import { cn } from '@/utils/cn';

/** Durée d'entrée/sortie du panneau (pattern : 220–260 ms). */
export const COMPARATIF_ANIMATION_MS = 240;
/** Distance de glissement vers le bas qui ferme le panneau. */
export const COMPARATIF_DRAG_CLOSE_PX = 90;

export type ComparatifPleinEcranProps = {
  /** Identifiant stable du dialog (ancre + aria-controls). */
  id: string;
  titre: string;
  /** Ligne d'essentiel visible sous le déclencheur, sans ouvrir. */
  essentiel: string;
  colonnes: string[];
  lignes: string[][];
  /** Index (dans `colonnes`) de la colonne du cadre courant. */
  highlightColumn?: number;
  highlightLabel?: string;
  /** Note de bas de tableau (piège, renvoi), affichée dans le panneau. */
  note?: string;
  /** Liens de sortie affichés sous le tableau, dans le panneau. */
  children?: ReactNode;
  className?: string;
};

type Phase = 'ferme' | 'ouvert' | 'fermeture';

/**
 * Comparatif plein écran (pattern parfait, lot C) :
 * - déclencheur 1 tap (≥ 44 px), essentiel visible sans ouvrir ;
 * - panneau plein écran mobile, quasi plein écran desktop, tableau entier
 *   en vrai <table> à toutes les tailles, colonne critère figée à gauche
 *   et en-tête figé en haut pendant le défilement, différences d'examen
 *   en gras (voir `cellulesDifferentes`) ;
 * - fermeture par glisser vers le bas (en-tête/poignée), fond (scrim),
 *   Échap et bouton ✕ ; focus piégé dans le dialog, retour exact au
 *   déclencheur, défilement de la page verrouillé puis restauré ;
 * - animation 240 ms, neutralisée si `prefers-reduced-motion` ;
 * - contenu rendu côté serveur : à l'état fermé, le tableau complet est
 *   dans le HTML initial (masqué), donc indexable et présent sans JS
 *   dans le document ; à l'ouverture il est porté dans un portail sur
 *   <body> pour échapper aux ancêtres transformés (framer-motion).
 */
export function ComparatifPleinEcran({
  id,
  titre,
  essentiel,
  colonnes,
  lignes,
  highlightColumn,
  highlightLabel = 'cette fiche',
  note,
  children,
  className,
}: ComparatifPleinEcranProps) {
  const [phase, setPhase] = useState<Phase>('ferme');
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  // Indicateur de défilement horizontal : vrai tant qu'il reste des
  // colonnes à découvrir à droite (3e colonne coupée sur mobile).
  const [resteADroite, setResteADroite] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dragRef = useRef<{ startY: number; startT: number; dy: number } | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const titreId = useId();
  const differences = useMemo(() => cellulesDifferentes(lignes), [lignes]);
  const ouvert = phase !== 'ferme';

  const fermer = useCallback(() => {
    setPhase((p) => {
      if (p !== 'ouvert') return p;
      return 'fermeture';
    });
  }, []);

  // Sortie : animation puis démontage du portail, focus rendu au déclencheur.
  useEffect(() => {
    if (phase !== 'fermeture') return;
    const delai = reducedMotion ? 0 : COMPARATIF_ANIMATION_MS;
    closeTimerRef.current = window.setTimeout(() => {
      setPhase('ferme');
      setDragY(0);
      triggerRef.current?.focus({ preventScroll: true });
    }, delai);
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, [phase, reducedMotion]);

  // Ouverture : verrouillage du défilement + focus initial dans le dialog.
  useEffect(() => {
    if (phase !== 'ouvert') return;
    const html = document.documentElement;
    const precedent = html.style.overflow;
    html.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      html.style.overflow = precedent;
    };
  }, [phase]);

  // Échap + piège de focus (Tab / Maj+Tab bouclent dans le panneau).
  useEffect(() => {
    if (!ouvert) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        fermer();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const premier = focusables[0];
      const dernier = focusables[focusables.length - 1];
      const actif = document.activeElement;
      if (event.shiftKey && (actif === premier || !panelRef.current.contains(actif))) {
        event.preventDefault();
        dernier.focus();
      } else if (!event.shiftKey && (actif === dernier || !panelRef.current.contains(actif))) {
        event.preventDefault();
        premier.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [ouvert, fermer]);

  // Glisser vers le bas depuis l'en-tête (hors boutons/liens) pour fermer.
  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest('button, a')) return;
    dragRef.current = { startY: event.clientY, startT: performance.now(), dy: 0 };
    setDragging(true);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    drag.dy = Math.max(0, event.clientY - drag.startY);
    setDragY(drag.dy);
  };
  const onPointerUp = () => {
    const drag = dragRef.current;
    dragRef.current = null;
    setDragging(false);
    if (!drag) return;
    const duree = Math.max(1, performance.now() - drag.startT);
    const vitesse = drag.dy / duree; // px/ms
    if (drag.dy >= COMPARATIF_DRAG_CLOSE_PX || (drag.dy >= 40 && vitesse > 0.5)) {
      fermer();
    } else {
      setDragY(0);
    }
  };

  const majIndicateurScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setResteADroite(el.scrollWidth - el.clientWidth - el.scrollLeft > 8);
  }, []);

  // Mesure à l'ouverture + à chaque redimensionnement du conteneur.
  useEffect(() => {
    if (!ouvert) return;
    majIndicateurScroll();
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(majIndicateurScroll);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ouvert, majIndicateurScroll]);

  const cell = (value: string | undefined) => (value?.trim() ? value : '—');

  const panneau = (masque: boolean) => (
    <div
      className={cn('fixed inset-0 z-[1200]', masque && 'hidden')}
      hidden={masque || undefined}
      aria-hidden={masque || undefined}
      data-testid={`comparatif-plein-ecran-${id}`}
      data-phase={masque ? 'ferme' : phase}
    >
      {/* Scrim : clic pour fermer */}
      <div
        aria-hidden
        data-testid='comparatif-scrim'
        onClick={masque ? undefined : fermer}
        className={cn(
          'absolute inset-0 bg-ij-text/45',
          !masque && !reducedMotion && phase === 'ouvert' && 'comparatif-scrim-entree',
          !masque && !reducedMotion && phase === 'fermeture' && 'comparatif-scrim-sortie',
        )}
        style={
          dragY > 0
            ? { opacity: Math.max(0.15, 1 - dragY / 320) }
            : undefined
        }
      />
      <div
        ref={masque ? undefined : panelRef}
        id={masque ? undefined : id}
        role='dialog'
        aria-modal='true'
        aria-labelledby={masque ? undefined : titreId}
        aria-label={masque ? titre : undefined}
        className={cn(
          'absolute inset-x-0 bottom-0 top-[max(0.75rem,env(safe-area-inset-top))] flex flex-col overflow-hidden rounded-t-3xl bg-ij-surface shadow-ij-elevated',
          'sm:inset-4 sm:mx-auto sm:max-w-6xl sm:rounded-3xl',
          !masque && !reducedMotion && phase === 'ouvert' && dragY === 0 && 'comparatif-panel-entree',
          !masque && !reducedMotion && phase === 'fermeture' && 'comparatif-panel-sortie',
        )}
        style={
          dragY > 0 || phase === 'fermeture'
            ? {
                transform: `translateY(${dragY}px)`,
                transition: dragging || reducedMotion ? 'none' : `transform ${COMPARATIF_ANIMATION_MS}ms cubic-bezier(0.22,1,0.36,1)`,
              }
            : dragging
              ? { transition: 'none' }
              : undefined
        }
      >
        {/* En-tête : poignée de glissement + titre + fermeture */}
        <div
          className='shrink-0 touch-none select-none border-b border-ij-border/50 bg-ij-surface px-4 pb-3 pt-1 sm:px-6 sm:pt-2'
          onPointerDown={masque ? undefined : onPointerDown}
          onPointerMove={masque ? undefined : onPointerMove}
          onPointerUp={masque ? undefined : onPointerUp}
          onPointerCancel={masque ? undefined : onPointerUp}
          data-testid='comparatif-drag-zone'
        >
          <div aria-hidden className='mx-auto mb-1 flex h-6 items-center justify-center sm:hidden'>
            <span className='h-1.5 w-12 rounded-full bg-ij-border-strong/60' />
          </div>
          <div className='flex items-start gap-3'>
            <div className='min-w-0 flex-1'>
              <h2
                id={masque ? undefined : titreId}
                className='font-ij-display text-lg font-semibold leading-snug text-ij-text sm:text-2xl'
              >
                {titre}
              </h2>
              <p className='mt-1 text-xs leading-snug text-ij-text-muted sm:text-sm'>
                En <strong className='font-bold text-ij-text'>gras</strong> : ce qui change d’une
                colonne à l’autre — c’est ce que l’examen teste.
              </p>
            </div>
            <button
              ref={masque ? undefined : closeRef}
              type='button'
              onClick={masque ? undefined : fermer}
              aria-label='Fermer le comparatif'
              className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ij-border bg-ij-surface text-lg leading-none text-ij-text transition hover:border-ij-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
            >
              <span aria-hidden>✕</span>
            </button>
          </div>
        </div>

        {/* Tableau entier : critère figé à gauche, en-tête figé en haut.
            Conteneur focusable et étiqueté : défilement horizontal au
            clavier et annoncé aux lecteurs d'écran. */}
        <div className='relative flex min-h-0 flex-1 flex-col'>
        <div
          ref={masque ? undefined : scrollRef}
          onScroll={masque ? undefined : majIndicateurScroll}
          tabIndex={masque ? undefined : 0}
          role='region'
          aria-label={`Tableau comparatif : ${titre}. Défilement horizontal pour voir toutes les colonnes.`}
          data-testid='comparatif-scroll'
          className='min-h-0 flex-1 overflow-auto overscroll-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ij-accent/50'
        >
          <table className='w-full border-collapse text-left text-sm'>
            <thead>
              <tr>
                {colonnes.map((col, j) => (
                  <th
                    key={col}
                    scope='col'
                    aria-current={highlightColumn === j ? 'true' : undefined}
                    className={cn(
                      'sticky top-0 z-10 border-b border-ij-border bg-ij-surface-2 px-2.5 py-3 align-bottom font-semibold text-ij-text-muted sm:px-4',
                      j === 0 &&
                        'left-0 z-20 min-w-[6.25rem] max-w-[7.5rem] bg-ij-surface-2 shadow-[10px_0_14px_-10px_rgba(17,17,19,0.45),1px_0_0_rgb(var(--ij-border))] sm:min-w-[10rem]',
                      j > 0 && 'min-w-[9.75rem] sm:min-w-[15rem]',
                      highlightColumn === j && 'bg-ij-accent-soft text-ij-text',
                    )}
                  >
                    {col}
                    {highlightColumn === j ? (
                      <span className='ml-1.5 whitespace-nowrap rounded-full bg-ij-accent px-1.5 py-0.5 text-[10px] font-bold text-white'>
                        {highlightLabel}
                      </span>
                    ) : null}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lignes.map((ligne, i) => (
                <tr key={i} className='border-b border-ij-border/30 last:border-0'>
                  {colonnes.map((col, j) =>
                    j === 0 ? (
                      <th
                        key={col}
                        scope='row'
                        className='sticky left-0 z-10 min-w-[6.25rem] max-w-[7.5rem] break-words bg-ij-surface px-2.5 py-3 align-top font-semibold leading-snug text-ij-text shadow-[10px_0_14px_-10px_rgba(17,17,19,0.45),1px_0_0_rgb(var(--ij-border))] sm:min-w-[10rem] sm:px-4'
                      >
                        {cell(ligne[j])}
                      </th>
                    ) : (
                      <td
                        key={col}
                        data-difference={differences[i]?.[j] ? 'true' : undefined}
                        className={cn(
                          'min-w-[9.75rem] break-words px-2.5 py-3 align-top leading-relaxed text-ij-text sm:min-w-[15rem] sm:px-4',
                          differences[i]?.[j] && 'font-bold',
                          highlightColumn === j && 'bg-ij-accent-soft/60',
                        )}
                      >
                        {cell(ligne[j])}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {note ? (
            <p className='px-4 py-4 text-sm leading-relaxed text-ij-text-muted sm:px-6'>{note}</p>
          ) : null}
          {children ? <div className='px-4 pb-6 sm:px-6'>{children}</div> : null}
        </div>
        {/* Indicateur de défilement horizontal : fondu au bord droit +
            pilule, tant qu'une colonne reste à découvrir ; disparaît en
            fin de course. Non interactif, ne bloque pas le geste. */}
        {!masque && resteADroite ? (
          <>
            <div
              aria-hidden
              className='pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-ij-surface to-transparent'
            />
            <p
              data-testid='comparatif-scroll-indicateur'
              className='pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-ij-accent px-3 py-1.5 text-xs font-bold text-white shadow-ij-elevated'
            >
              Faites défiler <span aria-hidden>→</span>
            </p>
          </>
        ) : null}
        </div>
      </div>
    </div>
  );

  return (
    <div className={className}>
      <button
        ref={triggerRef}
        type='button'
        onClick={() => setPhase('ouvert')}
        aria-haspopup='dialog'
        aria-expanded={ouvert}
        aria-controls={id}
        data-testid={`comparatif-trigger-${id}`}
        className='flex min-h-14 w-full items-center gap-3 rounded-2xl border border-ij-border bg-ij-surface px-4 py-3 text-left shadow-ij-card transition hover:border-ij-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50 sm:px-5'
      >
        <span
          aria-hidden
          className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ij-accent-soft text-ij-accent'
        >
          <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
            <path d='M8 3H5a2 2 0 0 0-2 2v3' />
            <path d='M16 3h3a2 2 0 0 1 2 2v3' />
            <path d='M8 21H5a2 2 0 0 1-2-2v-3' />
            <path d='M16 21h3a2 2 0 0 0 2-2v-3' />
            <path d='M3 12h18' />
            <path d='M12 3v18' />
          </svg>
        </span>
        <span className='min-w-0 flex-1'>
          <span className='block font-ij-display text-base font-semibold leading-snug text-ij-text sm:text-lg'>
            {titre} — plein écran
          </span>
          <span className='mt-0.5 block text-sm leading-snug text-ij-text-muted'>{essentiel}</span>
        </span>
        <span aria-hidden className='shrink-0 text-ij-accent'>
          →
        </span>
      </button>

      {/* Fermé : tableau complet dans le HTML serveur (SEO), masqué.
          Ouvert : portail sur <body>, hors ancêtres transformés. */}
      {phase === 'ferme' ? panneau(true) : createPortal(panneau(false), document.body)}
    </div>
  );
}
