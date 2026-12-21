import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

import type { DailyHabit } from '@/lib/daily-habit';

/**
 * Mission du jour réelle (3 quêtes composées côté serveur depuis les
 * données du compte) et série à repos protégé, sans culpabilisation :
 * un jour de repos ne casse rien, et une série terminée se recommence
 * simplement à la prochaine session.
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

export function DailyMissionCard({ habit }: { habit: DailyHabit }) {
  const { mission, streak } = habit;
  const nextQuestId = mission.quests.find((q) => q.status === 'todo')?.id ?? null;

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
      <div className='flex flex-wrap items-end justify-between gap-3'>
        <div>
          <p className='h-eyebrow'>Mission du jour · {mission.completedCount}/{mission.quests.length} quêtes</p>
          <h2 id='dashboard-mission-title' className='mt-1.5 font-ij-serif text-lg font-bold tracking-tight text-ij-text'>
            {mission.isComplete ? 'Mission terminée, beau travail' : 'Trois gestes, puis c’est terminé'}
          </h2>
        </div>
        <span className='rounded-full border border-ij-border px-3 py-1 text-sm text-ij-text-muted'>
          Série <strong className='tabular-nums text-ij-text'>{streak.currentStreak}</strong> jour
          {streak.currentStreak > 1 ? 's' : ''}
          {habit.xpTotal !== null ? (
            <>
              {' · '}
              <strong className='tabular-nums text-ij-text'>{habit.xpTotal.toLocaleString('fr-FR')}</strong> XP
            </>
          ) : null}
        </span>
      </div>

      <ol className='mt-4 divide-y divide-ij-border'>
        {mission.quests.map((quest, i) => (
          <li key={quest.id}>
            <Link
              href={quest.href}
              className={
                quest.id === nextQuestId
                  ? 'group -mx-2 flex min-h-11 items-center gap-3.5 rounded-lg bg-ij-accent-soft px-2 py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
                  : 'group flex min-h-11 items-center gap-3.5 rounded-lg py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
              }
              aria-label={`${quest.label} — ${quest.progress} sur ${quest.target} ${quest.unit}${quest.status === 'done' ? ', terminé' : quest.id === nextQuestId ? ', prochaine action' : ''}`}
            >
              <span
                className={
                  quest.status === 'done'
                    ? 'flex size-8 shrink-0 items-center justify-center rounded-full bg-ij-accent text-white'
                    : 'flex size-8 shrink-0 items-center justify-center rounded-full border border-ij-border font-ij-serif text-sm font-bold text-ij-accent'
                }
                aria-hidden
              >
                {quest.status === 'done' ? <Check className='size-4' /> : i + 1}
              </span>
              <span className='min-w-0 flex-1'>
                <span className='block font-semibold leading-snug text-ij-text'>
                  {quest.label}
                  {quest.id === nextQuestId ? (
                    <span className='ml-2 rounded-full bg-ij-accent px-2 py-0.5 align-middle text-xs font-semibold text-ij-bg'>
                      Prochaine action
                    </span>
                  ) : null}
                </span>
                <span className='mt-0.5 block text-[15px] leading-snug text-ij-text-muted'>{quest.detail}</span>
              </span>
              <span className='shrink-0 text-sm tabular-nums text-ij-text-muted'>
                {quest.progress}/{quest.target} {quest.unit}
              </span>
              <ArrowRight className='hidden size-4 shrink-0 text-ij-text-subtle transition-transform motion-safe:group-hover:translate-x-0.5 sm:block' aria-hidden />
            </Link>
          </li>
        ))}
      </ol>

      <p className='mt-3 text-sm leading-relaxed text-ij-text-muted'>
        {streakLine}
        {mission.isComplete
          ? ` Bonus de mission crédité (${mission.completionBonusXp} XP).`
          : ` Chaque quête terminée vaut ${mission.quests[0]?.xpReward ?? 5} XP, mission complète +${mission.completionBonusXp} XP.`}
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
