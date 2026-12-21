'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarClock, CheckCircle2, Crosshair, TrendingUp } from 'lucide-react';

import {
  getSessionReturnProgressAction,
  type SessionReturnProgress,
} from '@/features/habit/get-session-return-progress';
import type { SessionReturnSummary } from '@/lib/session-return';
import { cn } from '@/utils/cn';

/**
 * Panneau « retour » de fin de session (lot A), partagé quiz,
 * flashcards, Par cœur et examen blanc : sécurisé, ce qui revient
 * demain, point faible réel si les données le permettent, progression
 * du compte (mission, indice, série — moteurs existants), puis UNE
 * action suivante évidente en bouton principal. Les autres actions de
 * l'écran restent secondaires, hors du panneau.
 *
 * Ton adulte et factuel : aucun chiffre inventé, états vides dits tels
 * quels, série à repos protégé sans culpabilisation.
 */

export type SessionReturnNextAction = {
  label: string;
  detail?: string;
  href?: string;
  onClick?: () => void;
};

type Props = {
  summary: SessionReturnSummary;
  nextAction: SessionReturnNextAction;
  className?: string;
};

function Row({
  icon,
  label,
  value,
  detail,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className='flex gap-3 py-3 first:pt-0 last:pb-0'>
      <span className='mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e8efe9] text-[#1b4d3e]' aria-hidden>
        {icon}
      </span>
      <div className='min-w-0'>
        <p className='text-[15px] leading-snug text-[#111113]'>
          <span className='font-semibold'>{label} : </span>
          <span className='font-bold tabular-nums'>{value}</span>
        </p>
        <p className='mt-0.5 text-sm leading-relaxed text-[#5f5f64]'>{detail}</p>
      </div>
    </div>
  );
}

function progressionLine(progress: SessionReturnProgress, kind: SessionReturnSummary['kind']) {
  const mission = progress.mission.isComplete
    ? `Mission du jour terminée (${progress.mission.completedCount}/${progress.mission.totalCount} quêtes).`
    : `Mission du jour : ${progress.mission.completedCount}/${progress.mission.totalCount} quêtes${
        progress.mission.nextQuest
          ? ` · prochaine : ${progress.mission.nextQuest.label} (${progress.mission.nextQuest.progress}/${progress.mission.nextQuest.target} ${progress.mission.nextQuest.unit})`
          : ''
      }.`;
  const streak =
    progress.streakDays > 0
      ? `Série de ${progress.streakDays} jour${progress.streakDays > 1 ? 's' : ''}${progress.activeToday ? ', aujourd’hui est validé' : ''} — un jour de repos ne la casse pas.`
      : 'Série : elle démarre à la première activité journalisée sur le compte.';
  const indice = progress.readiness.isCalibrating
    ? `Indice de préparation en calibration : ${progress.readiness.componentDetail}.`
    : `Indice de préparation : ${progress.readiness.index?.toLocaleString('fr-FR')} / 100 · ${progress.readiness.componentDetail}.`;
  const examenNote =
    kind === 'examen-blanc'
      ? ' L’examen blanc n’alimente pas l’indice, il sert à vous situer sur copie.'
      : '';
  return {
    value: progress.mission.isComplete
      ? 'Mission terminée'
      : `${progress.mission.completedCount}/${progress.mission.totalCount} quêtes du jour`,
    detail: `${mission} ${streak} ${indice}${examenNote}`,
  };
}

export function SessionReturnPanel({ summary, nextAction, className }: Props) {
  const [progress, setProgress] = useState<SessionReturnProgress | null>(null);
  const [progressState, setProgressState] = useState<'loading' | 'ready' | 'unavailable'>('loading');

  useEffect(() => {
    let cancelled = false;
    // L'enregistrement de la session part en arrière-plan côté écrans
    // existants : une première lecture, puis une seconde différée pour
    // laisser le journal du compte absorber la session qui vient de finir.
    const timers: number[] = [];
    const load = (attempt: number) => {
      void getSessionReturnProgressAction(summary.kind)
        .then((result) => {
          if (cancelled) return;
          if (result) {
            setProgress(result);
            setProgressState('ready');
          } else if (attempt === 0) {
            timers.push(window.setTimeout(() => load(1), 2500));
          } else {
            setProgressState('unavailable');
          }
        })
        .catch(() => {
          if (!cancelled && attempt > 0) setProgressState('unavailable');
          else if (!cancelled) timers.push(window.setTimeout(() => load(1), 2500));
        });
    };
    timers.push(window.setTimeout(() => load(0), 600));
    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [summary.kind]);

  const progression =
    progressState === 'ready' && progress
      ? progressionLine(progress, summary.kind)
      : progressState === 'loading'
        ? { value: 'Lecture du compte…', detail: 'Mission du jour, indice et série, depuis vos données réelles.' }
        : {
            value: 'Sur cet appareil',
            detail:
              'Progression du compte non affichée : connectez-vous pour retrouver mission du jour, indice de préparation et série d’un appareil à l’autre.',
          };

  const actionClass =
    'mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#1b4d3e] px-6 py-3.5 text-base font-bold text-white transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60';

  return (
    <section
      aria-label='Bilan de session et suite'
      data-testid='session-return-panel'
      className={cn('w-full rounded-2xl border border-[#e6e6e1] bg-white px-5 py-5 text-left shadow-ij-card', className)}
    >
      <h2 className='[font-family:Georgia,serif] text-lg font-bold text-[#111113]'>Ce que cette session change</h2>
      <div className='mt-3 divide-y divide-[#e6e6e1]'>
        <Row
          icon={<CheckCircle2 className='size-4' />}
          label='Sécurisé'
          value={summary.secured.value}
          detail={summary.secured.detail}
        />
        <Row
          icon={<CalendarClock className='size-4' />}
          label='Demain'
          value={summary.tomorrow.value}
          detail={summary.tomorrow.detail}
        />
        {summary.weakPoint ? (
          <Row
            icon={<Crosshair className='size-4' />}
            label='Point faible'
            value={summary.weakPoint.value}
            detail={summary.weakPoint.detail}
          />
        ) : null}
        <Row
          icon={<TrendingUp className='size-4' />}
          label='Progression'
          value={progression.value}
          detail={progression.detail}
        />
      </div>
      {nextAction.href ? (
        <Link href={nextAction.href} className={actionClass}>
          {nextAction.label}
          <ArrowRight className='size-5' aria-hidden />
        </Link>
      ) : (
        <button type='button' onClick={nextAction.onClick} className={actionClass}>
          {nextAction.label}
          <ArrowRight className='size-5' aria-hidden />
        </button>
      )}
      {nextAction.detail ? (
        <p className='mt-2 text-center text-sm text-[#5f5f64]'>{nextAction.detail}</p>
      ) : null}
    </section>
  );
}
