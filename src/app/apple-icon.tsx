import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/**
 * Icône Apple générée au build (route `/apple-icon`) — DA H, même
 * motif que le favicon déclaré : fond vert bouteille `#1b4d3e`,
 * « e » blanc cassé `#f7f7f5`. Remplace l'ancien dessin bleu roi
 * `#1D4ED8` ; la route était retombée en 404 en production (audit du
 * 2026-12-30 au soir, lot correctif ancre + icônes).
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#1b4d3e',
        }}
      >
        <span style={{ fontSize: 140, fontWeight: 800, color: '#f7f7f5', lineHeight: 1 }}>e</span>
      </div>
    ),
    { ...size },
  );
}
