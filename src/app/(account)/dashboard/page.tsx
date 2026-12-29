import Link from 'next/link';

import { AccountDashboardSection } from '@/components/account/AccountDashboardSection';
import { DailyMissionCard } from '@/components/dashboard/DailyMissionCard';
import { DashboardNextAction } from '@/components/dashboard/DashboardNextAction';
import { OuJeEnSuisPanel } from '@/components/dashboard/OuJeEnSuisPanel';
import { ReadinessCard } from '@/components/dashboard/ReadinessCard';
import { TomorrowReturnCard } from '@/components/dashboard/TomorrowReturnCard';
import { fasciculesList, themeShortLabel } from '@/data/fascicules-list';
import { getSession } from '@/features/account/controllers/get-session';
import { getModules, getRecentQuizAttempts, getRevisionStats } from '@/features/examenopj/controllers/get-dashboard-data';
import { getDailyHabit } from '@/features/habit/get-daily-habit';
import { getOnboardingPlan } from '@/features/onboarding/actions/onboarding-actions';
import { getLoginResumeData } from '@/features/onboarding/controllers/get-login-resume';
import { getCoursPathForFascicule, getQuizPathForFascicule } from '@/lib/content/fascicule-cours-map';
import { getTodayReviews, getUserFullProgress, pickNextLessonFromProgress } from '@/lib/learningPath';


function formatQuizMode(row: { mode: string; fascicule_num: number | null; domain_key: string | null }): string {
  if ((row.mode === 'fascicule' || row.mode === 'module') && row.fascicule_num != null) {
    return themeShortLabel(row.fascicule_num);
  }
  if (row.mode === 'domain' && row.domain_key) return row.domain_key;
  if (row.mode === 'global') return 'Global';
  return row.mode;
}

export default async function DashboardPage() {
  const session = await getSession();
  const [modules, revisionStats, recentAttempts, loginResume, onboardingPlan, todayReviews, pathProgress] =
    session
      ? await Promise.all([
          getModules(),
          getRevisionStats(session.user.id),
          getRecentQuizAttempts(session.user.id, 1),
          getLoginResumeData(session.user.id),
          getOnboardingPlan(),
          getTodayReviews(session.user.id),
          getUserFullProgress(session.user.id).catch(() => [] as Awaited<ReturnType<typeof getUserFullProgress>>),
        ])
      : await Promise.all([
          getModules(),
          Promise.resolve(null),
          Promise.resolve([]),
          Promise.resolve(null),
          Promise.resolve(null),
          Promise.resolve([]),
          Promise.resolve([]),
        ]);

  const todayReviewCount = todayReviews.length;
  const userName = session
    ? (session.user.user_metadata as { full_name?: string } | null)?.full_name?.trim() ||
      session.user.email?.split('@')[0] ||
      null
    : null;

  const lastAttempt = recentAttempts[0] ?? null;

  /**
   * Cartes « Thèmes du programme » : on s'appuie sur la liste éditoriale des 18 fascicules OPJ
   * (`fasciculesList`) plutôt que sur la table Supabase `modules` qui peut être incomplète selon
   * l'environnement. On privilégie les thèmes pour lesquels une fiche cours markdown existe afin
   * que les boutons « Ouvrir la fiche cours » mènent réellement vers du contenu.
   */
  const featuredModules = fasciculesList
    .map((f) => ({
      numero: f.numero,
      titre: f.titre,
      description: f.accroche,
      domaineLabel: f.domaineLabel,
      coursPath: getCoursPathForFascicule(f.numero),
      quizPath: getQuizPathForFascicule(f.numero),
    }))
    .filter((m) => m.coursPath !== null)
    .slice(0, 6);

  const pathPick = pickNextLessonFromProgress(pathProgress);
  const nextLesson = pathPick
    ? { title: `${pathPick.moduleTitle} — ${pathPick.lessonTitle}`, href: pathPick.href, kind: pathPick.kind }
    : null;

  // Mission du jour, indice décomposé et série : données serveur réelles,
  // série source unique = journal d'activité (repos protégé).
  const habit = session
    ? await getDailyHabit(
        session.user.id,
        nextLesson ? { title: nextLesson.title, href: nextLesson.href } : null,
      ).catch(() => null)
    : null;

  return (
    <AccountDashboardSection spacing='normal' className='border-0 bg-transparent p-0 shadow-none'>
      {session ? (
        <DashboardNextAction
          loginResume={loginResume}
          todayReviews={todayReviewCount}
          userName={userName}
          nextLesson={nextLesson}
          habitAction={habit?.nextAction ?? null}
        />
      ) : null}

      {habit ? (
        <div className='grid items-start gap-4 lg:grid-cols-2'>
          <DailyMissionCard habit={habit} />
          <ReadinessCard readiness={habit.readiness} />
        </div>
      ) : null}

      {/* Ordre strict du Lot 1 : 1) prochain pas (ci-dessus),
          2) mission + indice, 3) « Demain », 4) preuves (« Où j'en
          suis »). Le plan statique d'onboarding reste sous la mission,
          plus bas dans la page. */}
      {habit ? (
        <TomorrowReturnCard tomorrow={habit.tomorrow} weakestTheme={habit.weakestTheme} />
      ) : null}

      {habit ? <OuJeEnSuisPanel habit={habit} /> : null}

      <form action='/infractions' method='get' role='search' className='max-w-xl'>
        <label htmlFor='dashboard-search' className='sr-only'>
          Rechercher une infraction dans le référentiel
        </label>
        <div className='flex items-center gap-2 rounded-xl border border-ij-border bg-ij-surface p-1.5 focus-within:border-ij-accent'>
          <input
            id='dashboard-search'
            name='q'
            type='search'
            placeholder='Rechercher une infraction, une qualification…'
            className='min-h-11 min-w-0 flex-1 bg-transparent px-2 text-base text-ij-text outline-none placeholder:text-ij-text-subtle'
          />
          <button
            type='submit'
            className='inline-flex min-h-11 shrink-0 items-center rounded-lg border border-ij-border px-4 py-2.5 text-sm font-semibold text-ij-text hover:border-ij-border-strong'
          >
            Rechercher
          </button>
        </div>
      </form>

      {/* Un seul prochain pas (lot C) : la reprise de session alimente
          DashboardNextAction en haut de page ; pas de seconde carte
          concurrente ici. */}

      {/* Dernière session : simple ligne d'état. Le seul prochain pas
          actionnable est DashboardNextAction en haut de page. */}
      {loginResume && !loginResume.showResume && lastAttempt ? (
        <section className='border-t border-ij-border pt-4' aria-labelledby='dashboard-session-title'>
          <h2 id='dashboard-session-title' className='text-base font-bold tracking-normal [word-spacing:0.05em] text-ij-text'>
            Dernière session
          </h2>
          <p className='mt-1 text-[15px] leading-relaxed text-ij-text-muted'>
            Dernier quiz : <span className='font-semibold text-ij-text'>{formatQuizMode(lastAttempt)}</span> —{' '}
            {lastAttempt.score}/{lastAttempt.total} ({Number(lastAttempt.percent).toFixed(0)} %)
            {revisionStats
              ? ` · Révisions dues : ${revisionStats.revisionDue} · Maîtrisées : ${revisionStats.mastered} · Score moyen : ${revisionStats.averageScore.toFixed(2)}/5`
              : ''}
          </p>
        </section>
      ) : null}

      {/* Plan + thèmes en listes plates (lot C) : fin des cartes dans les
          cartes, le prochain pas reste l'unique CTA primaire en haut. */}
      <section className='border-t border-ij-border pt-5' aria-labelledby='dashboard-plan-title'>
        <h2 id='dashboard-plan-title' className='text-xl font-bold tracking-tight text-ij-text'>
          {onboardingPlan ? 'Votre plan personnalisé' : 'Plan de départ recommandé'}
        </h2>
        <p className='mt-1 text-[15px] leading-relaxed text-ij-text-muted'>
          {onboardingPlan
            ? `Basé sur votre diagnostic — niveau ${onboardingPlan.level} (${onboardingPlan.score}/5), ${onboardingPlan.plan.total_weeks} semaines.`
            : 'Une trajectoire simple pour les premières sessions de révision.'}
        </p>
        {onboardingPlan ? (
          <ol className='mt-3 divide-y divide-ij-border'>
            {onboardingPlan.plan.phases.map((phase) => (
              <li key={phase.phase_number} className='py-3'>
                <div className='flex flex-wrap items-center gap-2'>
                  <span className='flex size-6 items-center justify-center rounded-full bg-ij-accent text-xs font-bold text-ij-bg' aria-hidden>
                    {phase.phase_number}
                  </span>
                  <p className='text-[15px] font-semibold text-ij-text'>{phase.name}</p>
                  <span className='ml-auto text-[13px] tabular-nums text-ij-text-muted'>
                    {phase.duration_weeks} sem. — {phase.daily_time_minutes} min/j
                  </span>
                </div>
                <ul className='mt-1.5 space-y-0.5 pl-8'>
                  {phase.topics.map((t) => (
                    <li key={t.id} className='flex items-start gap-1.5 text-[15px] leading-relaxed text-ij-text-muted'>
                      <span className='text-ij-accent' aria-hidden>•</span>
                      <span>
                        {t.name}
                        {t.items_per_week ? ` (${t.items_per_week}/semaine)` : ''}
                        {t.frequency ? ` — ${t.frequency}` : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        ) : (
          <ol className='mt-3 list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed text-ij-text'>
            <li>Parcourez les fondamentaux : cadres, GAV, perquisitions, fiches thématiques.</li>
            <li>Enchaînez avec quiz / flashcards sur le même thème depuis l’entraînement.</li>
            <li>À mi-parcours : une enquête type ; en fin : mise en situation sur les trois épreuves.</li>
          </ol>
        )}
      </section>

      <section className='border-t border-ij-border pt-5' aria-labelledby='dashboard-themes-title'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <h2 id='dashboard-themes-title' className='text-xl font-bold tracking-tight text-ij-text'>
            Thèmes du programme
          </h2>
          <Link
            href='/fondamentaux'
            className='inline-flex min-h-11 items-center rounded-lg border border-ij-border bg-ij-surface px-4 py-2 text-sm font-semibold text-ij-text transition-colors hover:border-ij-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Voir les fiches
          </Link>
        </div>
        <ul className='mt-2 divide-y divide-ij-border'>
          {featuredModules.map((module) => (
            <li key={module.numero} className='flex flex-wrap items-center gap-x-4 gap-y-2 py-3.5'>
              <div className='min-w-0 flex-1 basis-64'>
                <p className='text-xs font-semibold uppercase tracking-wider text-ij-text-muted'>
                  {themeShortLabel(module.numero)} · {module.domaineLabel}
                </p>
                <h3 className='mt-0.5 font-semibold leading-snug text-ij-text'>
                  <Link
                    href={module.coursPath ?? '/fondamentaux'}
                    className='inline-flex min-h-11 items-center underline-offset-4 hover:text-ij-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
                  >
                    {module.titre}
                  </Link>
                </h3>
                <p className='line-clamp-2 text-[15px] leading-relaxed text-ij-text-muted'>{module.description}</p>
              </div>
              <Link
                href={module.quizPath}
                className='inline-flex min-h-11 shrink-0 items-center rounded-lg px-3 py-2 text-sm font-semibold text-ij-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
              >
                Quiz du thème
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </AccountDashboardSection>
  );
}
