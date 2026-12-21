'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import type { LoginResumeData } from '@/features/onboarding/controllers/get-login-resume';
import type { HabitNextAction } from '@/lib/daily-habit';
import { cn } from '@/utils/cn';

/** Aligné sur `Awaited<ReturnType<typeof getLoginResumeData>>` (type exporté `LoginResumeData`). */
export interface DashboardNextActionProps {
  loginResume: LoginResumeData | null;
  todayReviews: number;
  userName: string | null;
  /** Prochaine étape du parcours OPJ (`learning_path`), prioritaire sur les autres suggestions. */
  nextLesson?: { title: string; href: string; kind: 'needs_review' | 'continue' } | null;
  /**
   * Action unique issue de la mission du jour (première quête non terminée,
   * ou rendez-vous de demain). Quand elle est présente, elle prime sur
   * toutes les autres suggestions : un seul prochain pas, jamais deux.
   */
  habitAction?: HabitNextAction | null;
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
  todayReviews,
  userName,
  nextLesson,
  habitAction,
}: DashboardNextActionProps) {
  const reduceMotion = useReducedMotion();
  const parcours = findParcoursContinue(loginResume);

  let actionLine: string;
  let actionDetail: string | null = null;
  let actionHref: string;
  let actionLabel: string;

  if (habitAction) {
    actionLine = habitAction.label;
    actionDetail = habitAction.detail;
    actionHref = habitAction.href;
    actionLabel = habitAction.ctaLabel;
  } else if (nextLesson) {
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
    actionLine = `${todayReviews} révision${todayReviews > 1 ? 's' : ''} espacée${todayReviews > 1 ? 's' : ''} à faire aujourd’hui`;
    actionHref = '/entrainement';
    actionLabel = 'Réviser →';
  } else {
    actionLine = 'Tout est à jour. Explorez les épreuves.';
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
      <div className={cn('h-card p-4 sm:p-6')}>
        <div className='space-y-3'>
          <p className='text-xs font-semibold uppercase tracking-wide text-ij-accent'>
            {userName ? `Bonjour ${userName} — votre prochain pas` : 'Votre prochain pas'}
          </p>
          <h2 className='text-[17px] font-semibold leading-snug text-ij-text'>{actionLine}</h2>
          {actionDetail ? (
            <p className='text-[15px] leading-relaxed text-ij-text-muted'>{actionDetail}</p>
          ) : null}

          <Button
            asChild
            className='min-h-12 bg-ij-accent px-6 text-base text-ij-bg hover:bg-ij-accent'
          >
            <Link href={actionHref}>{actionLabel}</Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
