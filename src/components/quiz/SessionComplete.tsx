'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, CheckCircle2, Flame, RotateCcw, Target, TrendingDown, TrendingUp, Trophy, Zap } from 'lucide-react';

import { SessionReturnPanel } from '@/components/session/SessionReturnPanel';
import { Button } from '@/components/ui/button';
import { SEMANTIC_COLORS } from '@/lib/design-tokens';
import type { SessionReturnSummary } from '@/lib/session-return';
import { cn } from '@/utils/cn';

export interface SessionCompleteProps {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  xpGained: number;
  streakAfter: number;
  isPersonalBest: boolean;
  mistakeTopics?: string[];
  /** Delta réel en points vs session précédente du même mode (null si aucune). */
  deltaVsPrevious?: number | null;
  mistakesQueued?: number;
  /** Bilan retour (lot A) : sécurisé, demain, point faible, progression. */
  retour?: SessionReturnSummary;
  /** Quota gratuit du jour épuisé : relancer les erreurs ne servirait rien. */
  reviewBlockedByQuota?: boolean;
  onContinue: () => void;
  onReviewMistakes: () => void;
}

function mentionForScore(score: number): { text: string; Icon: typeof Trophy; className: string } {
  if (score >= 90) return { text: 'Excellent — niveau examen', Icon: Trophy, className: 'text-ij-accent' };
  if (score >= 70) return { text: 'Très bien', Icon: CheckCircle2, className: 'text-ij-accent' };
  if (score >= 50) return { text: 'En progression', Icon: Target, className: 'text-ij-accent' };
  return { text: 'Session bouclée — les erreurs sont en file pour être retravaillées', Icon: BookOpen, className: 'text-ij-text-subtle' };
}

export function SessionComplete({
  score, totalQuestions, correctAnswers, xpGained, streakAfter,
  isPersonalBest, mistakeTopics, deltaVsPrevious = null, mistakesQueued = 0,
  retour, reviewBlockedByQuota = false, onContinue, onReviewMistakes,
}: SessionCompleteProps) {
  const reduceMotion = useReducedMotion();
  const [displayScore, setDisplayScore] = useState(0);
  const confettiFired = useRef(false);
  const targetScore = Math.min(100, Math.max(0, Math.round(score)));
  const mention = mentionForScore(targetScore);
  const hasMistakes = (mistakeTopics?.length ?? 0) > 0;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    if (reduceMotion) { setDisplayScore(targetScore); return; }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 900);
      setDisplayScore(Math.round(targetScore * (1 - (1 - t) ** 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [targetScore, reduceMotion]);

  useEffect(() => {
    // Célébration proportionnée : rien sous 70 %, sobre ensuite.
    if (reduceMotion || targetScore < 70 || confettiFired.current) return;
    confettiFired.current = true;
    let cancelled = false;
    void import('canvas-confetti').then((mod) => {
      if (cancelled) return;
      mod.default({
        particleCount: targetScore >= 90 ? 110 : 55,
        spread: 65,
        origin: { x: 0.5, y: 0.6 },
        colors: [SEMANTIC_COLORS.accent, '#111113', '#e8efe9', SEMANTIC_COLORS.accent],
      });
    });
    return () => { cancelled = true; };
  }, [reduceMotion, targetScore]);

  const MentionIcon = mention.Icon;
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center px-4 py-8 text-center">
      <p className="[font-family:Georgia,serif] text-6xl font-bold tabular-nums text-ij-text" aria-live="polite">{displayScore}%</p>
      <p className={cn('mt-3 inline-flex items-center gap-2 text-lg font-bold', mention.className)}>
        <MentionIcon className="h-5 w-5" aria-hidden /> {mention.text}
      </p>
      {isPersonalBest ? (
        <motion.p initial={reduceMotion ? false : { scale: 0.8 }} animate={{ scale: 1 }}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-ij-accent/40 bg-ij-accent-soft px-4 py-1.5 text-sm font-semibold text-ij-accent">
          <Target className="h-4 w-4" aria-hidden /> Nouveau record sur ce mode
        </motion.p>
      ) : null}

      <dl className="mt-6 grid w-full grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl border border-ij-border bg-ij-surface px-2 py-3">
          <dt className="text-[11px] font-semibold uppercase tracking-wide text-ij-text-subtle">Bonnes réponses</dt>
          <dd className="mt-1 text-lg font-black tabular-nums">{correctAnswers}/{totalQuestions}</dd>
        </div>
        <div className="rounded-2xl border border-ij-border bg-ij-surface px-2 py-3">
          <dt className="text-[11px] font-semibold uppercase tracking-wide text-ij-text-subtle">Points de session</dt>
          <dd className="mt-1 inline-flex items-center gap-1 text-lg font-black tabular-nums text-ij-accent"><Zap className="h-4 w-4" aria-hidden />+{xpGained}</dd>
        </div>
        <div className="rounded-2xl border border-ij-border bg-ij-surface px-2 py-3">
          <dt className="text-[11px] font-semibold uppercase tracking-wide text-ij-text-subtle">Vs session précédente</dt>
          <dd className="mt-1 text-lg font-black tabular-nums">
            {deltaVsPrevious == null ? '—' : (
              <span className={cn('inline-flex items-center gap-1', deltaVsPrevious >= 0 ? 'text-ij-accent' : 'text-ij-danger')}>
                {deltaVsPrevious >= 0 ? <TrendingUp className="h-4 w-4" aria-hidden /> : <TrendingDown className="h-4 w-4" aria-hidden />}
                {deltaVsPrevious > 0 ? '+' : ''}{deltaVsPrevious} pts
              </span>
            )}
          </dd>
        </div>
      </dl>

      {streakAfter > 1 ? (
        <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ij-accent">
          <Flame className="h-4 w-4" aria-hidden /> Série de {streakAfter} jours — un jour de repos ne la casse pas.
        </p>
      ) : null}

      {hasMistakes ? (
        <div className="mt-6 w-full">
          <p className="mb-2 text-sm font-semibold text-ij-text">Points à revoir</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {mistakeTopics?.map((topic) => (
              <li key={topic} className="rounded-full border border-ij-danger/40 bg-white px-3 py-1 text-xs font-semibold text-ij-danger">{topic}</li>
            ))}
          </ul>
          {mistakesQueued > 0 ? (
            <p className="mt-3 text-sm text-ij-text-subtle">{mistakesQueued} question{mistakesQueued > 1 ? 's' : ''} ajoutée{mistakesQueued > 1 ? 's' : ''} à ta file d’erreurs.</p>
          ) : null}
        </div>
      ) : null}

      {retour ? (
        <SessionReturnPanel
          summary={retour}
          className="mt-8"
          nextAction={
            hasMistakes && reviewBlockedByQuota
              ? {
                  label: 'Reprendre la file d’erreurs demain',
                  detail: 'Quota gratuit du jour atteint : tes erreurs restent en file pour demain, à froid.',
                  onClick: onContinue,
                }
              : hasMistakes
                ? {
                    label: 'Revoir mes erreurs maintenant',
                    detail: 'Ou demain, à froid : elles restent en file, rien ne se perd.',
                    onClick: onReviewMistakes,
                  }
              : {
                  label: 'Choisir la prochaine session',
                  detail: 'Points de session : ils comptent pour cette session uniquement et ne se cumulent pas.',
                  onClick: onContinue,
                }
          }
        />
      ) : null}

      {retour && hasMistakes && !reviewBlockedByQuota ? (
        <div className="mt-4 flex w-full flex-col gap-3">
          <Button type="button" variant="outline" className="min-h-[52px] w-full" onClick={onContinue}>
            Continuer sans revoir les erreurs
          </Button>
        </div>
      ) : null}
      {!retour ? (
        <div className="mt-6 flex w-full flex-col gap-3">
          {hasMistakes ? (
            <Button type="button" className="min-h-[52px] w-full" onClick={onReviewMistakes}>
              <RotateCcw className="mr-2 h-4 w-4" aria-hidden /> Revoir mes erreurs maintenant
            </Button>
          ) : null}
          <Button type="button" variant={hasMistakes ? 'outline' : 'default'} className="min-h-[52px] w-full" onClick={onContinue}>
            Continuer
          </Button>
        </div>
      ) : null}
    </div>
  );
}
