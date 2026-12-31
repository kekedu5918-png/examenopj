'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';

import {
  FLUIDITE_EASE,
  fluiditeFeedbackEnter,
  fluiditeFeedbackTransition,
} from '@/components/entrainement/fluidite-motion';
import { QuizSyntheseTable } from '@/components/quiz/QuizSyntheseTable';
import { RevoirLaFicheLink } from '@/components/quiz/RevoirLaFicheLink';
import { Button } from '@/components/ui/button';
import type { QuizAnswerResponse } from '@/features/entrainement/types';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import { cn } from '@/utils/cn';

export interface QuizCardProps {
  question: string;
  options: string[];
  /**
   * Correction serveur : la bonne réponse et l'explication ne sont
   * connues du client qu'après l'envoi du choix.
   */
  onSubmit: (selectedIndex: number) => Promise<QuizAnswerResponse>;
  /**
   * Le 3e argument transmet les champs lien du feedback (fiche +
   * ancre, révélés après réponse) : le bilan de fin de session s'en
   * sert pour rendre chaque erreur actionnable (lot correctif
   * immédiat 2026-12-31, audit point 3).
   */
  onAnswer: (
    isCorrect: boolean,
    selectedIndex: number,
    review: Pick<QuizAnswerResponse, 'fondamentalSlug' | 'ficheSection'>,
  ) => void;
}

export function QuizCard({
  question,
  options,
  onSubmit,
  onAnswer,
}: QuizCardProps) {
  const reduceMotion = usePrefersReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<QuizAnswerResponse | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const answered = feedback !== null;
  const feedbackRef = useRef<HTMLDivElement | null>(null);

  // Le feedback naît sous la ligne de flottaison (audit général
  // 2026-12-30) : dès qu'il s'affiche — et seulement à ce moment-là,
  // jamais avant la réponse — on l'amène doucement dans le champ
  // visuel, sans déplacer l'écran plus que nécessaire.
  useEffect(() => {
    if (!feedback) return;
    const node = feedbackRef.current;
    if (!node) return;
    const raf = requestAnimationFrame(() => {
      node.scrollIntoView?.({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'nearest',
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [feedback, reduceMotion]);
  const correctIndex = feedback?.correctIndex ?? -1;
  const explanation = feedback?.explanation ?? '';
  const article = feedback?.article ?? undefined;

  const isCorrectChoice = answered && feedback.isCorrect;

  async function handleOptionClick(index: number) {
    if (answered || submitting) return;
    setSelectedIndex(index);
    setSubmitting(true);
    setSubmitError(null);
    try {
      setFeedback(await onSubmit(index));
    } catch {
      setSelectedIndex(null);
      setSubmitError('Correction impossible pour le moment — réessaie ton choix.');
    } finally {
      setSubmitting(false);
    }
  }

  function handleContinue() {
    if (selectedIndex === null || !feedback) return;
    onAnswer(feedback.isCorrect, selectedIndex, {
      fondamentalSlug: feedback.fondamentalSlug,
      ficheSection: feedback.ficheSection,
    });
  }

  const popKeyframes = reduceMotion ? { scale: 1 } : { scale: [1, 1.05, 1] };

  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      {/*
        Pas de barre ni de compteur ici : la progression de session
        s'affiche une seule fois, dans l'en-tête `SessionProgress`
        (barre unique — Lot 2, zéro punition / source unique).
      */}
      <div>
        <p className="[font-family:Georgia,serif] text-[22px] font-normal leading-[1.3] text-ij-text md:text-[28px]">
          {question}
        </p>
      </div>

      <div
        className={cn('flex flex-col gap-3', answered && 'pointer-events-none')}
        role="group"
        aria-label="Choix de réponse"
      >
        {options.map((label, index) => {
          const isSelected = answered && selectedIndex === index;
          const isCorrectOption = index === correctIndex;
          const showAsCorrect = answered && isCorrectOption;
          const showAsWrong = answered && isSelected && !isCorrectOption;
          const showCorrectSpring = answered && isCorrectOption && isSelected && isCorrectChoice;

          return (
            <motion.button
              key={index}
              type="button"
              onClick={() => handleOptionClick(index)}
              disabled={answered || submitting}
              className={cn(
                'relative flex min-h-[52px] w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-colors md:text-base',
                'border-ij-border bg-ij-surface text-ij-text shadow-ij-card',
                'hover:border-ij-text-muted',
                !answered && 'cursor-pointer',
                answered && !isSelected && !isCorrectOption && 'opacity-50',
                showAsCorrect &&
                  'border-ij-success bg-ij-surface',
                showAsWrong &&
                  'border-ij-danger bg-ij-surface',
              )}
              animate={showCorrectSpring && !reduceMotion ? popKeyframes : { scale: 1 }}
              transition={
                showCorrectSpring && !reduceMotion
                  ? { duration: 0.35, ease: [...FLUIDITE_EASE] }
                  : { duration: reduceMotion ? 0 : 0.2 }
              }
            >
              <span aria-hidden className={cn('grid h-[30px] w-[30px] shrink-0 place-items-center rounded-[9px] bg-ij-surface-3 text-[13px] font-bold text-ij-text', showAsCorrect && 'bg-ij-success text-ij-bg', showAsWrong && 'bg-ij-danger text-ij-bg')}>{String.fromCharCode(65 + index)}</span>
              {showAsCorrect ? (
                <CheckCircle
                  className="h-5 w-5 shrink-0 text-ij-success "
                  aria-hidden
                />
              ) : null}
              {showAsWrong ? (
                <XCircle className="h-5 w-5 shrink-0 text-ij-danger " aria-hidden />
              ) : null}
              <span className="min-w-0 flex-1">{label}</span>
            </motion.button>
          );
        })}
      </div>

      {submitError ? (
        <p role="alert" className="text-sm font-medium text-ij-danger">{submitError}</p>
      ) : null}
      {submitting ? (
        <p role="status" className="text-sm text-ij-text-subtle">Correction en cours…</p>
      ) : null}

      {/*
        Feedback de réponse : glissement + fondu ~420 ms (translateY +
        opacity, easing fluidité unique). Aucun mode="wait" : le feedback
        est monté dès que la correction arrive et son bouton « Continuer »
        est cliquable immédiatement, l'animation ne retient pas l'état.
      */}
      <AnimatePresence>
        {answered && selectedIndex !== null ? (
          <motion.div
            key="feedback"
            ref={feedbackRef}
            data-testid="quiz-feedback"
            data-reduced-motion={reduceMotion ? 'true' : 'false'}
            initial={fluiditeFeedbackEnter(!!reduceMotion)}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
            transition={fluiditeFeedbackTransition(!!reduceMotion)}
            className={cn(
              'overflow-hidden rounded-xl border shadow-sm',
              isCorrectChoice
                ? 'border-ij-border bg-ij-surface '
                : 'border-ij-border bg-ij-surface ',
            )}
          >
            <div
              className={cn(
                'px-4 py-3 text-sm font-semibold',
                isCorrectChoice
                  ? '[font-family:Georgia,serif] bg-ij-surface text-ij-success '
                  : '[font-family:Georgia,serif] bg-ij-surface text-ij-danger ',
              )}
            >
              {isCorrectChoice ? 'Bonne réponse.' : 'Pas tout à fait — la bonne réponse est ci-dessus.'}
            </div>
            <div className="space-y-3 border-t border-ij-border bg-ij-surface p-4 ">
              <p className="text-sm leading-relaxed text-ij-text">{explanation}</p>
              {article ? (
                <span className="inline-flex rounded-md bg-ij-accent-soft px-2.5 py-1 text-xs font-semibold text-ij-accent">
                  {article}
                </span>
              ) : null}
              {feedback?.synthese ? <QuizSyntheseTable synthese={feedback.synthese} /> : null}
              {feedback ? (
                <RevoirLaFicheLink
                  fondamentalSlug={feedback.fondamentalSlug}
                  ficheSection={feedback.ficheSection}
                />
              ) : null}
              <Button type="button" className="min-h-[52px] w-full" onClick={handleContinue}>
                Continuer →
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
