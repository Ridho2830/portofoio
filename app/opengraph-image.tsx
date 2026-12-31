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
          backgroundColor: '#F6F4EF',
          padding: '64px 72px',
          color: '#18181B',
          fontFamily: 'sans-serif',
          border: '1px solid rgba(24,24,27,0.12)'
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
                backgroundColor: '#C2410C'
              }}
            />
            <span
              style={{
                fontSize: '18px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#52525B'
              }}
            >
              Software &amp; AI Engineer
            </span>
          </div>
          <span style={{ fontSize: '18px', color: '#52525B' }}>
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
              color: '#18181B'
            }}
          >
            Rafly Ridho&apos; Sukardi
          </div>
          <div
            style={{
              fontSize: '30px',
              lineHeight: 1.4,
              color: '#52525B',
              maxWidth: '880px'
            }}
          >
            Full-stack web platforms, deterministic AI &amp; MCDM systems, and spatial mobile applications engineered from schema to production.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(24,24,27,0.12)',
            paddingTop: '28px',
            width: '100%'
          }}
        >
          <div style={{ display: 'flex', gap: '14px' }}>
            {['Next.js & TypeScript', 'Supabase & Prisma', 'TensorFlow Lite', 'Registered HKI'].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    padding: '8px 18px',
                    borderRadius: '999px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid rgba(24,24,27,0.12)',
                    fontSize: '16px',
                    color: '#18181B'
                  }}
                >
                  {tag}
                </div>
              )
            )}
          </div>
          <span style={{ fontSize: '20px', color: '#C2410C', fontWeight: 600 }}>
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
