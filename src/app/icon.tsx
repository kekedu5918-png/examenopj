import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

/**
 * Icône générée au build (route `/icon`) — DA H, même motif que le
 * favicon déclaré (`public/icons/icon-192x192.png`, prouvé au pixel :
 * ~71 % de vert bouteille, 0 % de bleu) : fond vert bouteille
 * `#1b4d3e`, « e » blanc cassé `#f7f7f5`. L'ancien dessin bleu roi
 * `#1D4ED8` sur fond `#F6F7F9` était hors DA, et la route était
 * retombée en 404 en production (audit du 2026-12-30 au soir) —
 * dessin et route sont rétablis par le lot correctif ancre + icônes.
 */
export default function Icon() {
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
        <span style={{ fontSize: 29, fontWeight: 800, color: '#f7f7f5', lineHeight: 1 }}>e</span>
      </div>
    ),
    { ...size },
  );
}
