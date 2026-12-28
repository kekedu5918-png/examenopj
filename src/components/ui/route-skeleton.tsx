/**
 * Squelettes de chargement des routes publiques.
 *
 * Lot design 10/10 (2026-12-28) : un `loading.tsx` par segment, mais un
 * squelette unique générique — l'évaluation indépendante a relevé qu'il
 * n'annonçait la structure d'aucune page réelle (saut de layout à
 * l'arrivée du contenu).
 *
 * Lot « finitions » (2026-12-28) : un squelette par famille de routes,
 * fidèle à la structure de la page qu'il précède — mêmes largeurs, mêmes
 * zones (barre de contrôles des listes, carte centrée des entraînements,
 * sommaire des fiches, colonnes des offres). Aucun faux contenu : ni
 * texte, ni chiffre, seuls des blocs neutres dans la DA H (fond cassé,
 * surface-2, aucun fond coloré) et le libellé lu par les lecteurs
 * d'écran (`sr-only`).
 */

import type { ComponentType } from 'react';

export type RouteSkeletonVariant =
  | 'liste'
  | 'cartes'
  | 'fiche'
  | 'entrainement'
  | 'editorial'
  | 'offres';

const MAX_WIDTH: Record<RouteSkeletonVariant, string> = {
  liste: 'max-w-6xl',
  cartes: 'max-w-6xl',
  offres: 'max-w-6xl',
  fiche: 'max-w-3xl',
  editorial: 'max-w-3xl',
  entrainement: 'max-w-2xl',
};

function Block({ className }: { className: string }) {
  return <div aria-hidden className={`animate-pulse rounded bg-ij-surface-2 ${className}`} />;
}

function HeaderBlocks() {
  return (
    <>
      <Block className='h-3 w-28 rounded' />
      <Block className='mt-3 h-8 w-64 max-w-full rounded-lg' />
      <Block className='mt-4 h-4 w-full max-w-xl' />
      <Block className='mt-2 h-4 w-2/3 max-w-md' />
    </>
  );
}

/** Liste avec barre de contrôles épinglée : recherche, puces, cartes lignes. */
function ListeBody() {
  return (
    <>
      <div className='rounded-3xl border border-ij-border bg-ij-surface p-2.5' aria-hidden>
        <Block className='h-11 w-full rounded-2xl' />
        <div className='mt-2 flex gap-1.5 overflow-hidden'>
          {[0, 1, 2, 3].map((i) => (
            <Block key={i} className='h-11 w-24 shrink-0 rounded-full' />
          ))}
        </div>
      </div>
      <div className='mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3'>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className='rounded-2xl border border-ij-border bg-ij-surface px-4 py-3'
            aria-hidden
          >
            <Block className='h-5 w-3/4' />
            <Block className='mt-2 h-3.5 w-1/2' />
            <Block className='mt-1.5 h-3.5 w-2/3' />
          </div>
        ))}
      </div>
    </>
  );
}

/** Hub en grille de cartes (enquêtes, épreuves, entraînement, Premium). */
function CartesBody() {
  return (
    <>
      <HeaderBlocks />
      <div className='mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className='rounded-2xl border border-ij-border bg-ij-surface p-4'
            aria-hidden
          >
            <Block className='h-5 w-2/3' />
            <Block className='mt-3 h-3.5 w-full' />
            <Block className='mt-1.5 h-3.5 w-4/5' />
            <Block className='mt-4 h-8 w-24 rounded-full' />
          </div>
        ))}
      </div>
    </>
  );
}

/** Fiche détail : méta, sommaire latéral sur desktop, blocs de contenu. */
function FicheBody() {
  return (
    <>
      <Block className='h-3.5 w-40' />
      <Block className='mt-3 h-9 w-80 max-w-full rounded-lg' />
      <div className='mt-3 flex gap-1.5' aria-hidden>
        {[0, 1, 2].map((i) => (
          <Block key={i} className='h-6 w-20 rounded-full' />
        ))}
      </div>
      <div className='mt-6 grid gap-6 md:grid-cols-[11rem_1fr]'>
        <div className='hidden space-y-2 md:block' aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => (
            <Block key={i} className='h-4 w-full' />
          ))}
        </div>
        <div aria-hidden>
          {[0, 1, 2].map((section) => (
            <div key={section} className={section === 0 ? '' : 'mt-6'}>
              <Block className='h-5 w-44' />
              <Block className='mt-3 h-4 w-full' />
              <Block className='mt-1.5 h-4 w-full' />
              <Block className='mt-1.5 h-4 w-3/5' />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/** Session d'entraînement : progression, grande carte, actions. */
function EntrainementBody() {
  return (
    <>
      <div className='flex items-center gap-3' aria-hidden>
        <Block className='h-2 min-w-0 flex-1 rounded-full' />
        <Block className='h-4 w-10 shrink-0' />
      </div>
      <div
        className='mt-4 rounded-3xl border border-ij-border bg-ij-surface p-5'
        aria-hidden
      >
        <Block className='h-4 w-28' />
        <Block className='mt-4 h-6 w-full' />
        <Block className='mt-2 h-6 w-4/5' />
        <Block className='mt-6 h-4 w-full' />
        <Block className='mt-1.5 h-4 w-2/3' />
      </div>
      <div className='mt-4 grid grid-cols-3 gap-2.5' aria-hidden>
        {[0, 1, 2].map((i) => (
          <Block key={i} className='h-14 rounded-2xl' />
        ))}
      </div>
    </>
  );
}

/** Page éditoriale : titre puis texte long en sections. */
function EditorialBody() {
  return (
    <>
      <HeaderBlocks />
      <div className='mt-8' aria-hidden>
        {[0, 1, 2].map((section) => (
          <div key={section} className={section === 0 ? '' : 'mt-7'}>
            <Block className='h-5 w-52 max-w-full' />
            <Block className='mt-3 h-4 w-full' />
            <Block className='mt-1.5 h-4 w-full' />
            <Block className='mt-1.5 h-4 w-11/12' />
            <Block className='mt-1.5 h-4 w-3/5' />
          </div>
        ))}
      </div>
    </>
  );
}

/** Offres : titre centré puis trois cartes prix. */
function OffresBody() {
  return (
    <>
      <div className='flex flex-col items-center' aria-hidden>
        <Block className='h-3 w-28' />
        <Block className='mt-3 h-8 w-72 max-w-full rounded-lg' />
        <Block className='mt-4 h-4 w-full max-w-md' />
      </div>
      <div className='mt-8 grid gap-3 md:grid-cols-3'>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className='rounded-2xl border border-ij-border bg-ij-surface p-5'
            aria-hidden
          >
            <Block className='h-4 w-24' />
            <Block className='mt-4 h-9 w-28' />
            <Block className='mt-4 h-3.5 w-full' />
            <Block className='mt-1.5 h-3.5 w-4/5' />
            <Block className='mt-1.5 h-3.5 w-3/5' />
            <Block className='mt-5 h-11 w-full rounded-full' />
          </div>
        ))}
      </div>
    </>
  );
}

const BODIES: Record<RouteSkeletonVariant, ComponentType> = {
  liste: ListeBody,
  cartes: CartesBody,
  fiche: FicheBody,
  entrainement: EntrainementBody,
  editorial: EditorialBody,
  offres: OffresBody,
};

export function RouteSkeleton({
  label = 'Chargement de la page…',
  variant = 'editorial',
}: {
  label?: string;
  variant?: RouteSkeletonVariant;
}) {
  const Body = BODIES[variant];
  return (
    <div
      className={`mx-auto w-full ${MAX_WIDTH[variant]} px-4 py-8`}
      role='status'
      aria-busy='true'
      data-skeleton-variant={variant}
    >
      <Body />
      <p className='sr-only'>{label}</p>
    </div>
  );
}
