import type { ProgressionSummary } from './fiche-progression';

/**
 * Compteur d'ensemble de la progression Par cœur, en tête de la liste
 * /infractions (lot « progression visible », 2026-12-30) : la
 * progression se voit d'un coup d'œil — fiches ancrées en tête, puis
 * en cours et à re-tester. Composant présentationnel : il ne reçoit
 * que des comptes déjà dérivés du planning SM-2 réel du compte
 * (`fiche-progression.ts`) et n'est rendu que lorsqu'au moins une
 * fiche a été travaillée (`shouldShowProgression`).
 *
 * La barre est segmentée dans le même ordre que le texte (ancrées,
 * en cours, à re-tester) ; le reste est le fond neutre des fiches
 * jamais ouvertes. La couleur ne porte jamais seule l'information :
 * chaque état est aussi écrit en toutes lettres.
 */
export function InfractionsProgressionSummary({ summary }: { summary: ProgressionSummary }) {
  const { total, ancrees, enCours, aRetester, jamaisOuvertes } = summary;
  const pct = (n: number) => (total > 0 ? (n / total) * 100 : 0);
  const ariaLabel =
    `Progression Par cœur : ${ancrees} fiches ancrées sur ${total}, ` +
    `${enCours} en cours, ${aRetester} à re-tester, ${jamaisOuvertes} jamais ouvertes`;

  return (
    <div data-testid='infractions-progression-summary' className='min-w-[11rem] flex-1 sm:max-w-xs'>
      <div className='flex items-baseline justify-between gap-2'>
        <span className='text-sm font-bold text-ij-text'>Progression Par cœur</span>
        <span className='shrink-0 text-sm font-black tabular-nums text-ij-text'>
          {ancrees}
          <span className='font-semibold text-ij-text-subtle'>/{total} ancrées</span>
        </span>
      </div>
      <div
        className='mt-1 flex h-2 overflow-hidden rounded-full bg-ij-surface-3'
        role='img'
        aria-label={ariaLabel}
      >
        <div className='h-full bg-ij-success' style={{ width: `${pct(ancrees)}%` }} />
        <div className='h-full bg-ij-accent' style={{ width: `${pct(enCours)}%` }} />
        <div className='h-full bg-ij-warning' style={{ width: `${pct(aRetester)}%` }} />
      </div>
      <p className='mt-1 text-xs leading-snug text-ij-text-subtle'>
        {enCours} en cours · {aRetester} à re-tester · {jamaisOuvertes} jamais ouvertes
      </p>
    </div>
  );
}
