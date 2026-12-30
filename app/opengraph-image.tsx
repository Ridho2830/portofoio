import { ImageResponse } from 'next/og';

export const alt = "Rafly Ridho' Sukardi — Software & AI Engineer";
export const size = {
  width: 1200,
  height: 630
};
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
          backgroundColor: '#0A0A0B',
          padding: '64px 72px',
          color: '#F5F5F4',
          fontFamily: 'sans-serif',
          border: '1px solid rgba(255,255,255,0.08)'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '999px',
                backgroundColor: '#FF6B2C'
              }}
            />
            <span
              style={{
                fontSize: '18px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#A1A1AA'
              }}
            >
              Software &amp; AI Engineer
            </span>
          </div>
          <span
            style={{
              fontSize: '18px',
              color: '#A1A1AA'
            }}
          >
            Mataram, Indonesia · Open to Remote
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '74px',
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: '#F5F5F4'
            }}
          >
            Rafly Ridho&apos; Sukardi
          </div>
          <div
            style={{
              fontSize: '30px',
              lineHeight: 1.4,
              color: '#A1A1AA',
              maxWidth: '880px'
            }}
          >
            Full-stack web platforms, deterministic AI systems, and spatial mobile applications engineered for clarity and speed.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: '28px',
            width: '100%'
          }}
        >
          <div style={{ display: 'flex', gap: '16px' }}>
            {['Next.js & TypeScript', 'Supabase & Laravel', 'TensorFlow Lite', 'Registered HKI'].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    padding: '8px 18px',
                    borderRadius: '999px',
                    backgroundColor: '#131316',
                    border: '1px solid rgba(255,255,255,0.1)',
                    fontSize: '16px',
                    color: '#F5F5F4'
                  }}
                >
                  {tag}
                </div>
              )
            )}
          </div>
          <span style={{ fontSize: '20px', color: '#FF6B2C', fontWeight: 600 }}>
            github.com/ridho2830
          </span>
        </div>
      </div>
    ),
    {
      ...size
    }
  );
}
