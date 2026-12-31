'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Flame, Keyboard, ListOrdered, Play, RotateCcw, Settings2 } from 'lucide-react';

import {
  FreemiumDailyQuotaProgress,
  FreemiumQuizDailyLimitWall,
} from '@/components/access/freemium-daily-quota';
import { QuizExempleApercu } from '@/components/entrainement/ExempleApercu';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import type { QuizExemple } from '@/features/entrainement/exemple';
import type { QuizDomaine } from '@/features/entrainement/types';
import { cn } from '@/utils/cn';

import { type QuizAnswerMode, type QuizMode } from './quiz-utils';

export type QuizSetupViewProps = {
  maxDailyQuiz: number | null;
  quizUsedToday: number;
  quizRemainingToday: number | null;
  streakDays: number;
  localBest: number | null;
  mode: QuizMode;
  setMode: (m: QuizMode) => void;
  theme: number;
  setTheme: (n: number) => void;
  domain: QuizDomaine;
  setDomain: (d: QuizDomaine) => void;
  themeOptions: { numero: number; titre: string }[];
  limit: 10 | 20 | 30 | 'all';
  setLimit: (l: 10 | 20 | 30 | 'all') => void;
  answerMode: QuizAnswerMode;
  setAnswerMode: (a: QuizAnswerMode) => void;
  poolPreviewLength: number;
  /** Exemple de question réelle rendu dès le HTML initial (lecture seule). */
  exemple?: QuizExemple | null;
  /** True tant que l'aperçu du pool n'est pas arrivé : ne jamais afficher
   * un « 0 question » ni un vide définitif pendant le chargement. */
  poolLoading?: boolean;
  onLaunch: () => void;
  launching?: boolean;
  launchError?: string | null;
  quotaBlocked: boolean;
  mistakeQueueCount?: number;
  onReviewQueue?: () => void;
};

const chip = (active: boolean) =>
  cn(
    'inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition',
    active
      ? 'border-ij-accent bg-ij-accent text-ij-bg'
      : 'border-ij-border bg-ij-surface text-ij-text hover:border-ij-accent/50',
  );

export function QuizSetupView(props: QuizSetupViewProps) {
  const {
    maxDailyQuiz, quizUsedToday, quizRemainingToday, streakDays, localBest,
    mode, setMode, theme, setTheme, domain, setDomain, themeOptions,
    limit, setLimit, answerMode, setAnswerMode, poolPreviewLength, exemple = null, poolLoading = false, onLaunch,
    launching = false, launchError = null,
    quotaBlocked, mistakeQueueCount = 0, onReviewQueue,
  } = props;
  const [customOpen, setCustomOpen] = useState(false);
  const minutes = Math.max(1, Math.round(poolPreviewLength * (answerMode === 'hardcore' ? 1 : 0.5)));
  const themeLabel =
    mode === 'global' ? 'Tout mélangé'
    : mode === 'domain' ? domain
    : (themeOptions.find((f) => f.numero === theme)?.titre ?? 'Thème du programme');
  const summary = poolLoading
    ? 'Préparation de ta session…'
    : `${themeLabel} · ${answerMode === 'hardcore' ? 'Réponse libre' : 'QCM'} · ${poolPreviewLength} question${poolPreviewLength > 1 ? 's' : ''} · ~${minutes} min`;

  return (
    <InteriorPageShell fullBleed bleedBgClassName='bg-ij-bg' maxWidth='4xl' glow={SHELL_GLOW.quiz} pad='tight'>
      <h1 className='[font-family:Georgia,serif] text-2xl font-black tracking-tight text-ij-text sm:text-3xl'>Quiz OPJ</h1>
      <p className='mt-1 text-sm text-ij-text-subtle'>
        Correction immédiate après chaque réponse.
        {streakDays > 0 ? (
          <span className='ml-2 inline-flex items-center gap-1 font-semibold text-ij-accent'>
            <Flame className='h-4 w-4' aria-hidden /> Série : {streakDays} jour{streakDays > 1 ? 's' : ''}
          </span>
        ) : null}
        {localBest != null ? <span className='ml-2'>Record sur ce mode : <strong className='text-ij-accent'>{localBest}%</strong></span> : null}
      </p>

      {quotaBlocked ? (
        <div className='mt-5'><FreemiumQuizDailyLimitWall /></div>
      ) : (
        <>
          {maxDailyQuiz != null && quizUsedToday < maxDailyQuiz ? (
            <div className='mt-4'><FreemiumDailyQuotaProgress used={quizUsedToday} max={maxDailyQuiz} unit='quiz' /></div>
          ) : null}

          <section aria-label='Lancer une session' className='mt-5 rounded-3xl border border-ij-accent/30 bg-ij-surface p-5 shadow-ij-card'>
            <p className='text-sm font-semibold text-ij-text'>Prêt quand tu l’es</p>
            <p className='mt-1 text-sm text-ij-text-subtle' aria-live='polite'>{summary}</p>
            {poolLoading ? (
              <div aria-hidden='true' className='mt-3 space-y-2'>
                <div className='h-3 animate-pulse rounded bg-ij-border' />
                <div className='h-3 w-2/3 animate-pulse rounded bg-ij-border' />
              </div>
            ) : null}
            {/* État désactivé : jamais d'opacité sur le bouton plein (le texte
                blanc sur vert délavé tombait à 2,08:1) — fond gris-vert clair
                et texte #3f4a45, lisibles (~7,5:1) et clairement inactifs.
                Les couleurs lisibles sont portées par l'état de BASE et le
                look accent par les variantes `enabled:` — jamais l'inverse :
                le contraste de l'état désactivé ne dépend ainsi d'aucune
                surcharge de variante. Le blanc-sur-presque-blanc mesuré par
                la CI du head e64f1f74 (1,02:1 sur ce bouton désactivé)
                devient structurellement impossible. */}
            <button
              type='button'
              onClick={onLaunch}
              disabled={poolLoading || poolPreviewLength === 0}
              className='mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-ij-disabled-bg px-6 py-3.5 text-base font-bold text-ij-disabled-text transition enabled:bg-ij-accent enabled:text-ij-bg enabled:hover:opacity-95 disabled:cursor-not-allowed'
            >
              <Play className='h-5 w-5' aria-hidden /> {poolLoading ? 'Lancer la session' : `Lancer · ~${minutes} min`}
            </button>
            {mistakeQueueCount > 0 && onReviewQueue ? (
              <button
                type='button'
                onClick={onReviewQueue}
                className='mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border border-ij-danger/40 bg-ij-surface px-6 py-2.5 text-sm font-bold text-ij-danger'
              >
                <RotateCcw className='h-4 w-4' aria-hidden />
                Revoir mes erreurs · {mistakeQueueCount} question{mistakeQueueCount > 1 ? 's' : ''} en file
              </button>
            ) : null}
            {!poolLoading && poolPreviewLength === 0 ? (
              <p className='mt-3 text-sm text-ij-danger'>Aucune question pour cette sélection : personnalise ci-dessous ou choisis « Tout mélangé ».</p>
            ) : null}
          </section>

          {exemple ? <QuizExempleApercu exemple={exemple} /> : null}

          <button
            type='button'
            aria-expanded={customOpen}
            onClick={() => setCustomOpen((v) => !v)}
            className='mt-4 flex min-h-11 w-full items-center justify-between rounded-2xl border border-ij-border bg-ij-surface px-4 py-2.5 text-sm font-bold text-ij-text'
          >
            <span className='inline-flex items-center gap-2'><Settings2 className='h-4 w-4 text-ij-accent' aria-hidden /> Personnaliser</span>
            <ChevronDown className={cn('h-4 w-4 transition', customOpen && 'rotate-180')} aria-hidden />
          </button>

          {customOpen ? (
            <div className='mt-3 space-y-5 rounded-3xl border border-ij-border bg-ij-surface p-5'>
              <div>
                <p className='mb-2 text-xs font-black uppercase tracking-wider text-ij-text-subtle'>Portée</p>
                <div className='flex flex-wrap gap-2' role='tablist' aria-label='Choisir la portée du quiz'>
                  {([
                    { id: 'global' as const, label: 'Tout mélangé' },
                    { id: 'module' as const, label: 'Par thème' },
                    { id: 'domain' as const, label: 'Par domaine' },
                  ]).map((o) => (
                    <button key={o.id} type='button' role='tab' aria-selected={mode === o.id} onClick={() => setMode(o.id)} className={chip(mode === o.id)}>{o.label}</button>
                  ))}
                </div>
                {mode === 'module' ? (
                  <label className='mt-3 block'>
                    <span className='sr-only'>Thème du programme</span>
                    <select value={theme} onChange={(e) => setTheme(Number(e.target.value))} className='min-h-11 w-full rounded-xl border border-ij-border bg-ij-bg px-3 py-2.5 text-sm text-ij-text'>
                      {themeOptions.map((f) => (<option key={f.numero} value={f.numero}>{f.titre}</option>))}
                    </select>
                  </label>
                ) : null}
                {mode === 'domain' ? (
                  <div className='mt-3 flex flex-wrap gap-2'>
                    {(['DPS', 'DPG', 'Procédure pénale'] as const).map((d) => (
                      <button key={d} type='button' aria-pressed={domain === d} onClick={() => setDomain(d)} className={chip(domain === d)}>{d}</button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div>
                <p className='mb-2 text-xs font-black uppercase tracking-wider text-ij-text-subtle'>Format</p>
                <div className='flex flex-wrap gap-2'>
                  <button type='button' aria-pressed={answerMode === 'mcq'} onClick={() => setAnswerMode('mcq')} className={chip(answerMode === 'mcq')}>
                    <ListOrdered className='h-4 w-4' aria-hidden /> QCM (4 choix)
                  </button>
                  <button type='button' aria-pressed={answerMode === 'hardcore'} onClick={() => setAnswerMode('hardcore')} className={chip(answerMode === 'hardcore')}>
                    <Keyboard className='h-4 w-4' aria-hidden /> Réponse libre
                  </button>
                </div>
                <p className='mt-2 text-sm leading-relaxed text-ij-text-subtle'>
                  L’examen n’est pas en QCM : la réponse libre rapproche l’entraînement de l’écrit et de l’oral. Enchaînez quelques séries QCM pour la couverture, puis les mêmes thèmes en réponse libre.
                </p>
              </div>

              <div>
                <p className='mb-2 text-xs font-black uppercase tracking-wider text-ij-text-subtle'>Nombre de questions</p>
                <div className='flex flex-wrap gap-2'>
                  {([10, 20, 30, 'all'] as const).map((n) => {
                    const want = n === 'all' ? 999 : n;
                    const disabled = quizRemainingToday != null && (want > quizRemainingToday || quizRemainingToday === 0);
                    return (
                      <button key={String(n)} type='button' disabled={disabled} aria-pressed={limit === n} onClick={() => setLimit(n)} className={cn(chip(limit === n), disabled && (limit === n ? 'cursor-not-allowed border-ij-accent-mid bg-ij-accent-mid' : 'cursor-not-allowed bg-ij-disabled-bg text-ij-disabled-text'))}>
                        {n === 'all' ? 'Toutes' : n}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}

          <p className='mt-5 text-center text-sm'>
            <Link href='/entrainement' className='inline-flex min-h-11 items-center text-ij-text-subtle hover:text-ij-text'>← Retour à l’entraînement</Link>
          </p>
        </>
      )}
    </InteriorPageShell>
  );
}
