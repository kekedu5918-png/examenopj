import type { ReadinessIndex } from '@/lib/readiness';

/**
 * Indice de préparation décomposé, données réelles uniquement.
 * En calibration (historique trop mince), aucune valeur unique n'est
 * présentée comme un niveau : seules les composantes et ce qu'il reste
 * à alimenter sont affichés. Jamais une probabilité de réussite.
 */
export function ReadinessCard({ readiness }: { readiness: ReadinessIndex }) {
  const { calibration } = readiness;
  const missing: string[] = [];
  if (calibration.reasons.includes('quiz_sessions')) {
    missing.push(
      `${calibration.quizSessions}/${calibration.thresholds.minQuizSessions} sessions de quiz`,
    );
  }
  if (calibration.reasons.includes('cards_reviewed')) {
    missing.push(
      `${calibration.cardsReviewed}/${calibration.thresholds.minCardsReviewed} cartes révisées`,
    );
  }

  return (
    <section className='h-card p-4 sm:p-6' aria-labelledby='dashboard-indice-title'>
      <div className='flex flex-wrap items-end justify-between gap-3'>
        <div>
          <p className='h-eyebrow'>Indice de préparation</p>
          <h2 id='dashboard-indice-title' className='mt-1.5 font-ij-serif text-lg font-bold tracking-tight text-ij-text'>
            Où vous en êtes, sans flou
          </h2>
        </div>
        {calibration.isCalibrating ? (
          <span className='rounded-full bg-ij-accent-soft px-3 py-1 text-sm font-semibold text-ij-accent'>
            En calibration
          </span>
        ) : (
          <span className='font-ij-serif text-3xl font-bold tabular-nums text-ij-text'>
            {readiness.index.toLocaleString('fr-FR')}
            <span className='text-base font-medium text-ij-text-muted'> / 100</span>
          </span>
        )}
      </div>

      {calibration.isCalibrating ? (
        <p className='mt-3 text-[15px] leading-relaxed text-ij-text-muted'>
          Pas encore assez d’historique pour un indice fiable ({missing.join(' · ')}). Voici déjà
          vos composantes réelles ; l’indice s’affichera quand ces seuils seront atteints.
        </p>
      ) : null}

      <div className='mt-5 space-y-4'>
        {readiness.components.map((component) => {
          const pct = Math.min(100, Math.max(0, Math.round(component.ratio * 100)));
          return (
            <div key={component.key}>
              <div className='flex flex-wrap items-baseline justify-between gap-2 text-[15px]'>
                <span className='font-medium text-ij-text'>
                  {component.label}{' '}
                  <span className='font-normal text-ij-text-muted'>
                    (poids {Math.round(component.weight * 100)} %)
                  </span>
                </span>
                <span className='text-ij-text-muted'>
                  {component.detail} ·{' '}
                  <strong className='tabular-nums text-ij-text'>{pct} %</strong>
                  {' · '}
                  <span className='tabular-nums'>
                    +{component.points.toLocaleString('fr-FR')} pts sur{' '}
                    {Math.round(component.weight * 100)}
                  </span>
                </span>
              </div>
              <div
                className='mt-1.5 h-2 overflow-hidden rounded-full bg-ij-accent-soft'
                role='progressbar'
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${component.label} : ${pct} %`}
              >
                <div
                  className='h-full origin-left rounded-full bg-ij-accent'
                  style={{ transform: `scaleX(${pct / 100})`, width: '100%' }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <p className='mt-4 text-sm leading-relaxed text-ij-text-muted'>{readiness.disclaimer}</p>
    </section>
  );
}
