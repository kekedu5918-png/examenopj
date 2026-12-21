'use client';

import { useEffect, useState } from 'react';

import type { FicheSchemaMemo as SchemaMemoData } from '@/lib/fondamentaux/fiche-frontmatter-v3';

import { FicheSchemaAcronyme } from './FicheSchemaAcronyme';
import { FicheSchemaArbre } from './FicheSchemaArbre';
import { FicheSchemaComparatif } from './FicheSchemaComparatif';
import { FicheSchemaTableau } from './FicheSchemaTableau';

export type FicheSchemaMemoProps = {
  schema: SchemaMemoData;
  /** Ouvert d'emblée (panneau Comparer : l'onglet est déjà le geste). */
  defaultOpen?: boolean;
};

/**
 * Schéma mémo du panneau Comparer, ouvert d'emblée quand il y est rendu
 * (defaultOpen) ; l'ancre #fiche-comparer est portée par le panneau
 * onglet (FichePremium), #fiche-schema par son enveloppe.
 */
export function FicheSchemaMemo({ schema, defaultOpen = false }: FicheSchemaMemoProps) {
  const [ouvert, setOuvert] = useState(defaultOpen);

  useEffect(() => {
    const sync = () => {
      if (window.location.hash === '#fiche-comparer' || window.location.hash === '#fiche-schema') {
        setOuvert(true);
      }
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  return (
    <section aria-label='Schéma mémo' className='mt-4' data-testid='fiche-schema-memo'>
      <details
        open={ouvert}
        onToggle={(e) => setOuvert(e.currentTarget.open)}
        className='rounded-2xl border border-ij-border/50 bg-ij-surface/60'
      >
        <summary className='flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-[15px] font-semibold text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50 [&::-webkit-details-marker]:hidden'>
          <span>
            Schéma mémo <span className='font-normal text-ij-text-muted'>— tableau de repères</span>
          </span>
          <span aria-hidden className='shrink-0 text-ij-accent'>
            {ouvert ? '−' : '+'}
          </span>
        </summary>
        <div className='border-t border-ij-border/40 px-4 pb-4 pt-2'>
          {schema.type === 'acronyme' ? (
            <FicheSchemaAcronyme titre={schema.titre} acronyme={schema.acronyme} cards={schema.cards} />
          ) : null}
          {schema.type === 'comparatif' ? <FicheSchemaComparatif titre={schema.titre} rows={schema.rows} /> : null}
          {schema.type === 'tableau' ? <FicheSchemaTableau titre={schema.titre} rows={schema.rows} /> : null}
          {schema.type === 'arbre' ? <FicheSchemaArbre titre={schema.titre} rows={schema.rows} /> : null}
        </div>
      </details>
    </section>
  );
}
