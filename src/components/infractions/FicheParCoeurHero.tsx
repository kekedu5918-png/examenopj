import Link from 'next/link';

/**
 * Bloc « À SAVOIR PAR CŒUR » en tête de fiche infraction (direction A
 * validée par Kevin le 2026-12-29, prévisualisation
 * `previews-infractions-avant/direction-a-par-coeur-d-abord.html`).
 *
 * Diagnostic à l'origine du lot : les éléments matériel et moral
 * existaient dès le premier écran, mais fusionnés dans la prose de
 * l'essentiel, sans étiquettes ni segments — le candidat les lisait
 * sans pouvoir les identifier comme ce qu'il doit savoir, pendant que
 * la Peine (à ne PAS apprendre par cœur) occupait l'écran 1 en gras,
 * et que le mode Par cœur n'avait aucun lien depuis la fiche.
 *
 * Ce bloc inverse la hiérarchie : les segments mot pour mot des deux
 * éléments, étiquetés, en lignes restituables dès le premier écran,
 * puis les deux actions qui transforment la lecture en révision —
 * l'auto-test de la fiche et le Par cœur ciblé sur cette fiche.
 * Aucun contenu nouveau : les segments sont ceux du catalogue
 * (`extractMotPourMotSegments`, la même extraction que le mode
 * Par cœur), jamais réécrits.
 *
 * Rythme vertical mobile resserré (lot « chrome partagé »,
 * 2026-12-30, puis lot correctif immédiat 2026-12-31, audit
 * point 2) : sur téléphone, les espacements internes du bloc sont
 * réduits d'un cran (lignes de segments, intertitres, bas de carte)
 * pour que les boutons du bloc et le sommaire qui suit restent
 * au-dessus de la bande de la navigation basse flottante au
 * chargement (mesures avant : boutons à 7 px sous la nav en première
 * visite, chips du sommaire à 22 px en visite avec consentement
 * mémorisé, viewport 390×844 ; re-mesuré le 2026-12-31 : boutons
 * encore 23 px (viol) et 29 px (violation de domicile) sous le haut
 * de la nav, d'où un cran supplémentaire — segments à 3 px,
 * intertitres et marges réduits, panneau papier et bloc titre de la
 * page resserrés dans la même passe). À partir de sm, le rythme d'origine
 * est inchangé.
 */
export function FicheParCoeurHero({
  materielSegments,
  moralSegments,
  parCoeurHref,
  hasAutoTest,
}: {
  materielSegments: string[];
  moralSegments: string[];
  /** Lien profond vers le mode Par cœur ciblé sur cette fiche. */
  parCoeurHref: string;
  /** L'auto-test « matériel ou moral ? » existe sur cette fiche. */
  hasAutoTest: boolean;
}) {
  if (materielSegments.length === 0 && moralSegments.length === 0) return null;

  return (
    <section
      id='a-savoir-par-coeur'
      aria-labelledby='a-savoir-par-coeur-titre'
      data-testid='fiche-par-coeur-hero'
      className='scroll-mt-[7.75rem] rounded-2xl border-2 border-ij-accent bg-ij-surface p-4 pb-3 shadow-ij-card sm:p-5 lg:scroll-mt-24'
    >
      <div className='flex items-baseline justify-between gap-3'>
        <h2
          id='a-savoir-par-coeur-titre'
          className='[font-family:Georgia,serif] text-base font-bold uppercase leading-snug tracking-wide text-ij-accent'
        >
          À savoir par cœur
        </h2>
        <span className='shrink-0 rounded-full bg-ij-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-ij-bg'>
          Épreuve 1
        </span>
      </div>
      <p className='mt-1 text-[13px] leading-snug text-ij-text-subtle'>
        Les éléments constitutifs — c’est ce que la copie doit restituer.
      </p>

      {materielSegments.length > 0 ? (
        <>
          <h3 className='mt-2 [font-family:Georgia,serif] text-sm font-bold uppercase leading-snug tracking-wide text-ij-accent sm:mt-3.5'>
            Élément matériel
          </h3>
          <ul className='mt-1'>
            {materielSegments.map((segment) => (
              <li
                key={segment}
                className='flex gap-2 border-t border-dashed border-ij-border py-[3px] first:border-t-0 sm:py-[7px]'
              >
                <span aria-hidden className='font-bold text-ij-accent'>
                  •
                </span>
                <span className='text-[15px] font-bold leading-snug text-ij-text'>{segment}</span>
              </li>
            ))}
          </ul>
        </>
      ) : null}

      {moralSegments.length > 0 ? (
        <>
          <h3 className='mt-2 [font-family:Georgia,serif] text-sm font-bold uppercase leading-snug tracking-wide text-ij-accent sm:mt-3.5'>
            Élément moral
          </h3>
          <ul className='mt-1'>
            {moralSegments.map((segment) => (
              <li
                key={segment}
                className='flex gap-2 border-t border-dashed border-ij-border py-[3px] first:border-t-0 sm:py-[7px]'
              >
                <span aria-hidden className='font-bold text-ij-accent'>
                  •
                </span>
                <span className='text-[15px] font-bold leading-snug text-ij-text'>{segment}</span>
              </li>
            ))}
          </ul>
        </>
      ) : null}

      <div className='mt-2.5 flex gap-2.5 sm:mt-4'>
        {hasAutoTest ? (
          <a
            href='#auto-test-elements'
            className='inline-flex min-h-12 flex-1 items-center justify-center rounded-xl bg-ij-accent px-3 py-2 text-center text-sm font-bold text-ij-bg transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Tester : matériel ou moral ?
          </a>
        ) : null}
        <Link
          href={parCoeurHref}
          prefetch={false}
          className='inline-flex min-h-12 flex-1 items-center justify-center rounded-xl border border-ij-accent/40 bg-ij-accent-soft px-3 py-2 text-center text-sm font-bold text-ij-accent transition hover:bg-ij-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
        >
          Réviser en Par cœur
        </Link>
      </div>
    </section>
  );
}
