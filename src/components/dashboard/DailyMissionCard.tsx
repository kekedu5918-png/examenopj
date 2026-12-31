'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

import { ExamSessionPicker } from '@/components/account/ExamSessionPicker';
import { useAnimatedCounter, usePrefersReducedMotionSafe } from '@/hooks/use-animated-counter';
import { AnalyticsEvents, track } from '@/lib/analytics/events';
import type { DailyHabit } from '@/lib/daily-habit';
import { buildExamCompass } from '@/lib/exam-compass';
import {
  applyChaineProgressToMission,
  applyTargetedSessionToMission,
  type DailyMission,
} from '@/lib/mission';
import { countChaineSessionsOnDay, readRetestLedger, writeRetestLedger } from '@/lib/retest';
import { countPointOutcomesOnDay } from '@/lib/tomorrow-session';

/**
 * Mission du jour réelle (3 quêtes composées côté serveur depuis les
 * données du compte) et série à repos protégé, sans culpabilisation :
 * un jour de repos ne casse rien, et une série terminée se recommence
 * simplement à la prochaine session.
 *
 * Session ciblée acceptée la veille (chantier 2) : le registre local des
 * erreurs est lu sur l'appareil où l'acceptation a eu lieu, et la quête
 * ciblée REMPLACE un bloc de la mission serveur (budget fermé, dues SM-2
 * intouchables) via `applyTargetedSessionToMission` — la mission
 * affichée reste plafonnée à 3 quêtes.
 */
const WEEKDAY_SHORT = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'narrow',
  timeZone: 'UTC',
});
const DAY_LONG = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
});

/**
 * Badge boussole (Lot 1 « Duolingo / Apple ») : dérivation partagée
 * `buildExamCompass` — mêmes libellés que l'accueil connecté, zéro
 * écart entre écrans. Janvier : libellés historiques exacts ; juin :
 * ligne « repère de planification » (elle n'existait pas avant ce
 * lot : la session de juin n'affichait aucun repère) ; épreuve
 * passée → aucun badge, jamais de « J-0 » éternel.
 */

/**
 * Doctrine de l'arriéré SM-2 (lot 7) : affichée uniquement quand la
 * quête dues du jour est réellement plafonnée (le détail de la quête
 * dit « X cartes sur Y dues » avec Y > cible). Le plafond interpolé est
 * la cible réellement appliquée à cette mission (5 en gratuit, 10 en
 * accès complet sur un jour neuf) — jamais un chiffre supposé.
 */
function dueCapDoctrine(mission: DailyMission): string | null {
  const dueQuest = mission.quests.find((q) => q.kind === 'due_cards');
  if (!dueQuest) return null;
  const totalDue = /sur (\d+) dues/.exec(dueQuest.detail)?.[1];
  if (!totalDue || Number(totalDue) <= dueQuest.target) return null;
  return `Un jour manqué décale la mission, il ne la double pas. Les révisions dues restent dues — la mission n’en met que ${dueQuest.target} par jour, dans l’ordre des plus en retard ; le reste attend demain, rien n’est perdu et rien ne s’ajoute en rattrapage.`;
}

type Quest = DailyMission['quests'][number];

/**
 * Ligne de quête (lot « fluidité ») : le compteur de progression défile
 * de l'ancienne valeur vers la nouvelle quand la quête avance pendant
 * l'affichage (ex. registre local relu après montage), et la coche se
 * dessine brièvement UNIQUEMENT lors d'une transition todo → done
 * survenue pendant la session d'affichage — une quête déjà terminée au
 * premier rendu garde sa coche statique. Le `aria-label` du lien porte
 * toujours les valeurs finales réelles ; le compteur visuel est masqué
 * aux lecteurs d'écran pour ne jamais annoncer de valeur transitoire.
 */
function QuestRow({
  quest,
  index,
  isNext,
}: {
  quest: Quest;
  index: number;
  isNext: boolean;
}) {
  const displayedProgress = useAnimatedCounter(quest.progress);
  const reducedMotion = usePrefersReducedMotionSafe();
  const prevStatusRef = useRef(quest.status);
  const [justDone, setJustDone] = useState(false);

  useEffect(() => {
    const prev = prevStatusRef.current;
    prevStatusRef.current = quest.status;
    if (prev !== 'done' && quest.status === 'done') {
      // Lot 0 (mesure) : complétion observée pendant l'affichage. La
      // source fiable des complétions reste le journal serveur ; cet
      // événement date la transition vue par le candidat.
      track(AnalyticsEvents.missionQuestCompleted, { kind: quest.kind });
      if (!reducedMotion) {
        setJustDone(true);
      }
    }
  }, [quest.status, reducedMotion, quest.kind]);

  return (
    <li>
      <Link
        href={quest.href}
        onClick={() => {
          // Lot 0 : un démarrage = une quête non terminée qu'on ouvre.
          // Rouvrir une quête déjà terminée n'est pas un démarrage
          // (correctif D2 de l'évaluation indépendante).
          if (quest.status !== 'done') {
            track(AnalyticsEvents.missionQuestStarted, { kind: quest.kind });
          }
        }}
        className={
          isNext
            ? 'group -mx-2 flex min-h-11 items-center gap-3.5 rounded-lg bg-ij-accent-soft px-2 py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
            : 'group flex min-h-11 items-center gap-3.5 rounded-lg py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
        }
        aria-label={`${quest.label} — ${quest.progress} sur ${quest.target} ${quest.unit}${quest.status === 'done' ? ', terminé' : isNext ? ', prochaine action' : ''}`}
      >
        <span
          className={
            quest.status === 'done'
              ? `flex size-8 shrink-0 items-center justify-center rounded-full bg-ij-accent text-ij-bg${justDone ? ' quest-check-draw' : ''}`
              : 'flex size-8 shrink-0 items-center justify-center rounded-full border border-ij-border font-ij-serif text-sm font-bold text-ij-accent'
          }
          aria-hidden
        >
          {quest.status === 'done' ? <Check className='size-4' /> : index + 1}
        </span>
        <span className='min-w-0 flex-1'>
          <span className='block font-semibold leading-snug text-ij-text'>
            {quest.label}
            {isNext ? (
              <span className='ml-2 rounded-full bg-ij-accent px-2 py-0.5 align-middle text-xs font-semibold text-ij-bg'>
                Prochaine action
              </span>
            ) : null}
          </span>
          <span className='mt-0.5 block text-[15px] leading-snug text-ij-text-muted'>{quest.detail}</span>
        </span>
        <span className='shrink-0 text-sm tabular-nums text-ij-text-muted' aria-hidden='true'>
          {displayedProgress}/{quest.target} {quest.unit}
        </span>
        <ArrowRight className='hidden size-4 shrink-0 text-ij-text-subtle transition-transform motion-safe:group-hover:translate-x-0.5 sm:block' aria-hidden />
      </Link>
    </li>
  );
}

export function DailyMissionCard({ habit }: { habit: DailyHabit }) {
  const { streak } = habit;
  const [mission, setMission] = useState<DailyMission>(habit.mission);
  const compass = buildExamCompass({
    examPhase: habit.examPhase,
    daysUntilExam: habit.daysUntilExam,
    examSessionId: habit.examSessionId,
    examSessionIsPlanningAnchor: habit.examSessionIsPlanningAnchor,
    questsTotal: mission.quests.length,
  });
  const badge = compass.line;
  const doctrine = dueCapDoctrine(mission);

  // Lot 0 (mesure) : la mission a été vue, avec son état serveur initial.
  // Si elle est déjà terminée à la vue, `mission_completed` est émis
  // avec `observed: 'view'` ; s'il se termine pendant l'affichage, avec
  // `observed: 'transition'` (effet des corrections locales). Dans les
  // deux cas, c'est un signal d'observation : le décompte de référence
  // des complétions reste le journal serveur (correctif D2).
  const viewedRef = useRef(false);
  useEffect(() => {
    if (viewedRef.current) return;
    viewedRef.current = true;
    track(AnalyticsEvents.missionViewed, {
      questsDone: habit.mission.completedCount,
      questsTotal: habit.mission.quests.length,
      phase: habit.examPhase ?? 'aucune',
      complete: habit.mission.isComplete,
    });
    if (habit.mission.isComplete) {
      track(AnalyticsEvents.missionCompleted, {
        questsTotal: habit.mission.quests.length,
        phase: habit.examPhase ?? 'aucune',
        observed: 'view',
      });
    }
  }, [habit.mission, habit.examPhase]);

  // Corrections locales de la mission serveur, depuis le registre des
  // erreurs de cet appareil (le serveur ne peut pas le lire) :
  // 1. progression réelle de la quête « chaine » — les chaînes terminées
  //    aujourd'hui y sont les seules persistées (sessions traitées par
  //    `ChaineClient`, comptées par `countChaineSessionsOnDay`) ;
  // 2. insertion de la session ciblée acceptée pour aujourd'hui, si elle
  //    existe. Progression relue depuis les résultats réels du jour sur
  //    le point ciblé.
  useEffect(() => {
    const ledger = readRetestLedger();
    let next = applyChaineProgressToMission(
      habit.mission,
      countChaineSessionsOnDay(ledger, habit.mission.parisDay),
    );
    const accepted = ledger.accepted;
    if (accepted && accepted.targetDay === habit.mission.parisDay) {
      const progress = countPointOutcomesOnDay(
        ledger.records,
        accepted.pointKey,
        accepted.targetDay,
      );
      next = applyTargetedSessionToMission(next, accepted, progress);
      const targetedQuest = next.quests.find((q) => q.kind === 'targeted_session');
      if (targetedQuest?.status === 'done' && !accepted.completionTracked) {
        track(AnalyticsEvents.tomorrowSessionCompleted, { pointKey: accepted.pointKey });
        writeRetestLedger({
          ...ledger,
          accepted: { ...accepted, completionTracked: true },
        });
      }
    }
    if (next.isComplete && !habit.mission.isComplete) {
      // Lot 0 (mesure) : la mission vient de se terminer pendant
      // l'affichage (corrections locales du registre de l'appareil).
      track(AnalyticsEvents.missionCompleted, {
        questsTotal: next.quests.length,
        phase: habit.examPhase ?? 'aucune',
        observed: 'transition',
      });
    }
    if (next !== habit.mission) setMission(next);
  }, [habit.mission, habit.examPhase]);
  const nextQuestId = mission.quests.find((q) => q.status === 'todo')?.id ?? null;
  // Compteurs animés (lot « fluidité ») : première valeur affichée telle
  // quelle, défilement uniquement lors d'un changement en cours
  // d'affichage ; l'aria des zones concernées porte la valeur finale.
  const animatedCompletedCount = useAnimatedCounter(mission.completedCount);
  const animatedStreak = useAnimatedCounter(streak.currentStreak);
  const animatedXp = useAnimatedCounter(habit.xpTotal ?? 0);
  const streakBadgeLabel = `Série ${streak.currentStreak} jour${streak.currentStreak > 1 ? 's' : ''}${
    habit.xpTotal !== null ? ` · ${habit.xpTotal.toLocaleString('fr-FR')} XP` : ''
  }`;

  const streakLine =
    streak.status === 'done_today'
      ? `Série de ${streak.currentStreak} jour${streak.currentStreak > 1 ? 's' : ''} — aujourd’hui est validé. Demain peut être un jour de repos, elle tiendra.`
      : streak.status === 'to_do'
        ? `Série de ${streak.currentStreak} jour${streak.currentStreak > 1 ? 's' : ''} — une session aujourd’hui ou demain la prolonge, le repos est protégé.`
        : streak.status === 'last_chance_today'
          ? `Série de ${streak.currentStreak} jour${streak.currentStreak > 1 ? 's' : ''} — hier était le repos protégé ; une courte session aujourd’hui la prolonge, sinon elle repartira à la prochaine.`
          : streak.status === 'broken'
            ? 'La série précédente est terminée, ce n’est pas grave : la prochaine session en démarre une nouvelle.'
            : 'Votre série démarre à la première session. Un jour de repos entre deux sessions ne la cassera pas.';

  return (
    <section className='h-card p-4 sm:p-6' aria-labelledby='dashboard-mission-title'>
      {badge ? (
        <p className='mb-3 inline-block rounded-full bg-ij-accent-soft px-3 py-1 text-sm font-semibold text-ij-accent'>
          {badge}
        </p>
      ) : null}
      <ExamSessionPicker variant='inline' />
      {habit.examPhase === 'simulations' ? (
        <p className='mt-3 rounded-lg bg-ij-accent-soft px-3 py-2.5'>
          <Link
            href='/methodologie/derniers-jours'
            className='inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ij-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Dernière semaine : ton écran de sortie
            <ArrowRight className='size-4' aria-hidden />
          </Link>
        </p>
      ) : (
        <p className='mt-1'>
          <Link
            href='/methodologie/derniers-jours'
            className='inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 py-2 text-sm font-medium text-ij-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Derniers jours : l’écran de sortie
            <ArrowRight className='size-4' aria-hidden />
          </Link>
        </p>
      )}
      <div className='flex flex-wrap items-end justify-between gap-3'>
        <div>
          <p className='h-eyebrow'>
            Mission du jour ·{' '}
            <span role='text' aria-label={`${mission.completedCount}/${mission.quests.length} quêtes`}>
              <span aria-hidden='true'>
                {animatedCompletedCount}/{mission.quests.length} quêtes
              </span>
            </span>
            {compass.missionDurationLabel && !mission.isComplete ? (
              <span
                role='text'
                aria-label={`durée indicative de la mission complète : ${compass.missionDurationLabel}`}
              >
                {' · '}
                <span aria-hidden='true'>{compass.missionDurationLabel}</span>
              </span>
            ) : null}
          </p>
          <h2 id='dashboard-mission-title' className='mt-1.5 font-ij-serif text-lg font-bold tracking-tight text-ij-text'>
            {mission.isComplete ? 'Mission terminée, beau travail' : 'Trois gestes, puis c’est terminé'}
          </h2>
        </div>
        <span
          className='rounded-full border border-ij-border px-3 py-1 text-sm text-ij-text-muted'
          role='text'
          aria-label={streakBadgeLabel}
        >
          <span aria-hidden='true'>
            Série <strong className='tabular-nums text-ij-text'>{animatedStreak}</strong> jour
            {streak.currentStreak > 1 ? 's' : ''}
            {habit.xpTotal !== null ? (
              <>
                {' · '}
                <strong className='tabular-nums text-ij-text'>{animatedXp.toLocaleString('fr-FR')}</strong> XP
              </>
            ) : null}
          </span>
        </span>
      </div>

      <ol className='mt-4 divide-y divide-ij-border'>
        {mission.quests.map((quest, i) => (
          <QuestRow key={quest.id} quest={quest} index={i} isNext={quest.id === nextQuestId} />
        ))}
      </ol>

      <p className='mt-3 text-sm leading-relaxed text-ij-text-muted'>
        {streakLine}
        {mission.isComplete
          ? ` Bonus de mission crédité (${mission.completionBonusXp} XP).`
          : ` Chaque quête terminée vaut ${mission.quests[0]?.xpReward ?? 5} XP, mission complète +${mission.completionBonusXp} XP.`}
      </p>

      {doctrine ? (
        <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>{doctrine}</p>
      ) : null}

      <p className='mt-3'>
        <Link
          href='#ou-je-en-suis'
          className='inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 py-2 text-sm font-semibold text-ij-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
        >
          Où j’en suis
          <ArrowRight className='size-4' aria-hidden />
        </Link>
      </p>

      <ol
        className='mt-4 flex items-end gap-2'
        aria-label='Activité des 7 derniers jours'
      >
        {habit.activityWeek.map((day) => {
          const date = new Date(`${day.parisDay}T12:00:00Z`);
          return (
            <li
              key={day.parisDay}
              className='flex flex-col items-center gap-1'
              aria-label={`${DAY_LONG.format(date)} : ${day.active ? 'session enregistrée' : day.isToday ? 'pas encore de session' : 'repos ou sans session'}`}
            >
              <span
                aria-hidden
                className={
                  day.active
                    ? 'size-2.5 rounded-full bg-ij-accent'
                    : day.isToday
                      ? 'size-2.5 rounded-full border-2 border-ij-accent'
                      : 'size-2.5 rounded-full border border-ij-border-strong'
                }
              />
              <span
                aria-hidden
                className={
                  day.isToday
                    ? 'text-xs font-bold uppercase text-ij-text'
                    : 'text-xs uppercase text-ij-text-subtle'
                }
              >
                {WEEKDAY_SHORT.format(date)}
              </span>
            </li>
          );
        })}
        <li className='ml-2 pb-0.5 text-xs text-ij-text-muted'>
          7 derniers jours · un repos entre deux sessions ne casse rien
        </li>
      </ol>
    </section>
  );
}
