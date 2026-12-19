import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#F6F7F9',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', fontSize: 42, fontWeight: 800, color: '#0B1220' }}>
          <span style={{ color: '#1D4ED8' }}>E</span>
          <span>O</span>
        </div>
        <div style={{ marginTop: 8, fontSize: 14, fontWeight: 700, color: '#1D4ED8' }}>OPJ</div>
      </div>
    ),
    { ...size },
  );
}
