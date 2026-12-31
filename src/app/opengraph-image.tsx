import { ImageResponse } from 'next/og';

import { APP_NAME, APP_TAGLINE } from '@/constants/site';
import { FQ_HEX } from '@/lib/frequence';

export const runtime = 'edge';

export const alt = `${APP_NAME} — ${APP_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Image de partage générée au build (route `/opengraph-image`) —
 * FRÉQUENCE (Lot 1 ; recoloration direction B au Lot 3 bis) : fond
 * nuit N0, filet sérigraphie en tête (gyro / texte / rouge), tuile de
 * marque nuit N2 à bande inclinée au même filet et point « en
 * service » rouge système, « OPJ » en gyro. Plus aucun bleu roi, plus
 * aucun vert bouteille, plus aucun brassard dans le dessin.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: FQ_HEX.n0,
        }}
      >
        <div style={{ display: 'flex', width: '100%', height: 12 }}>
          <div style={{ width: '52%', height: '100%', background: FQ_HEX.gyro }} />
          <div style={{ width: '30%', height: '100%', background: FQ_HEX.text }} />
          <div style={{ width: '18%', height: '100%', background: FQ_HEX.rouge }} />
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
            flex: 1,
            padding: 72,
          }}
        >
          <div
            style={{
              display: 'flex',
              position: 'relative',
              overflow: 'hidden',
              width: 112,
              height: 112,
              borderRadius: 24,
              background: FQ_HEX.n2,
              marginBottom: 40,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: -20,
                top: 44,
                width: 152,
                height: 19,
                background: `linear-gradient(90deg, ${FQ_HEX.gyro} 0%, ${FQ_HEX.gyro} 52%, ${FQ_HEX.text} 52%, ${FQ_HEX.text} 82%, ${FQ_HEX.rouge} 82%, ${FQ_HEX.rouge} 100%)`,
                transform: 'rotate(-18deg)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                right: 15,
                bottom: 15,
                width: 13,
                height: 13,
                borderRadius: '50%',
                background: FQ_HEX.rouge,
              }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 14,
              marginBottom: 24,
            }}
          >
            <span style={{ fontSize: 72, fontWeight: 900, color: FQ_HEX.text, letterSpacing: '-0.03em' }}>EXAMEN</span>
            <span style={{ fontSize: 72, fontWeight: 900, color: FQ_HEX.gyro, letterSpacing: '-0.03em' }}>OPJ</span>
          </div>
          <div style={{ fontSize: 34, color: FQ_HEX.text2, maxWidth: 920, lineHeight: 1.35 }}>{APP_TAGLINE}</div>
          <div
            style={{
              marginTop: 48,
              fontSize: 22,
              color: FQ_HEX.text3,
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
            }}
          >
            Canal 01 · Cours · Quiz · Flashcards · Méthodologie
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
