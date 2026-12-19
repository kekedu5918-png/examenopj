'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import type { LoginResumeData } from '@/features/onboarding/controllers/get-login-resume';
import { cn } from '@/utils/cn';

/** Aligné sur `Awaited<ReturnType<typeof getLoginResumeData>>` (type exporté `LoginResumeData`). */
export interface DashboardNextActionProps {
  loginResume: LoginResumeData | null;
  streak: number;
  todayReviews: number;
  userName: string | null;
  /** Prochaine étape du parcours OPJ (`learning_path`), prioritaire sur les autres suggestions. */
  nextLesson?: { title: string; href: string; kind: 'needs_review' | 'continue' } | null;
}

/**
 * Repère une recommandation dont le lien cible l’entraînement ou les cours.
 */
function findParcoursContinue(resume: LoginResumeData | null): { title: string; href: string } | null {
  if (!resume) return null;
  const rec = resume.recommendations.find(
    (r) => r.href.includes('/entrainement') || r.href.includes('/fondamentaux'),
  );
  if (!rec) return null;
  return { title: rec.title, href: rec.href };
}

export function DashboardNextAction({
  loginResume,
  streak,
  todayReviews,
  userName,
  nextLesson,
}: DashboardNextActionProps) {
  const reduceMotion = useReducedMotion();
  const parcours = findParcoursContinue(loginResume);

  let actionLine: string;
  let actionHref: string;
  let actionLabel: string;

  if (nextLesson) {
    actionLine =
      nextLesson.kind === 'needs_review'
        ? `Réviser (parcours) : ${nextLesson.title}`
        : `Continuer le parcours : ${nextLesson.title}`;
    actionHref = nextLesson.href;
    actionLabel = nextLesson.kind === 'needs_review' ? 'Réviser →' : 'Continuer →';
  } else if (parcours) {
    actionLine = `Continuer : ${parcours.title}`;
    actionHref = parcours.href;
    actionLabel = 'Reprendre →';
  } else if (todayReviews > 0) {
    actionLine = `🔄 ${todayReviews} révision${todayReviews > 1 ? 's' : ''} espacée${todayReviews > 1 ? 's' : ''} à faire`;
    actionHref = '/entrainement';
    actionLabel = 'Réviser →';
  } else {
    actionLine = '✅ Tout est à jour ! Explorez les épreuves →';
    actionHref = '/epreuves';
    actionLabel = 'Voir les épreuves →';
  }

  return (
    <motion.div
      className='w-full'
      initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={cn(
          'relative z-[1] overflow-hidden rounded-2xl border p-6 shadow-lg',
          'border-ij-accent/30 bg-gradient-to-br from-ij-accent-soft via-background to-ij-accent-soft',
          '   ',
        )}
      >
        <div className='relative z-[1] space-y-4'>
          <header>
            <h2 className='text-xl font-semibold tracking-tight text-foreground'>
              {userName ? `Bonjour ${userName} 👋` : 'Bonjour 👋'}
            </h2>
            {streak > 0 ? (
              <p className='mt-1 text-sm font-medium text-ij-warning '>
                🔥 {streak} jour{streak > 1 ? 's' : ''} de série
              </p>
            ) : null}
          </header>

          <div>
            <p className='text-xs font-semibold uppercase tracking-wide text-muted-foreground'>Prochaine action</p>
            <p className='mt-1 text-base font-medium text-foreground'>{actionLine}</p>
          </div>

          <Button
            asChild
            className='bg-ij-accent text-ij-bg hover:bg-ij-accent'
          >
            <Link href={actionHref}>{actionLabel}</Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
