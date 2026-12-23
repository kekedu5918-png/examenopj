'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';

import { QuizSyntheseTable } from '@/components/quiz/QuizSyntheseTable';
import { Button } from '@/components/ui/button';
import type { QuizAnswerResponse } from '@/features/entrainement/types';
import { cn } from '@/utils/cn';

export interface QuizCardProps {
  question: string;
  options: string[];
  questionNumber: number;
  totalQuestions: number;
  /**
   * Correction serveur : la bonne réponse et l'explication ne sont
   * connues du client qu'après l'envoi du choix.
   */
  onSubmit: (selectedIndex: number) => Promise<QuizAnswerResponse>;
  onAnswer: (isCorrect: boolean, selectedIndex: number) => void;
}

export function QuizCard({
  question,
  options,
  questionNumber,
  totalQuestions,
  onSubmit,
  onAnswer,
}: QuizCardProps) {
  const reduceMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<QuizAnswerResponse | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const answered = feedback !== null;
  const correctIndex = feedback?.correctIndex ?? -1;
  const explanation = feedback?.explanation ?? '';
  const article = feedback?.article ?? undefined;

  const isCorrectChoice = answered && feedback.isCorrect;
  const progressPct =
    totalQuestions > 0 ? Math.min(100, (questionNumber / totalQuestions) * 100) : 0;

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
    onAnswer(feedback.isCorrect, selectedIndex);
  }

  const springPop = reduceMotion ? { scale: 1 } : { scale: [1, 1.05, 1] };

  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-medium text-[#5f5f64]">
          <span className="tabular-nums">
            {questionNumber}/{totalQuestions}
          </span>
        </div>
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-[#f1f1ee] ring-1 ring-[#e6e6e1]"
          role="progressbar"
          aria-valuenow={Math.round(progressPct)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Question ${questionNumber} sur ${totalQuestions}`}
        >
          <motion.div
            className="h-full rounded-full bg-[#1b4d3e]"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 120, damping: 22, mass: 0.8 }
            }
          />
        </div>
      </div>

      <div>
        <p className="[font-family:Georgia,serif] text-[22px] font-normal leading-[1.3] text-[#111113] md:text-[28px]">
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
                'border-[#e6e6e1] bg-white text-[#111113] shadow-ij-card',
                'hover:border-[#6b6b70]',
                !answered && 'cursor-pointer',
                answered && !isSelected && !isCorrectOption && 'opacity-50',
                showAsCorrect &&
                  'border-[#1a7f4b] bg-white',
                showAsWrong &&
                  'border-[#c0392b] bg-white',
              )}
              animate={showCorrectSpring && !reduceMotion ? springPop : { scale: 1 }}
              transition={
                showCorrectSpring && !reduceMotion
                  ? { type: 'spring', stiffness: 520, damping: 24 }
                  : { duration: reduceMotion ? 0 : 0.2 }
              }
            >
              <span aria-hidden className={cn('grid h-[30px] w-[30px] shrink-0 place-items-center rounded-[9px] bg-[#f1f1ee] text-[13px] font-bold text-[#111113]', showAsCorrect && 'bg-[#1a7f4b] text-white', showAsWrong && 'bg-[#c0392b] text-white')}>{String.fromCharCode(65 + index)}</span>
              {showAsCorrect ? (
                <CheckCircle
                  className="h-5 w-5 shrink-0 text-[#1a7f4b] "
                  aria-hidden
                />
              ) : null}
              {showAsWrong ? (
                <XCircle className="h-5 w-5 shrink-0 text-[#c0392b] " aria-hidden />
              ) : null}
              <span className="min-w-0 flex-1">{label}</span>
            </motion.button>
          );
        })}
      </div>

      {submitError ? (
        <p role="alert" className="text-sm font-medium text-[#c0392b]">{submitError}</p>
      ) : null}
      {submitting ? (
        <p role="status" className="text-sm text-[#5f5f64]">Correction en cours…</p>
      ) : null}

      <AnimatePresence mode="wait">
        {answered && selectedIndex !== null ? (
          <motion.div
            key="feedback"
            initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 380, damping: 32 }
            }
            className={cn(
              'overflow-hidden rounded-xl border shadow-sm',
              isCorrectChoice
                ? 'border-[#e6e6e1] bg-white '
                : 'border-[#e6e6e1] bg-white ',
            )}
          >
            <div
              className={cn(
                'px-4 py-3 text-sm font-semibold',
                isCorrectChoice
                  ? '[font-family:Georgia,serif] bg-white text-[#1a7f4b] '
                  : '[font-family:Georgia,serif] bg-white text-[#c0392b] ',
              )}
            >
              {isCorrectChoice ? 'Bonne réponse.' : 'Pas tout à fait — la bonne réponse est ci-dessus.'}
            </div>
            <div className="space-y-3 border-t border-[#e6e6e1] bg-white p-4 ">
              <p className="text-sm leading-relaxed text-[#111113]">{explanation}</p>
              {article ? (
                <span className="inline-flex rounded-md bg-[#e8efe9] px-2.5 py-1 text-xs font-semibold text-[#1b4d3e]">
                  {article}
                </span>
              ) : null}
              {feedback?.synthese ? <QuizSyntheseTable synthese={feedback.synthese} /> : null}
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
