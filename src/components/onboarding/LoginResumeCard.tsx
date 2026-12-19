import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { LoginResumeData } from '@/features/onboarding/controllers/get-login-resume';
import { cn } from '@/utils/cn';

export function LoginResumeCard({ resume }: { resume: LoginResumeData }) {
  if (!resume.showResume) return null;

  return (
    <Card className='border border-ij-accent/30 bg-gradient-to-br from-ij-surface-2 via-ij-surface-2 to-ij-accent-soft shadow-xl'>
      <CardHeader className='pb-3'>
        <CardTitle className='text-ij-text'>
          {resume.userName ? `👋 Bienvenue retour, ${resume.userName} !` : '👋 Bienvenue retour !'}
        </CardTitle>
        {resume.progress.lastSession && resume.progress.lastSession.daysAgo > 0 && (
          <p className='text-sm text-ij-text-muted'>
            Vous n&apos;aviez pas étudié depuis {resume.progress.lastSession.daysAgo} jour
            {resume.progress.lastSession.daysAgo > 1 ? 's' : ''}.
            Continuons où vous aviez laissé.
          </p>
        )}
      </CardHeader>

      <CardContent className='space-y-4'>
        {/* Progression globale */}
        <div className='rounded-xl border border-ij-border bg-ij-surface/50 p-4'>
          <p className='mb-2 text-xs font-semibold uppercase tracking-wider text-ij-text-muted'>Votre progression</p>
          <div className='mb-2 flex items-center gap-3'>
            <span className='text-2xl font-black text-ij-accent'>{resume.progress.percentage}%</span>
            <span className='text-sm text-ij-text'>
              ({resume.progress.itemsMastered}/{resume.progress.totalItems} maîtrisées)
            </span>
          </div>
          <div className='h-2 w-full overflow-hidden rounded-full bg-ij-surface'>
            <div
              className='h-full rounded-full bg-gradient-to-r from-ij-accent to-ij-accent transition-all'
              style={{ width: `${resume.progress.percentage}%` }}
            />
          </div>
          {resume.progress.lastSession && (
            <p className='mt-2 text-xs text-ij-text-muted'>
              Dernière session : {resume.progress.lastSession.content}
              {' '}— {resume.progress.lastSession.score}
            </p>
          )}
        </div>

        {/* Streak warning */}
        {resume.streak.willBreak && resume.streak.current > 0 && (
          <div className='rounded-xl border border-ij-warning/30 bg-ij-warning/20 p-3'>
            <p className='text-sm font-semibold text-ij-warning'>
              🔥 Vous aviez {resume.streak.current} jour{resume.streak.current > 1 ? 's' : ''} de streak !
            </p>
            <p className='mt-0.5 text-xs text-ij-warning/80'>
              Une session aujourd&apos;hui sauvegarde votre chaîne.
            </p>
          </div>
        )}

        {/* Recommandations */}
        <div>
          <p className='mb-2 text-xs font-semibold uppercase tracking-wider text-ij-text-muted'>
            Aujourd&apos;hui, on recommande
          </p>
          <div className='space-y-2'>
            {resume.recommendations.map((rec) => (
              <Button
                key={rec.priority}
                asChild
                variant='outline'
                className={cn(
                  'flex h-auto w-full items-start justify-start gap-3 border-ij-border bg-ij-surface/40 px-4 py-3 text-left hover:bg-ij-surface/50',
                  rec.priority === 1 && 'border-ij-accent/40 bg-ij-accent-soft',
                )}
              >
                <Link href={rec.href}>
                  <span className='flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ij-surface text-xs font-bold text-ij-text'>
                    {rec.priority}
                  </span>
                  <div className='min-w-0 flex-1'>
                    <p className='text-sm font-medium text-ij-text'>{rec.title}</p>
                    <p className='text-xs text-ij-text-muted'>{rec.reason}</p>
                  </div>
                  {rec.timeMinutes > 0 && (
                    <span className='shrink-0 text-xs text-ij-text-muted'>{rec.timeMinutes} min</span>
                  )}
                </Link>
              </Button>
            ))}
          </div>
        </div>

        {/* Actions rapides */}
        <div className='flex gap-2'>
          <Button asChild className='flex-1 bg-ij-accent hover:bg-ij-accent'>
            <Link href={resume.recommendations[0]?.href ?? '/quiz'}>Commencer</Link>
          </Button>
          <Button asChild variant='outline' className='border-ij-border text-ij-text'>
            <Link href='/dashboard/progression'>Voir progression</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
