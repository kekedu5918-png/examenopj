'use client';

import { useState } from 'react';

import {
  frisePourcent,
  GAV_FRISE_MAX_HEURES,
  GAV_FRISE_REPERES,
  type GavRegimeFrise,
} from '@/data/gav-comparateur';
import { SEMANTIC_COLORS } from '@/lib/design-tokens';

/**
 * Frise des délais de garde à vue à échelle linéaire vraie (lot
 * apprentissage actif, 2026-12-22 ; corrigée le 2026-12-23) : 144 h =
 * 100 %, largeur strictement proportionnelle aux heures. Les 7 régimes
 * sont affichés simultanément, empilés sur la même échelle, pour que les
 * plafonds se comparent d'un coup d'œil. Partie pleine = durée initiale
 * (24 h pour tous les régimes de garde à vue, 12 h pour la retenue du
 * mineur de 10–13 ans) ; partie rayée = prolongations jusqu'au plafond.
 * Cliquer un régime affiche son autorité et sa condition sous la frise.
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
        Les 7 régimes sur la même échelle (144 h = 100 %) : la comparaison des plafonds est
        immédiate. Partie pleine : durée initiale — 24 h partout en garde à vue ; partie rayée :
        prolongations. Clique un régime pour son autorité et sa condition.
      </p>

      {/* Repères d'échelle, alignés sur les barres ci-dessous. */}
      <div className='relative mx-1 mb-1 mt-8 h-5' aria-hidden>
        {GAV_FRISE_REPERES.map((repere) => (
          <span
            key={repere.heures}
            className={`absolute whitespace-nowrap text-xs font-bold text-ij-text ${
              repere.heures === 0
                ? 'translate-x-0'
                : repere.heures === GAV_FRISE_MAX_HEURES
                  ? '-translate-x-full'
                  : '-translate-x-1/2'
            } ${repere.heures === 3 ? 'hidden min-[480px]:inline' : ''}`}
            style={{ left: `${frisePourcent(repere.heures)}%` }}
          >
            {repere.label}
          </span>
        ))}
      </div>

      <div className='space-y-2'>
        {regimes.map((r, i) => {
          const actif = selected === i;
          return (
            <button
              key={r.nom}
              type='button'
              aria-pressed={actif}
              onClick={() => setSelected(i)}
              className={`block w-full rounded-lg border px-3 py-2 text-left transition-colors ${
                actif
                  ? 'border-ij-accent bg-ij-accent-soft/50'
                  : 'border-ij-border/50 bg-ij-surface hover:border-ij-accent/50'
              }`}
            >
              <span className='flex items-baseline justify-between gap-3'>
                <span className='text-sm font-semibold text-ij-text'>{r.nom}</span>
                <span className='text-sm font-bold tabular-nums text-ij-text'>
                  {r.plafondHeures} h
                </span>
              </span>
              <span className='relative mt-2 block h-3.5 rounded-full bg-ij-accent-soft'>
                <span
                  className='absolute top-0 h-full rounded-l-full bg-ij-accent'
                  style={{ left: '0%', width: `${frisePourcent(r.baseHeures)}%` }}
                />
                <span
                  className='absolute top-0 h-full'
                  style={{
                    left: `${frisePourcent(r.baseHeures)}%`,
                    width: `${frisePourcent(r.prolongationHeures)}%`,
                    background:
                      `repeating-linear-gradient(45deg, ${SEMANTIC_COLORS.accent} 0 6px, #2c6a55 6px, #2c6a55 12px)`,
                    borderTopRightRadius: '999px',
                    borderBottomRightRadius: '999px',
                  }}
                />
                {GAV_FRISE_REPERES.filter((repere) => repere.heures > 0).map((repere) => (
                  <span
                    key={repere.heures}
                    aria-hidden
                    className='absolute top-[-3px] h-[20px] w-px bg-ij-text/40'
                    style={{ left: `${frisePourcent(repere.heures)}%` }}
                  />
                ))}
              </span>
            </button>
          );
        })}
      </div>

      <p className='mt-4 text-sm leading-relaxed text-ij-text'>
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
