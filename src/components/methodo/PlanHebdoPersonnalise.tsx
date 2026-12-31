'use client';

import { useMemo } from 'react';

import { ExamSessionPicker, useExamSession } from '@/components/account/ExamSessionPicker';
import { PlanJournalierView } from '@/components/methodo/PlanJournalierView';
import { genererPlanJournalier, type PlanJournalier } from '@/features/methodologie/plan-journalier';
import { examContextForResolved, examSessionTargetPhrase } from '@/lib/exam-session';
import { parisDayId } from '@/lib/habit';

/**
 * Plan hebdomadaire personnalisé (chantier « date et phase unifiées »,
 * 2026-12-28).
 *
 * Avant ce lot, la page calculait sa phase côté serveur depuis la
 * constante janvier (`phasePourEcheance(diffDayIds(today, '2027-01-08'))`) :
 * un candidat de juin recevait un plan calé sur janvier, et à J-11 le
 * plan affichait « affutage — aucune notion nouvelle » pendant que la
 * mission du même candidat, en phase Consolider, lui servait une leçon
 * nouvelle.
 *
 * Désormais : le serveur rend un plan par défaut (session la plus
 * proche, pour le premier affichage et les visiteurs sans choix), puis
 * ce composant recalcule le plan côté client depuis la session visée
 * par le candidat — la même source unique (`exam-session.ts`) que le
 * header, la mission et l'écran de sortie. La phase affichée ici est
 * la phase canonique (Consolider / Simulations) ; l'intensité du plan
 * en est dérivée, jamais recalculée séparément.
 */
export function PlanHebdoPersonnalise({
  fullAccess = false,
  serverPlan,
  cycleLabel,
}: {
  fullAccess?: boolean;
  serverPlan: PlanJournalier;
  cycleLabel: string;
}) {
  const { resolved, loaded } = useExamSession();
  const context = examContextForResolved(resolved, new Date());

  const clientPlan = useMemo(
    () =>
      genererPlanJournalier({
        startDay: parisDayId(),
        nombreJours: 14,
        cycle: 'jour-repos',
        phase: context.planPhase,
        plafondMinutes: context.planPlafondMinutes,
      }),
    [context.planPhase, context.planPlafondMinutes],
  );

  const plan = loaded ? clientPlan : serverPlan;

  return (
    <>
      <section
        aria-label='Ta session et ta phase'
        className='mt-8 rounded-2xl border border-ij-border bg-ij-surface p-4 sm:p-5'
      >
        <p className='text-base font-bold text-ij-text'>
          {loaded ? (
            <>
              Session visée : {context.displayLabel}
              {context.signedDays !== null && context.signedDays >= 0
                ? ` — J-${context.signedDays} avant ${examSessionTargetPhrase(context.id)}`
                : ''}
              {context.phaseLabel ? ` · Phase : ${context.phaseLabel}` : ''}
            </>
          ) : (
            'Session visée : …'
          )}
        </p>
        <p className='mt-1 text-sm leading-relaxed text-ij-text-subtle'>
          Le plan ci-dessous suit cette session et cette phase — les mêmes que ta mission du jour
          et que le compte à rebours du site. En phase Simulations (dernière semaine), le plan
          passe en affûtage : aucune notion nouvelle, comme ta mission.
        </p>
        <ExamSessionPicker variant='inline' />
      </section>
      <PlanJournalierView fullAccess={fullAccess} plan={plan} cycleLabel={cycleLabel} />
    </>
  );
}
