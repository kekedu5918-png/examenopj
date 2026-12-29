'use client';

import type { ReactNode } from 'react';

import type { FicheEssentiel as EssentielData } from '@/lib/fondamentaux/fiche-frontmatter-v3';

export type FicheEssentielProps = {
  essentiel: EssentielData;
  /**
   * Lignes à afficher (défaut : les cinq). Les fiches infractions du lot
   * « Par cœur d'abord » (2026-12-29) n'en gardent que trois : la ligne
   * « Éléments » est reprise, étiquetée et segmentée, par le bloc
   * « À savoir par cœur » en tête de fiche, et la ligne « Peine » part
   * dans le bloc de référence replié — ni l'une ni l'autre ne doivent
   * être dupliquées dans l'essentiel.
   */
  cles?: readonly EssentielCle[];
};

const CLES = ['quoi', 'quand', 'pouvoirs', 'delai', 'piege'] as const;

type EssentielCle = (typeof CLES)[number];

/** Étiquettes de repli si une fiche n'en déclare pas (les 46 fiches en ont). */
const ETIQUETTES_DEFAUT = ['Quoi', 'Repère', 'À retenir', 'Chiffres', 'Piège'] as const;

/**
 * Gras automatique des repères scannables : articles (art. 53, art. 132-8
 * à 132-11, L. 435-1, loi 2025-1057) et chiffres avec leur unité
 * (24 heures, 5 ans, 375 000 €, 0,40 milligramme, 1er degré).
 */
const REPERE =
  /(art\.\s*[A-Z]?\s?\d(?:[\d-]*\d)?(?:\s*à\s*\d(?:[\d-]*\d)?)?|L\.\s*\d(?:[\d-]*\d)?|loi\s+\d{4}-\d+|(?<![A-Za-zÀ-ÿ])(?:\d{1,3}(?: \d{3})+|\d+(?:-\d+)*)(?:,\d+)?(?:er\b|e\b)?(?:\s(?:€|%)|\s(?:ans?|mois|jours?|heures?|minutes?|secondes?|milligrammes?|grammes?|classes?|droits?|objectifs?|cas|thèmes?|notions?|bulletins?|fois)\b)?)/gi;

export function surlignerReperes(texte: string): ReactNode[] {
  const morceaux: ReactNode[] = [];
  let dernier = 0;
  for (const match of texte.matchAll(REPERE)) {
    const index = match.index ?? 0;
    if (index > dernier) morceaux.push(texte.slice(dernier, index));
    morceaux.push(
      <strong key={index} className='font-semibold tabular-nums text-ij-text'>
        {match[0]}
      </strong>,
    );
    dernier = index + match[0].length;
  }
  if (dernier < texte.length) morceaux.push(texte.slice(dernier));
  return morceaux;
}

/**
 * Essentiel en tête de fiche : cinq lignes compactes lisibles d'un coup
 * d'œil sur mobile, étiquettes propres à chaque fiche (Éléments / Peine /
 * Prescription sur les fiches substantielles, Conditions / Pouvoirs /
 * Délai sur les fiches de procédure), chiffres en chiffres et en gras.
 * La ligne Piège porte l'ancre #fiche-pieges : pas de bloc Piège doublon.
 * L'ancre #fiche-essentiel est portée par le panneau onglet (FichePremium).
 */
export function FicheEssentiel({ essentiel, cles }: FicheEssentielProps) {
  const etiquettes = essentiel.etiquettes ?? ETIQUETTES_DEFAUT;
  const clesAffichees = CLES.map((cle, i) => ({ cle, i })).filter(
    ({ cle }) => !cles || cles.includes(cle),
  );
  return (
    <section
      aria-label="L'essentiel"
      className='mt-4 rounded-2xl border border-ij-accent/30 bg-ij-accent-soft px-4 py-3.5 sm:px-5'
      data-testid='fiche-essentiel'
    >
      <h2 className='text-base font-bold uppercase leading-snug tracking-wide text-ij-accent'>L’essentiel</h2>
      <dl className='mt-2.5 space-y-2'>
        {clesAffichees.map(({ cle, i }) => (
          <div
            key={cle}
            id={cle === 'piege' ? 'fiche-pieges' : undefined}
            className='scroll-mt-32 text-[15px] leading-snug sm:flex sm:gap-3'
          >
            {/* Mobile : étiquette en ligne, texte pleine largeur (coup
                d'œil compact) ; colonne d'étiquettes dès sm. */}
            <dt className='mr-2 inline text-xs font-semibold uppercase leading-tight tracking-wide text-ij-text sm:mr-0 sm:block sm:w-[5.75rem] sm:shrink-0 sm:pt-px'>
              {etiquettes[i]}
            </dt>
            <dd className='inline text-ij-text-muted sm:block sm:min-w-0'>{surlignerReperes(essentiel[cle])}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
