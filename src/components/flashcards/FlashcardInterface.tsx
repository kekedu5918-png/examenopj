'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, RotateCw, Shuffle, X } from 'lucide-react';

import {
  FLUIDITE_EASE,
  fluiditeSlideEnter,
  fluiditeSlideExit,
  fluiditeSlideTransition,
} from '@/components/entrainement/fluidite-motion';
import { revealFlashcardVerso } from '@/features/entrainement/client';
import type { FlashcardVersoResponse } from '@/features/entrainement/types';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import { cn } from '@/utils/cn';
import { splitRecapElements } from '@/utils/recap-bullets';

import { FlashcardRichText } from './flashcard-rich-text';
import type { FlashcardFacet, PreparedFlashcard } from './types';

const VERSO_TEXT = 'text-[15px] leading-snug tracking-normal text-ij-text sm:text-base sm:leading-relaxed';

const flipTransition = { type: 'spring' as const, stiffness: 280, damping: 28 };

const facetLabel: Record<FlashcardFacet, string> = {
  materiel: 'Élément matériel',
  moral: 'Élément moral',
  materielMoral: 'Éléments matériel et moral',
  legal: 'Définition et cadre légal',
};

const facetBadge: Record<FlashcardFacet, { text: string; className: string }> = {
  materiel: {
    text: 'ÉLÉMENT MATÉRIEL',
    className: 'bg-ij-surface text-ij-danger border-ij-danger/35',
  },
  moral: {
    text: 'ÉLÉMENT MORAL',
    className: 'bg-ij-surface text-ij-warning border-ij-warning/35',
  },
  materielMoral: {
    text: 'MATÉRIEL + MORAL',
    className: 'bg-ij-accent-soft text-ij-accent border-ij-accent/35',
  },
  legal: {
    text: 'DÉFINITION + CADRE LÉGAL',
    className: 'bg-ij-accent-soft text-ij-accent border-ij-accent/35',
  },
};

const facetFrontChallenge: Record<FlashcardFacet, string> = {
  materiel: "Tu te souviens de l'élément matériel ?",
  moral: "Tu te souviens de l'élément moral ?",
  materielMoral: "Tu te souviens des éléments matériel et moral ?",
  legal: "Tu te souviens de la définition et du cadre légal ?",
};

type FlashcardInterfaceProps = {
  prepared: PreparedFlashcard;
  /** Jeton signé du deck distribué par le serveur. */
  sessionToken: string;
  index: number;
  total: number;
  direction: number;
  themeLabel: string;
  themeNum: number;
  counts: { know: number; review: number; dontKnow: number };
  onAnswer: (kind: 'know' | 'review' | 'dontKnow') => void;
  onPrevious: () => void;
  onNext: () => void;
  onRandom: () => void;
};

function VersoContent({ verso }: { verso: FlashcardVersoResponse | null }) {
  if (!verso) return <p className={`${VERSO_TEXT} text-ij-text-subtle`}>—</p>;
  if (verso.richText?.trim()) {
    return (
      <FlashcardRichText
        text={verso.richText}
        className={`${VERSO_TEXT} [&_p]:mb-2 [&_p]:text-ij-text [&_strong]:text-ij-text`}
      />
    );
  }
  const lines =
    verso.facet === 'moral'
      ? verso.lines.flatMap((line) => splitRecapElements(line.trim()))
      : verso.lines;
  if (lines.length === 0) return <p className={`${VERSO_TEXT} text-ij-text-subtle`}>—</p>;
  if (verso.facet === 'moral' && lines.length <= 1) {
    return <FlashcardRichText text={lines[0]!} className={`${VERSO_TEXT} [&_p]:text-ij-text`} />;
  }
  return (
    <ul className='list-none space-y-3'>
      {lines.map((line, i) => (
        <li key={i} className='flex gap-3 border-b border-ij-border pb-3 last:border-b-0 last:pb-0'>
          <span className='mt-0.5 shrink-0 text-lg leading-none text-ij-accent' aria-hidden>•</span>
          <div className={`min-w-0 flex-1 break-words ${VERSO_TEXT}`}>
            <FlashcardRichText text={line} inline />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function FlashcardInterface({
  prepared,
  sessionToken,
  index,
  total,
  direction,
  themeLabel,
  themeNum: _themeNum,
  counts,
  onAnswer,
  onPrevious,
  onNext,
  onRandom,
}: FlashcardInterfaceProps) {
  const shouldReduce = usePrefersReducedMotion();
  const { card } = prepared;
  const facet = card.facet;
  const [flipped, setFlipped] = useState(false);
  const [verso, setVerso] = useState<FlashcardVersoResponse | null>(null);
  const [revealing, setRevealing] = useState(false);
  const [revealError, setRevealError] = useState<string | null>(null);
  // Le verso n'est demandé au serveur qu'au retournement de la carte.
  const toggleFlip = useCallback(async () => {
    if (flipped) {
      setFlipped(false);
      return;
    }
    if (verso) {
      setFlipped(true);
      return;
    }
    if (revealing) return;
    setRevealing(true);
    setRevealError(null);
    try {
      setVerso(await revealFlashcardVerso({ sessionToken, cardId: card.id }));
      setFlipped(true);
    } catch {
      setRevealError('Verso indisponible pour le moment — réessayez de retourner la carte.');
    } finally {
      setRevealing(false);
    }
  }, [flipped, verso, revealing, sessionToken, card.id]);

  /* Keyboard shortcuts */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleFlip(); }
      if (e.key === 'ArrowLeft') onPrevious();
      if (e.key === 'ArrowRight') onNext();
      if (flipped) {
        if (e.key === '1') onAnswer('dontKnow');
        if (e.key === '2') onAnswer('review');
        if (e.key === '3') onAnswer('know');
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [toggleFlip, onAnswer, onPrevious, onNext, flipped]);

  const isProcedure = card.domaine === 'Procédure pénale';
  const b = isProcedure
    ? { text: 'PROCÉDURE', className: 'bg-ij-accent-soft text-ij-accent border-ij-accent/35' }
    : facetBadge[facet];
  const progressPct = total > 0 ? ((counts.know + counts.review + counts.dontKnow) / total) * 100 : 0;

  return (
    <motion.div
      data-fluidite-direction={direction < 0 ? -1 : 1}
      data-reduced-motion={shouldReduce ? 'true' : 'false'}
      initial={fluiditeSlideEnter(direction, !!shouldReduce)}
      animate={{ opacity: 1, x: 0 }}
      exit={fluiditeSlideExit(direction, !!shouldReduce)}
      transition={fluiditeSlideTransition(!!shouldReduce)}
      className='mx-auto w-full max-w-lg'
    >
      {/* En-tête avec progression et compteurs */}
      <div className='mb-4'>
        {/* Progress bar */}
        <div className='mb-3 flex items-center gap-3'>
          <div className='h-1.5 flex-1 overflow-hidden rounded-full bg-ij-surface'>
            <motion.div
              className='h-full w-full origin-left rounded-full bg-ij-accent'
              initial={false}
              animate={{ scaleX: progressPct / 100 }}
              transition={{ duration: shouldReduce ? 0 : 0.4, ease: [...FLUIDITE_EASE] }}
            />
          </div>
          <span className='text-xs font-medium text-ij-text-subtle'>{index + 1}/{total}</span>
        </div>

        {/* Compteurs */}
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <span className='rounded-full bg-ij-surface px-2.5 py-1 text-xs text-ij-text-subtle'>{themeLabel}</span>
            {prepared.due ? (
              <span className='rounded-full border border-ij-accent/35 bg-ij-accent-soft px-2.5 py-1 text-xs font-bold text-ij-accent'>
                À revoir aujourd’hui
              </span>
            ) : null}
          </div>
          <div className='flex gap-2 text-xs font-semibold'>
            <span className='flex items-center gap-1 rounded-full border border-ij-accent/20 bg-ij-surface px-2.5 py-1 text-ij-accent'>
              <Check className='size-3' strokeWidth={2.5} aria-hidden />
              {counts.know}
            </span>
            <span className='flex items-center gap-1 rounded-full border border-ij-warning/20 bg-ij-surface px-2.5 py-1 text-ij-warning'>
              ~ {counts.review}
            </span>
            <span className='flex items-center gap-1 rounded-full border border-ij-danger/20 bg-ij-surface px-2.5 py-1 text-ij-danger'>
              <X className='size-3' strokeWidth={2.5} aria-hidden />
              {counts.dontKnow}
            </span>
          </div>
        </div>
      </div>

      {/* Carte 3D flip */}
      <div className='mx-auto w-full' style={{ perspective: '1200px' }}>
        <motion.div
          role='button'
          tabIndex={0}
          aria-label={flipped ? 'Cliquer pour voir le recto' : 'Cliquer pour révéler la réponse'}
          onClick={toggleFlip}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleFlip(); } }}
          className='relative min-h-[360px] w-full cursor-pointer touch-manipulation rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:min-h-[400px]'
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={shouldReduce ? { duration: 0 } : flipTransition}
        >
          {/* RECTO */}
          <div
            className='absolute inset-0 flex min-h-[360px] flex-col overflow-hidden rounded-3xl sm:min-h-[400px]'
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(0deg)' }}
          >
            {/* Fond blanc H */}
            <div className='absolute inset-0 bg-ij-surface' />
            {/* Top highlight */}
            <div className='absolute left-0 right-0 top-0 h-px bg-ij-accent-soft' />
            {/* Border */}
            <div className='absolute inset-0 rounded-3xl ring-1 ring-ij-border' />

            <div className='relative z-10 flex h-full flex-col p-6'>
              <div className='flex items-start justify-between gap-2'>
                <span className='rounded-full bg-ij-surface px-2.5 py-0.5 text-xs font-semibold text-ij-text'>{themeLabel}</span>
                <span className={cn('rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wider', b.className)}>
                  {b.text}
                </span>
              </div>

              <div className='flex flex-1 flex-col items-center justify-center gap-5 px-2 py-4'>
                <h3 className='[font-family:Georgia,serif] text-center text-[26px] font-bold leading-tight tracking-tight text-ij-text'>{card.nom}</h3>

                {card.legal?.trim() ? (
                  <div className='w-full max-w-sm rounded-2xl border border-ij-border bg-ij-surface px-4 py-3 text-center'>
                    <p className='text-[10px] font-bold uppercase tracking-widest text-ij-text-subtle'>Cadre légal</p>
                    <div className='mt-2 max-h-32 overflow-y-auto text-xs leading-relaxed text-ij-text [-webkit-overflow-scrolling:touch]'>
                      <FlashcardRichText text={card.legal.trim()} className='[&_em]:text-ij-text [&_p]:text-ij-text' />
                    </div>
                  </div>
                ) : null}

                <p className='max-w-xs text-center text-sm font-medium text-ij-text-subtle'>
                  {isProcedure ? 'Formulez la réponse de tête, puis retournez la carte.' : `${facetFrontChallenge[facet]} Formulez-la de tête avant de retourner.`}
                </p>
              </div>

              <div className='flex items-center justify-center gap-2 text-xs text-ij-text-subtle'>
                <motion.span
                  animate={shouldReduce ? {} : { opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <RotateCw className='h-3.5 w-3.5' aria-hidden />
                </motion.span>
                <span>
                  {revealing
                    ? 'Chargement du verso…'
                    : revealError
                      ? revealError
                      : <>Après avoir formulé : appuyer ou <kbd className='rounded border border-ij-border bg-ij-surface px-1 font-mono text-[10px]'>Espace</kbd> pour retourner</>}
                </span>
              </div>
            </div>
          </div>

          {/* VERSO */}
          <div
            className='absolute inset-0 flex min-h-[360px] flex-col overflow-hidden rounded-3xl sm:min-h-[400px]'
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div className='absolute inset-0 bg-ij-surface' />
            <div className='absolute left-0 right-0 top-0 h-[2px] bg-ij-accent-soft' />
            <div className='absolute inset-0 rounded-3xl ring-1 ring-ij-border' />

            <div className='relative z-10 flex h-full flex-col p-6'>
              <div className='mb-4 flex justify-center'>
                <span className={cn('rounded-full border px-3 py-1 text-xs font-bold tracking-wide', b.className)}>
                  {b.text}
                </span>
              </div>

              <div className='min-h-0 flex-1 overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch]'>
                <VersoContent verso={verso} />
              </div>

              {verso?.versoFooter?.trim() ? (
                <div className='mt-3 shrink-0 border-t border-ij-border pt-3 text-center text-xs leading-snug text-ij-text-subtle'>
                  <FlashcardRichText text={verso.versoFooter.trim()} className='[&_p]:mb-1 [&_p]:last:mb-0' />
                </div>
              ) : null}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Boutons de réponse — visibles seulement au verso */}
      <motion.div
        className='mt-5'
        initial={false}
        animate={{ opacity: flipped ? 1 : 0, y: flipped ? 0 : 8, pointerEvents: flipped ? 'auto' : 'none' }}
        transition={{ duration: shouldReduce ? 0 : 0.25 }}
      >
        <p className='mb-3 text-center text-xs text-ij-text-subtle'>Comment ça s&apos;est passé ?</p>
        <div className='grid grid-cols-3 gap-2.5'>
          <button
            type='button'
            onClick={() => onAnswer('dontKnow')}
            className='group flex flex-col items-center gap-2 rounded-2xl border border-ij-danger/20 bg-ij-surface py-3.5 text-center transition hover:border-ij-danger/40 hover:bg-ij-surface motion-safe:active:scale-[0.98]'
          >
            <X className='h-5 w-5 text-ij-danger transition-transform' aria-hidden />
            <span className='text-xs font-semibold text-ij-danger'>Je ne sais pas</span>
            <kbd className='hidden rounded border border-ij-danger/20 px-1.5 font-mono text-[9px] text-ij-danger sm:block'>1</kbd>
          </button>
          <button
            type='button'
            onClick={() => onAnswer('review')}
            className='group flex flex-col items-center gap-2 rounded-2xl border border-ij-warning/20 bg-ij-surface py-3.5 text-center transition hover:border-ij-warning/40 hover:bg-ij-surface motion-safe:active:scale-[0.98]'
          >
            <RotateCw className='h-5 w-5 text-ij-warning transition-transform' aria-hidden />
            <span className='text-xs font-semibold text-ij-warning'>À revoir</span>
            <kbd className='hidden rounded border border-ij-warning/20 px-1.5 font-mono text-[9px] text-ij-warning sm:block'>2</kbd>
          </button>
          <button
            type='button'
            onClick={() => onAnswer('know')}
            className='group flex flex-col items-center gap-2 rounded-2xl border border-ij-success/20 bg-ij-surface py-3.5 text-center transition hover:border-ij-success/40 hover:bg-ij-surface motion-safe:active:scale-[0.98]'
          >
            <Check className='h-5 w-5 text-ij-success transition-transform' aria-hidden />
            <span className='text-xs font-semibold text-ij-success'>Je sais !</span>
            <kbd className='hidden rounded border border-ij-success/20 px-1.5 font-mono text-[9px] text-ij-success sm:block'>3</kbd>
          </button>
        </div>
      </motion.div>

      {/* Navigation */}
      <div className='mt-4 flex items-center justify-between gap-2'>
        <button
          type='button'
          onClick={onPrevious}
          className='inline-flex items-center gap-1.5 rounded-xl border border-ij-border bg-ij-surface px-3 py-2.5 text-xs text-ij-text-subtle transition hover:bg-ij-surface-3 hover:text-ij-text'
        >
          <ChevronLeft className='size-3.5' aria-hidden />
          Précédente
        </button>
        <button
          type='button'
          onClick={onRandom}
          className='inline-flex items-center gap-1.5 rounded-xl border border-ij-border bg-ij-surface px-3 py-2.5 text-xs text-ij-text-subtle transition hover:bg-ij-surface-3 hover:text-ij-text'
        >
          <Shuffle className='size-3.5' aria-hidden />
          Aléatoire
        </button>
        <button
          type='button'
          onClick={onNext}
          className='inline-flex items-center gap-1.5 rounded-xl border border-ij-border bg-ij-surface px-3 py-2.5 text-xs text-ij-text-subtle transition hover:bg-ij-surface-3 hover:text-ij-text'
        >
          Suivante
          <ChevronRight className='size-3.5' aria-hidden />
        </button>
      </div>
    </motion.div>
  );
}
