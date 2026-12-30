'use client';

import { ChevronDown } from 'lucide-react';

import { surlignerReperes } from '@/components/fondamentaux/fiche/FicheEssentiel';
import { OPEN_ACCORDION_EVENT } from '@/components/layout/PageSommaire';

export type SyntheseEssentielItem = {
  /** Id d'ancre de la section dans le plan détaillé. */
  id: string;
  /** Titre de la section, verbatim. */
  titre: string;
  /**
   * Phrase d'essentiel de la section, verbatim depuis les données.
   * Absente quand le modèle de contenu n'en fournit pas (certains
   * modules de la synthèse garde à vue) : la carte vaut alors sommaire.
   */
  essentiel?: string;
};

export type SyntheseEssentielProps = {
  items: SyntheseEssentielItem[];
};

/**
 * Essentiel en tête des pages synthèse, au gabarit « Synthèse en un
 * écran » des fiches chapitres (FicheSynthese) : une carte numérotée
 * par section, avec sa phrase d'essentiel telle qu'elle existe dans
 * les données — aucun texte nouveau, aucune classification ajoutée
 * (le modèle des synthèses ne porte pas de statut par cœur / référence
 * par section ; le seul statut « par cœur » du modèle est celui de
 * l'auto-test, conservé à sa place). Toucher une carte ouvre la
 * section correspondante dans le plan détaillé et y fait défiler.
 */
export function SyntheseEssentiel({ items }: SyntheseEssentielProps) {
  return (
    <section aria-label='Synthèse' className='mt-8' data-testid='synthese-essentiel' id='synthese-essentiel'>
      <div className='flex flex-wrap items-end justify-between gap-2'>
        <div>
          <h2 className='font-ij-serif text-xl font-semibold text-ij-text'>Synthèse</h2>
          <p className='mt-0.5 text-sm text-ij-text-muted'>
            L’essentiel de chaque section, en un écran. Touche un point : sa section s’ouvre dans le
            plan détaillé.
          </p>
        </div>
        <a
          href='#auto-test'
          className='inline-flex min-h-11 items-center rounded-full border border-ij-accent px-4 text-sm font-semibold text-ij-accent transition-colors hover:bg-ij-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
        >
          Vérifie que tu sais →
        </a>
      </div>

      <div className='mt-3 space-y-2'>
        {items.map((item, i) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() =>
              window.dispatchEvent(new CustomEvent(OPEN_ACCORDION_EVENT, { detail: item.id }))
            }
            className='flex min-h-11 items-start gap-3 rounded-xl border border-ij-border bg-ij-surface px-4 py-3 transition-colors hover:border-ij-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
            data-testid='synthese-essentiel-carte'
          >
            <span
              aria-hidden
              className='mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ij-accent text-sm font-bold text-ij-accent'
            >
              {i + 1}
            </span>
            <span className='min-w-0 flex-1'>
              <span className='block text-base font-semibold leading-snug text-ij-text'>{item.titre}</span>
              {item.essentiel ? (
                <span className='mt-0.5 block text-sm leading-snug text-ij-text-muted'>
                  {surlignerReperes(item.essentiel)}
                </span>
              ) : null}
            </span>
            <ChevronDown className='mt-1 h-4 w-4 shrink-0 text-ij-accent' strokeWidth={2} aria-hidden />
          </a>
        ))}
      </div>

      <p className='mt-3 text-sm text-ij-text-muted'>
        Tu as fait le tour ?{' '}
        <a href='#auto-test' className='font-semibold text-ij-accent underline-offset-2 hover:underline'>
          Vérifie que tu sais
        </a>{' '}
        — l’auto-test de cette synthèse, juste après le plan détaillé.
      </p>
    </section>
  );
}
