import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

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
          background: '#FAF8F3',
          borderRadius: 6,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            fontSize: 11,
            fontWeight: 800,
            color: '#121A2B',
            letterSpacing: '-0.05em',
          }}
        >
          <span style={{ color: '#B42318' }}>E</span>
          <span>O</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
