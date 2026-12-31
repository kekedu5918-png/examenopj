'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Crosshair,
  ListChecks,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

import { RevoirLaFicheLink } from '@/components/quiz/RevoirLaFicheLink';
import {
  getSessionReturnProgressAction,
  type SessionReturnProgress,
} from '@/features/habit/get-session-return-progress';
import { useAnimatedCounter, useAnimatedValueText } from '@/hooks/use-animated-counter';
import { AnalyticsEvents, track } from '@/lib/analytics/events';
import { parisDayId } from '@/lib/habit';
import {
  applySessionOutcomes,
  readRetestLedger,
  type RetestRecord,
  writeRetestLedger,
} from '@/lib/retest';
import type { SessionReturnSummary } from '@/lib/session-return';
import {
  acceptTomorrowSession,
  findTomorrowCandidate,
  recordTomorrowProposal,
  refuseTomorrowSession,
  type TomorrowCandidate,
} from '@/lib/tomorrow-session';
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
  // Lot « fluidité » : les entiers de la valeur défilent quand elle
  // change pendant l'affichage (ex. progression du compte relue après
  // la session : « 1/3 quêtes du jour » → « 2/3 quêtes du jour »).
  // Première valeur affichée telle quelle ; `aria-label` porte toujours
  // la valeur finale réelle, le défilement visuel est masqué aux
  // lecteurs d'écran.
  const displayedValue = useAnimatedValueText(value);
  return (
    <div className='flex gap-3 py-3 first:pt-0 last:pb-0'>
      <span className='mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-ij-accent-soft text-ij-accent' aria-hidden>
        {icon}
      </span>
      <div className='min-w-0'>
        <p className='text-[15px] leading-snug text-ij-text'>
          <span className='font-semibold'>{label} : </span>
          <span className='font-bold tabular-nums' role='text' aria-label={value}>
            <span aria-hidden='true'>{displayedValue}</span>
          </span>
        </p>
        <p className='mt-0.5 text-sm leading-relaxed text-ij-text-subtle'>{detail}</p>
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

/**
 * Compteur de section du bilan (lot « fluidité ») : compte réel des
 * items de la section (« à re-tester » de la session, « corrigées » à
 * froid), défilant lors d'un changement pendant l'affichage. Monté avec
 * la section → première valeur telle quelle ; `aria-label` = finale.
 */
function SectionCount({ value, ariaLabel }: { value: number; ariaLabel: string }) {
  const displayed = useAnimatedCounter(value);
  return (
    <span
      className='rounded-full bg-ij-accent-soft px-2 py-0.5 text-[13px] font-bold tabular-nums text-ij-accent'
      role='text'
      aria-label={ariaLabel}
    >
      <span aria-hidden='true'>{displayed}</span>
    </span>
  );
}

type RetestPanelState = {
  /** Erreurs passées « corrigée » par un re-test éligible dans cette session. */
  resolved: RetestRecord[];
  candidate: TomorrowCandidate | null;
  decided: 'accepted' | 'refused' | null;
};

export function SessionReturnPanel({ summary, nextAction, className }: Props) {
  const [retest, setRetest] = useState<RetestPanelState>({
    resolved: [],
    candidate: null,
    decided: null,
  });
  const retestAppliedRef = useRef<string | null>(null);

  // Registre de re-test (chantier 1) et proposition de demain (chantier
  // 2) : appliqués une seule fois par session, de façon idempotente —
  // le registre ignore toute session déjà traitée.
  useEffect(() => {
    if (!summary.sessionId || summary.retestOutcomes.length === 0) return;
    if (retestAppliedRef.current === summary.sessionId) return;
    retestAppliedRef.current = summary.sessionId;
    const today = parisDayId();
    const applied = applySessionOutcomes(readRetestLedger(), {
      sessionId: summary.sessionId,
      day: today,
      outcomes: summary.retestOutcomes,
    });
    let ledger = applied.ledger;
    if (applied.marked.length > 0) {
      track(AnalyticsEvents.retestMarked, { count: applied.marked.length, kind: summary.kind });
    }
    if (applied.resolved.length > 0) {
      track(AnalyticsEvents.retestCorrected, {
        count: applied.resolved.length,
        kind: summary.kind,
      });
    }
    const candidate = findTomorrowCandidate(ledger.records, ledger.refusals, today);
    if (candidate) {
      ledger = recordTomorrowProposal(ledger, candidate.pointKey, today);
      track(AnalyticsEvents.tomorrowSessionProposed, {
        pointKey: candidate.pointKey,
        errorCount: candidate.errorCount,
        sessionCount: candidate.sessionCount,
      });
    }
    writeRetestLedger(ledger);
    setRetest({ resolved: applied.resolved, candidate, decided: null });
  }, [summary.sessionId, summary.retestOutcomes, summary.kind]);

  // Lot 0 (mesure) : le bilan de fin de session a été vu — une fois par
  // montage du panneau, quel que soit le mode qui l'affiche.
  const summaryViewedRef = useRef(false);
  useEffect(() => {
    if (summaryViewedRef.current) return;
    summaryViewedRef.current = true;
    track(AnalyticsEvents.sessionSummaryViewed, { kind: summary.kind });
  }, [summary.kind]);

  const decideTomorrow = (accept: boolean) => {
    const candidate = retest.candidate;
    if (!candidate) return;
    const today = parisDayId();
    const ledger = accept
      ? acceptTomorrowSession(readRetestLedger(), candidate, today)
      : refuseTomorrowSession(readRetestLedger(), candidate.pointKey, today);
    writeRetestLedger(ledger);
    track(
      accept ? AnalyticsEvents.tomorrowSessionAccepted : AnalyticsEvents.tomorrowSessionRefused,
      { pointKey: candidate.pointKey },
    );
    setRetest((prev) => ({ ...prev, decided: accept ? 'accepted' : 'refused' }));
  };

  const [progress, setProgress] = useState<SessionReturnProgress | null>(null);
  const [progressState, setProgressState] = useState<'loading' | 'ready' | 'unavailable'>('loading');

  useEffect(() => {
    let cancelled = false;
    // Plafond d'attente (audit général 2026-12-30) : les transitions
    // ci-dessous n'ont lieu que si l'action serveur se résout ou
    // échoue. Si elle ne se résout jamais (appel pendant indéfiniment
    // côté réseau / file d'actions), un visiteur anonyme restait
    // bloqué sur « Lecture du compte… » alors que l'action lui répond
    // `null` par construction. Au-delà du plafond, on bascule sur
    // l'état honnête « Sur cet appareil » — aucun chiffre inventé, et
    // un compte connecté dont la lecture aboutit avant le plafond
    // n'est pas affecté.
    const deadline = window.setTimeout(() => {
      if (!cancelled) {
        setProgressState((prev) => (prev === 'loading' ? 'unavailable' : prev));
      }
    }, 8000);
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
      window.clearTimeout(deadline);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [summary.kind]);

  const progression =
    progressState === 'ready' && progress
      ? progressionLine(progress, summary.kind)
      : progressState === 'loading'
        ? { value: 'Lecture du compte…', detail: 'Mission du jour, indice et série, depuis tes données réelles.' }
        : {
            value: 'Sur cet appareil',
            detail:
              'Progression du compte non affichée : connecte-toi pour retrouver mission du jour, indice de préparation et série d’un appareil à l’autre.',
          };

  const actionClass =
    'mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-ij-accent px-6 py-3.5 text-base font-bold text-ij-bg transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60';

  return (
    <section
      aria-label='Bilan de session et suite'
      data-testid='session-return-panel'
      className={cn('w-full rounded-2xl border border-ij-border bg-ij-surface px-5 py-5 text-left shadow-ij-card', className)}
    >
      <h2 className='[font-family:Georgia,serif] text-lg font-bold text-ij-text'>Ce que cette session change</h2>
      <div className='mt-3 divide-y divide-ij-border'>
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
      {summary.namedErrors.length > 0 ? (
        <div className='mt-4 border-t border-ij-border pt-4'>
          <p className='flex items-center gap-2 text-[15px] font-semibold text-ij-text'>
            <ListChecks className='size-4 text-ij-accent' aria-hidden />
            Erreurs de cette session, une par une
            <SectionCount
              value={summary.namedErrors.length}
              ariaLabel={`${summary.namedErrors.length} à re-tester`}
            />
          </p>
          <p className='mt-1 text-sm leading-relaxed text-ij-text-subtle'>
            Chacune est marquée « à re-tester » : elle ne passera « corrigée » qu’après un re-test
            réussi un autre jour, à froid.
          </p>
          <ul className='mt-3 space-y-2.5'>
            {summary.namedErrors.map((error) => (
              <li key={error.itemKey} className='rounded-xl bg-ij-bg px-3.5 py-3'>
                <p className='text-sm font-medium leading-snug text-ij-text'>{error.label}</p>
                <p className='mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-ij-text-subtle'>
                  <span>{error.pointLabel}</span>
                  {error.reference ? <span>· {error.reference}</span> : null}
                  <span className='rounded-full bg-ij-surface px-2 py-0.5 font-semibold text-ij-accent ring-1 ring-ij-accent/25'>
                    À re-tester
                  </span>
                </p>
                {error.review ? (
                  <div className='mt-2.5'>
                    <RevoirLaFicheLink
                      fondamentalSlug={error.review.fondamentalSlug}
                      ficheSection={error.review.ficheSection ?? null}
                    />
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {retest.resolved.length > 0 ? (
        <div className='mt-4 border-t border-ij-border pt-4'>
          <p className='flex items-center gap-2 text-[15px] font-semibold text-ij-text'>
            <CheckCircle2 className='size-4 text-ij-accent' aria-hidden />
            Corrigées à froid
            <SectionCount
              value={retest.resolved.length}
              ariaLabel={`${retest.resolved.length} corrigée${retest.resolved.length > 1 ? 's' : ''}`}
            />
          </p>
          <ul className='mt-2 space-y-1.5'>
            {retest.resolved.map((record) => (
              <li key={record.itemKey} className='text-sm leading-relaxed text-ij-text'>
                {record.label}{' '}
                <span className='rounded-full bg-ij-accent-soft px-2 py-0.5 text-[13px] font-semibold text-ij-accent'>
                  Corrigée
                </span>
              </li>
            ))}
          </ul>
          <p className='mt-1.5 text-sm text-ij-text-subtle'>
            Re-testées aujourd’hui après un échec d’un jour précédent, et réussies sans aide.
          </p>
        </div>
      ) : null}
      {retest.candidate && !retest.decided ? (
        <div className='mt-4 rounded-xl border border-ij-accent/30 bg-ij-bg px-4 py-4'>
          <p className='flex items-center gap-2 text-[15px] font-semibold text-ij-text'>
            <Sparkles className='size-4 text-ij-accent' aria-hidden />
            Une session ciblée demain ?
          </p>
          <p className='mt-1.5 text-sm leading-relaxed text-ij-text'>
            {retest.candidate.justification}.
          </p>
          <p className='mt-1 text-sm leading-relaxed text-ij-text-subtle'>
            Si tu acceptes, elle prend la place d’un bloc de ta mission de demain — rien ne
            s’ajoute, et tes cartes dues gardent la priorité. Aucune heure imposée : elle
            t’attendra au tableau de bord.
          </p>
          <div className='mt-3 flex flex-wrap gap-2'>
            <button
              type='button'
              onClick={() => decideTomorrow(true)}
              className='min-h-11 rounded-xl bg-ij-accent px-4 py-2.5 text-sm font-bold text-ij-bg transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
            >
              Oui, demain
            </button>
            <button
              type='button'
              onClick={() => decideTomorrow(false)}
              className='min-h-11 rounded-xl bg-ij-surface px-4 py-2.5 text-sm font-semibold text-ij-text ring-1 ring-ij-border transition hover:bg-ij-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
            >
              Non merci
            </button>
          </div>
        </div>
      ) : null}
      {retest.decided ? (
        <p className='mt-4 rounded-xl bg-ij-accent-soft px-4 py-3 text-sm leading-relaxed text-ij-text'>
          {retest.decided === 'accepted'
            ? 'C’est noté : la session ciblée sera dans ta mission de demain, à la place d’un bloc. Tes cartes dues gardent la priorité.'
            : 'C’est noté, sans pénalité : ce point ne te sera pas reproposé pendant 7 jours.'}
        </p>
      ) : null}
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
        <p className='mt-2 text-center text-sm text-ij-text-subtle'>{nextAction.detail}</p>
      ) : null}
    </section>
  );
}
