'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CalendarClock, CheckCircle2, ChevronRight, Flame, Layers, RotateCcw, Target } from 'lucide-react';

import { publicThemes } from '@/data/themes-public';
import { parisTodayKey } from '@/features/access/daily-quota-client';
import { cn } from '@/utils/cn';

type Task = { href: string; label: string; detail: string; minutes: number; Icon: typeof Layers };
type State = { tasks: Task[]; streak: number; goalDone: boolean; mastered: number; due: number; daysLeft: number };

function todayId(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/**
 * Plan du jour (3 tâches max) généré uniquement depuis les données réelles
 * de l'appareil/compte : cartes dues (répétition espacée), file d'erreurs quiz,
 * thème le plus faible (meilleurs scores par thème), infractions maîtrisées.
 * Aucune statistique inventée : sans historique, on propose de démarrer.
 */
export function PlanDuJour({ totalInfractions }: { totalInfractions: number }) {
  const [state, setState] = useState<State | null>(null);

  useEffect(() => {
    try {
      const now = Date.now();
      const schedule = JSON.parse(localStorage.getItem('flashcards-srs-schedule-v1') ?? '{}') as Record<string, { nextReviewAt?: string }>;
      const due = Object.values(schedule).filter((e) => e.nextReviewAt && new Date(e.nextReviewAt).getTime() <= now).length;
      const queue = JSON.parse(localStorage.getItem('examenopj:quiz-mistake-queue') ?? '[]') as unknown[];
      const mistakes = Array.isArray(queue) ? queue.length : 0;
      const maitriseRaw = JSON.parse(localStorage.getItem('opj-infractions-maitrise-v1') ?? '{"ids":[]}') as { ids?: string[] };
      const mastered = Array.isArray(maitriseRaw.ids) ? maitriseRaw.ids.length : 0;
      const streak = Number.parseInt(localStorage.getItem('examenopj:quiz-streak-days') ?? '0', 10) || 0;
      const lastDay = localStorage.getItem('examenopj:quiz-last-activity-day');
      const fcToday = Number.parseInt(localStorage.getItem(`examenopj-fc-reviews-${parisTodayKey()}`) ?? '0', 10) || 0;
      const quizToday = Number.parseInt(localStorage.getItem(`examenopj-quiz-q-${parisTodayKey()}`) ?? '0', 10) || 0;
      const goalDone = lastDay === todayId() || fcToday > 0 || quizToday > 0;

      // Thème le plus faible parmi ceux déjà travaillés (record réel par thème).
      let weak: { numero: number; titre: string; percent: number } | null = null;
      for (const f of publicThemes) {
        const raw = localStorage.getItem(`progress_f${String(f.numero).padStart(2, '0')}`);
        if (!raw) continue;
        const percent = (JSON.parse(raw) as { percent?: number }).percent;
        if (typeof percent === 'number' && (!weak || percent < weak.percent)) {
          weak = { numero: f.numero, titre: f.titre, percent };
        }
      }

      const tasks: Task[] = [];
      if (due > 0) tasks.push({ href: '/entrainement/flashcards', label: `Réviser ce qui est dû`, detail: `${Math.min(20, due)} cartes (plafond de session) sur ${due} dues`, minutes: Math.max(2, Math.ceil(Math.min(20, due) * 0.4)), Icon: Layers });
      if (mistakes > 0) tasks.push({ href: '/entrainement/quiz', label: 'Retravailler vos erreurs', detail: `${Math.min(20, mistakes)} questions en file`, minutes: Math.max(2, Math.ceil(Math.min(20, mistakes) * 0.5)), Icon: RotateCcw });
      if (weak && weak.percent < 80) tasks.push({ href: `/entrainement/quiz?mode=module&f=${weak.numero}`, label: `Renforcer : ${weak.titre}`, detail: `Votre record sur ce thème : ${weak.percent}%`, minutes: 5, Icon: Target });
      if (tasks.length < 3 && mastered < totalInfractions) tasks.push({ href: '/infractions?vue=mot-pour-mot', label: 'Par cœur : nouveau paquet', detail: `${mastered}/${totalInfractions} infractions maîtrisées`, minutes: 5, Icon: Layers });
      if (tasks.length === 0) tasks.push({ href: '/entrainement/quiz', label: 'Quiz global de démarrage', detail: '10 questions, correction immédiate', minutes: 5, Icon: Target });

      const exam = new Date('2027-01-08T08:00:00+01:00').getTime();
      const daysLeft = Math.max(0, Math.ceil((exam - now) / 86400000));
      setState({ tasks: tasks.slice(0, 3), streak, goalDone, mastered, due, daysLeft });
    } catch {
      setState(null);
    }
  }, [totalInfractions]);

  if (!state) return null;
  const coverage = totalInfractions > 0 ? Math.round((state.mastered / totalInfractions) * 100) : 0;

  return (
    <section aria-label='Plan du jour' className='rounded-3xl border border-ij-accent/30 bg-ij-surface p-5 shadow-ij-card'>
      <div className='flex flex-wrap items-center gap-x-4 gap-y-2'>
        <h2 className='text-lg font-black text-ij-text'>Votre plan du jour</h2>
        <span className={cn('inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold', state.goalDone ? 'bg-ij-success/10 text-ij-success' : 'bg-ij-accent-soft text-ij-accent')}>
          {state.goalDone ? <CheckCircle2 className='h-3.5 w-3.5' aria-hidden /> : <Target className='h-3.5 w-3.5' aria-hidden />}
          {state.goalDone ? 'Objectif du jour atteint' : 'Objectif : 1 session'}
        </span>
        {state.streak > 0 ? (
          <span className='inline-flex items-center gap-1 text-sm font-semibold text-ij-accent'>
            <Flame className='h-4 w-4' aria-hidden /> Série {state.streak} j <span className='font-medium text-ij-text-muted'>(repos protégé)</span>
          </span>
        ) : null}
      </div>

      <ol className='mt-4 space-y-2'>
        {state.tasks.map((t, i) => (
          <li key={t.href + t.label}>
            <Link href={t.href} className='flex min-h-[56px] items-center gap-3 rounded-2xl border border-ij-border bg-ij-bg px-4 py-3 transition hover:border-ij-accent/50'>
              <span className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ij-accent text-sm font-black text-white'>{i + 1}</span>
              <span className='min-w-0 flex-1'>
                <span className='block truncate text-sm font-bold text-ij-text'>{t.label}</span>
                <span className='block text-xs text-ij-text-muted'>{t.detail} · ~{t.minutes} min</span>
              </span>
              <ChevronRight className='h-5 w-5 shrink-0 text-ij-text-muted' aria-hidden />
            </Link>
          </li>
        ))}
      </ol>

      <div className='mt-4 border-t border-ij-border pt-3'>
        <p className='inline-flex items-center gap-1.5 text-sm font-semibold text-ij-text'>
          <CalendarClock className='h-4 w-4 text-ij-accent' aria-hidden />
          Examen du 8 janvier 2027 : J-{state.daysLeft}
        </p>
        <div className='mt-2 h-2 overflow-hidden rounded-full bg-ij-surface-2' role='progressbar' aria-valuenow={coverage} aria-valuemin={0} aria-valuemax={100} aria-label={`Couverture infractions : ${state.mastered} sur ${totalInfractions}`}>
          <div className='h-full rounded-full bg-ij-accent' style={{ width: `${coverage}%` }} />
        </div>
        <p className='mt-1 text-xs text-ij-text-muted'>Couverture réelle : {state.mastered}/{totalInfractions} infractions maîtrisées ({coverage}%).</p>
      </div>
    </section>
  );
}
