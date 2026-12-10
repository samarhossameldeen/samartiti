import { notFound } from 'next/navigation';
import { listProducts } from '@/lib/products';
import { copy } from '@/lib/copy';
import { formatEGP } from '@/lib/money';
import { paletteById } from '@/lib/palettes';

export const dynamic = 'force-dynamic';

export default async function GridPreview({ params }: { params: Promise<{ palette: string }> }) {
  const { palette: id } = await params;
  const p = paletteById(id);
  if (!p) notFound();
  const all = await listProducts();
  const pieces = all.filter((x) => x.imageUrl);
  const serif = 'Georgia, "Times New Roman", serif';

  return (
    <div style={{ background: p.background, minHeight: '100vh', color: p.ink, fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif' }}>
      <header style={{ padding: '30px 40px 0', textAlign: 'center' }}>
        <div style={{ fontFamily: serif, fontSize: 23, letterSpacing: '0.5em', paddingLeft: '0.5em', color: p.ink }}>{copy.brand}</div>
        <nav style={{ marginTop: 24, borderTop: `1px solid ${p.hair}`, borderBottom: `1px solid ${p.hair}`, padding: '12px 0', display: 'flex', justifyContent: 'center', gap: 30, fontSize: 10.5, letterSpacing: '0.26em', textTransform: 'uppercase', color: p.soft }}>
          {copy.nav.map((n) => <span key={n}>{n}</span>)}
        </nav>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, fontSize: 10.5, letterSpacing: '0.2em', textTransform: 'uppercase', color: p.accent }}>
          <span>Palette {p.id} · {p.name}</span>
          <span>EGP · Cart (1)</span>
        </div>
      </header>

      <section style={{ padding: '40px 40px 8px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: serif, fontSize: 36, lineHeight: 1.14, margin: 0, color: p.ink }}>{copy.home.headline}</h1>
        <p style={{ margin: '14px auto 0', maxWidth: 460, fontSize: 14, lineHeight: 1.65, color: p.soft }}>{copy.home.subline}</p>
      </section>

      <section style={{ padding: '26px 40px 34px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '34px 26px' }}>
          {pieces.slice(0, 6).map((piece) => (
            <figure key={piece.id} style={{ margin: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={piece.imageUrl} alt={piece.name} style={{ width: '100%', height: 300, objectFit: 'contain', display: 'block' }} />
              <figcaption style={{ marginTop: 14, textAlign: 'center' }}>
                <p style={{ margin: 0, fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: p.ink }}>{piece.name}</p>
                <p style={{ margin: '7px 0 0', fontSize: 12.5, lineHeight: 1.6, color: p.soft }}>{copy.taglines[piece.slug] ?? copy.product.taglineFallback}</p>
                <p style={{ margin: '9px 0 0', fontSize: 13, color: p.accent }}>{formatEGP(piece.priceEGP)}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
