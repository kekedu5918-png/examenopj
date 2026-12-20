import { redirect } from 'next/navigation';

import { AccountDashboardSection } from '@/components/account/AccountDashboardSection';
import { BadgesPanel } from '@/components/gamification/BadgesPanel';
import { CategoryProgress } from '@/components/gamification/CategoryProgress';
import { StreakCard } from '@/components/gamification/StreakCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { themeShortLabel } from '@/data/fascicules-list';
import { getSession } from '@/features/account/controllers/get-session';
import {
  getFlashcardReviewSummary,
  getRecentQuizAttempts,
  getRevisionStats,
} from '@/features/examenopj/controllers/get-dashboard-data';
import { getGamificationData } from '@/features/gamification/controllers/get-gamification-data';

function formatQuizMode(row: { mode: string; fascicule_num: number | null; domain_key: string | null }): string {
  if ((row.mode === 'fascicule' || row.mode === 'module') && row.fascicule_num != null) {
    return themeShortLabel(row.fascicule_num);
  }
  if (row.mode === 'domain' && row.domain_key) {
    return `Domaine : ${row.domain_key}`;
  }
  if (row.mode === 'global') return 'Quiz global';
  return row.mode;
}

/**
 * Bug 0.3 — non-régression React #310.
 * Audit statique de tout l'arbre client (layouts + providers + UI) : aucun hook
 * conditionnel détecté. Cette page reste un Server Component pur ; tout ajout
 * de composant client doit appeler ses hooks AVANT tout `return`/`if`.
 * Couverture : `e2e/dashboard-progression.spec.ts`.
 */
export default async function ProgressionPage() {
  const session = await getSession();
  if (!session) redirect('/login');

  const [stats, quizAttempts, flashSummary, gamification] = await Promise.all([
    getRevisionStats(session.user.id),
    getRecentQuizAttempts(session.user.id, 10),
    getFlashcardReviewSummary(session.user.id),
    getGamificationData(session.user.id),
  ]);

  return (
    <AccountDashboardSection>
      <h1 className='text-2xl font-bold text-ds-text-primary '>Statistiques et progression</h1>
      <p className='text-ds-text-muted '>Suivi global de votre avancement, série, badges et révisions prioritaires.</p>

      {/* Gamification */}
      <div className='grid gap-4 md:grid-cols-2'>
        <StreakCard streak={gamification.streak} />
        <BadgesPanel badges={gamification.badges} />
      </div>

      <CategoryProgress categories={gamification.categoryProgress} totalAttempts={gamification.totalQuizAttempts} />

      <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
        <StatCard title='Questions disponibles' value={`${stats.totalQuestions}`} />
        <StatCard title='Flashcards disponibles' value={`${stats.totalFlashcards}`} />
        <StatCard title='Révisions dues' value={`${stats.revisionDue}`} />
        <StatCard title='Maîtrisées (score ≥ 4)' value={`${stats.mastered}`} />
      </div>

      <Card className='bg-ds-bg-elevated '>
        <CardHeader>
          <CardTitle className='text-ds-text-primary '>Score moyen (révisions en base)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className='text-4xl font-bold text-ij-accent '>{stats.averageScore.toFixed(2)} / 5</div>
          <p className='mt-2 text-sm text-ds-text-muted '>
            Basé sur les entrées <code className='rounded bg-ij-surface-2 px-1 text-xs '>user_progress</code>{' '}
            liées aux
            questions et flashcards Supabase. Complète des sessions depuis le dashboard pour enrichir ces indicateurs.
          </p>
        </CardContent>
      </Card>

      <Card className='bg-ds-bg-elevated '>
        <CardHeader>
          <CardTitle className='text-ds-text-primary '>Flashcards synchronisées (compte)</CardTitle>
        </CardHeader>
        <CardContent>
          {flashSummary.totalCards === 0 ? (
            <p className='text-sm text-ds-text-muted '>
              Aucune carte enregistrée en base. Révise sur la page{' '}
              <span className='text-ds-text-primary '>Flashcards</span> en
              étant connecté(e) : chaque réponse est enregistrée (même clé carte + portée qu’en local).
            </p>
          ) : (
            <div className='space-y-3 text-sm text-ds-text-muted '>
              <p>
                <span className='font-semibold text-ds-text-primary '>{flashSummary.totalCards}</span>{' '}
                cartes classées au total
                (toutes portées confondues).
              </p>
              <ul className='grid grid-cols-3 gap-2 text-center'>
                <li className='rounded-lg bg-ij-success/10 py-2 text-ij-success '>
                  <span className='block text-lg font-bold'>{flashSummary.know}</span>
                  <span className='text-xs text-ij-success/90 '>Je sais</span>
                </li>
                <li className='rounded-lg bg-ij-warning/10 py-2 text-ij-warning '>
                  <span className='block text-lg font-bold'>{flashSummary.review}</span>
                  <span className='text-xs text-ij-warning/90 '>À revoir</span>
                </li>
                <li className='rounded-lg bg-ij-danger/10 py-2 text-ij-danger '>
                  <span className='block text-lg font-bold'>{flashSummary.dontKnow}</span>
                  <span className='text-xs text-ij-danger/90 '>Je ne sais pas</span>
                </li>
              </ul>
              {flashSummary.lastUpdated ? (
                <p className='text-xs text-ij-text-muted'>
                  Dernière mise à jour : {new Date(flashSummary.lastUpdated).toLocaleString('fr-FR')}
                </p>
              ) : null}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className='bg-ds-bg-elevated '>
        <CardHeader>
          <CardTitle className='text-ds-text-primary '>Derniers quiz (compte connecté)</CardTitle>
        </CardHeader>
        <CardContent>
          {quizAttempts.length === 0 ? (
            <p className='text-sm text-ds-text-muted '>
              Aucune session enregistrée pour l’instant. Les parties terminées sur la page{' '}
              <span className='text-ds-text-primary '>Quiz</span> sont enregistrées ici lorsque tu es connecté(e).
            </p>
          ) : (
            <ul className='space-y-3 text-sm text-ds-text-muted '>
              {quizAttempts.map((row) => (
                <li
                  key={row.id}
                  className='flex flex-wrap items-baseline justify-between gap-2 border-b border-ds-border pb-3 last:border-0 last:pb-0 '
                >
                  <span className='font-medium text-ds-text-primary '>{formatQuizMode(row)}</span>
                  <span className='tabular-nums text-ij-accent '>
                    {row.score}/{row.total} ({Number(row.percent).toFixed(0)} %)
                  </span>
                  <span className='w-full text-xs text-ds-text-muted '>
                    {row.created_at ? new Date(row.created_at).toLocaleString('fr-FR') : ''}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </AccountDashboardSection>
  );
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <Card className='bg-ds-bg-elevated '>
      <CardHeader>
        <CardTitle className='text-sm font-medium text-ds-text-muted '>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className='text-3xl font-bold text-ds-text-primary '>{value}</div>
      </CardContent>
    </Card>
  );
}
