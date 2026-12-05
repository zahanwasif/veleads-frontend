import { ImageResponse } from 'next/og';
import { logos } from '@/components/compare/logos';
import { comparisons, getComparison } from '@/lib/compare';

// Social share card for each comparison: the two tools facing off.
export const alt = 'Veleads tool comparison';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return comparisons.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getComparison(slug);
  // Official logos in white on a dark card, 1:1 with the page hero.
  const LogoA = c ? logos[c.a.logo].Logo : null;
  const LogoB = c ? logos[c.b.logo].Logo : null;
  // Fit each wordmark in a 360×120 box, keeping its own proportions.
  const fit = (ratio: number) => {
    const width = Math.min(360, 120 * ratio);
    return { width: Math.round(width), height: Math.round(width / ratio) };
  };
  const sizeA = c ? fit(logos[c.a.logo].ratio) : null;
  const sizeB = c ? fit(logos[c.b.logo].ratio) : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background:
            'radial-gradient(circle at 0% 100%, #3a3ab8 0%, transparent 45%), radial-gradient(circle at 100% 100%, #1f6b63 0%, transparent 45%), #101233',
          color: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <svg width="52" height="52" viewBox="0 0 52 52">
              <rect width="52" height="52" rx="14" fill="#5B5BF6" />
              <path d="M14 16 L26 37 L38 16" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="40" cy="12" r="5" fill="#5EEAD4" />
            </svg>
            <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: -1 }}>veleads</div>
          </div>
          <div style={{ fontSize: 26, color: '#5EEAD4', letterSpacing: 3, textTransform: 'uppercase' }}>
            {c?.category ?? 'Compare'}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', width: 420, justifyContent: 'center', color: '#FFFFFF' }}>
            {LogoA && sizeA && <LogoA {...sizeA} fill="#FFFFFF" />}
          </div>
          <div
            style={{
              width: 110,
              height: 110,
              borderRadius: 999,
              background: '#FFFFFF',
              color: '#101233',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            vs
          </div>
          <div style={{ display: 'flex', width: 420, justifyContent: 'center', color: '#FFFFFF' }}>
            {LogoB && sizeB && <LogoB {...sizeB} fill="#FFFFFF" />}
          </div>
        </div>

        <div style={{ fontSize: 30, color: '#C9CBEA' }}>Pricing, data and which to pick, round by round.</div>
      </div>
    ),
    size,
  );
}
