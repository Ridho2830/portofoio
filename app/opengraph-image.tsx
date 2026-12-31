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
          backgroundColor: '#FBF8F1',
          padding: '64px 72px',
          color: '#1F1B12',
          fontFamily: 'sans-serif',
          borderTop: '4px solid #C9A227'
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
                backgroundColor: '#8A6A12'
              }}
            />
            <span
              style={{
                fontSize: '18px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#5C5547'
              }}
            >
              Software &amp; AI Engineer
            </span>
          </div>
          <span style={{ fontSize: '18px', color: '#5C5547' }}>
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
              color: '#1F1B12'
            }}
          >
            Rafly Ridho&apos; Sukardi
          </div>
          <div
            style={{
              fontSize: '30px',
              lineHeight: 1.4,
              color: '#5C5547',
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
            borderTop: '1px solid rgba(31,27,18,0.12)',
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
                    border: '1px solid rgba(31,27,18,0.12)',
                    fontSize: '16px',
                    color: '#1F1B12'
                  }}
                >
                  {tag}
                </div>
              )
            )}
          </div>
          <span style={{ fontSize: '20px', color: '#8A6A12', fontWeight: 600 }}>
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
