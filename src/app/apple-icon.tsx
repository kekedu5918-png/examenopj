import { ImageResponse } from 'next/og';

import { FQ_HEX } from '@/lib/frequence';

export const runtime = 'edge';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/**
 * Icône Apple générée au build (route `/apple-icon`) — FRÉQUENCE
 * (Lot 1), même motif que le favicon déclaré : tuile nuit N2, bande
 * gyro inclinée −18° traversante, liseré brassard sous la bande et
 * point brassard « en service » en bas à droite. Remplace la DA H
 * (fond vert bouteille, « e » blanc cassé).
 */
export default function AppleIcon() {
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
            left: -36,
            top: 70,
            width: 252,
            height: 27,
            background: FQ_HEX.gyro,
            transform: 'rotate(-18deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: -36,
            top: 108,
            width: 155,
            height: 9,
            background: FQ_HEX.brassard,
            transform: 'rotate(-18deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: 24,
            bottom: 24,
            width: 17,
            height: 17,
            borderRadius: '50%',
            background: FQ_HEX.brassard,
          }}
        />
      </div>
    ),
    { ...size },
  );
}
