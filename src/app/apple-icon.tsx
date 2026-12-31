import { ImageResponse } from 'next/og';

import { FQ_HEX } from '@/lib/frequence';

export const runtime = 'edge';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/**
 * Icône Apple générée au build (route `/apple-icon`) — FRÉQUENCE
 * (Lot 1 ; recoloration direction B au Lot 3 bis), même motif que le
 * favicon déclaré : tuile nuit N2, bande inclinée −18° traversante au
 * filet sérigraphie (gyro → blanc → rouge, arrêts 52 % / 82 %), liseré
 * rouge système sous la bande et point « en service » rouge en bas à
 * droite.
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
            background: `linear-gradient(90deg, ${FQ_HEX.gyro} 0%, ${FQ_HEX.gyro} 52%, ${FQ_HEX.text} 52%, ${FQ_HEX.text} 82%, ${FQ_HEX.rouge} 82%, ${FQ_HEX.rouge} 100%)`,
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
            background: FQ_HEX.rouge,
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
            background: FQ_HEX.rouge,
          }}
        />
      </div>
    ),
    { ...size },
  );
}
