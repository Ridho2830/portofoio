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
          backgroundColor: '#09080E',
          color: '#F4F2FA',
          padding: '64px 76px',
          fontFamily: 'sans-serif',
          borderTop: '6px solid #7C3AED'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 20,
            color: '#A39DB8'
          }}
        >
          <span style={{ color: '#F4F2FA', fontWeight: 700, fontSize: 26 }}>
            rafly<span style={{ color: '#A78BFA' }}>.dev</span>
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
              color: '#F4F2FA'
            }}
          >
            Engineering{' '}
            <span style={{ color: '#A78BFA' }}>fast, reliable</span>
            <br />
            web &amp; AI software.
          </div>
          <div style={{ fontSize: 24, color: '#A39DB8', maxWidth: 880 }}>
            Rafly Ridho&apos; Sukardi — Next.js, TypeScript, Laravel, TensorFlow
            Lite &amp; Spatial AR Systems.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(244, 242, 250, 0.14)',
            paddingTop: 24,
            fontSize: 18,
            color: '#A39DB8'
          }}
        >
          <span>4× CS Lab TA · GILI 2026 Presenter · HKI 000788321</span>
          <span style={{ color: '#A78BFA' }}>rafly-sukardi.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
