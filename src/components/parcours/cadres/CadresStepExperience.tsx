'use client';

import { useEffect, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, PartyPopper, Zap } from 'lucide-react';

import { MarkdownArticle } from '@/components/content/MarkdownArticle';
import { CADRES_QUIZ_PASS_PCT, type CadresStepMeta, type CadresStepSlug } from '@/data/parcours-cadres-enquetes';
import { isCadresStepUnlocked } from '@/data/parcours-cadres-unlock';
import { cadresMarkLessonCompleteAction } from '@/features/parcours/cadres-enquetes-actions';
import type { CadresProgressRow } from '@/features/parcours/cadres-progress';
import { SEMANTIC_COLORS } from '@/lib/design-tokens';
import { cn } from '@/utils/cn';

type CadresQuizQuestionDTO = { id: string; prompt: string; options: string[] };
type CadresQuizFeedback = { id: string; isCorrect: boolean; correctIndex: number; explain: string };

type Props = {
  step: CadresStepMeta;
  markdown: string;
  progress: Partial<Record<CadresStepSlug, CadresProgressRow>>;
};

export function CadresStepExperience({ step, markdown, progress }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const unlocked = isCadresStepUnlocked(step.slug, progress);

  const [phase, setPhase] = useState<'lesson' | 'quiz' | 'done'>(() => {
    if (step.kind === 'intro') {
      return progress.intro?.lesson_completed ? 'done' : 'lesson';
    }
    if (step.kind === 'synthese') {
      return progress.synthese?.lesson_completed ? 'done' : 'lesson';
    }
    const p = progress[step.slug];
    if (p?.quiz_passed) return 'done';
    if (p?.lesson_completed) return 'quiz';
    return 'lesson';
  });

  // Mini-QCM distribué par le serveur : le client ne reçoit que prompt +
  // propositions mélangées (aucune réponse, aucune explication) via
  // /api/entrainement/cadres/session ; la correction (réponses +
  // explications) n'arrive qu'après envoi, via /api/entrainement/cadres/answer.
  const [quiz, setQuiz] = useState<CadresQuizQuestionDTO[] | null>(null);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [quizError, setQuizError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<{ scorePct: number; passed: boolean } | null>(null);
  const [feedback, setFeedback] = useState<CadresQuizFeedback[] | null>(null);

  useEffect(() => {
    if (phase !== 'quiz' || quiz || sessionToken) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/entrainement/cadres/session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ step: step.slug }),
          cache: 'no-store',
        });
        const body = (await res.json().catch(() => null)) as {
          sessionToken: string;
          questions: CadresQuizQuestionDTO[];
          error?: string;
        } | null;
        if (cancelled) return;
        if (!res.ok || !body?.sessionToken || !body.questions) {
          setQuizError(body?.error ?? 'Quiz temporairement indisponible. Réessayez.');
          return;
        }
        setSessionToken(body.sessionToken);
        setQuiz(body.questions);
        setAnswers(body.questions.map(() => 0));
      } catch {
        if (!cancelled) setQuizError('Quiz temporairement indisponible. Réessayez.');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [phase, quiz, sessionToken, step.slug]);

  if (!unlocked) {
    return (
      <div className='rounded-2xl border border-ij-danger/30 bg-ij-surface p-8 text-center'>
        <p className='text-lg font-semibold text-ij-text'>Étape encore verrouillée</p>
        <p className='mt-2 text-sm text-ij-text-subtle'>Termine l&apos;étape précédente pour continuer.</p>
        <Link
          href='/entrainement/parcours/cadres-enquetes'
          className='mt-6 inline-flex rounded-xl bg-ij-surface px-5 py-2.5 text-sm font-semibold text-ij-text hover:bg-ij-surface-3'
        >
          Retour au parcours
        </Link>
      </div>
    );
  }

  async function onCompleteLesson() {
    startTransition(async () => {
      const r = await cadresMarkLessonCompleteAction(step.slug);
      if (r.ok) {
        if (step.kind === 'intro' || step.kind === 'synthese') {
          void confetti({
            particleCount: 90,
            spread: 60,
            origin: { y: 0.65 },
            colors: [SEMANTIC_COLORS.accent, '#111113', '#e8efe9'],
          });
          setPhase('done');
        } else {
          setPhase('quiz');
        }
        router.refresh();
      }
    });
  }

  async function onSubmitQuiz() {
    if (!quiz || !sessionToken || step.kind !== 'lesson') return;
    startTransition(async () => {
      try {
        const res = await fetch('/api/entrainement/cadres/answer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ step: step.slug, sessionToken, answers }),
          cache: 'no-store',
        });
        const r = (await res.json().catch(() => null)) as {
          scorePct: number;
          passed: boolean;
          feedback: CadresQuizFeedback[];
        } | null;
        if (!res.ok || !r) {
          setQuizError('Correction temporairement indisponible. Réessayez.');
          return;
        }
        setResult({ scorePct: r.scorePct, passed: r.passed });
        setFeedback(r.feedback);
        if (r.passed) {
          void confetti({
            particleCount: 130,
            spread: 78,
            startVelocity: 32,
            ticks: 220,
            gravity: 0.9,
            scalar: 1.05,
            origin: { x: 0.5, y: 0.55 },
            colors: [SEMANTIC_COLORS.accent, '#111113', SEMANTIC_COLORS.warning, SEMANTIC_COLORS.accent, '#e8efe9'],
          });
        }
        router.refresh();
      } catch {
        setQuizError('Correction temporairement indisponible. Réessayez.');
      }
    });
  }

  function onRetryQuiz() {
    setQuiz(null);
    setSessionToken(null);
    setResult(null);
    setFeedback(null);
    setQuizError(null);
    setAnswers([]);
  }

  return (
    <div className='relative'>
      <Link
        href='/entrainement/parcours/cadres-enquetes'
        className='mb-6 inline-flex items-center gap-2 text-sm font-medium text-ij-text-subtle transition hover:text-ij-text'
      >
        <ArrowLeft className='h-4 w-4' />
        Carte du parcours
      </Link>

      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          'relative overflow-hidden rounded-3xl border p-6 md:p-8',
          'border-ij-border bg-ij-surface shadow-ij-card ring-1 ring-ij-border',
          'bg-ij-surface'
        )}
      >
        <div className='relative flex flex-wrap items-start justify-between gap-4'>
          <div>
            <p className='text-xs font-bold uppercase tracking-[0.18em] text-ij-text/70'>{step.shortTitle}</p>
            <h1 className='mt-2 text-2xl font-bold text-ij-text [font-family:Georgia,serif] md:text-3xl'>
              {step.title}
            </h1>
            <p className='mt-2 max-w-2xl text-sm text-ij-text/85'>{step.subtitle}</p>
          </div>
          <span className='rounded-full border border-ij-border bg-ij-text/25 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-ij-text/90'>
            Sauvegardé sur ton compte
          </span>
        </div>
      </motion.header>

      <div className='mt-8 grid gap-8 lg:grid-cols-[1fr_380px]'>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className='rounded-2xl border border-ij-border bg-ij-surface/85 p-6 shadow-inner shadow-ij-text/10 backdrop-blur-sm md:p-8'
        >
          <MarkdownArticle
            markdown={markdown}
            className='prose  max-w-none prose-headings:font-display prose-h2:text-xl prose-h2:text-ij-accent prose-p:text-ij-text prose-strong:text-ij-text prose-li:marker:text-ij-accent'
          />
        </motion.div>

        <aside className='lg:sticky lg:top-24 lg:self-start'>
          <AnimatePresence mode='wait'>
            {phase === 'lesson' && (
              <motion.div
                key='lesson'
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                className='rounded-2xl border border-ij-accent/25 bg-ij-surface p-5 shadow-lg shadow-ij-text/10'
              >
                <div className='flex items-center gap-2 text-ij-accent'>
                  <Zap className='h-5 w-5' />
                  <span className='text-sm font-bold'>Action</span>
                </div>
                <p className='mt-3 text-xs leading-relaxed text-ij-text-subtle'>
                  {step.kind === 'intro' && 'Valide cette introduction pour débloquer la leçon sur la flagrance.'}
                  {step.kind === 'synthese' && 'Enregistre ta lecture pour garder la synthèse dans ta progression.'}
                  {step.kind === 'lesson' && 'Indique que tu as parcouru la leçon avant le mini-QCM.'}
                </p>
                <button
                  type='button'
                  disabled={pending}
                  onClick={() => onCompleteLesson()}
                  className='mt-5 w-full rounded-xl bg-ij-accent py-3 text-sm font-bold text-ij-bg shadow-lg shadow-ij-text/10 transition hover:opacity-95 disabled:opacity-50'
                >
                  {pending
                    ? 'Enregistrement…'
                    : step.kind === 'lesson'
                    ? 'J’ai lu — passer au QCM'
                    : 'Valider et continuer'}
                </button>
              </motion.div>
            )}

            {phase === 'quiz' && (
              <motion.div
                key='quiz'
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className='space-y-4 rounded-2xl border border-ij-accent/30 bg-ij-surface p-5 shadow-lg shadow-ij-text/15'
              >
                <p className='text-sm font-bold text-ij-accent'>Mini-QCM ({CADRES_QUIZ_PASS_PCT}% pour valider)</p>
                {quizError && <p className='text-center text-xs text-ij-warning'>{quizError}</p>}
                {!quiz && !quizError && <p className='text-center text-xs text-ij-text-subtle'>Chargement du QCM…</p>}
                {quiz?.map((q, qi) => {
                  const fb = feedback?.find((f) => f.id === q.id);
                  return (
                    <div key={q.id} className='rounded-xl border border-ij-border bg-ij-text/30 p-3'>
                      <p className='text-xs font-medium leading-snug text-ij-text'>{q.prompt}</p>
                      <div className='mt-2 space-y-1.5'>
                        {q.options.map((opt, oi) => (
                          <label
                            key={oi}
                            className={cn(
                              'flex cursor-pointer items-start gap-2 rounded-lg border px-2 py-1.5 text-[11px] transition',
                              fb && fb.correctIndex === oi
                                ? 'border-ij-accent/60 bg-ij-accent-soft text-ij-text'
                                : answers[qi] === oi
                                ? 'border-ij-accent/50 bg-ij-accent-soft text-ij-text'
                                : 'border-transparent hover:bg-ij-surface-3'
                            )}
                          >
                            <input
                              type='radio'
                              className='mt-0.5'
                              disabled={Boolean(feedback)}
                              checked={answers[qi] === oi}
                              onChange={() => {
                                setAnswers((prev) => {
                                  const n = [...prev];
                                  n[qi] = oi;
                                  return n;
                                });
                              }}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                      {fb && (
                        <p className='mt-2 text-[11px] leading-relaxed text-ij-text-subtle'>
                          {fb.isCorrect ? 'Bonne réponse. ' : 'Pas tout à fait. '}
                          {fb.explain}
                        </p>
                      )}
                    </div>
                  );
                })}
                {quiz && !feedback && (
                  <button
                    type='button'
                    disabled={pending}
                    onClick={() => onSubmitQuiz()}
                    className='w-full rounded-xl bg-ij-accent py-3 text-sm font-bold text-ij-bg shadow-lg shadow-ij-text/10'
                  >
                    {pending ? 'Correction…' : 'Valider mes réponses'}
                  </button>
                )}
                {result && feedback && !result.passed && (
                  <>
                    <p className='text-center text-xs text-ij-warning'>
                      Score {result.scorePct}% — réessaie pour atteindre {CADRES_QUIZ_PASS_PCT}%.
                    </p>
                    <button
                      type='button'
                      onClick={onRetryQuiz}
                      className='w-full rounded-xl bg-ij-accent py-3 text-sm font-bold text-ij-bg shadow-lg shadow-ij-text/10'
                    >
                      Recommencer le QCM
                    </button>
                  </>
                )}
                {result && feedback && result.passed && (
                  <>
                    <p className='text-center text-xs text-ij-accent'>Score {result.scorePct}% — étape validée.</p>
                    <button
                      type='button'
                      onClick={() => setPhase('done')}
                      className='w-full rounded-xl bg-ij-accent py-3 text-sm font-bold text-ij-bg shadow-lg shadow-ij-text/10'
                    >
                      Continuer
                    </button>
                  </>
                )}
              </motion.div>
            )}

            {phase === 'done' && (
              <motion.div
                key='done'
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className='overflow-hidden rounded-2xl border border-ij-accent/35 bg-ij-accent p-6 text-center shadow-lg shadow-ij-text/15'
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className='mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-ij-surface text-ij-accent'
                >
                  {step.kind === 'synthese' ? (
                    <PartyPopper className='h-8 w-8' />
                  ) : (
                    <CheckCircle2 className='h-8 w-8' />
                  )}
                </motion.div>
                <p className='mt-4 font-display text-lg font-bold text-ij-text'>
                  {step.kind === 'synthese' ? 'Parcours terminé' : 'Étape validée'}
                </p>
                <p className='mt-1 text-xs text-ij-text-subtle'>
                  {step.kind === 'synthese'
                    ? 'Tu peux revenir à tout moment sur cette synthèse.'
                    : 'Ta progression est enregistrée sur ton compte.'}
                </p>
                <Link
                  href='/entrainement/parcours/cadres-enquetes'
                  className='mt-6 inline-flex w-full justify-center rounded-xl bg-ij-surface py-3 text-sm font-semibold text-ij-text hover:bg-ij-surface-3'
                >
                  Retour à la carte
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </aside>
      </div>
    </div>
  );
}
