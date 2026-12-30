'use client';

import { PropsWithChildren, useState } from 'react';

import { FrequenceSerigraphie } from '@/components/layout/FrequenceMark';

import { FrequenceCounter } from './FrequenceCounter';

/**
 * Démonstration du système de mouvement FRÉQUENCE (Lot 2 de la refonte)
 * — surface de contrôle interne `/design-system` uniquement.
 *
 * Chaque primitive livrée par le lot est montrée dans son état réel,
 * rejouable : transition de page, montée en cascade, balayage gyro
 * (seul mouvement d'accent), tampon de fin de session, barres du
 * relevé, point REC (seule boucle, en session) et compteurs animés.
 * Les lots surfaces (3 à 7) consommeront ces mêmes primitives ; rien
 * ici n'est monté sur une page publique.
 */

function Replay({
  label,
  children,
}: PropsWithChildren<{ label: string }>) {
  const [run, setRun] = useState(0);
  return (
    <div>
      <div key={run}>{children}</div>
      <button
        type='button'
        className='fq-btn-neutral'
        style={{ minHeight: 36, padding: '0.35rem 0.8rem', fontSize: 12, marginTop: 10 }}
        onClick={() => setRun((r) => r + 1)}
      >
        Rejouer — {label}
      </button>
    </div>
  );
}

const CASCADE_ROWS = ['Prendre le service', 'Mission du jour', 'Parcours de nœuds', 'Relevé'];
const WEEK_BARS = [26, 44, 34, 58, 40, 66, 30];

export function FrequenceMotionDemo() {
  return (
    <div data-testid='fq-motion-demo'>
      <h4 className='fq-mono text-fq-text-2' style={{ fontSize: 12, margin: '32px 0 12px' }}>
        Transition de page — fq-page-enter (240 ms)
      </h4>
      <Replay label='la transition'>
        <div className='fq-page-enter fq-panel' style={{ padding: 16 }}>
          <p className='fq-mono text-fq-text-3' style={{ fontSize: 10, margin: 0 }}>
            Canal 01 · Navigation
          </p>
          <p className='text-fq-text' style={{ fontSize: 14, margin: '6px 0 0' }}>
            Le contenu entre en 240 ms, fondu + 8 px — jamais d’attente déguisée en effet.
          </p>
        </div>
      </Replay>

      <h4 className='fq-mono text-fq-text-2' style={{ fontSize: 12, margin: '32px 0 12px' }}>
        Montée en cascade — fq-rise (500 ms, décalage 60 ms par rang)
      </h4>
      <Replay label='la cascade'>
        <div style={{ display: 'grid', gap: 8 }}>
          {CASCADE_ROWS.map((row, i) => (
            <div
              key={row}
              className='fq-rise fq-panel-2'
              style={{ padding: '10px 14px', '--fq-i': i } as React.CSSProperties}
            >
              <span className='text-fq-text' style={{ fontSize: 13.5 }}>
                {row}
              </span>
            </div>
          ))}
        </div>
      </Replay>

      <h4 className='fq-mono text-fq-text-2' style={{ fontSize: 12, margin: '32px 0 12px' }}>
        Balayage gyro — fq-sweep (900 ms, seul mouvement d’accent, une fois)
      </h4>
      <Replay label='le balayage'>
        <div className='fq-sweep fq-panel' style={{ padding: 0 }}>
          <FrequenceSerigraphie />
          <p className='text-fq-text' style={{ fontSize: 14, margin: 0, padding: '14px 16px' }}>
            La bande gyro traverse le panneau une seule fois, à la pose du filet.
          </p>
        </div>
      </Replay>

      <h4 className='fq-mono text-fq-text-2' style={{ fontSize: 12, margin: '32px 0 12px' }}>
        Tampon de fin de session — fq-stamp (350 ms, emploi brassard n° 3)
      </h4>
      <Replay label='le tampon'>
        <span className='fq-stamp'>Session terminée</span>
      </Replay>

      <h4 className='fq-mono text-fq-text-2' style={{ fontSize: 12, margin: '32px 0 12px' }}>
        Barres du relevé de semaine — fq-bar-grow (550 ms)
      </h4>
      <Replay label='les barres'>
        <div
          className='fq-panel-2'
          style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 96, padding: '14px 16px' }}
        >
          {WEEK_BARS.map((h, i) => (
            <div
              key={i}
              className='fq-week-bar'
              style={
                {
                  '--fq-i': i,
                  height: h,
                  flex: 1,
                  borderRadius: 4,
                  background:
                    i === 5 ? 'rgb(var(--fq-gyro))' : 'rgb(var(--fq-line) / 0.28)',
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      </Replay>

      <h4 className='fq-mono text-fq-text-2' style={{ fontSize: 12, margin: '32px 0 12px' }}>
        Point REC — fq-rec-blink (seule boucle du système, en session uniquement)
      </h4>
      <p className='fq-mono text-fq-text' style={{ fontSize: 12, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
        <span
          aria-hidden
          className='fq-rec-dot'
          style={{ display: 'inline-block', width: 9, height: 9, borderRadius: '50%', background: 'rgb(var(--fq-rouge))' }}
        />
        REC 00:04:12 — session en cours
      </p>

      <h4 className='fq-mono text-fq-text-2' style={{ fontSize: 12, margin: '32px 0 12px' }}>
        Compteurs animés — FrequenceCounter (900 ms, bilans et synthèses uniquement)
      </h4>
      <Replay label='les compteurs'>
        <div style={{ display: 'flex', gap: 36, flexWrap: 'wrap' }}>
          {[
            { value: 168, label: 'fiches' },
            { value: 611, label: 'questions' },
            { value: 754, label: 'points par cœur' },
          ].map((c) => (
            <div key={c.label}>
              <span style={{ fontSize: 30, lineHeight: 1, display: 'inline-block' }}>
                <FrequenceCounter value={c.value} className='fq-display text-fq-text' />
              </span>
              <p className='fq-mono text-fq-text-3' style={{ fontSize: 10, margin: '4px 0 0' }}>
                {c.label}
              </p>
            </div>
          ))}
        </div>
      </Replay>
    </div>
  );
}
