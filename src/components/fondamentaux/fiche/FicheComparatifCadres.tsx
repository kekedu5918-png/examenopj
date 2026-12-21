'use client';

import Link from 'next/link';

import { ComparatifPleinEcran } from '@/components/content/ComparatifPleinEcran';
import { ComparatifTable } from '@/components/content/ComparatifTable';
import {
  COMPARATIF_CADRES,
  COMPARATIF_CADRES_COLONNES,
  comparatifCadresHighlightColumn,
} from '@/lib/fondamentaux/comparatif-cadres';

/**
 * Comparatif triple flagrance / préliminaire / commission rogatoire,
 * rendu depuis la donnée unique `COMPARATIF_CADRES` sur les trois fiches
 * cadres, juste après le schéma mémo (trouvable sans traverser le cours).
 * Ancre `comparatif-cadres` : onglet « Comparer les cadres » et sommaire.
 * La colonne du cadre de la fiche courante est mise en évidence et les
 * deux autres fiches sont liées sous le tableau.
 */
export function FicheComparatifCadres({ slug }: { slug: string }) {
  const autres = COMPARATIF_CADRES_COLONNES.filter((c) => c.slug !== slug);
  return (
    <section
      id='comparatif-cadres'
      aria-label='Comparatif des trois cadres : flagrance, préliminaire, commission rogatoire'
      className='mt-10 scroll-mt-32'
      data-testid='comparatif-cadres'
    >
      <ComparatifPleinEcran
        id='comparatif-cadres-plein-ecran'
        titre='Comparer les trois cadres'
        essentiel='Flagrance, préliminaire, commission rogatoire : tableau entier, différences en gras, critère figé.'
        colonnes={['Critère', ...COMPARATIF_CADRES_COLONNES.map((c) => c.label)]}
        lignes={COMPARATIF_CADRES.map((row) => [
          row.critere,
          row.flagrance,
          row.preliminaire,
          row.commissionRogatoire,
        ])}
        highlightColumn={comparatifCadresHighlightColumn(slug)}
        note='En cas de doute sur le cadre, préférer la préliminaire, plus solide juridiquement, quitte à basculer en flagrance si des indices apparents se révèlent.'
        className='mb-4'
      />
      <ComparatifTable
        titre='Comparer les trois cadres : flagrance, préliminaire, commission rogatoire'
        colonnes={['Critère', ...COMPARATIF_CADRES_COLONNES.map((c) => c.label)]}
        lignes={COMPARATIF_CADRES.map((row) => [
          row.critere,
          row.flagrance,
          row.preliminaire,
          row.commissionRogatoire,
        ])}
        highlightColumn={comparatifCadresHighlightColumn(slug)}
      />
      <p className='mt-2 text-xs text-ij-text-subtle'>
        En cas de doute sur le cadre, préférer la préliminaire, plus solide juridiquement, quitte à basculer en
        flagrance si des indices apparents se révèlent.
      </p>
      <nav aria-label='Les autres cadres' className='mt-3 flex flex-wrap gap-2'>
        {autres.map((c) => (
          <Link
            key={c.slug}
            href={`/fondamentaux/${c.slug}#comparatif-cadres`}
            className='inline-flex min-h-11 items-center rounded-xl border border-ij-border bg-ij-surface px-4 py-2 text-sm font-semibold text-ij-text transition hover:border-ij-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
          >
            {c.ficheLabel} →
          </Link>
        ))}
        <Link
          href='/fondamentaux/perquisition'
          className='inline-flex min-h-11 items-center rounded-xl border border-ij-border bg-ij-surface px-4 py-2 text-sm font-semibold text-ij-text transition hover:border-ij-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
        >
          Fiche perquisitions, visites et saisies →
        </Link>
      </nav>
    </section>
  );
}
