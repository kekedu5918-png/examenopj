'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Keyboard, X } from 'lucide-react';

import {
  FLUIDITE_EASE,
  fluiditeFeedbackEnter,
  fluiditeFeedbackTransition,
  fluiditeSlideEnter,
  fluiditeSlideExit,
  fluiditeSlideTransition,
} from '@/components/entrainement/fluidite-motion';
import { QuizSyntheseTable } from '@/components/quiz/QuizSyntheseTable';
import { RevoirLaFicheLink } from '@/components/quiz/RevoirLaFicheLink';
import { GlassCard } from '@/components/ui/GlassCard';
import { themeShortLabel } from '@/data/themes-public';
import { submitQuizAnswer } from '@/features/entrainement/client';
import type { QuizAnswerResponse, QuizDomaine, QuizQuestionDTO } from '@/features/entrainement/types';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import { cn } from '@/utils/cn';


const domainBadge: Record<QuizDomaine, string> = {
  DPS: 'bg-ij-surface text-ij-danger border-ij-danger/30',
  DPG: 'bg-ij-accent-soft text-ij-accent border-ij-accent/30',
  'Procédure pénale': 'bg-ij-accent-soft text-ij-accent border-ij-accent/30',
};

type Props = {
  questions: QuizQuestionDTO[];
  /** Jeton signé de la session distribuée par le serveur. */
  sessionToken: string;
  onComplete: (
    correct: number,
    total: number,
    mistakeIds: string[],
    mistakeReviews: Record<string, { fondamentalSlug: string; ficheSection: string | null }>,
  ) => void;
};

export function QuizInterfaceHardcore({ questions, sessionToken, onComplete }: Props) {
  const shouldReduce = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [input, setInput] = useState('');
  const [locked, setLocked] = useState(false);
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState<QuizAnswerResponse | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [mistakeIds, setMistakeIds] = useState<string[]>([]);
  const [mistakeReviews, setMistakeReviews] = useState<
    Record<string, { fondamentalSlug: string; ficheSection: string | null }>
  >({});
  const feedbackRef = useRef<HTMLDivElement | null>(null);
  const advanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const answeringRef = useRef(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const total = questions.length;
  const q = questions[index];
  const isLast = index >= total - 1;

  const clearAdvance = useCallback(() => {
    if (advanceRef.current) {
      clearTimeout(advanceRef.current);
      advanceRef.current = null;
    }
  }, []);

  useEffect(() => () => clearAdvance(), [clearAdvance]);

  useEffect(() => {
    if (!locked) {
      inputRef.current?.focus();
    }
  }, [locked, index]);

  // Feedback sous la ligne de flottaison (audit général 2026-12-30) :
  // dès la correction affichée — jamais avant la réponse — on l'amène
  // doucement dans le champ visuel, au plus près.
  useEffect(() => {
    if (!feedback) return;
    const node = feedbackRef.current;
    if (!node) return;
    const raf = requestAnimationFrame(() => {
      node.scrollIntoView?.({ behavior: shouldReduce ? 'auto' : 'smooth', block: 'nearest' });
    });
    return () => cancelAnimationFrame(raf);
  }, [feedback, shouldReduce]);

  const progressPct = total > 0 ? ((index + (locked ? 1 : 0)) / total) * 100 : 0;

  function advance(
    ok: boolean,
    nextMistakeIds: string[],
    nextMistakeReviews: Record<string, { fondamentalSlug: string; ficheSection: string | null }>,
  ) {
    setScore((prev) => {
      const newScore = prev + (ok ? 1 : 0);
      clearAdvance();
      advanceRef.current = setTimeout(() => {
        advanceRef.current = null;
        answeringRef.current = false;
        if (isLast) {
          onComplete(newScore, total, nextMistakeIds, nextMistakeReviews);
        } else {
          setIndex((i) => i + 1);
          setInput('');
          setLocked(false);
          setLastCorrect(null);
          setFeedback(null);
        }
      }, 2600);
      return newScore;
    });
  }

  async function handleSubmit() {
    if (locked || !q || answeringRef.current) return;
    const trimmed = input.trim();
    if (!trimmed) return;
    answeringRef.current = true;
    setLocked(true);
    setSubmitError(null);
    try {
      const result = await submitQuizAnswer({
        sessionToken,
        questionId: q.id,
        hardcoreText: trimmed,
      });
      setFeedback(result);
      setLastCorrect(result.isCorrect);
      const nextMistakeIds = result.isCorrect ? mistakeIds : [...mistakeIds, q.id];
      if (!result.isCorrect) setMistakeIds(nextMistakeIds);
      const nextMistakeReviews =
        !result.isCorrect && result.fondamentalSlug
          ? {
              ...mistakeReviews,
              [q.id]: {
                fondamentalSlug: result.fondamentalSlug,
                ficheSection: result.ficheSection,
              },
            }
          : mistakeReviews;
      if (!result.isCorrect && result.fondamentalSlug) setMistakeReviews(nextMistakeReviews);
      advance(result.isCorrect, nextMistakeIds, nextMistakeReviews);
    } catch {
      answeringRef.current = false;
      setLocked(false);
      setSubmitError('Correction impossible pour le moment — réessaie ta réponse.');
    }
  }

  if (!q || total === 0) {
    return (
      <GlassCard padding='p-8' className='mx-auto max-w-2xl text-center text-ij-text-subtle'>
        Aucune question pour cette sélection.
      </GlassCard>
    );
  }

  const expected = feedback?.expectedAnswer ?? '';

  return (
    <div className='mx-auto w-full max-w-2xl px-4 pb-16 pt-4'>
      <div className='mb-4 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-ij-warning/25 bg-ij-surface px-3 py-2 text-center text-xs text-ij-warning sm:text-sm'>
        <Keyboard className='h-4 w-4 shrink-0 text-ij-warning' aria-hidden />
        <span>
          <strong className='text-ij-warning'>Mode hardcore</strong> — pas de QCM : saisissez la réponse puis validez (Ctrl+Entrée ou bouton).
        </span>
      </div>

      <div className='mb-6 h-1 w-full overflow-hidden rounded-full bg-ij-surface'>
        <motion.div
          className='h-full w-full origin-left rounded-full bg-ij-accent'
          initial={false}
          animate={{ scaleX: progressPct / 100 }}
          transition={{ duration: 0.35, ease: [...FLUIDITE_EASE] }}
        />
      </div>

      <div className='mb-6 flex items-center justify-between text-sm'>
        <span className='text-ij-text-subtle'>
          Question <span className='font-semibold text-ij-text'>{index + 1}</span> / {total}
        </span>
        <span className='inline-flex items-center gap-1.5 text-ij-accent'>
          Score :
          <Check className='size-4' strokeWidth={2.5} aria-hidden />
          <span className='font-bold'>{score}</span>
        </span>
      </div>

      <AnimatePresence mode='wait'>
        <motion.div
          key={q.id}
          data-fluidite-direction={1}
          data-reduced-motion={shouldReduce ? 'true' : 'false'}
          initial={fluiditeSlideEnter(1, !!shouldReduce)}
          animate={{ opacity: 1, x: 0 }}
          exit={fluiditeSlideExit(1, !!shouldReduce)}
          transition={fluiditeSlideTransition(!!shouldReduce)}
        >
          <GlassCard padding='p-6 md:p-8'>
            <span
              className={cn(
                'inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold',
                domainBadge[q.domaine]
              )}
            >
              {themeShortLabel(q.theme)}
            </span>
            <h2 className='[font-family:Georgia,serif] mt-4 text-xl font-semibold leading-relaxed text-ij-text'>{q.question}</h2>

            <div className='mt-6'>
              <label htmlFor={`hardcore-input-${q.id}`} className='sr-only'>
                Ta réponse
              </label>
              <textarea
                ref={inputRef}
                id={`hardcore-input-${q.id}`}
                rows={3}
                value={input}
                disabled={locked}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                placeholder='Ta réponse…'
                className={cn(
                  'w-full resize-y rounded-xl border bg-ij-text/30 px-4 py-3 text-base text-ij-text placeholder:text-ij-text-muted',
                  'border-ij-border focus:border-ij-warning/40 focus:outline-none focus:ring-2 focus:ring-ij-warning/25',
                  locked && 'cursor-not-allowed opacity-70'
                )}
                autoComplete='off'
                spellCheck={false}
              />
              <div className='mt-3 flex flex-wrap items-center gap-3'>
                <motion.button
                  type='button'
                  disabled={locked || !input.trim()}
                  onClick={handleSubmit}
                  whileTap={{ scale: 0.96 }}
                  whileHover={shouldReduce ? {} : { scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className={cn(
                    'rounded-xl px-5 py-2.5 text-sm font-semibold transition-opacity',
                    'bg-ij-accent text-ij-bg enabled:hover:opacity-95 disabled:cursor-not-allowed disabled:bg-ij-disabled-bg disabled:text-ij-disabled-text'
                  )}
                >
                  Valider
                </motion.button>
                <span className='text-xs text-ij-text-subtle'>Astuce : Ctrl+Entrée pour valider rapidement.</span>
                {submitError ? (
                  <span role='alert' className='text-xs font-medium text-ij-danger'>{submitError}</span>
                ) : null}
              </div>
            </div>

            {locked && lastCorrect !== null ? (
              <motion.div
                ref={feedbackRef}
                initial={fluiditeFeedbackEnter(!!shouldReduce)}
                animate={{ opacity: 1, y: 0 }}
                transition={fluiditeFeedbackTransition(!!shouldReduce)}
                className={cn(
                  'mt-6 rounded-xl border p-4',
                  lastCorrect
                    ? 'border-ij-accent/35 bg-ij-surface'
                    : 'border-ij-danger/35 bg-ij-surface'
                )}
                role='status'
                aria-live='polite'
              >
                <div className='flex items-start gap-2'>
                  {lastCorrect ? (
                    <Check className='mt-0.5 h-5 w-5 shrink-0 text-ij-accent' strokeWidth={2.5} />
                  ) : (
                    <X className='mt-0.5 h-5 w-5 shrink-0 text-ij-danger' strokeWidth={2.5} />
                  )}
                  <div className='min-w-0'>
                    <p className={cn('font-semibold', lastCorrect ? 'text-ij-accent' : 'text-ij-danger')}>
                      {lastCorrect ? 'Bonne réponse' : 'Réponse incorrecte'}
                    </p>
                    {!lastCorrect ? (
                      <p className='mt-2 text-sm leading-relaxed text-ij-text'>
                        Réponse attendue : <span className='font-medium text-ij-text'>{expected}</span>
                      </p>
                    ) : null}
                  </div>
                </div>
                {feedback?.explanation ? (
                  <p className='mt-4 border-t border-ij-border pt-4 text-sm leading-relaxed text-ij-text-subtle'>
                    {feedback.explanation}
                  </p>
                ) : null}
                {feedback?.synthese ? (
                  <div className='mt-4'>
                    <QuizSyntheseTable synthese={feedback.synthese} />
                  </div>
                ) : null}
                {feedback ? (
                  <div className='mt-4'>
                    <RevoirLaFicheLink
                      fondamentalSlug={feedback.fondamentalSlug}
                      ficheSection={feedback.ficheSection}
                    />
                  </div>
                ) : null}
              </motion.div>
            ) : null}
          </GlassCard>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
