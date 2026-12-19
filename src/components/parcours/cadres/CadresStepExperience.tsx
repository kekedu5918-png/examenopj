'use client';

import { useMemo, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, PartyPopper, Zap } from 'lucide-react';

import { MarkdownArticle } from '@/components/content/MarkdownArticle';
import {
  CADRES_QUIZ_PASS_PCT,
  CADRES_QUIZZES,
  type CadresStepMeta,
  type CadresStepSlug,
} from '@/data/parcours-cadres-enquetes';
import { isCadresStepUnlocked } from '@/data/parcours-cadres-unlock';
import { cadresMarkLessonCompleteAction, cadresSubmitQuizAction } from '@/features/parcours/cadres-enquetes-actions';
import type { CadresProgressRow } from '@/features/parcours/cadres-progress';
import { cn } from '@/utils/cn';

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

  const quiz = useMemo(() => {
    if (step.kind !== 'lesson') return null;
    return CADRES_QUIZZES[step.slug as keyof typeof CADRES_QUIZZES] ?? null;
  }, [step]);

  const [answers, setAnswers] = useState<number[]>(() => (quiz ? quiz.map(() => 0) : []));
  const [result, setResult] = useState<{ scorePct: number; passed: boolean } | null>(null);

  if (!unlocked) {
    return (
      <div className='rounded-2xl border border-[#c0392b]/30 bg-white p-8 text-center'>
        <p className='text-lg font-semibold text-[#111113]'>Étape encore verrouillée</p>
        <p className='mt-2 text-sm text-[#5f5f64]'>Termine l&apos;étape précédente pour continuer.</p>
        <Link
          href='/entrainement/parcours/cadres-enquetes'
          className='mt-6 inline-flex rounded-xl bg-[#ffffff] px-5 py-2.5 text-sm font-semibold text-[#111113] hover:bg-[#f1f1ee]'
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
          void confetti({ particleCount: 90, spread: 60, origin: { y: 0.65 }, colors: ['#1b4d3e', '#111113', '#e8efe9'] });
          setPhase('done');
        } else {
          setPhase('quiz');
        }
        router.refresh();
      }
    });
  }

  async function onSubmitQuiz() {
    if (!quiz || step.kind !== 'lesson') return;
    startTransition(async () => {
      const r = await cadresSubmitQuizAction(step.slug as CadresStepSlug, answers);
      if (r.ok) {
        setResult({ scorePct: r.scorePct, passed: r.passed });
        if (r.passed) {
          void confetti({
            particleCount: 130,
            spread: 78,
            startVelocity: 32,
            ticks: 220,
            gravity: 0.9,
            scalar: 1.05,
            origin: { x: 0.5, y: 0.55 },
            colors: ['#1b4d3e', '#111113', '#9a6b12', '#1a7f4b', '#e8efe9'],
          });
          setPhase('done');
        }
        router.refresh();
      }
    });
  }

  return (
    <div className='relative'>
      <Link
        href='/entrainement/parcours/cadres-enquetes'
        className='mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#5f5f64] transition hover:text-[#111113]'
      >
        <ArrowLeft className='h-4 w-4' />
        Carte du parcours
      </Link>

      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          'relative overflow-hidden rounded-3xl border p-6 md:p-8',
          'border-[#e6e6e1] bg-white shadow-ij-card ring-1 ring-[#e6e6e1]',
          'bg-white',
        )}
      >
        <div className='relative flex flex-wrap items-start justify-between gap-4'>
          <div>
            <p className='text-xs font-bold uppercase tracking-[0.18em] text-[#111113]/70'>{step.shortTitle}</p>
            <h1 className='[font-family:Georgia,serif] mt-2 text-2xl font-bold text-[#111113] md:text-3xl'>{step.title}</h1>
            <p className='mt-2 max-w-2xl text-sm text-[#111113]/85'>{step.subtitle}</p>
          </div>
          <span className='rounded-full border border-[#e6e6e1] bg-[#111113]/25 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#111113]/90'>
            Sauvegardé sur ton compte
          </span>
        </div>
      </motion.header>

      <div className='mt-8 grid gap-8 lg:grid-cols-[1fr_380px]'>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className='rounded-2xl border border-[#e6e6e1] bg-[#ffffff]/85 p-6 shadow-inner shadow-[#111113]/10 backdrop-blur-sm md:p-8'
        >
          <MarkdownArticle
            markdown={markdown}
            className='prose  max-w-none prose-headings:font-display prose-h2:text-xl prose-h2:text-[#1b4d3e] prose-p:text-[#111113] prose-strong:text-[#111113] prose-li:marker:text-[#1b4d3e]'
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
                className='rounded-2xl border border-[#1b4d3e]/25 bg-white p-5 shadow-lg shadow-[#111113]/10'
              >
                <div className='flex items-center gap-2 text-[#1b4d3e]'>
                  <Zap className='h-5 w-5' />
                  <span className='text-sm font-bold'>Action</span>
                </div>
                <p className='mt-3 text-xs leading-relaxed text-[#5f5f64]'>
                  {step.kind === 'intro' && 'Valide cette introduction pour débloquer la leçon sur la flagrance.'}
                  {step.kind === 'synthese' && 'Enregistre ta lecture pour garder la synthèse dans ta progression.'}
                  {step.kind === 'lesson' && 'Indique que tu as parcouru la leçon avant le mini-QCM.'}
                </p>
                <button
                  type='button'
                  disabled={pending}
                  onClick={() => onCompleteLesson()}
                  className='mt-5 w-full rounded-xl bg-[#1b4d3e] py-3 text-sm font-bold text-[#f7f7f5] shadow-lg shadow-[#111113]/10 transition hover:opacity-95 disabled:opacity-50'
                >
                  {pending ? 'Enregistrement…' : step.kind === 'lesson' ? 'J’ai lu — passer au QCM' : 'Valider et continuer'}
                </button>
              </motion.div>
            )}

            {phase === 'quiz' && quiz && (
              <motion.div
                key='quiz'
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className='space-y-4 rounded-2xl border border-[#1b4d3e]/30 bg-white p-5 shadow-lg shadow-[#111113]/15'
              >
                <p className='text-sm font-bold text-[#1b4d3e]'>Mini-QCM ({CADRES_QUIZ_PASS_PCT}% pour valider)</p>
                {quiz.map((q, qi) => (
                  <div key={q.id} className='rounded-xl border border-[#e6e6e1] bg-[#111113]/30 p-3'>
                    <p className='text-xs font-medium leading-snug text-[#111113]'>{q.prompt}</p>
                    <div className='mt-2 space-y-1.5'>
                      {q.options.map((opt, oi) => (
                        <label
                          key={oi}
                          className={cn(
                            'flex cursor-pointer items-start gap-2 rounded-lg border px-2 py-1.5 text-[11px] transition',
                            answers[qi] === oi
                              ? 'border-[#1b4d3e]/50 bg-[#e8efe9] text-[#111113]'
                              : 'border-transparent hover:bg-[#f1f1ee]',
                          )}
                        >
                          <input
                            type='radio'
                            className='mt-0.5'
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
                  </div>
                ))}
                <button
                  type='button'
                  disabled={pending}
                  onClick={() => onSubmitQuiz()}
                  className='w-full rounded-xl bg-[#1b4d3e] py-3 text-sm font-bold text-[#f7f7f5] shadow-lg shadow-[#111113]/10'
                >
                  {pending ? 'Correction…' : 'Valider mes réponses'}
                </button>
                {result && !result.passed && (
                  <p className='text-center text-xs text-[#9a6b12]'>
                    Score {result.scorePct}% — réessaie pour atteindre {CADRES_QUIZ_PASS_PCT}%.
                  </p>
                )}
              </motion.div>
            )}

            {phase === 'done' && (
              <motion.div
                key='done'
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className='overflow-hidden rounded-2xl border border-[#1a7f4b]/35 bg-[#1a7f4b] p-6 text-center shadow-lg shadow-[#111113]/15'
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className='mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#1a7f4b]'
                >
                  {step.kind === 'synthese' ? <PartyPopper className='h-8 w-8' /> : <CheckCircle2 className='h-8 w-8' />}
                </motion.div>
                <p className='mt-4 font-display text-lg font-bold text-[#111113]'>
                  {step.kind === 'synthese' ? 'Parcours terminé' : 'Étape validée'}
                </p>
                <p className='mt-1 text-xs text-[#5f5f64]'>
                  {step.kind === 'synthese'
                    ? 'Tu peux revenir à tout moment sur cette synthèse.'
                    : 'Ta progression est enregistrée sur ton compte.'}
                </p>
                <Link
                  href='/entrainement/parcours/cadres-enquetes'
                  className='mt-6 inline-flex w-full justify-center rounded-xl bg-[#ffffff] py-3 text-sm font-semibold text-[#111113] hover:bg-[#f1f1ee]'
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
