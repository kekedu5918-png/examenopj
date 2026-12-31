import { VerrouPremium } from '@/components/methodo/VerrouPremium';
import type { PlanJournalier } from '@/features/methodologie/plan-journalier';

const SERIF = '[font-family:Georgia,serif]';

/**
 * Vue présentielle du plan jour par jour (14 jours). Extraite de
 * `MethodoSections` pour être rendue aussi bien côté serveur (page
 * plan-hebdomadaire, session par défaut) que côté client
 * (`PlanHebdoPersonnalise`, session visée par le candidat) — le plan
 * affiché est toujours calculé depuis la source unique
 * `exam-session.ts`.
 */
export function PlanJournalierView({
  fullAccess = false,
  plan,
  cycleLabel,
}: {
  fullAccess?: boolean;
  plan: PlanJournalier;
  cycleLabel: string;
}) {
  return (
    <section aria-label='Plan personnalisé jour par jour' className='mt-10'>
      <h2 className={`${SERIF} text-2xl font-bold text-ij-text`}>Ton plan jour par jour — {cycleLabel}</h2>
      <p className='mt-1 text-sm text-ij-text-subtle'>
        Voici tes 14 prochains jours, jour par jour, à partir de la semaine type ci-dessus : un micro-exercice les jours de vacation, un partiel à ton premier repos, un sujet entier au grand repos quand la phase le prévoit, et du repos protégé. Charge
        plafonnée à {plan.plafondMinutes} min par semaine calendaire
        {plan.semaines.map((s) => ` · semaine du ${s.semaineDebut} : ${s.totalMinutes}/${s.plafondMinutes} min`).join('')}.
      </p>
      {fullAccess ? (
        <ol className='mt-4 grid gap-3'>
          {plan.jours.map((j) => (
            <li key={j.date} className='rounded-2xl border border-ij-border bg-ij-surface p-4'>
              <div className='flex flex-wrap items-baseline justify-between gap-2'>
                <p className={`${SERIF} text-base font-bold capitalize text-ij-text`}>{j.label}</p>
                <span className='rounded-full bg-ij-accent-soft px-2.5 py-1 text-xs font-semibold text-ij-accent'>
                  {j.dureeMinutes > 0 ? `${j.dureeMinutes} min` : 'repos protégé'}
                  {j.plafonnee ? ' · plafonné' : ''}
                </span>
              </div>
              <p className='mt-1 text-sm leading-relaxed text-ij-text-subtle'>{j.activite}</p>
            </li>
          ))}
        </ol>
      ) : (
        <div className='mt-4'>
          <VerrouPremium>
            Le plan jour par jour daté (tes 14 prochains jours, construits à partir de tes vacations, avec une charge plafonnée par semaine) est inclus dans le Premium. La semaine type et le principe — tes vacations d’abord — restent en lecture libre.
          </VerrouPremium>
        </div>
      )}
    </section>
  );
}
