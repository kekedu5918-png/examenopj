import { ImageResponse } from 'next/og';

import { APP_NAME, APP_TAGLINE } from '@/constants/site';

export const runtime = 'edge';

export const alt = `${APP_NAME} — ${APP_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Image de partage générée au build (route `/opengraph-image`),
 * servie par toutes les pages depuis le lot correctif ancre +
 * icônes (2026-12-30) : `OG_IMAGE_PATH` y pointe, en remplacement de
 * l'ancien PNG statique bleu nuit hors DA. DA H stricte : fond blanc
 * cassé `#f7f7f5`, marque « e » vert bouteille `#1b4d3e` (même motif
 * que le favicon), texte encre, accent vert unique — plus aucun bleu
 * (l'ancien dessin portait `#1D4ED8` en dur).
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
          alignItems: 'flex-start',
          justifyContent: 'center',
          background: '#f7f7f5',
          padding: 72,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 112,
            height: 112,
            borderRadius: 24,
            background: '#1b4d3e',
            marginBottom: 40,
          }}
        >
          <span style={{ fontSize: 84, fontWeight: 800, color: '#f7f7f5', lineHeight: 1 }}>e</span>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 12,
            marginBottom: 24,
          }}
        >
          <span style={{ fontSize: 64, fontWeight: 800, color: '#111113', letterSpacing: '-0.03em' }}>EXAMEN</span>
          <span style={{ fontSize: 64, fontWeight: 800, color: '#1b4d3e', letterSpacing: '-0.03em' }}>OPJ</span>
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: '#1b4d3e',
              border: '2px solid #1b4d3e',
              borderRadius: 8,
              padding: '6px 14px',
            }}
          >
            2027
          </span>
        </div>
        <div style={{ fontSize: 34, color: '#5f5f64', maxWidth: 920, lineHeight: 1.35 }}>{APP_TAGLINE}</div>
        <div style={{ marginTop: 48, fontSize: 26, color: '#1b4d3e', fontWeight: 600 }}>Cours · Quiz · Flashcards · Méthodologie</div>
      </div>
    ),
    { ...size }
  );
}
