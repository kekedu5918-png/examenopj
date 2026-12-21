import Link from 'next/link';

import { ComparatifPleinEcran } from '@/components/content/ComparatifPleinEcran';
import { ComparatifTable } from '@/components/content/ComparatifTable';
import {
  COMPARATIF_PERQUISITION_COLONNES,
  comparatifPerquisitionLignes,
} from '@/lib/fondamentaux/comparatifs-plein-ecran';

/**
 * Comparatif perquisition — horaires et nuit par cadre, sur la fiche
 * perquisition juste après le schéma mémo. Plein écran en 1 tap
 * (différences en gras, critère figé) + tableau inline conservé pour la
 * lecture au fil de la fiche et le référencement. Ancre
 * `comparatif-perquisition` : sommaire de la fiche.
 */
export function FicheComparatifPerquisition() {
  const colonnes = [...COMPARATIF_PERQUISITION_COLONNES];
  const lignes = comparatifPerquisitionLignes();
  return (
    <section
      id='comparatif-perquisition'
      aria-label='Comparatif perquisition : horaires et nuit selon le cadre'
      className='mt-10 scroll-mt-32'
      data-testid='comparatif-perquisition'
    >
      <ComparatifPleinEcran
        id='comparatif-perquisition-plein-ecran'
        titre='Perquisition : horaires et nuit par cadre'
        essentiel='Début 6 h – 21 h partout ; la nuit change selon le cadre et le lieu — tableau entier, différences en gras.'
        colonnes={colonnes}
        lignes={lignes}
        note="La nuit n'est pas un régime unique : l'art. 59-1 ne vise que la flagrance de crime contre les personnes hors criminalité organisée, avec autorisation du JLD ; en criminalité organisée, les art. 706-89 à 706-91 distinguent selon le cadre et le lieu."
        className='mb-4'
      />
      <ComparatifTable
        titre='Horaires et perquisition de nuit : flagrance, préliminaire, commission rogatoire'
        colonnes={colonnes}
        lignes={lignes}
      />
      <nav aria-label='Les cadres de la perquisition' className='mt-3 flex flex-wrap gap-2'>
        <Link
          href='/fondamentaux/enquete-flagrance#comparatif-cadres'
          className='inline-flex min-h-11 items-center rounded-xl border border-ij-border bg-ij-surface px-4 py-2 text-sm font-semibold text-ij-text transition hover:border-ij-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
        >
          Fiche enquête de flagrance →
        </Link>
        <Link
          href='/fondamentaux/enquete-preliminaire#comparatif-cadres'
          className='inline-flex min-h-11 items-center rounded-xl border border-ij-border bg-ij-surface px-4 py-2 text-sm font-semibold text-ij-text transition hover:border-ij-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
        >
          Fiche enquête préliminaire →
        </Link>
      </nav>
    </section>
  );
}
