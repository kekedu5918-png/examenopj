'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Check, Flame } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/utils/cn';

export interface SessionProgressProps {
  current: number;
  total: number;
  /** Bonnes réponses depuis le début de la session (score de session, en réponses — pas une monnaie). */
  correctCount: number;
  streak: number;
  answerStreak?: number;
  onQuit: () => void;
}

/**
 * En-tête de session de quiz — zéro punition (Lot 2 du plan Duolingo/Apple).
 *
 * Une seule barre de progression (celle-ci), le score de session en bonnes
 * réponses et la série. Aucune vie, aucun cœur, aucun compteur de points
 * local : l'XP réel est calculé et crédité côté serveur (règles
 * `XP_RULES.quizSession` via `recordQuizHabit`) et se lit au dashboard et
 * sur la page progression — jamais en double ici.
 */
export function SessionProgress({
  current,
  total,
  correctCount,
  streak,
  answerStreak = 0,
  onQuit,
}: SessionProgressProps) {
  const reduceMotion = useReducedMotion();
  const [quitOpen, setQuitOpen] = useState(false);

  const progressPct = total > 0 ? Math.min(100, (current / total) * 100) : 0;

  const easeOut = [0.22, 1, 0.36, 1] as const;
  const headerTransition = reduceMotion ? { duration: 0 } : { duration: 0.3, ease: easeOut };
  const barTransition = reduceMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 120, damping: 22, mass: 0.85 };

  function handleQuitConfirm() {
    setQuitOpen(false);
    onQuit();
  }

  return (
    <>
      <motion.header
        role="banner"
        initial={reduceMotion ? false : { y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={headerTransition}
        className={cn(
          'sticky top-0 z-50 flex h-12 w-full shrink-0 items-center gap-2 border-b px-2 md:gap-3 md:px-4',
          'border-ij-border bg-[color-mix(in_srgb,#f7f7f5_88%,transparent)] backdrop-blur-md',
          'supports-[backdrop-filter]:bg-[color-mix(in_srgb,#f7f7f5_78%,transparent)]',
          ' ',
          '',
        )}
      >
        <button
          type="button"
          onClick={() => setQuitOpen(true)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-ij-text-subtle transition hover:bg-ij-surface-3 hover:text-ij-text focus-visible:outline focus-visible:ring-2 focus-visible:ring-ij-accent"
          aria-label="Quitter la session"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden />
        </button>

        <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 px-1">
          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-ij-surface-3 ring-1 ring-ij-border "
            role="progressbar"
            aria-valuenow={Math.round(progressPct)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progression ${current} sur ${total}`}
          >
            <motion.div
              className="h-full w-full origin-left rounded-full bg-ij-accent"
              initial={false}
              animate={{ scaleX: progressPct / 100 }}
              transition={barTransition}
            />
          </div>
          <p className="text-center text-[10px] font-medium tabular-nums text-ij-text-subtle md:text-xs">
            {current}/{total}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          <span
            className="inline-flex items-center gap-0.5 text-[11px] font-semibold tabular-nums text-ij-accent md:text-xs"
            role="img"
            aria-label={`${correctCount} bonne${correctCount > 1 ? 's' : ''} réponse${correctCount > 1 ? 's' : ''} dans cette session`}
          >
            <Check className="h-3.5 w-3.5" aria-hidden />
            {correctCount}
          </span>
          {answerStreak >= 5 ? (
            <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold tabular-nums text-ij-success md:text-xs" role="img" aria-label={`${answerStreak} bonnes réponses d'affilée`}>
              <Flame className="h-3.5 w-3.5" aria-hidden />{answerStreak} d’affilée
            </span>
          ) : null}

          {streak > 0 ? (
            <span
              className="text-[11px] font-semibold tabular-nums text-ij-accent md:text-xs"
              role='img' aria-label={`Série : ${streak}`}
            >
              <Flame className="inline h-3.5 w-3.5" aria-hidden />{streak}
            </span>
          ) : null}
        </div>
      </motion.header>

      <Dialog open={quitOpen} onOpenChange={setQuitOpen}>
        <DialogContent className="border-ij-border bg-ij-surface text-ij-text sm:max-w-md [&>button]:hidden">
          <DialogHeader>
            <DialogTitle>Quitter la session ?</DialogTitle>
            <DialogDescription className="text-ij-text-subtle">
              Ta progression de cette session sera perdue.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" className="border-ij-danger/50 text-ij-danger hover:bg-ij-surface " onClick={handleQuitConfirm}>
              Quitter
            </Button>
            <Button type="button" onClick={() => setQuitOpen(false)}>
              Continuer →
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
