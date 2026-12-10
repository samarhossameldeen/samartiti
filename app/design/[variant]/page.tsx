import { notFound } from 'next/navigation';
import { listProducts } from '@/lib/products';
import { formatEGP } from '@/lib/money';

export const dynamic = 'force-dynamic';

type Variant = 'gallery' | 'editorial' | 'boutique';
const VARIANTS: Variant[] = ['gallery', 'editorial', 'boutique'];

const NAV = ['Antiques', 'Souvenirs', 'Pardis', 'Clothes', 'Metals'];

export default async function DesignPreview({ params }: { params: Promise<{ variant: string }> }) {
  const { variant } = await params;
  if (!VARIANTS.includes(variant as Variant)) notFound();
  const all = await listProducts();
  const withPhoto = all.filter((p) => p.imageUrl);
  const pieces = withPhoto.length >= 6 ? withPhoto : all;
  const hero = pieces[0];

  if (variant === 'gallery') return <Gallery pieces={pieces} hero={hero} />;
  if (variant === 'editorial') return <Editorial pieces={pieces} hero={hero} />;
  return <Boutique pieces={pieces} hero={hero} />;
}

type Piece = Awaited<ReturnType<typeof listProducts>>[number];

/* ---------- A. Gallery: quiet, museum wall, cream ground, serif ---------- */
function Gallery({ pieces, hero }: { pieces: Piece[]; hero: Piece }) {
  const ink = '#241C16';
  const paper = '#F7F2E8';
  return (
    <div style={{ background: paper, color: ink, fontFamily: 'Georgia, "Times New Roman", serif', minHeight: '100vh' }}>
      <header style={{ borderBottom: '1px solid rgba(36,28,22,0.18)', padding: '26px 56px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 20, letterSpacing: '0.42em' }}>SAMAR TITI</div>
        <nav style={{ display: 'flex', gap: 30, fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(36,28,22,0.7)' }}>
          {NAV.map((n) => <span key={n}>{n}</span>)}
        </nav>
        <div style={{ display: 'flex', gap: 22, fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
          <span>EGP</span><span>Bag (1)</span>
        </div>
      </header>

      <section style={{ padding: '72px 56px 40px', borderBottom: '1px solid rgba(36,28,22,0.18)' }}>
        <p style={{ fontSize: 11, letterSpacing: '0.34em', textTransform: 'uppercase', color: 'rgba(36,28,22,0.55)', margin: 0 }}>Cairo · Est. 2025</p>
        <h1 style={{ fontSize: 54, lineHeight: 1.08, fontWeight: 400, margin: '18px 0 0', maxWidth: 760 }}>
          Objects from ancient Egypt,<br />made to be lived with.
        </h1>
      </section>

      <section style={{ padding: '56px 56px 20px' }}>
        <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(36,28,22,0.55)', margin: '0 0 34px' }}>The collection</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '54px 40px' }}>
          {pieces.slice(0, 6).map((p) => (
            <figure key={p.id} style={{ margin: 0 }}>
              <div style={{ border: '1px solid rgba(36,28,22,0.22)', background: '#fff', padding: 14 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: 300, objectFit: 'contain', display: 'block' }} />
              </div>
              <figcaption style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16 }}>
                <span style={{ fontSize: 16 }}>{p.name}</span>
                <span style={{ fontSize: 13, color: 'rgba(36,28,22,0.6)' }}>{formatEGP(p.priceEGP)}</span>
              </figcaption>
              <p style={{ margin: '6px 0 0', fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(36,28,22,0.45)' }}>{p.category}</p>
            </figure>
          ))}
        </div>
      </section>

      <section style={{ margin: '80px 56px', borderTop: '1px solid rgba(36,28,22,0.18)', paddingTop: 56, display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 64 }}>
        <div style={{ border: '1px solid rgba(36,28,22,0.22)', background: '#fff', padding: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={hero.imageUrl} alt={hero.name} style={{ width: '100%', height: 520, objectFit: 'contain', display: 'block' }} />
        </div>
        <div style={{ alignSelf: 'center' }}>
          <p style={{ fontSize: 11, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'rgba(36,28,22,0.5)', margin: 0 }}>{hero.category}</p>
          <h2 style={{ fontSize: 40, fontWeight: 400, margin: '16px 0 22px' }}>{hero.name}</h2>
          <p style={{ fontSize: 15, lineHeight: 1.8, color: 'rgba(36,28,22,0.72)', maxWidth: 420 }}>{hero.description}</p>
          <p style={{ fontSize: 22, margin: '28px 0 30px' }}>{formatEGP(hero.priceEGP)}</p>
          <div style={{ display: 'inline-block', border: '1px solid #241C16', padding: '15px 42px', fontSize: 12, letterSpacing: '0.26em', textTransform: 'uppercase' }}>Add to bag</div>
          <p style={{ marginTop: 30, fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(36,28,22,0.5)' }}>Ships worldwide from Cairo</p>
        </div>
      </section>
    </div>
  );
}

/* ---------- B. Editorial: dark maroon, gold, oversized type, asymmetry ---------- */
function Editorial({ pieces, hero }: { pieces: Piece[]; hero: Piece }) {
  const gold = '#E1AB61';
  const maroon = '#140204';
  const card = '#1A0304';
  const display = 'Georgia, "Times New Roman", serif';
  return (
    <div style={{ background: maroon, color: '#F7F3EC', minHeight: '100vh', fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif' }}>
      <header style={{ padding: '22px 44px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid rgba(225,171,97,0.28)` }}>
        <div style={{ fontFamily: display, fontSize: 22, letterSpacing: '0.36em', color: gold }}>SAMAR TITI</div>
        <nav style={{ display: 'flex', gap: 26, fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase', color: 'rgba(247,243,236,0.74)' }}>
          {NAV.map((n) => <span key={n}>{n}</span>)}
        </nav>
        <div style={{ display: 'flex', gap: 18, fontSize: 11, letterSpacing: '0.2em', color: gold }}>
          <span>EGP</span><span>Bag 1</span>
        </div>
      </header>

      <section style={{ padding: '56px 44px 24px', display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 40, alignItems: 'end' }}>
        <div>
          <p style={{ fontSize: 11, letterSpacing: '0.4em', textTransform: 'uppercase', color: gold, margin: 0 }}>Egypt, in objects</p>
          <h1 style={{ fontFamily: display, fontSize: 88, lineHeight: 0.94, margin: '22px 0 0', color: '#FFFFFF' }}>
            The<br /><span style={{ color: gold }}>afterlife</span><br />of things
          </h1>
        </div>
        <div style={{ borderLeft: `1px solid rgba(225,171,97,0.28)`, paddingLeft: 28 }}>
          <p style={{ fontSize: 14, lineHeight: 1.9, color: 'rgba(247,243,236,0.74)', margin: 0 }}>
            Hand-finished pieces from Cairo, shipped worldwide. Each object is chosen one at a time, never in bulk.
          </p>
          <p style={{ marginTop: 24, fontSize: 12, letterSpacing: '0.28em', textTransform: 'uppercase', color: gold }}>Enter the collection →</p>
        </div>
      </section>

      <section style={{ padding: '30px 44px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2, background: 'rgba(225,171,97,0.22)' }}>
          {pieces.slice(0, 8).map((p) => (
            <div key={p.id} style={{ background: card, padding: '22px 18px 20px' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: 240, objectFit: 'contain', display: 'block' }} />
              <div style={{ marginTop: 16, borderTop: `1px solid rgba(225,171,97,0.22)`, paddingTop: 12 }}>
                <p style={{ margin: 0, fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: gold }}>{p.name}</p>
                <p style={{ margin: '6px 0 0', fontSize: 12, color: 'rgba(247,243,236,0.6)' }}>{formatEGP(p.priceEGP)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ margin: '10px 44px 70px', borderTop: `1px solid rgba(225,171,97,0.28)`, paddingTop: 46, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56 }}>
        <div style={{ background: 'rgba(225,171,97,0.06)', border: `1px solid rgba(225,171,97,0.24)`, padding: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={hero.imageUrl} alt={hero.name} style={{ width: '100%', height: 540, objectFit: 'contain', display: 'block' }} />
        </div>
        <div style={{ alignSelf: 'center' }}>
          <p style={{ fontSize: 11, letterSpacing: '0.36em', textTransform: 'uppercase', color: gold, margin: 0 }}>{hero.category}</p>
          <h2 style={{ fontFamily: display, fontSize: 52, lineHeight: 1.02, margin: '18px 0 20px', color: '#FFFFFF' }}>{hero.name}</h2>
          <p style={{ fontSize: 15, lineHeight: 1.9, color: 'rgba(247,243,236,0.74)', maxWidth: 430 }}>{hero.description}</p>
          <p style={{ fontFamily: display, fontSize: 30, color: gold, margin: '26px 0 30px' }}>{formatEGP(hero.priceEGP)}</p>
          <div style={{ display: 'inline-block', background: gold, color: '#2E0608', padding: '16px 40px', fontSize: 12, letterSpacing: '0.24em', textTransform: 'uppercase', fontWeight: 600 }}>Add to bag</div>
        </div>
      </section>
    </div>
  );
}

/* ---------- C. Boutique: light, commerce-first, cards, quick add ---------- */
function Boutique({ pieces, hero }: { pieces: Piece[]; hero: Piece }) {
  const sand = '#FBF7F0';
  const ink = '#241A14';
  const gold = '#C08A3E';
  return (
    <div style={{ background: sand, color: ink, minHeight: '100vh', fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif' }}>
      <div style={{ background: '#2E0608', color: '#F3E4CE', textAlign: 'center', fontSize: 12, letterSpacing: '0.14em', padding: '9px 0' }}>
        Free shipping on orders over EGP 1,500 · Ships from Cairo worldwide
      </div>
      <header style={{ background: '#fff', borderBottom: '1px solid rgba(36,26,20,0.1)', padding: '16px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0 }}>
        <div style={{ fontWeight: 800, fontSize: 19, letterSpacing: '0.16em' }}>SAMAR TITI</div>
        <nav style={{ display: 'flex', gap: 22, fontSize: 14, color: 'rgba(36,26,20,0.72)' }}>
          {NAV.map((n) => <span key={n}>{n}</span>)}
        </nav>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', fontSize: 14 }}>
          <span style={{ border: '1px solid rgba(36,26,20,0.16)', borderRadius: 999, padding: '7px 14px' }}>EGP ▾</span>
          <span style={{ background: gold, color: '#fff', borderRadius: 999, padding: '9px 18px', fontWeight: 600 }}>Bag · 1</span>
        </div>
      </header>

      <section style={{ padding: '40px 40px 10px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
        <div>
          <h1 style={{ fontSize: 36, margin: 0, letterSpacing: '-0.02em' }}>Shop the collection</h1>
          <p style={{ margin: '10px 0 0', fontSize: 15, color: 'rgba(36,26,20,0.6)' }}>{pieces.length} pieces · handmade in Egypt</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['All', ...NAV.slice(0, 3)].map((c, i) => (
            <span key={c} style={{ borderRadius: 999, padding: '9px 16px', fontSize: 13, background: i === 0 ? '#2E0608' : '#fff', color: i === 0 ? '#fff' : 'rgba(36,26,20,0.7)', border: '1px solid rgba(36,26,20,0.12)' }}>{c}</span>
          ))}
        </div>
      </section>

      <section style={{ padding: '24px 40px 40px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {pieces.slice(0, 8).map((p) => (
          <div key={p.id} style={{ background: '#fff', borderRadius: 18, overflow: 'hidden', border: '1px solid rgba(36,26,20,0.08)', boxShadow: '0 6px 18px rgba(46,6,8,0.06)' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: 260, objectFit: 'contain', display: 'block', background: '#FBF7F0' }} />
            <div style={{ padding: '16px 16px 18px' }}>
              <p style={{ margin: 0, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(36,26,20,0.45)' }}>{p.category}</p>
              <p style={{ margin: '7px 0 12px', fontSize: 16, fontWeight: 600 }}>{p.name}</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 16, fontWeight: 700 }}>{formatEGP(p.priceEGP)}</span>
                <span style={{ background: gold, color: '#fff', borderRadius: 999, padding: '8px 15px', fontSize: 13, fontWeight: 600 }}>Add</span>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section style={{ margin: '10px 40px 60px', background: '#fff', borderRadius: 24, border: '1px solid rgba(36,26,20,0.08)', padding: 30, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
        <div style={{ background: '#FBF7F0', borderRadius: 18, padding: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={hero.imageUrl} alt={hero.name} style={{ width: '100%', height: 460, objectFit: 'contain', display: 'block' }} />
        </div>
        <div style={{ alignSelf: 'center' }}>
          <p style={{ margin: 0, fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(36,26,20,0.45)' }}>{hero.category}</p>
          <h2 style={{ fontSize: 34, margin: '12px 0 14px', letterSpacing: '-0.02em' }}>{hero.name}</h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'rgba(36,26,20,0.65)' }}>{hero.description}</p>
          <p style={{ fontSize: 26, fontWeight: 700, margin: '18px 0 20px' }}>{formatEGP(hero.priceEGP)}</p>
          <div style={{ display: 'inline-block', background: '#2E0608', color: '#fff', borderRadius: 999, padding: '15px 34px', fontSize: 15, fontWeight: 600 }}>Add to bag</div>
          <div style={{ display: 'flex', gap: 18, marginTop: 22, fontSize: 13, color: 'rgba(36,26,20,0.55)' }}>
            <span>✓ Ships worldwide</span><span>✓ Condition checked</span><span>✓ Secure checkout</span>
          </div>
        </div>
      </section>
    </div>
  );
}
