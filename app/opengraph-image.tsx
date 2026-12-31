import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = "Rafly Ridho' Sukardi — Software & AI Engineer";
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
          justifyContent: 'space-between',
          backgroundColor: '#0A0D0C',
          color: '#EDF2EF',
          padding: '64px 76px',
          fontFamily: 'sans-serif',
          borderTop: '6px solid #10B981'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 20,
            color: '#98A69F'
          }}
        >
          <span style={{ color: '#EDF2EF', fontWeight: 700, fontSize: 26 }}>
            rafly<span style={{ color: '#34D399' }}>.dev</span>
          </span>
          <span style={{ color: '#34D399' }}>● ONLINE · MATARAM, ID</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
              fontWeight: 700,
              color: '#EDF2EF'
            }}
          >
            Engineering{' '}
            <span style={{ color: '#34D399' }}>fast, reliable</span>
            <br />
            web &amp; AI software.
          </div>
          <div style={{ fontSize: 24, color: '#98A69F', maxWidth: 880 }}>
            Rafly Ridho&apos; Sukardi — Next.js, TypeScript, Laravel, TensorFlow
            Lite &amp; Spatial AR Systems.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(237, 242, 239, 0.14)',
            paddingTop: 24,
            fontSize: 18,
            color: '#98A69F'
          }}
        >
          <span>4× CS Lab TA · GILI 2026 Presenter · HKI 000788321</span>
          <span style={{ color: '#34D399' }}>rafly-sukardi.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
