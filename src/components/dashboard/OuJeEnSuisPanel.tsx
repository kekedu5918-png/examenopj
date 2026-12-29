'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { useAnimatedCounter } from '@/hooks/use-animated-counter';
import type { DailyHabit } from '@/lib/daily-habit';
import { buildExamCompass } from '@/lib/exam-compass';
import { examSessionTargetPhrase } from '@/lib/exam-session';
import { computeRetestMetrics, readRetestLedger } from '@/lib/retest';

/**
 * Panneau « Où j'en suis / ce qui m'attend » (lot 5 « parcours candidat »).
 *
 * LECTURE SEULE STRICTE : aucune donnée nouvelle n'est calculée ici.
 * - phase + J-x, compteurs de l'indice et échéances de demain viennent de
 *   `habit`, déjà assemblé côté serveur pour le dashboard ;
 * - les compteurs d'erreurs viennent du registre local de l'appareil
 *   (`computeRetestMetrics`), lu en `useEffect` exactement comme
 *   `DailyMissionCard` lit déjà ce registre. Seuls les deux statuts
 *   fondés sur une preuve différée sont affichés : « à re-tester » et
 *   « corrigée ». Registre vide = états vides dits tels quels, jamais un
 *   0 déguisé en progression.
 * Aucun appel serveur, aucune table, aucun état persisté nouveau.
 */

type RetestCounts = { pendingCount: number; correctedCount: number };

/**
 * Compteurs animés (lot « fluidité ») : ces sous-composants ne sont
 * montés qu'avec une valeur réelle (registre lu, composant readiness
 * présent) — la première valeur s'affiche donc telle quelle, et le
 * défilement ne joue que lors d'un changement ultérieur. Le texte
 * visible reste composé en texte brut ; l'enveloppe porte la valeur
 * finale en `aria-label` et masque le défilement aux lecteurs d'écran.
 */
function PendingText({ count }: { count: number }) {
  const displayed = useAnimatedCounter(count);
  return (
    <>
      {displayed} point{displayed > 1 ? 's' : ''} à re-tester
    </>
  );
}

function CorrectedText({ count }: { count: number }) {
  const displayed = useAnimatedCounter(count);
  return (
    <>
      {displayed} point{displayed > 1 ? 's' : ''} corrigé{displayed > 1 ? 's' : ''} (re-test réussi
      un jour ultérieur, sans aide)
    </>
  );
}

function FractionText({ numerator, denominator }: { numerator: number; denominator: number }) {
  const displayed = useAnimatedCounter(numerator);
  return (
    <>
      {displayed}/{denominator}
    </>
  );
}

function tomorrowLine(count: number, alreadyDue: number, unit: string): string {
  if (count === 0 && alreadyDue === 0) return `Aucune ${unit} à échéance demain`;
  const parts: string[] = [];
  if (count > 0) parts.push(`${count} ${unit}${count > 1 ? 's' : ''} due${count > 1 ? 's' : ''} demain`);
  if (alreadyDue > 0) {
    parts.push(
      `${alreadyDue} déjà due${alreadyDue > 1 ? 's' : ''} aujourd’hui ou avant, toujours là demain`,
    );
  }
  return parts.join(' · ');
}

export function OuJeEnSuisPanel({ habit }: { habit: DailyHabit }) {
  const [retest, setRetest] = useState<RetestCounts | null>(null);

  useEffect(() => {
    const metrics = computeRetestMetrics(readRetestLedger());
    setRetest({ pendingCount: metrics.pendingCount, correctedCount: metrics.correctedCount });
  }, []);

  const definitions = habit.readiness.components.find((c) => c.key === 'definitions');
  const lessons = habit.readiness.components.find((c) => c.key === 'lessons');
  const { tomorrow } = habit;
  const tomorrowTotal =
    tomorrow.flashcardsDueTomorrow +
    tomorrow.parCoeurDueTomorrow +
    tomorrow.flashcardsAlreadyDue +
    tomorrow.parCoeurAlreadyDue;

  return (
    <section
      id='ou-je-en-suis'
      className='h-card scroll-mt-24 p-4 sm:p-6'
      aria-labelledby='ou-je-en-suis-title'
    >
      <p className='h-eyebrow'>Où j’en suis</p>
      <h2
        id='ou-je-en-suis-title'
        className='mt-1.5 font-ij-serif text-lg font-bold tracking-tight text-ij-text'
      >
        Ton point d’étape
      </h2>

      <ul className='mt-4 divide-y divide-ij-border'>
        <li className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3'>
          <span className='font-semibold text-ij-text'>Phase</span>
          <span className='text-[15px] text-ij-text-muted'>
            {habit.examSessionIsPlanningAnchor
              ? // Lot 1 (correctif D1 de l'évaluation) : pour juin, la
                // ligne boussole partagée — aucun J-x calculé sur
                // l'ancre, aucune phase. Avant ce correctif, ce panneau
                // affichait « Consolider — J-154 avant ton repère… »,
                // en contradiction avec le badge de la même page.
                buildExamCompass({
                  examPhase: habit.examPhase,
                  daysUntilExam: habit.daysUntilExam,
                  examSessionId: habit.examSessionId,
                  examSessionIsPlanningAnchor: habit.examSessionIsPlanningAnchor,
                  questsTotal: 0,
                }).line
              : habit.examPhase === 'consolider' && habit.daysUntilExam !== null
                ? `Consolider — J-${habit.daysUntilExam} avant ${examSessionTargetPhrase(habit.examSessionId)}`
                : habit.examPhase === 'simulations'
                  ? `Simulations — dernière semaine avant ${examSessionTargetPhrase(habit.examSessionId)}`
                  : 'Aucune phase en cours : épreuve datée passée ou session sans date précise.'}
          </span>
        </li>
        <li className='py-2'>
          <Link
            href='/methodologie/derniers-jours'
            className={
              habit.examPhase === 'simulations'
                ? 'inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-ij-accent-soft px-3 py-2 text-sm font-semibold text-ij-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
                : 'inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 py-2 text-sm font-medium text-ij-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
            }
          >
            {habit.examPhase === 'simulations'
              ? 'Dernière semaine : ton écran de sortie'
              : 'Derniers jours : l’écran de sortie'}
            <ArrowRight className='size-4' aria-hidden />
          </Link>
        </li>
        <li className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3'>
          <span className='font-semibold text-ij-text'>Points à re-tester</span>
          <span className='text-[15px] tabular-nums text-ij-text-muted'>
            {retest === null ? (
              'Lecture du registre de cet appareil…'
            ) : retest.pendingCount > 0 ? (
              <span
                role='text'
                aria-label={`${retest.pendingCount} point${retest.pendingCount > 1 ? 's' : ''} à re-tester`}
              >
                <span aria-hidden='true'>
                  <PendingText count={retest.pendingCount} />
                </span>
              </span>
            ) : (
              'Aucun point à re-tester'
            )}
          </span>
        </li>
        <li className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3'>
          <span className='font-semibold text-ij-text'>Points corrigés</span>
          <span className='text-[15px] tabular-nums text-ij-text-muted'>
            {retest === null ? (
              'Lecture du registre de cet appareil…'
            ) : retest.correctedCount > 0 ? (
              <span
                role='text'
                aria-label={`${retest.correctedCount} point${retest.correctedCount > 1 ? 's' : ''} corrigé${retest.correctedCount > 1 ? 's' : ''} (re-test réussi un jour ultérieur, sans aide)`}
              >
                <span aria-hidden='true'>
                  <CorrectedText count={retest.correctedCount} />
                </span>
              </span>
            ) : (
              'Aucun point corrigé pour le moment'
            )}
          </span>
        </li>
        {definitions ? (
          <li className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3'>
            <span className='font-semibold text-ij-text'>Définitions Par cœur maîtrisées</span>
            <span className='text-[15px] tabular-nums text-ij-text-muted'>
              <span role='text' aria-label={`${definitions.numerator}/${definitions.denominator}`}>
                <span aria-hidden='true'>
                  <FractionText numerator={definitions.numerator} denominator={definitions.denominator} />
                </span>
              </span>
            </span>
          </li>
        ) : null}
        {lessons ? (
          <li className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3'>
            <span className='font-semibold text-ij-text'>Leçons du parcours terminées</span>
            <span className='text-[15px] tabular-nums text-ij-text-muted'>
              <span role='text' aria-label={`${lessons.numerator}/${lessons.denominator}`}>
                <span aria-hidden='true'>
                  <FractionText numerator={lessons.numerator} denominator={lessons.denominator} />
                </span>
              </span>
            </span>
          </li>
        ) : null}
      </ul>

      <h3 className='mt-4 font-ij-serif text-base font-bold tracking-tight text-ij-text'>Demain</h3>
      {tomorrowTotal > 0 ? (
        <ul className='mt-2 divide-y divide-ij-border'>
          <li className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3'>
            <span className='font-semibold text-ij-text'>Flashcards</span>
            <span className='text-[15px] tabular-nums text-ij-text-muted'>
              {tomorrowLine(tomorrow.flashcardsDueTomorrow, tomorrow.flashcardsAlreadyDue, 'carte')}
            </span>
          </li>
          <li className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3'>
            <span className='font-semibold text-ij-text'>Par cœur</span>
            <span className='text-[15px] tabular-nums text-ij-text-muted'>
              {tomorrowLine(tomorrow.parCoeurDueTomorrow, tomorrow.parCoeurAlreadyDue, 'définition')}
            </span>
          </li>
        </ul>
      ) : (
        <p className='mt-2 text-[15px] leading-relaxed text-ij-text-muted'>
          Aucune échéance de révision demain.
        </p>
      )}

      <h3 className='mt-4 font-ij-serif text-base font-bold tracking-tight text-ij-text'>
        Ce qui m’attend
      </h3>
      <ul className='mt-2 space-y-2 text-[15px] leading-relaxed text-ij-text-muted'>
        <li>
          <span className='font-semibold text-ij-text'>Consolider :</span> les missions du jour
          enchaînent révisions dues, erreurs ou thème faible, puis leçon du parcours — jusqu’à la
          dernière semaine.
        </li>
        <li>
          <span className='font-semibold text-ij-text'>Simulations :</span> Dernière semaine :
          c’est la date qui décide. Tes points pas encore corrigés passent en premier dans chaque
          mission, avant le sujet du jour — ils ne repoussent pas les simulations.
        </li>
      </ul>
    </section>
  );
}
