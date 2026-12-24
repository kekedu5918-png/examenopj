'use client';

import { useState } from 'react';
import Link from 'next/link';

import { FicheEssentiel } from '@/components/fondamentaux/fiche/FicheEssentiel';
import { surlignerReperes } from '@/components/fondamentaux/fiche/FicheEssentiel';
import type { EssentielThemeEntry, EssentielThemeSection } from '@/lib/essentiel-theme';
import { cn } from '@/utils/cn';

/**
 * Vue « L'essentiel par thème » — R1 (revue générale) : la carte de liste
 * ne montre que l'essentiel (titre + première ligne), le détail 5 lignes
 * s'ouvre au tap, sur place, et le renvoi mène à la fiche complète.
 * Aucun état persistant : seul l'ouverture locale des cartes vit ici.
 */
function EssentielCard({ entry }: { entry: EssentielThemeEntry }) {
  const [ouvert, setOuvert] = useState(false);
  const etiquette1 = entry.essentiel.etiquettes?.[0] ?? 'Quoi';
  const panelId = `essentiel-panel-${entry.kind}-${entry.key}`;
  return (
    <article
      className='overflow-hidden rounded-xl border border-ij-border bg-ij-surface'
      data-testid='essentiel-carte'
      data-kind={entry.kind}
      data-entry-key={entry.key}
    >
      <button
        type='button'
        className='flex min-h-11 w-full items-start gap-2 px-3.5 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
        aria-expanded={ouvert}
        aria-controls={panelId}
        onClick={() => setOuvert((v) => !v)}
      >
        <span className='min-w-0 flex-1'>
          <span className='block font-ij-serif text-[15px] font-semibold leading-snug text-ij-text'>
            {entry.titre}
          </span>
          {!ouvert ? (
            <span className='mt-1 block text-sm leading-snug text-ij-text-muted'>
              <span className='font-semibold text-ij-accent'>{etiquette1} — </span>
              {surlignerReperes(entry.essentiel.quoi)}
            </span>
          ) : null}
        </span>
        <span
          aria-hidden
          className={cn('mt-0.5 shrink-0 text-sm text-ij-accent transition-transform', ouvert && 'rotate-180')}
        >
          ▾
        </span>
      </button>
      {ouvert ? (
        <div id={panelId} className='border-t border-ij-border px-3.5 pb-3.5'>
          <FicheEssentiel essentiel={entry.essentiel} />
          <Link
            href={entry.href}
            className='mt-3 inline-flex min-h-11 items-center rounded-full border border-ij-accent px-4 text-sm font-semibold text-ij-accent transition-colors hover:bg-ij-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Voir la fiche complète →
          </Link>
        </div>
      ) : null}
    </article>
  );
}

export function EssentielThemeClient({ sections }: { sections: EssentielThemeSection[] }) {
  const blocs: { id: EssentielThemeSection['bloc']; titre: string; sections: EssentielThemeSection[] }[] = [
    { id: 'infractions', titre: 'Infractions', sections: sections.filter((s) => s.bloc === 'infractions') },
    { id: 'fondamentaux', titre: 'Fondamentaux', sections: sections.filter((s) => s.bloc === 'fondamentaux') },
  ];
  return (
    <div>
      <nav aria-label='Thèmes' className='mb-4 flex gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch]'>
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className='inline-flex min-h-9 shrink-0 items-center rounded-full border border-ij-border bg-ij-surface px-3 text-[13px] font-medium text-ij-text'
          >
            {s.titreCourt ?? s.titre}
            <span className='ml-1.5 tabular-nums text-ij-text-muted'>{s.entries.length}</span>
          </a>
        ))}
      </nav>
      {blocs.map((bloc) => (
        <section key={bloc.id} aria-label={bloc.titre} className='mb-6'>
          <h2 className='mb-3 font-ij-serif text-xl font-semibold text-ij-text'>{bloc.titre}</h2>
          {bloc.sections.map((section) => (
            <section key={section.id} id={section.id} aria-label={section.titre} className='mb-5 scroll-mt-24'>
              <h3 className='mb-2 flex items-baseline justify-between gap-2 text-sm font-semibold uppercase tracking-wide text-ij-accent'>
                <span>{section.titre}</span>
                <span className='shrink-0 tabular-nums normal-case tracking-normal text-ij-text-muted'>
                  {section.entries.length} fiche{section.entries.length > 1 ? 's' : ''}
                </span>
              </h3>
              <div className='space-y-2'>
                {section.entries.map((entry) => (
                  <EssentielCard key={`${entry.kind}-${entry.key}`} entry={entry} />
                ))}
              </div>
            </section>
          ))}
        </section>
      ))}
    </div>
  );
}
