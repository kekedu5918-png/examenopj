'use client';

import { useState } from 'react';

import {
  frisePourcent,
  GAV_FRISE_MAX_HEURES,
  GAV_FRISE_REPERES,
  type GavRegimeFrise,
} from '@/data/gav-comparateur';

/**
 * Frise des délais de garde à vue à échelle linéaire vraie (lot
 * apprentissage actif, 2026-12-22) : 144 h = 100 %, largeur strictement
 * proportionnelle aux heures. Partie pleine = durée initiale, partie
 * rayée = prolongations. C'est la seule barre du site qui mesure quelque
 * chose : une durée, en heures, avec son échelle écrite.
 */
export function GavFriseDelais({ regimes }: { regimes: GavRegimeFrise[] }) {
  const [selected, setSelected] = useState(0);
  const regime = regimes[selected]!;

  return (
    <div
      data-testid='gav-frise-delais'
      className='rounded-xl border border-ij-border/50 bg-ij-surface p-4 sm:p-5'
    >
      <h3 className='font-ij-display text-lg font-semibold text-ij-text'>
        Les plafonds, à l’échelle des heures
      </h3>
      <p className='mt-1 text-sm leading-relaxed text-ij-text-muted'>
        Choisis un régime : la frise se remplit à l’échelle réelle (144 h = 100 %). Partie pleine :
        durée initiale ; partie rayée : prolongations.
      </p>

      <div className='mt-4 flex flex-wrap gap-2' role='group' aria-label='Choisir un régime'>
        {regimes.map((r, i) => (
          <button
            key={r.nom}
            type='button'
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
            className={`min-h-[44px] rounded-full border px-4 text-sm font-semibold transition-colors ${
              selected === i
                ? 'border-ij-accent bg-ij-accent text-white'
                : 'border-ij-border bg-ij-surface text-ij-text hover:border-ij-accent/50'
            }`}
          >
            {r.nom}
          </button>
        ))}
      </div>

      <div className='relative mx-1 mb-2 mt-10' aria-hidden>
        <div className='relative h-3.5 rounded-full bg-ij-accent-soft'>
          <div
            className='absolute top-0 h-full rounded-l-full bg-ij-accent motion-safe:transition-all motion-safe:duration-500'
            style={{ left: '0%', width: `${frisePourcent(regime.baseHeures)}%` }}
          />
          <div
            className='absolute top-0 h-full motion-safe:transition-all motion-safe:duration-500'
            style={{
              left: `${frisePourcent(regime.baseHeures)}%`,
              width: `${frisePourcent(regime.prolongationHeures)}%`,
              background:
                'repeating-linear-gradient(45deg, #1b4d3e 0 6px, #2c6a55 6px, #2c6a55 12px)',
              borderTopRightRadius: '999px',
              borderBottomRightRadius: '999px',
            }}
          />
        </div>
        {GAV_FRISE_REPERES.map((repere) => (
          <div
            key={repere.heures}
            className='absolute top-[-6px] h-[26px] w-0.5 bg-ij-text'
            style={{ left: `${frisePourcent(repere.heures)}%` }}
          >
            <span
              className={`absolute left-1/2 top-[-24px] whitespace-nowrap text-xs font-bold text-ij-text ${
                repere.heures === 0
                  ? 'translate-x-0'
                  : repere.heures === GAV_FRISE_MAX_HEURES
                    ? '-translate-x-full'
                    : '-translate-x-1/2'
              } ${repere.heures === 3 ? 'hidden min-[480px]:inline' : ''}`}
            >
              {repere.label}
            </span>
          </div>
        ))}
      </div>

      <p className='mt-8 text-sm leading-relaxed text-ij-text'>
        <strong>
          {regime.nom} : plafond {regime.plafondHeures} h
        </strong>{' '}
        ({regime.baseHeures} h + {regime.prolongationHeures} h de prolongations).
      </p>
      <dl className='mt-2 space-y-1 text-sm leading-relaxed text-ij-text-muted'>
        <div>
          <dt className='inline font-semibold text-ij-text'>Autorité : </dt>
          <dd className='inline'>{regime.autorite}</dd>
        </div>
        <div>
          <dt className='inline font-semibold text-ij-text'>Condition : </dt>
          <dd className='inline'>{regime.condition}</dd>
        </div>
        {regime.note ? (
          <div>
            <dt className='inline font-semibold text-ij-text'>À noter : </dt>
            <dd className='inline'>{regime.note}</dd>
          </div>
        ) : null}
      </dl>
      <p className='mt-3 text-xs text-ij-text-subtle'>
        Repères fixes : H0 (privation de liberté) · 3 h (diligences avis tiers / médecin) · 24 h ·
        48 h · 96 h · 144 h. Échelle linéaire : la largeur vaut exactement les heures affichées.
      </p>
    </div>
  );
}
