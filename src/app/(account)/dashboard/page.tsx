import Link from 'next/link';

import { AccountDashboardSection } from '@/components/account/AccountDashboardSection';
import { DashboardNextAction } from '@/components/dashboard/DashboardNextAction';
import { StreakCard } from '@/components/gamification/StreakCard';
import { LoginResumeCard } from '@/components/onboarding/LoginResumeCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { fasciculesList, themeShortLabel } from '@/data/fascicules-list';
import { getSession } from '@/features/account/controllers/get-session';
import { getModules, getRecentQuizAttempts, getRevisionStats } from '@/features/examenopj/controllers/get-dashboard-data';
import { getGamificationData } from '@/features/gamification/controllers/get-gamification-data';
import { getOnboardingPlan } from '@/features/onboarding/actions/onboarding-actions';
import { getLoginResumeData } from '@/features/onboarding/controllers/get-login-resume';
import { getCoursPathForFascicule, getQuizPathForFascicule } from '@/lib/content/fascicule-cours-map';
import { getTodayReviews, getUserFullProgress, pickNextLessonFromProgress } from '@/lib/learningPath';
import { getDashboardStats } from '@/lib/supabase/dashboard-queries';

import { DashboardStatsGauges } from './dashboard-stats-gauges';

function formatQuizMode(row: { mode: string; fascicule_num: number | null; domain_key: string | null }): string {
  if ((row.mode === 'fascicule' || row.mode === 'module') && row.fascicule_num != null) {
    return themeShortLabel(row.fascicule_num);
  }
  if (row.mode === 'domain' && row.domain_key) return row.domain_key;
  if (row.mode === 'global') return 'Global';
  return row.mode;
}

function fasciculeModuleFromAttempt(row: { mode: string; fascicule_num: number | null }) {
  if ((row.mode !== 'fascicule' && row.mode !== 'module') || row.fascicule_num == null) return null;
  return fasciculesList.find((f) => f.numero === row.fascicule_num) ?? null;
}

export default async function DashboardPage() {
  const session = await getSession();
  const [modules, revisionStats, recentAttempts, gamification, loginResume, onboardingPlan, todayReviews, pathProgress, dashboardStats] =
    session
      ? await Promise.all([
          getModules(),
          getRevisionStats(session.user.id),
          getRecentQuizAttempts(session.user.id, 1),
          getGamificationData(session.user.id),
          getLoginResumeData(session.user.id),
          getOnboardingPlan(),
          getTodayReviews(session.user.id),
          getUserFullProgress(session.user.id).catch(() => [] as Awaited<ReturnType<typeof getUserFullProgress>>),
          getDashboardStats(session.user.id),
        ])
      : await Promise.all([
          getModules(),
          Promise.resolve(null),
          Promise.resolve([]),
          Promise.resolve(null),
          Promise.resolve(null),
          Promise.resolve(null),
          Promise.resolve([]),
          Promise.resolve([]),
          Promise.resolve(null),
        ]);

  const todayReviewCount = todayReviews.length;
  const userName = session
    ? (session.user.user_metadata as { full_name?: string } | null)?.full_name?.trim() ||
      session.user.email?.split('@')[0] ||
      null
    : null;
  const streakDays = gamification?.streak?.currentStreak ?? 0;

  const lastAttempt = recentAttempts[0] ?? null;
  const lastModuleMeta = lastAttempt ? fasciculeModuleFromAttempt(lastAttempt) : null;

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

  return (
    <AccountDashboardSection spacing='relaxed'>
      {session ? (
        <DashboardNextAction
          loginResume={loginResume}
          streak={streakDays}
          todayReviews={todayReviewCount}
          userName={userName}
          nextLesson={nextLesson}
        />
      ) : null}

      {session && dashboardStats ? <DashboardStatsGauges stats={dashboardStats} /> : null}

      {session ? (
        <section className='h-card p-5 sm:p-6' aria-labelledby='dashboard-chemin-title'>
          <p className='h-eyebrow'>Parcours guidé</p>
          <h2 id='dashboard-chemin-title' className='mt-1.5 text-xl font-bold tracking-tight text-ij-text'>
            Votre chemin, étape par étape
          </h2>
          <ol className='mt-4 divide-y divide-ij-border'>
            <li className='flex min-h-11 flex-wrap items-center gap-3 py-3'>
              <span className='flex size-8 shrink-0 items-center justify-center rounded-full bg-ij-accent-soft font-ij-serif text-sm font-bold text-ij-accent' aria-hidden>1</span>
              <span className='min-w-0 flex-1'>
                <span className='block font-semibold text-ij-text'>Fondamentaux</span>
                <span className='block text-sm text-ij-text-muted'>46 fiches et synthèses, en accès libre.</span>
              </span>
              <Link href='/fondamentaux' className='text-sm font-semibold text-ij-accent hover:underline hover:underline-offset-4'>Ouvrir</Link>
            </li>
            <li className='flex min-h-11 flex-wrap items-center gap-3 py-3'>
              <span className='flex size-8 shrink-0 items-center justify-center rounded-full bg-ij-accent-soft font-ij-serif text-sm font-bold text-ij-accent' aria-hidden>2</span>
              <span className='min-w-0 flex-1'>
                <span className='block font-semibold text-ij-text'>
                  {nextLesson ? nextLesson.title : 'Parcours OPJ'}
                </span>
                <span className='block text-sm text-ij-text-muted'>
                  {nextLesson
                    ? nextLesson.kind === 'needs_review'
                      ? 'Étape à réviser dans votre parcours.'
                      : 'Prochaine étape de votre parcours.'
                    : 'Leçons guidées, dans l’ordre du programme.'}
                </span>
              </span>
              <Link href={nextLesson?.href ?? '/dashboard/parcours'} className='text-sm font-semibold text-ij-accent hover:underline hover:underline-offset-4'>
                {nextLesson ? 'Continuer' : 'Ouvrir'}
              </Link>
            </li>
            <li className='flex min-h-11 flex-wrap items-center gap-3 py-3'>
              <span className='flex size-8 shrink-0 items-center justify-center rounded-full bg-ij-accent-soft font-ij-serif text-sm font-bold text-ij-accent' aria-hidden>3</span>
              <span className='min-w-0 flex-1'>
                <span className='block font-semibold text-ij-text'>Révisions dues</span>
                <span className='block text-sm text-ij-text-muted'>
                  {todayReviewCount > 0
                    ? `${todayReviewCount} révision${todayReviewCount > 1 ? 's' : ''} à faire aujourd’hui.`
                    : 'Aucune révision due aujourd’hui.'}
                  {revisionStats ? ` ${revisionStats.mastered} élément${revisionStats.mastered > 1 ? 's' : ''} maîtrisé${revisionStats.mastered > 1 ? 's' : ''}.` : ''}
                </span>
              </span>
              <Link href='/entrainement/flashcards' className='text-sm font-semibold text-ij-accent hover:underline hover:underline-offset-4'>Réviser</Link>
            </li>
            <li className='flex min-h-11 flex-wrap items-center gap-3 py-3'>
              <span className='flex size-8 shrink-0 items-center justify-center rounded-full bg-ij-accent-soft font-ij-serif text-sm font-bold text-ij-accent' aria-hidden>4</span>
              <span className='min-w-0 flex-1'>
                <span className='block font-semibold text-ij-text'>Enquêtes, PV et examen blanc</span>
                <span className='block text-sm text-ij-text-muted'>
                  Enquête Alpha en exemple gratuit ; les ateliers complets sont Premium, sans verrouiller le reste de votre parcours.
                </span>
              </span>
              <Link href='/enquetes' className='text-sm font-semibold text-ij-accent hover:underline hover:underline-offset-4'>Voir</Link>
            </li>
          </ol>
        </section>
      ) : null}

      <header>
        <div className='flex flex-wrap items-center gap-2'>
          <h1 className='text-2xl font-bold tracking-tight text-ds-text-primary sm:text-3xl'>Bienvenue sur ExamenOPJ</h1>
          <Badge variant='examen' className='text-xs'>
            {fasciculesList.length} thèmes au programme
          </Badge>
        </div>
        <p className='mt-1.5 max-w-3xl text-sm leading-relaxed text-ds-text-muted'>
          Chaque fiche cours indique le poids du thème aux Épreuves 1–3 et renvoie vers quiz, articulation et sujets blancs
          associés. Utilisez les raccourcis ci-dessous pour enchaîner théorie et entraînement.
        </p>
        <form action='/infractions' method='get' role='search' className='mt-4 max-w-xl'>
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
              className='inline-flex min-h-11 shrink-0 items-center rounded-lg bg-ij-accent px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90'
            >
              Rechercher
            </button>
          </div>
        </form>
      </header>

      {/* Streak widget */}
      {gamification && gamification.streak.currentStreak > 0 && (
        <div className='md:w-80'>
          <StreakCard streak={gamification.streak} />
        </div>
      )}

      <div className='grid gap-3 sm:grid-cols-2 xl:grid-cols-4'>
        {[
          { titre: 'Parcours OPJ', href: '/dashboard/parcours' },
          { titre: 'Fondamentaux', href: '/fondamentaux' },
          { titre: 'Les enquêtes', href: '/enquetes' },
          { titre: 'Entraînement', href: '/entrainement' },
          { titre: 'Les épreuves', href: '/epreuves' },
          { titre: 'Réviser les infractions', href: '/dashboard/infractions' },
          { titre: 'Ma progression', href: '/dashboard/progression' },
          { titre: 'Recherche', href: '/dashboard/recherche' },
        ].map((item) => (
          <Button key={item.href} asChild variant='secondary' className='min-h-11 w-full justify-start'>
            <Link href={item.href}>{item.titre}</Link>
          </Button>
        ))}
      </div>

      {/* Reprise de session (Login Resume) */}
      {loginResume && <LoginResumeCard resume={loginResume} />}

      {/* Session classique si pas de resume actif */}
      {loginResume && !loginResume.showResume && (
        <Card className='h-card shadow-none'>
          <CardHeader>
            <CardTitle className='text-ds-text-primary '>Reprendre la session</CardTitle>
            <CardDescription className='text-ds-text-muted '>
              Recommandation basée sur votre activité enregistrée sur le compte.
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-3 text-sm text-ds-text-primary '>
            {lastAttempt ? (
              <>
                <p>
                  Dernier quiz : <span className='font-semibold text-ij-accent'>{formatQuizMode(lastAttempt)}</span> -
                  {` ${lastAttempt.score}/${lastAttempt.total} `}
                  ({Number(lastAttempt.percent).toFixed(0)} %)
                </p>
                <div className='flex flex-wrap gap-2'>
                  {lastModuleMeta ? (
                    <>
                      <Button asChild className='bg-ij-accent hover:bg-ij-accent'>
                        <Link href='/fondamentaux'>
                          Revoir les fondamentaux ({formatQuizMode(lastAttempt)})
                        </Link>
                      </Button>
                      <Button asChild variant='secondary'>
                        <Link href={`/quiz?mode=module&f=${lastModuleMeta.id}`}>Quiz sur ce thème</Link>
                      </Button>
                    </>
                  ) : (
                    <Button asChild className='bg-ij-accent hover:bg-ij-accent'>
                      <Link href='/quiz'>Continuer les quiz</Link>
                    </Button>
                  )}
                </div>
              </>
            ) : (
              <>
                <p>Aucune session enregistrée pour le moment. Commencez un premier entraînement ciblé.</p>
                <Button asChild className='bg-ij-accent hover:bg-ij-accent'>
                  <Link href='/dashboard/infractions'>Démarrer mon premier quiz</Link>
                </Button>
              </>
            )}

            {revisionStats ? (
              <div className='flex flex-wrap gap-2 pt-1'>
                <Badge variant='outline'>Révisions dues: {revisionStats.revisionDue}</Badge>
                <Badge variant='outline'>Maîtrisées: {revisionStats.mastered}</Badge>
                <Badge variant='outline'>Score moyen: {revisionStats.averageScore.toFixed(2)} / 5</Badge>
              </div>
            ) : null}
          </CardContent>
        </Card>
      )}

      {/* Plan personnalisé (si onboarding complété) OU plan statique */}
      {onboardingPlan ? (
        <Card className='h-card shadow-none'>
          <CardHeader>
            <CardTitle className='text-ds-text-primary '>Votre plan personnalisé</CardTitle>
            <CardDescription className='text-ds-text-muted '>
              Basé sur votre diagnostic — Niveau : {onboardingPlan.level} ({onboardingPlan.score}/5) — {onboardingPlan.plan.total_weeks} semaines
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-3'>
            {onboardingPlan.plan.phases.map((phase) => (
              <div
                key={phase.phase_number}
                className='rounded-lg border border-ds-border bg-ds-bg-secondary/80 p-3'
              >
                <div className='mb-1.5 flex items-center gap-2'>
                  <span className='flex h-5 w-5 items-center justify-center rounded-full bg-ij-accent text-[10px] font-bold text-ij-bg'>
                    {phase.phase_number}
                  </span>
                  <p className='text-sm font-semibold text-ds-text-primary '>{phase.name}</p>
                  <span className='ml-auto text-xs text-ds-text-muted '>
                    {phase.duration_weeks} sem. — {phase.daily_time_minutes} min/j
                  </span>
                </div>
                <ul className='space-y-0.5'>
                  {phase.topics.map((t) => (
                    <li key={t.id} className='flex items-start gap-1.5 text-xs text-ds-text-muted '>
                      <span className='text-ij-accent'>•</span>
                      <span>
                        {t.name}
                        {t.items_per_week ? ` (${t.items_per_week}/semaine)` : ''}
                        {t.frequency ? ` — ${t.frequency}` : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : (
        <Card className='h-card shadow-none'>
          <CardHeader>
            <CardTitle className='text-ds-text-primary '>Plan de départ recommandé</CardTitle>
            <CardDescription className='text-ds-text-muted '>
              Une trajectoire simple pour les premières sessions de révision.
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-2 text-sm text-ds-text-primary '>
            <p>1. Parcourez les fondamentaux : cadres, GAV, perquisitions, fiches thématiques.</p>
            <p>2. Enchaînez avec quiz / flashcards sur le même thème depuis l’entraînement.</p>
            <p>3. À mi-parcours : une enquête type ; en fin : mise en situation sur les trois épreuves.</p>
          </CardContent>
        </Card>
      )}

      <div className='flex flex-wrap items-center justify-between gap-3'>
        <h2 className='text-xl font-semibold text-ds-text-primary '>Thèmes du programme</h2>
        <Button
          asChild
          variant='outline'
          className='border-ds-border bg-ds-bg-secondary text-ds-text-primary hover:bg-ds-bg-elevated'
        >
          <Link href='/fondamentaux'>Voir les fiches</Link>
        </Button>
      </div>

      <div className='grid gap-3 md:grid-cols-2 xl:grid-cols-3'>
        {featuredModules.map((module) => (
          <Card
            key={module.numero}
            className='h-card flex flex-col shadow-none transition-transform duration-200 motion-safe:hover:-translate-y-0.5'
          >
            <CardHeader>
              <div className='flex items-center justify-between gap-2'>
                <Badge variant='outline' className='text-[10px] uppercase tracking-wider'>
                  {themeShortLabel(module.numero)}
                </Badge>
                <span className='text-[10px] font-semibold uppercase tracking-wider text-ds-text-muted'>
                  {module.domaineLabel}
                </span>
              </div>
              <CardTitle className='mt-2 text-ds-text-primary '>
                {module.titre}
              </CardTitle>
              <CardDescription className='text-ds-text-muted '>
                {module.description}
              </CardDescription>
            </CardHeader>
            <CardContent className='mt-auto flex flex-wrap gap-2'>
              <Button asChild className='bg-ij-accent hover:bg-ij-accent'>
                <Link href={module.coursPath ?? '/fondamentaux'}>Ouvrir la fiche cours</Link>
              </Button>
              <Button
                asChild
                variant='outline'
                className='border-ds-border bg-ds-bg-secondary text-ds-text-primary hover:bg-ds-bg-elevated'
              >
                <Link href={module.quizPath}>Quiz du thème</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </AccountDashboardSection>
  );
}
