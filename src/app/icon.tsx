import { ImageResponse } from 'next/og';

import { FQ_HEX } from '@/lib/frequence';

export const runtime = 'edge';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

/**
 * Icône générée au build (route `/icon`) — FRÉQUENCE (Lot 1), même
 * motif que le favicon déclaré (`public/icons/icon-192x192.png`) :
 * tuile nuit N2, bande gyro inclinée −18° et point brassard
 * « en service ». Remplace la DA H (fond vert bouteille, « e » blanc
 * cassé). À 32 px, le motif est simplifié aux proportions
 * optiques de la variante petit format : bande + point, sans liseré.
 */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          overflow: 'hidden',
          background: FQ_HEX.n2,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: -12,
            top: 12,
            width: 56,
            height: 7,
            background: FQ_HEX.gyro,
            transform: 'rotate(-18deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: 4,
            bottom: 4,
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: FQ_HEX.brassard,
          }}
        />
      </div>
    ),
    { ...size },
  );
}
