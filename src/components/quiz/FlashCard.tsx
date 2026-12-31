'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import { cn } from '@/utils/cn';

export interface FlashCardProps {
  term: string;
  definition: string;
  example?: string;
  article?: string;
  category?: string;
  cardNumber: number;
  totalCards: number;
  onKnew: () => void;
  onDidntKnow: () => void;
}

export function FlashCard({
  term,
  definition,
  example,
  article,
  category,
  cardNumber,
  totalCards,
  onKnew,
  onDidntKnow,
}: FlashCardProps) {
  const reduceMotion = useReducedMotion();
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setIsFlipped(false);
  }, [cardNumber, term]);

  function handleKnew() {
    onKnew();
    setIsFlipped(false);
  }

  function handleDidntKnow() {
    onDidntKnow();
    setIsFlipped(false);
  }

  const cardSurface =
    'flex min-h-[280px] w-full cursor-pointer flex-col rounded-2xl border border-ij-border bg-ij-surface-3 p-6 shadow-sm ';

  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <p className="text-center text-xs font-medium text-ij-text-subtle">
        <span className="tabular-nums">
          {cardNumber}/{totalCards}
        </span>{' '}
        cartes
      </p>

      {reduceMotion ? (
        <div className="relative">
          <AnimatePresence mode="wait" initial={false}>
            {!isFlipped ? (
              <motion.button
                key="front"
                type="button"
                className={cn(cardSurface, 'items-center justify-between text-center')}
                onClick={() => setIsFlipped(true)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex w-full flex-col items-center gap-4">
                  {category ? (
                    <span className="rounded-full border border-ij-accent/35 bg-ij-accent/[0.12] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ij-accent">
                      {category}
                    </span>
                  ) : null}
                  <p className="text-2xl font-bold leading-tight text-ij-text">{term}</p>
                </div>
                <p className="text-xs text-ij-text-subtle opacity-50">Appuyer pour révéler</p>
              </motion.button>
            ) : (
              <motion.div
                key="back"
                role="presentation"
                className={cn(cardSurface, 'cursor-default gap-4')}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-base leading-relaxed text-ij-text">{definition}</p>
                {example ? (
                  <p className="text-sm italic leading-relaxed text-ij-text opacity-80">{example}</p>
                ) : null}
                {article ? (
                  <span className="inline-flex w-fit rounded-md border border-ij-border bg-ij-bg px-2.5 py-1 text-xs font-medium text-ij-text-subtle">
                    {article}
                  </span>
                ) : null}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <div className="relative [perspective:1200px]" style={{ perspective: '1200px' }}>
          <motion.div
            className="relative h-[min(320px,70vh)] w-full"
            style={{ transformStyle: 'preserve-3d' }}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          >
            <button
              type="button"
              className="absolute inset-0 flex h-full w-full flex-col items-center justify-between rounded-2xl border border-ij-border bg-ij-surface-3 p-6 text-center shadow-sm [backface-visibility:hidden] "
              style={{ transform: 'rotateY(0deg)', WebkitBackfaceVisibility: 'hidden', backfaceVisibility: 'hidden' }}
              onClick={() => setIsFlipped(true)}
              disabled={isFlipped}
              aria-label="Voir la définition"
            >
              <div className="flex w-full flex-col items-center gap-4">
                {category ? (
                  <span className="rounded-full border border-ij-accent/35 bg-ij-accent/[0.12] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ij-accent">
                    {category}
                  </span>
                ) : null}
                <p className="text-2xl font-bold leading-tight text-ij-text">{term}</p>
              </div>
              <p className="text-xs text-ij-text-subtle opacity-50">Appuyer pour révéler</p>
            </button>

            <div
              className="absolute inset-0 flex h-full w-full cursor-default flex-col gap-4 overflow-y-auto rounded-2xl border border-ij-border bg-ij-surface-3 p-6 shadow-sm [backface-visibility:hidden] "
              style={{
                transform: 'rotateY(180deg)',
                WebkitBackfaceVisibility: 'hidden',
                backfaceVisibility: 'hidden',
              }}
            >
              <p className="text-base leading-relaxed text-ij-text">{definition}</p>
              {example ? (
                <p className="text-sm italic leading-relaxed text-ij-text opacity-80">{example}</p>
              ) : null}
              {article ? (
                <span className="inline-flex w-fit rounded-md border border-ij-border bg-ij-bg px-2.5 py-1 text-xs font-medium text-ij-text-subtle">
                  {article}
                </span>
              ) : null}
            </div>
          </motion.div>
        </div>
      )}

      <AnimatePresence>
        {isFlipped ? (
          <motion.div
            key="actions"
            initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={
              reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 30 }
            }
            className="flex flex-col gap-3 sm:flex-row"
          >
            <button
              type="button"
              className="flex-1 rounded-xl border border-ij-accent/40 bg-ij-surface py-3 text-sm font-semibold text-ij-accent transition hover:bg-ij-surface "
              onClick={handleKnew}
            >
              ✓ Je savais
            </button>
            <button
              type="button"
              className="flex-1 rounded-xl border border-ij-danger/40 bg-ij-surface py-3 text-sm font-semibold text-ij-danger transition hover:bg-ij-surface "
              onClick={handleDidntKnow}
            >
              ✗ À revoir
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
