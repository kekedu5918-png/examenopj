import { ImageResponse } from 'next/og';

import { APP_NAME, APP_TAGLINE } from '@/constants/site';

export const runtime = 'edge';

export const alt = `${APP_NAME} — ${APP_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          background: '#FAF8F3',
          padding: 72,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 12,
            marginBottom: 24,
          }}
        >
          <span style={{ fontSize: 64, fontWeight: 800, color: '#121A2B', letterSpacing: '-0.03em' }}>EXAMEN</span>
          <span style={{ fontSize: 64, fontWeight: 800, color: '#B42318', letterSpacing: '-0.03em' }}>OPJ</span>
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: '#B42318',
              border: '2px solid rgba(212,162,11,0.5)',
              borderRadius: 8,
              padding: '6px 14px',
            }}
          >
            2027
          </span>
        </div>
        <div style={{ fontSize: 34, color: '#4A5264', maxWidth: 920, lineHeight: 1.35 }}>{APP_TAGLINE}</div>
        <div style={{ marginTop: 48, fontSize: 26, color: '#606676', fontWeight: 600 }}>Cours · Quiz · Flashcards · Méthodologie</div>
      </div>
    ),
    { ...size }
  );
}
