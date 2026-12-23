import type { Metadata } from 'next';

import { PlanJournalierSection, PlanVacationsSection } from '@/components/methodo/MethodoSections';
import { MethodoPage } from '@/components/methodologie/MethodoUi';
import { CYCLES, phasePourEcheance, PLAFONDS } from '@/data/methodo/plan-vacations';
import { getContentAccess } from '@/features/access/get-content-access';
import { genererPlanJournalier } from '@/features/methodologie/plan-journalier';
import { diffDayIds, parisDayId } from '@/lib/habit';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Plan hebdomadaire OPJ — réviser selon ses vacations | ExamenOPJ';
const description =
  'Un plan de révision qui suit les vacations de brigade, pas l’inverse : cycles jour/nuit/repos, phases d’échéance et charge hebdomadaire plafonnée. Échéances en lecture libre, plan détaillé en Premium.';

export const metadata: Metadata = {
  // Titre absolu (lot cap-9, A-S3) : la marque figure déjà dans `title`,
  // le template du layout ne doit pas l'ajouter une seconde fois.
  title: { absolute: title },
  description,
  alternates: { canonical: '/methodologie/plan-hebdomadaire' },
  ...openGraphForPage('/methodologie/plan-hebdomadaire', title, description),
};

export default async function MethodoPlanPage() {
  const access = await getContentAccess();
  // Plan jour par jour : cycle par défaut « jour / repos » (brigade de
  // police secours), phase déduite de la prochaine échéance datée
  // (8 janvier 2027, constante du site), 14 jours à partir d'aujourd'hui
  // (Europe/Paris). Aucune date d'examen inventée.
  const today = parisDayId();
  const phase = phasePourEcheance(diffDayIds(today, '2027-01-08'));
  const cycle = 'jour-repos' as const;
  const plan = genererPlanJournalier({
    startDay: today,
    nombreJours: 14,
    cycle,
    phase,
    plafondMinutes: PLAFONDS[phase],
  });
  const cycleLabel = CYCLES.find((c) => c.id === cycle)?.label ?? cycle;
  return (
    <MethodoPage
      current='/methodologie/plan-hebdomadaire'
      badge='Méthodologie — Organisation'
      title='Plan hebdomadaire : tes vacations d’abord'
      subtitle='Le planning suit tes vacations, jamais l’inverse : sessions courtes en service, productions longues au premier repos. Le détail semaine par semaine est en Premium.'
    >
      <PlanVacationsSection fullAccess={access.tier === 'full'} />
      <PlanJournalierSection fullAccess={access.tier === 'full'} plan={plan} cycleLabel={cycleLabel} />
    </MethodoPage>
  );
}
