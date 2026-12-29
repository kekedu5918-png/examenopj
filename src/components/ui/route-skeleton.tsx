/**
 * Squelettes de chargement des routes publiques.
 *
 * Lot design 10/10 (2026-12-28) : un `loading.tsx` par segment, mais un
 * squelette unique générique — l'évaluation indépendante a relevé qu'il
 * n'annonçait la structure d'aucune page réelle (saut de layout à
 * l'arrivée du contenu).
 *
 * Lot « finitions » (2026-12-28) : un squelette par famille de routes,
 * fidèle à la structure de la page qu'il précède. Aucun faux contenu :
 * ni texte, ni chiffre, seuls des blocs neutres dans la DA H (fond
 * cassé, surface-2, aucun fond coloré) et le libellé lu par les
 * lecteurs d'écran (`sr-only`).
 *
 * Lot « design — système complet » (2026-12-28) : chaque variante a été
 * **mesurée contre sa page réelle représentative à 390 × 844**
 * (script `lot-design-systeme/scripts/mesure-squelettes.mjs`) et ses
 * zones (en-tête, barre de contrôles, première carte) recalées sur les
 * hauteurs et écarts réels, à ±5 px près sur les frontières de zones —
 * voir le tableau avant/après dans le rapport du lot. Les hauteurs
 * ci-dessous ne sont donc pas décoratives : ce sont les hauteurs
 * mesurées des zones qu'elles remplacent. Pages représentatives :
 * liste → /infractions, cartes → /entrainement, fiche →
 * /fondamentaux/jld-mandats, entrainement → /flashcards,
 * editorial → /methodologie, offres → /pricing.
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

/**
 * En-tête de hub mesuré sur /entrainement : badge (28), titre text-4xl
 * (40), sous-titre 2 lignes en leading-relaxed (26 + 26).
 */
function HeaderBlocks() {
  return (
    <>
      <Block className='h-7 w-32 rounded-full' />
      <Block className='mt-4 h-10 w-72 max-w-full rounded-lg' />
      <Block className='mt-4 h-[26px] w-full max-w-xl' />
      <Block className='mt-1.5 h-[26px] w-2/3 max-w-md' />
    </>
  );
}

/**
 * Liste mesurée sur /infractions : rangée de titre (54), barre de
 * contrôles épinglée (123 : recherche 48 + puces 44 + paddings), cartes
 * du référentiel (~148, médiane des hauteurs réelles 107-190).
 */
function ListeBody() {
  return (
    <>
      <div className='flex h-[54px] items-end justify-between gap-3' aria-hidden>
        <Block className='h-8 w-56 max-w-full' />
        <Block className='h-5 w-24 shrink-0' />
      </div>
      <div className='mt-2 rounded-3xl border border-ij-border bg-ij-surface p-3' aria-hidden>
        <Block className='h-12 w-full rounded-2xl' />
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
            className='rounded-2xl border border-ij-border bg-ij-surface px-4 py-4'
            aria-hidden
          >
            <Block className='h-5 w-3/4' />
            <Block className='mt-2.5 h-4 w-full' />
            <Block className='mt-2 h-4 w-2/3' />
            <Block className='mt-2 h-4 w-5/6' />
            <Block className='mt-2 h-3.5 w-1/2' />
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

/**
 * Fiche détail mesurée sur /fondamentaux/jld-mandats : carte d'en-tête
 * (169 : méta, titre 2 lignes, puces), barre de sommaire épinglée (70),
 * puis le corps en sections.
 */
function FicheBody() {
  return (
    <>
      <div className='rounded-2xl border border-ij-border bg-ij-surface px-4 py-4' aria-hidden>
        <Block className='h-3.5 w-40' />
        <Block className='mt-3 h-9 w-full max-w-md rounded-lg' />
        <Block className='mt-1 h-8 w-2/3 rounded-lg' />
        <div className='mt-3 flex gap-1.5'>
          {[0, 1, 2].map((i) => (
            <Block key={i} className='h-7 w-20 rounded-full' />
          ))}
        </div>
      </div>
      <Block className='mt-4 h-[70px] w-full rounded-xl' />
      <div className='mt-4 grid gap-6 md:grid-cols-[11rem_1fr]'>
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

/**
 * Entrée d'entraînement mesurée sur /flashcards : titre (32),
 * sous-titre 3 lignes (60), panneau de statut (104), grande carte
 * (214). C'est la structure des écrans d'entrée que `loading.tsx`
 * précède réellement (le quiz et les flashcards n'affichent leur
 * session qu'après démarrage).
 */
function EntrainementBody() {
  return (
    <>
      <Block className='h-8 w-56 max-w-full rounded-lg' />
      <Block className='mt-1 h-[19px] w-full' />
      <Block className='mt-0.5 h-[19px] w-full' />
      <Block className='mt-0.5 h-[17px] w-1/2' />
      <div
        className='mt-1 flex flex-col items-center rounded-xl border border-ij-border bg-ij-surface p-3'
        aria-hidden
      >
        <Block className='h-4 w-36' />
        <Block className='mt-2 h-8 w-48 max-w-full' />
        <Block className='mt-2 h-4 w-28' />
      </div>
      <div className='mt-6 rounded-3xl border border-ij-border bg-ij-surface p-5' aria-hidden>
        <Block className='h-4 w-28' />
        <Block className='mt-5 h-6 w-full' />
        <Block className='mt-2 h-6 w-4/5' />
        <Block className='mt-6 h-4 w-full' />
        <Block className='mt-1.5 h-4 w-2/3' />
        <Block className='mt-1.5 h-4 w-1/2' />
      </div>
    </>
  );
}

/**
 * Page éditoriale mesurée sur /methodologie : fil d'Ariane (20),
 * badge (46), titre 3 lignes (38 × 3), sous-titre 3 lignes (22 × 3),
 * recherche (48), article à la une.
 */
function EditorialBody() {
  return (
    <>
      <Block className='h-5 w-44' />
      <Block className='mt-4 h-[46px] w-60 max-w-full rounded-full' />
      <Block className='mt-4 h-[38px] w-full max-w-lg rounded-lg' />
      <Block className='mt-1 h-[38px] w-full max-w-lg rounded-lg' />
      <Block className='mt-1 h-[38px] w-3/4 max-w-md rounded-lg' />
      <Block className='mt-4 h-[22px] w-full' />
      <Block className='mt-1.5 h-[22px] w-11/12' />
      <Block className='mt-1.5 h-[22px] w-3/5' />
      <Block className='mt-5 h-12 w-full rounded-full' />
      <div className='mt-10 rounded-lg border border-ij-border bg-ij-surface p-5' aria-hidden>
        <Block className='h-7 w-3/4 rounded-lg' />
        <Block className='mt-3 h-4 w-full' />
        <Block className='mt-1.5 h-4 w-full' />
        <Block className='mt-1.5 h-4 w-3/5' />
        <Block className='mt-5 h-11 w-40 rounded-full' />
      </div>
      <div className='mt-8' aria-hidden>
        {[0, 1].map((section) => (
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

/**
 * Offres mesurées sur /pricing : en-tête centré (eyebrow 18, titre 40,
 * sous-titre 4 lignes, bascule 23), grande carte de présentation,
 * puis les trois cartes prix.
 */
function OffresBody() {
  return (
    <>
      <div className='flex flex-col items-center' aria-hidden>
        <Block className='h-[18px] w-28' />
        <Block className='mt-2 h-10 w-72 max-w-full rounded-lg' />
        <Block className='mt-3 h-6 w-full max-w-md' />
        <Block className='mt-1 h-6 w-full max-w-md' />
        <Block className='mt-1 h-6 w-11/12 max-w-md' />
        <Block className='mt-1 h-6 w-3/5 max-w-xs' />
        <Block className='mt-8 h-[23px] w-52 max-w-full rounded-full' />
      </div>
      <div className='mt-12 rounded-2xl border border-ij-border bg-ij-surface p-6' aria-hidden>
        <Block className='h-6 w-48' />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Block key={i} className={`${i === 0 ? 'mt-4' : 'mt-2'} h-4 w-full`} />
        ))}
        <Block className='mt-4 h-4 w-full' />
        <Block className='mt-1.5 h-4 w-full' />
        <Block className='mt-1.5 h-4 w-3/5' />
        <Block className='mt-5 h-11 w-full rounded-full' />
      </div>
      <div className='mt-10 grid gap-3 md:grid-cols-3'>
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
      className={`mx-auto w-full ${MAX_WIDTH[variant]} px-4 pb-8 pt-6`}
      role='status'
      aria-busy='true'
      data-skeleton-variant={variant}
    >
      <Body />
      <p className='sr-only'>{label}</p>
    </div>
  );
}
