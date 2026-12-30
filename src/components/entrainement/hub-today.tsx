'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import type { HomeResume } from '@/components/home/home-page-client';
import { parseHomeResume } from '@/lib/home-resume-parse';

/**
 * Bloc « Aujourd'hui » du hub /entrainement (Lot 3 du plan
 * « mécaniques Duolingo, forme Apple », 2026-12-29) : le hub répond
 * d'abord à « je fais quoi, là, en ~12 minutes ? », avant le catalogue.
 *
 * - Visiteur anonyme (HTML public ISR, identique pour tous) : la
 *   session type du produit — les trois gestes de la mission standard
 *   (quiz, Par cœur, cartes), aux mêmes durées que la scène de
 *   l'accueil et la boussole du Lot 1 : 5 + 3 + 4 ≈ 12 minutes. Elle
 *   remplace l'ancien « Commence ici » qui totalisait une vingtaine de
 *   minutes (5 + 10 + 5) et contredisait la promesse des 12 minutes.
 * - Visiteur connecté : après montage, l'état de reprise arrive par
 *   `/api/home-state` (`private, no-store`), exactement comme
 *   l'accueil connecté — même source (`getHomeResume`), même parseur,
 *   mêmes libellés : la vraie prochaine action de sa mission, sa
 *   boussole et sa progression remplacent la session générique.
 *   Tout échec de lecture laisse la version anonyme en place.
 *
 * Un seul CTA primaire dans les deux états : commencer (anonyme) ou
 * l'action de la mission (connecté). Les autres gestes restent des
 * liens de ligne, pas des boutons concurrents.
 */

const SESSION_STEPS = [
  { href: '/entrainement/quiz', titre: 'Quiz', detail: '5 questions corrigées', time: '≈ 5 min' },
  { href: '/infractions?vue=mot-pour-mot', titre: 'Par cœur', detail: 'une définition mot pour mot', time: '≈ 3 min' },
  { href: '/entrainement/flashcards', titre: 'Cartes', detail: 'quelques définitions', time: '≈ 4 min' },
] as const;

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ij-bg';

/** Même formule que la ligne « mission » de l'accueil connecté (Lot 1) :
 *  mêmes chiffres, même phrase, zéro écart entre les deux écrans. */
function missionMetaLine(resume: HomeResume): string {
  const quests = `Mission du jour : ${resume.questsDone}/${resume.questsTotal} quête${resume.questsTotal > 1 ? 's' : ''} terminée${resume.questsDone > 1 ? 's' : ''}`;
  const duration = resume.missionDurationLabel ? ` · ${resume.missionDurationLabel}` : '';
  const dues =
    resume.dueToday > 0
      ? ` · ${resume.dueToday} révision${resume.dueToday > 1 ? 's' : ''} due${resume.dueToday > 1 ? 's' : ''} aujourd’hui`
      : ' · aucune révision due aujourd’hui';
  return `${quests}${duration}${dues}`;
}

export function HubToday() {
  const [resume, setResume] = useState<HomeResume | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/home-state', { cache: 'no-store', credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        const parsed = parseHomeResume(data);
        if (parsed) setResume(parsed);
      })
      .catch(() => {
        /* état personnalisé indisponible : la session générique reste */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section aria-labelledby='hub-aujourdhui' className='mb-6'>
      <div className='rounded-2xl border border-ij-accent/30 bg-ij-surface p-3.5 shadow-ij-card sm:p-5'>
        <p className='text-[11px] font-semibold uppercase tracking-[0.14em] text-ij-accent'>
          {resume?.compassLine ?? 'Aujourd’hui'}
        </p>
        <h2
          id='hub-aujourdhui'
          className='mt-1 font-ij-serif text-xl font-extrabold tracking-tight text-ij-text sm:text-2xl'
        >
          {resume ? resume.nextAction.label : 'Ta session du jour, en ≈ 12 minutes'}
        </h2>

        {resume ? (
          <>
            <p className='mt-1 text-sm leading-snug text-ij-text-subtle'>{resume.nextAction.detail}</p>
            <p className='mt-2 text-[13px] font-medium leading-snug text-ij-text-subtle'>{missionMetaLine(resume)}</p>
            {/* Le ctaLabel de la mission se termine déjà par « → »
                (libellés de daily-habit) : aucune icône flèche en plus —
                l'audit du 2026-12-29 a relevé une double flèche sur
                l'accueil connecté, on ne la reproduit pas ici. */}
            <Link
              href={resume.nextAction.href}
              className={`mt-3 inline-flex min-h-11 items-center rounded-lg bg-ij-accent px-4 text-sm font-semibold text-white ${focusRing}`}
            >
              {resume.nextAction.ctaLabel}
            </Link>
          </>
        ) : (
          <>
            <ol className='mt-3 divide-y divide-ij-border border-y border-ij-border'>
              {SESSION_STEPS.map((step, i) => (
                <li key={step.href}>
                  <Link
                    href={step.href}
                    className={`flex min-h-11 items-baseline gap-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60`}
                  >
                    <span className='text-[13px] font-bold tabular-nums text-ij-accent'>{i + 1}</span>
                    <span className='min-w-0 flex-1 leading-snug'>
                      <span className='font-semibold text-ij-text'>{step.titre}</span>
                      <span className='text-ij-text-subtle'> — {step.detail}</span>
                    </span>
                    <span className='whitespace-nowrap text-xs font-medium tabular-nums text-ij-text-subtle'>
                      {step.time}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            <div className='mt-3 flex flex-wrap items-center gap-x-4 gap-y-2'>
              <Link
                href='/entrainement/quiz'
                className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-ij-accent px-4 text-sm font-semibold text-white ${focusRing}`}
              >
                Commencer par le quiz
                <ArrowRight className='size-4' aria-hidden />
              </Link>
              <p className='text-[13px] leading-snug text-ij-text-subtle'>
                Connecté, elle devient ta vraie mission du jour.
              </p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
