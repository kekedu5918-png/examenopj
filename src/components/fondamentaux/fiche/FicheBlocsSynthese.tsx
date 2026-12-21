'use client';

/**
 * Point clé seul : les anciennes cartes Définition (doublon de la ligne
 * Quoi) et Piège (doublon de la ligne Piège) de l'essentiel sont
 * supprimées ; le point clé, lui, apporte une information distincte.
 */
export function FicheBlocsSynthese({ pointCle }: { pointCle: string }) {
  return (
    <section
      className='mt-8 rounded-xl border border-ij-danger/35 bg-ij-danger/10 p-4'
      aria-label='Point clé'
      data-testid='fiche-point-cle'
    >
      <h3 className='text-xs font-semibold uppercase tracking-wide text-ij-text'>Point clé</h3>
      <p className='mt-1.5 text-[15px] leading-relaxed text-ij-text sm:text-base'>{pointCle}</p>
    </section>
  );
}
