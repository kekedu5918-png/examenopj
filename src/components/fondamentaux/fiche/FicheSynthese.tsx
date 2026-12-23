'use client';

import { useState } from 'react';

import {
  friseSynthesePourcent,
  type SyntheseFiche,
  type SyntheseGenre,
} from '@/lib/fondamentaux/synthese-noeuds';
import { cn } from '@/utils/cn';

import { surlignerReperes } from './FicheEssentiel';

export type FicheSyntheseProps = {
  synthese: SyntheseFiche;
};

/**
 * Pastille du tri Par cœur / Référence, reprise du modèle de contenu
 * existant (voir synthese-noeuds.ts) : pleine verte pour ce qui se
 * récite, contour neutre pour ce qui se retrouve dans le cours.
 * Taille plancher du design system (text-xs), jamais de micro-texte.
 */
export function PastilleGenre({ genre }: { genre: SyntheseGenre }) {
  return genre === 'par-coeur' ? (
    <span className='inline-flex shrink-0 items-center rounded-full bg-ij-accent px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-white'>
      Par cœur
    </span>
  ) : (
    <span className='inline-flex shrink-0 items-center rounded-full border border-ij-border-strong bg-ij-surface px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-ij-text-muted'>
      Référence
    </span>
  );
}

/**
 * Frise des délais à échelle linéaire vraie : chaque repère est placé à
 * `heures / max × 100 %` de la largeur (comme la frise du comparateur
 * GAV validée) — aucun intervalle égal artificiel.
 */
function FriseDelais({ frise }: { frise: NonNullable<SyntheseFiche['frise']> }) {
  return (
    <div
      className='mt-3 rounded-xl border border-ij-border bg-ij-surface px-4 pb-3 pt-3.5'
      data-testid='fiche-synthese-frise'
    >
      <h3 className='text-xs font-semibold uppercase tracking-wide text-ij-text-muted'>
        La frise des délais — à l’échelle des heures
      </h3>
      <div className='relative mx-1 mb-1 mt-6 h-14'>
        <div aria-hidden className='absolute left-0 right-0 top-[5px] h-0.5 bg-ij-border' />
        {frise.reperes.map((repere) => {
          const pct = friseSynthesePourcent(repere.heures, frise.maxHeures);
          return (
            <div
              key={repere.heures}
              className='absolute top-0 w-24 max-w-[38vw]'
              style={{
                left: `${pct}%`,
                transform:
                  pct === 0 ? 'translateX(0)' : pct === 100 ? 'translateX(-100%)' : 'translateX(-50%)',
              }}
              data-repere-heures={repere.heures}
              data-repere-pourcent={pct}
            >
              <div
                aria-hidden
                className={cn(
                  'h-[11px] w-[11px] rounded-full',
                  repere.genre === 'par-coeur'
                    ? 'bg-ij-accent'
                    : 'border-2 border-ij-border-strong bg-ij-surface',
                  pct === 0 ? '' : pct === 100 ? 'ml-auto' : 'mx-auto',
                )}
              />
              <p
                className={cn(
                  'mt-1.5 text-xs leading-tight text-ij-text-muted',
                  pct === 0 ? 'text-left' : pct === 100 ? 'text-right' : 'text-center',
                )}
              >
                <span className='block text-sm font-bold tabular-nums text-ij-text'>{repere.label}</span>
                <span className='mt-0.5 block'>{repere.legende}</span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Greffe C — synthèse en un écran, en tête de fiche fondamentaux, À LA
 * PLACE de l'ancien essentiel (revue générale, chantier 5). État fermé :
 * les 6 nœuds tiennent en un écran mobile raisonnable, chacun avec sa
 * phrase d'essentiel auto-suffisante. Le détail se déplie sur place, en
 * accordéon exclusif (un seul nœud ouvert), sans navigation. La porte
 * vers l'auto-test « Vérifie que tu sais » est visible dès la synthèse.
 */
export function FicheSynthese({ synthese }: FicheSyntheseProps) {
  const [ouvert, setOuvert] = useState<string | null>(null);

  return (
    <section aria-label='Synthèse du cours' className='mt-4' data-testid='fiche-synthese'>
      <div className='flex flex-wrap items-end justify-between gap-2'>
        <div>
          <h2 className='font-ij-serif text-xl font-semibold text-ij-text'>Synthèse</h2>
          <p className='mt-0.5 text-sm text-ij-text-muted'>
            Tout le cours en un écran. Touche un point : le détail s’ouvre ici.
          </p>
        </div>
        <a
          href='#auto-test'
          className='inline-flex min-h-11 items-center rounded-full border border-ij-accent px-4 text-sm font-semibold text-ij-accent transition-colors hover:bg-ij-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
        >
          Vérifie que tu sais →
        </a>
      </div>

      <p className='mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ij-text-muted'>
        <PastilleGenre genre='par-coeur' /> à réciter
        <span aria-hidden className='text-ij-border-strong'>·</span>
        <PastilleGenre genre='reference' /> à retrouver dans le cours
      </p>

      {synthese.frise ? <FriseDelais frise={synthese.frise} /> : null}

      <div className='mt-3 space-y-2'>
        {synthese.noeuds.map((noeud, i) => {
          const estOuvert = ouvert === noeud.id;
          const aDetail = Boolean(noeud.detail || noeud.detailLignes?.length || noeud.sectionId);
          return (
            <article
              key={noeud.id}
              id={noeud.id === 'synthese-piege' ? 'fiche-pieges' : undefined}
              className='scroll-mt-32 overflow-hidden rounded-xl border border-ij-border bg-ij-surface'
              data-testid='fiche-synthese-noeud'
              data-genre={noeud.genre}
            >
              <button
                type='button'
                aria-expanded={aDetail ? estOuvert : undefined}
                aria-controls={aDetail ? `${noeud.id}-detail` : undefined}
                disabled={!aDetail}
                onClick={() => setOuvert(estOuvert ? null : noeud.id)}
                className='flex min-h-11 w-full items-start gap-3 px-4 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ij-accent/50'
              >
                <span
                  aria-hidden
                  className='mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ij-accent text-sm font-bold text-ij-accent'
                >
                  {i + 1}
                </span>
                <span className='min-w-0 flex-1'>
                  <span className='flex flex-wrap items-center gap-x-2 gap-y-1'>
                    <span className='text-base font-semibold leading-snug text-ij-text'>{noeud.titre}</span>
                    <PastilleGenre genre={noeud.genre} />
                  </span>
                  <span className='mt-0.5 block text-sm leading-snug text-ij-text-muted'>
                    {surlignerReperes(noeud.phrase)}
                  </span>
                </span>
                {aDetail ? (
                  <span aria-hidden className='mt-1 shrink-0 text-lg leading-none text-ij-accent'>
                    {estOuvert ? '−' : '+'}
                  </span>
                ) : null}
              </button>
              {aDetail && estOuvert ? (
                <div
                  id={`${noeud.id}-detail`}
                  className='border-t border-ij-border px-4 py-3 pl-[3.25rem]'
                >
                  {noeud.detail ? (
                    <p className='text-sm leading-relaxed text-ij-text-muted'>{noeud.detail}</p>
                  ) : null}
                  {noeud.detailLignes?.length ? (
                    <ul className='space-y-1.5 text-sm leading-relaxed text-ij-text-muted'>
                      {noeud.detailLignes.map((ligne) => (
                        <li key={ligne}>{ligne}</li>
                      ))}
                    </ul>
                  ) : null}
                  {noeud.sectionId ? (
                    <p className='mt-2'>
                      <a
                        href={`#fiche-section-${noeud.sectionId}`}
                        className='text-sm font-semibold text-ij-accent underline-offset-2 hover:underline'
                      >
                        Lire la section complète{noeud.sectionTitre ? ` : ${noeud.sectionTitre}` : ''}
                      </a>
                    </p>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>

      <p className='mt-3 text-sm text-ij-text-muted'>
        Tu as fait le tour ?{' '}
        <a href='#auto-test' className='font-semibold text-ij-accent underline-offset-2 hover:underline'>
          Vérifie que tu sais
        </a>{' '}
        — quatre questions sur cette fiche, erreurs recyclées dans ton Par cœur.
      </p>
    </section>
  );
}
