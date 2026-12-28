import type { Metadata } from 'next';

import { PlanVacationsSection } from '@/components/methodo/MethodoSections';
import { PlanHebdoPersonnalise } from '@/components/methodo/PlanHebdoPersonnalise';
import { MethodoPage } from '@/components/methodologie/MethodoUi';
import { CYCLES } from '@/data/methodo/plan-vacations';
import { getContentAccess } from '@/features/access/get-content-access';
import { genererPlanJournalier } from '@/features/methodologie/plan-journalier';
import { getExamContext } from '@/lib/exam-session';
import { parisDayId } from '@/lib/habit';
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
  // police secours), 14 jours à partir d'aujourd'hui (Europe/Paris).
  // La phase et le plafond viennent de la source unique
  // (`exam-session.ts`) : côté serveur, la session par défaut (la plus
  // proche non passée — le choix du compte n'est pas lisible ici) ;
  // côté client, `PlanHebdoPersonnalise` recalcule le plan depuis la
  // session visée par le candidat dès qu'elle est lue. Avant le
  // chantier « date et phase unifiées » (2026-12-28), cette page
  // codait en dur l'échéance du 8 janvier 2027.
  const today = parisDayId();
  const context = getExamContext(null, new Date());
  const cycle = 'jour-repos' as const;
  const plan = genererPlanJournalier({
    startDay: today,
    nombreJours: 14,
    cycle,
    phase: context.planPhase,
    plafondMinutes: context.planPlafondMinutes,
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
      <PlanHebdoPersonnalise
        fullAccess={access.tier === 'full'}
        serverPlan={plan}
        cycleLabel={cycleLabel}
      />
    </MethodoPage>
  );
}
