'use client';

import { type PointerEvent as ReactPointerEvent, type RefObject, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, ChevronDown, ChevronUp, Gavel, Scale, TriangleAlert, X } from 'lucide-react';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { PriorityBadge } from '@/components/infractions/InfractionsTable';
import { RecapBulletCell } from '@/components/recapitulatif/RecapBulletCell';
import { INFRACTION_FAMILY_OPTIONS } from '@/data/infractions-family-filter';
import type { PublicInfractionSummaryItem } from '@/data/infractions-public';
import { cn } from '@/utils/cn';
import { derivePeineFromLegal, PEINE_NON_RENSEIGNEE_LABEL,peineTierTextClass } from '@/utils/infraction-display-derive';
import { plainInfractionName } from '@/utils/infraction-slug';
import * as DialogPrimitive from '@radix-ui/react-dialog';

/** Durée unique d'ouverture/fermeture et de changement de detent (220–260 ms). */
export const SHEET_ANIMATION_MS = 240;

type Detent = 'medium' | 'large';

type Props = {
  item: PublicInfractionSummaryItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Lien réel vers la fiche complète indexable (/infractions/[slug]). */
  ficheHref: string | null;
  /** Carte ayant ouvert le panneau : le focus y retourne exactement à la fermeture. */
  returnFocusRef: RefObject<HTMLElement | null>;
  reducedMotion: boolean;
};

function MotPourMotSection({
  title,
  segments,
  fallback,
}: {
  title: string;
  segments: string[];
  fallback: string;
}) {
  return (
    <section
      aria-label={`${title} mot pour mot`}
      className='rounded-2xl border border-ij-accent/25 bg-ij-accent-soft/70 p-4'
    >
      <h3 className='text-xs font-bold uppercase tracking-[0.14em] text-ij-accent'>
        {title} · mot pour mot
      </h3>
      {segments.length > 0 ? (
        <ul className='mt-2.5 space-y-1.5'>
          {segments.map((segment) => (
            <li
              key={segment}
              className='rounded-lg border border-ij-accent/20 bg-ij-surface px-3 py-2 text-sm font-bold leading-snug text-ij-text'
            >
              {segment}
            </li>
          ))}
        </ul>
      ) : (
        <div className='mt-2 text-sm leading-relaxed text-ij-text'>
          <RecapBulletCell text={fallback} density='compact' />
        </div>
      )}
    </section>
  );
}

/**
 * Détail d'une infraction : panneau bas mobile (detents medium/large,
 * glisser pour agrandir, réduire ou fermer) et panneau flottant desktop.
 * Fermeture : glisser, scrim, Échap ou bouton. Focus piégé (Radix),
 * retour exact sur la carte d'origine.
 */
export function InfractionDetailSheet({
  item,
  open,
  onOpenChange,
  ficheHref,
  returnFocusRef,
  reducedMotion,
}: Props) {
  const [detent, setDetent] = useState<Detent>('medium');
  const [entered, setEntered] = useState(false);
  const [closing, setClosing] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const dragRef = useRef<{ pointerId: number; startY: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const wasOpenRef = useRef(false);

  // Nouvelle fiche / réouverture : detent medium, animation d'entrée.
  useEffect(() => {
    if (!open) return;
    setDetent('medium');
    setClosing(false);
    setDragOffset(0);
    if (reducedMotion) {
      setEntered(true);
      return;
    }
    setEntered(false);
    const raf = window.requestAnimationFrame(() =>
      window.requestAnimationFrame(() => setEntered(true)),
    );
    return () => window.cancelAnimationFrame(raf);
  }, [open, item?.id, reducedMotion]);

  // Retour focus exact sur la carte d'origine, quelle que soit la voie de
  // fermeture (glisser, scrim, Échap, bouton) et le timing de Radix.
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      return;
    }
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      (returnFocusRef.current ?? document.getElementById('inf-search'))?.focus();
    }
  }, [open, returnFocusRef]);

  useEffect(
    () => () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    },
    [],
  );

  if (!item) return null;

  const requestClose = () => {
    if (closing) return;
    if (reducedMotion) {
      onOpenChange(false);
      return;
    }
    setClosing(true);
    setEntered(false);
    closeTimerRef.current = window.setTimeout(() => {
      setClosing(false);
      onOpenChange(false);
    }, SHEET_ANIMATION_MS);
  };

  const onHandlePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    dragRef.current = { pointerId: e.pointerId, startY: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onHandlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dy = e.clientY - drag.startY;
    if (Math.abs(dy) > 6) drag.moved = true;
    // Vers le bas : le panneau suit le doigt. Vers le haut : léger suivi, detent au relâcher.
    setDragOffset(dy > 0 ? dy : Math.max(dy, -24));
  };
  const onHandlePointerUp = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dy = e.clientY - drag.startY;
    suppressClickRef.current = drag.moved;
    setDragOffset(0);
    if (dy > 110) requestClose();
    else if (dy > 48 && detent === 'large') setDetent('medium');
    else if (dy < -48) setDetent('large');
  };

  const peine = derivePeineFromLegal(item.legal);
  const familyLabel =
    INFRACTION_FAMILY_OPTIONS.find((o) => o.id === item.family)?.label ?? item.groupTitle;
  const piege = item.noteExamen?.replace(/^Piège\s*:\s*/i, '');
  const piegeLabel = /^Piège/i.test(item.noteExamen ?? '') ? 'Piège' : 'Repère examen';
  const visible = entered && !closing;

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        // Échap / scrim (Radix) passent par la même fermeture animée.
        if (!next) requestClose();
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          data-testid='infraction-sheet-scrim'
          className={cn(
            'fixed inset-0 z-[1200] bg-ij-text/50 backdrop-blur-[2px]',
            'transition-opacity [transition-duration:240ms] motion-reduce:transition-none',
            visible ? 'opacity-100' : 'opacity-0',
          )}
        />
        <DialogPrimitive.Content
          id='infraction-detail-panel'
          data-testid='infraction-detail-panel'
          data-detent={detent}
          data-reduced-motion={reducedMotion ? 'true' : 'false'}
          aria-modal='true'
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            titleRef.current?.focus();
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            (returnFocusRef.current ?? document.getElementById('inf-search'))?.focus();
          }}
          className={cn(
            'fixed inset-x-0 bottom-0 z-[1210] flex flex-col overflow-hidden border border-ij-accent/25 bg-ij-surface shadow-ij-elevated outline-none',
            'rounded-t-[1.75rem]',
            detent === 'large' ? 'h-[92dvh]' : 'h-[62dvh]',
            'lg:inset-x-auto lg:bottom-4 lg:right-4 lg:top-4 lg:h-auto lg:w-[min(34rem,calc(100vw-2rem))] lg:rounded-[1.75rem]',
            'transition-[transform,opacity,height] [transition-duration:240ms] ease-out motion-reduce:transition-none',
          )}
          style={{
            transform: visible
              ? `translateY(${dragOffset}px)`
              : undefined,
          }}
          data-sheet-state={visible ? 'open' : 'closed'}
        >
          {/* Position d'entrée/sortie : bas sur mobile, flottant décalé sur desktop. */}
          <style>{`
            #infraction-detail-panel[data-sheet-state='closed'] { transform: translateY(100%); opacity: 0.6; }
            @media (min-width: 1024px) {
              #infraction-detail-panel[data-sheet-state='closed'] { transform: translateX(1.5rem); opacity: 0; }
            }
            @media (prefers-reduced-motion: reduce) {
              #infraction-detail-panel { transition: none !important; }
            }
          `}</style>

          <div className='relative shrink-0 px-4 pt-1 sm:px-6 lg:pt-4'>
            <button
              type='button'
              data-testid='infraction-sheet-handle'
              aria-expanded={detent === 'large'}
              aria-controls='infraction-detail-panel'
              aria-label={
                detent === 'large'
                  ? 'Réduire le panneau (glisser vers le bas pour fermer)'
                  : 'Agrandir le panneau (glisser vers le bas pour fermer)'
              }
              onPointerDown={onHandlePointerDown}
              onPointerMove={onHandlePointerMove}
              onPointerUp={onHandlePointerUp}
              onPointerCancel={() => {
                dragRef.current = null;
                setDragOffset(0);
              }}
              onClick={() => {
                // Un vrai glisser ne doit pas basculer le detent au relâcher.
                if (suppressClickRef.current) {
                  suppressClickRef.current = false;
                  return;
                }
                setDetent((d) => (d === 'large' ? 'medium' : 'large'));
              }}
              className='mx-auto flex min-h-11 w-full touch-none items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 lg:hidden'
            >
              <span aria-hidden className='h-1.5 w-12 rounded-full bg-ij-text/25' />
              <span aria-hidden className='ml-2 text-ij-text-muted'>
                {detent === 'large' ? (
                  <ChevronDown className='h-4 w-4' />
                ) : (
                  <ChevronUp className='h-4 w-4' />
                )}
              </span>
            </button>

            <div className='flex items-start justify-between gap-3 pb-3 pt-1'>
              <div className='min-w-0'>
                <div className='flex flex-wrap items-center gap-2'>
                  <span className='rounded-full border border-ij-accent/30 bg-ij-accent-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-ij-accent'>
                    {familyLabel}
                  </span>
                  <PriorityBadge item={item} compact />
                </div>
                <DialogPrimitive.Title asChild>
                  <h2
                    ref={titleRef}
                    tabIndex={-1}
                    className='[font-family:Georgia,serif] mt-2 text-xl font-bold leading-snug text-ij-text outline-none sm:text-2xl'
                  >
                    <FlashcardRichText text={item.infraction} inline />
                  </h2>
                </DialogPrimitive.Title>
                <DialogPrimitive.Description asChild>
                  <p className='mt-1 text-sm text-ij-text-subtle'>
                    {item.groupTitle} — matériel et moral mot pour mot, puis fiche complète.
                  </p>
                </DialogPrimitive.Description>
                <p className='mt-2 flex flex-wrap items-center gap-2 font-ij-mono text-xs text-ij-accent'>
                  <span className='inline-flex items-center gap-1.5 rounded-lg border border-ij-accent/25 bg-ij-accent-soft px-2 py-1'>
                    <Scale className='h-3.5 w-3.5' aria-hidden />
                    {item.legal}
                  </span>
                  {peine.label !== PEINE_NON_RENSEIGNEE_LABEL ? (
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-lg border border-ij-border bg-ij-bg px-2 py-1 font-semibold',
                        peineTierTextClass(peine.tier),
                      )}
                    >
                      <Gavel className='h-3.5 w-3.5' aria-hidden />
                      {item.peineSimple ?? peine.label}
                    </span>
                  ) : null}
                </p>
              </div>
              <button
                type='button'
                data-testid='infraction-sheet-close'
                aria-label={`Fermer le détail : ${plainInfractionName(item.infraction)}`}
                onClick={requestClose}
                className='inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ij-border bg-ij-surface text-ij-text shadow-ij-card transition hover:bg-ij-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 motion-reduce:transition-none'
              >
                <X className='h-5 w-5' aria-hidden />
              </button>
            </div>
          </div>

          <div className='min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 pb-4 sm:px-6'>
            <div className='grid gap-3'>
              <MotPourMotSection
                title='Élément matériel'
                segments={item.motPourMot.materiel}
                fallback={item.materielExtrait ?? ''}
              />
              <MotPourMotSection
                title='Élément moral'
                segments={item.motPourMot.moral}
                fallback={item.moralExtrait ?? ''}
              />
            </div>

            {piege ? (
              <section
                aria-label={piegeLabel}
                className='rounded-2xl border border-ij-warning/45 bg-ij-bg p-4'
              >
                <h3 className='flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ij-warning'>
                  <TriangleAlert className='h-4 w-4' aria-hidden />
                  {piegeLabel}
                </h3>
                <p className='mt-2 text-sm leading-relaxed text-ij-text'>{piege}</p>
              </section>
            ) : null}

            <p className='rounded-2xl border border-ij-border bg-ij-bg px-4 py-3 text-sm leading-relaxed text-ij-text-subtle'>
              Le détail complet — éléments en prose, peines et circonstances aggravantes,
              tentative et complicité — est sur la fiche complète (bouton ci-dessous).
            </p>
          </div>

          <div className='flex shrink-0 flex-row gap-2 border-t border-ij-border bg-ij-surface/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6'>
            {ficheHref ? (
              <Link
                href={ficheHref}
                data-testid='infraction-sheet-fiche-link'
                className='inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ij-accent px-5 py-3 text-sm font-bold text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 motion-reduce:transition-none'
              >
                Fiche complète
                <ArrowUpRight className='h-4 w-4' aria-hidden />
              </Link>
            ) : null}
            <Link
              href={`/entrainement/recapitulatif?f=${item.recapParam}`}
              className='inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-ij-accent/40 bg-ij-surface px-5 py-3 text-sm font-bold text-ij-accent transition hover:bg-ij-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 motion-reduce:transition-none'
            >
              <BookOpen className='h-4 w-4' aria-hidden />
              <span className='sm:hidden'>Récapitulatif</span>
              <span className='hidden sm:inline'>Tableau récapitulatif</span>
            </Link>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
