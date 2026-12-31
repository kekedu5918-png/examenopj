'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, CheckCircle2, Eye, EyeOff, FileText, ListOrdered } from 'lucide-react';

import { GlassCard } from '@/components/ui/GlassCard';
import type { EnqueteComplete } from '@/data/enquetes-premium-a';
import type { EnqueteMeta } from '@/data/enquetes-types';

type Props = {
  enquete: EnqueteMeta;
  complete: EnqueteComplete;
  /** Étiquette du bloc sujet ; les dossiers Alpha/Bravo ne sont pas des scénarios fictifs. */
  sujetLabel?: string;
};

export function EnqueteCompletePanel({ enquete, complete, sujetLabel = 'Scénario fictif d’entraînement' }: Props) {
  const [corrigeVisible, setCorrigeVisible] = useState(false);

  return (
    <div className='space-y-8'>
      <GlassCard padding='p-6' className='border-ij-accent/20 bg-ij-accent-soft'>
        <p className='text-xs font-bold uppercase tracking-wide text-ij-accent'>
          {sujetLabel}
        </p>
        <h2 className='[font-family:Georgia,serif] mt-2 text-xl font-bold text-ij-text'>Le sujet</h2>
        <div className='mt-3 space-y-3 text-sm leading-relaxed text-ij-text'>
          {complete.scenario.map((p) => (
            <p key={p.slice(0, 48)}>{p}</p>
          ))}
        </div>
        <p className='mt-4 text-sm text-ij-text-subtle'>
          <span className='font-semibold text-ij-text'>Qualification visée : </span>
          {enquete.qualification}
        </p>
        <p className='mt-1 text-sm text-ij-text-subtle'>
          <span className='font-semibold text-ij-text'>Renvois : </span>
          {enquete.articles}
        </p>
      </GlassCard>

      <section aria-labelledby='faits-cles'>
        <h2 id='faits-cles' className='[font-family:Georgia,serif] text-lg font-bold text-ij-text'>
          Faits clés à ne pas manquer
        </h2>
        <ul className='mt-3 space-y-2'>
          {complete.faitsCles.map((f) => (
            <li key={f.slice(0, 48)} className='flex gap-2 text-sm leading-relaxed text-ij-text'>
              <CheckCircle2 className='mt-0.5 size-4 shrink-0 text-ij-accent' aria-hidden />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby='actes'>
        <h2 id='actes' className='[font-family:Georgia,serif] flex items-center gap-2 text-lg font-bold text-ij-text'>
          <ListOrdered className='size-5 text-ij-accent' aria-hidden />
          Actes à accomplir, dans l’ordre
        </h2>
        <ol className='mt-4 space-y-3'>
          {complete.actes.map((acte, i) => (
            <li key={acte.titre}>
              <GlassCard padding='p-4'>
                <p className='text-sm font-bold text-ij-text'>
                  <span className='mr-2 inline-flex size-6 items-center justify-center rounded-full bg-ij-accent-soft text-xs font-bold text-ij-accent'>
                    {i + 1}
                  </span>
                  {acte.titre}
                </p>
                <p className='mt-2 text-sm leading-relaxed text-ij-text-subtle'>
                  <span className='font-semibold text-ij-text'>Cadre et fondement : </span>
                  {acte.base}
                </p>
                <p className='mt-1 text-sm leading-relaxed text-ij-text-subtle'>
                  <span className='font-semibold text-ij-text'>Document à rédiger : </span>
                  {acte.pvAttendu}
                </p>
                <p className='mt-1 flex gap-1.5 text-sm leading-relaxed text-ij-warning'>
                  <AlertTriangle className='mt-0.5 size-4 shrink-0' aria-hidden />
                  <span>{acte.piege}</span>
                </p>
              </GlassCard>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby='documents-attendus'>
        <h2 id='documents-attendus' className='[font-family:Georgia,serif] flex items-center gap-2 text-lg font-bold text-ij-text'>
          <FileText className='size-5 text-ij-accent' aria-hidden />
          Documents attendus au dossier
        </h2>
        <ul className='mt-3 grid gap-2 sm:grid-cols-2'>
          {complete.documentsAttendus.map((d) => (
            <li
              key={d.slice(0, 48)}
              className='rounded-lg border border-ij-border bg-ij-surface px-3 py-2 text-sm text-ij-text'
            >
              {d}
            </li>
          ))}
        </ul>
        <p className='mt-3 text-sm text-ij-text-subtle'>
          Rédige chaque procès-verbal dans l’
          <Link href='/entrainement/redaction-pv' className='font-semibold text-ij-accent underline-offset-4 hover:underline'>
            atelier rédaction de PV
          </Link>{' '}
          avec les modèles et la correction.
        </p>
      </section>

      <section aria-labelledby='pieges'>
        <h2 id='pieges' className='[font-family:Georgia,serif] text-lg font-bold text-ij-text'>
          Pièges et nullités
        </h2>
        <ul className='mt-3 space-y-2'>
          {complete.piegesNullites.map((p) => (
            <li key={p.slice(0, 48)} className='flex gap-2 text-sm leading-relaxed text-ij-text'>
              <AlertTriangle className='mt-0.5 size-4 shrink-0 text-ij-warning' aria-hidden />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby='corrige'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <h2 id='corrige' className='[font-family:Georgia,serif] text-lg font-bold text-ij-text'>
            Corrigé étape par étape
          </h2>
          <button
            type='button'
            onClick={() => setCorrigeVisible((v) => !v)}
            className='inline-flex min-h-11 items-center gap-2 rounded-lg bg-ij-accent px-4 py-2.5 text-sm font-semibold text-ij-bg hover:opacity-90'
          >
            {corrigeVisible ? <EyeOff className='size-4' aria-hidden /> : <Eye className='size-4' aria-hidden />}
            {corrigeVisible ? 'Masquer le corrigé' : 'Révéler le corrigé'}
          </button>
        </div>
        {corrigeVisible ? (
          <ol className='mt-4 space-y-3'>
            {complete.corrige.map((etape, i) => (
              <li key={etape.slice(0, 48)} className='flex gap-3 text-sm leading-relaxed text-ij-text'>
                <span className='inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-ij-surface text-xs font-bold text-ij-accent'>
                  {i + 1}
                </span>
                <span>{etape}</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className='mt-3 text-sm text-ij-text-subtle'>
            Fais d’abord ton articulation complète sur papier, puis révèle le corrigé pour comparer.
          </p>
        )}
      </section>

      {enquete.liensModules?.length ? (
        <section aria-labelledby='modules-relies'>
          <h2 id='modules-relies' className='[font-family:Georgia,serif] text-lg font-bold text-ij-text'>
            Modules reliés
          </h2>
          <ul className='mt-3 flex flex-wrap gap-2'>
            {enquete.liensModules.map((m) => (
              <li key={m.href}>
                <Link
                  href={m.href}
                  className='inline-flex min-h-11 items-center rounded-lg border border-ij-accent/35 bg-ij-accent-soft px-3 py-2 text-sm font-medium text-ij-accent'
                >
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
