import { listProducts } from '@/lib/products';
import { copy } from '@/lib/copy';
import { formatEGP } from '@/lib/money';

export const dynamic = 'force-dynamic';

export default async function NoirPreview() {
  const all = await listProducts();
  const pieces = all.filter((p) => p.imageUrl);
  const hero = pieces[0];

  // Neutral-warm black, depth from the gradient, gold as the only colour.
  const ground = 'linear-gradient(180deg, #0D0D0E 0%, #17171A 42%, #101011 100%)';
  const gold = '#E1AB61';
  const white = '#F4F2EF';
  const hair = 'rgba(225,171,97,0.30)';
  const serif = 'Georgia, "Times New Roman", serif';

  return (
    <div style={{ background: ground, color: white, minHeight: '100vh', fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif' }}>
      <header style={{ padding: '34px 44px 0', textAlign: 'center' }}>
        <div style={{ fontFamily: serif, fontSize: 25, letterSpacing: '0.52em', paddingLeft: '0.52em', color: white }}>{copy.brand}</div>
        <nav style={{ marginTop: 28, borderTop: `1px solid ${hair}`, borderBottom: `1px solid ${hair}`, padding: '13px 0', display: 'flex', justifyContent: 'center', gap: 34, fontSize: 10.5, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(244,242,239,0.66)' }}>
          {copy.nav.map((n) => <span key={n}>{n}</span>)}
        </nav>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 22, marginTop: 12, fontSize: 10.5, letterSpacing: '0.22em', textTransform: 'uppercase', color: gold }}>
          <span>EGP</span><span>Cart (1)</span>
        </div>
      </header>

      <section style={{ padding: '70px 44px 46px', textAlign: 'center' }}>
        <p style={{ fontSize: 10.5, letterSpacing: '0.36em', textTransform: 'uppercase', color: gold, margin: 0 }}>Made in Egypt</p>
        <h1 style={{ fontFamily: serif, fontSize: 48, lineHeight: 1.12, margin: '22px auto 0', maxWidth: 720, color: white }}>{copy.home.headline}</h1>
        <p style={{ margin: '20px auto 0', maxWidth: 480, fontSize: 14.5, lineHeight: 1.7, color: 'rgba(244,242,239,0.6)' }}>{copy.home.subline}</p>
      </section>

      <section style={{ padding: '6px 44px 26px' }}>
        <p style={{ fontSize: 10.5, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'rgba(244,242,239,0.5)', textAlign: 'center', margin: '0 0 34px' }}>{copy.shop.title}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '42px 30px' }}>
          {pieces.slice(0, 6).map((p) => (
            <figure key={p.id} style={{ margin: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: 340, objectFit: 'contain', display: 'block' }} />
              <figcaption style={{ marginTop: 16, textAlign: 'center' }}>
                <p style={{ margin: 0, fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: white }}>{p.name}</p>
                <p style={{ margin: '8px 0 0', fontSize: 13, lineHeight: 1.6, color: 'rgba(244,242,239,0.6)' }}>{copy.taglines[p.slug] ?? copy.product.taglineFallback}</p>
                <p style={{ margin: '10px 0 0', fontSize: 13, color: gold }}>{formatEGP(p.priceEGP)}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section style={{ margin: '34px 44px 76px', borderTop: `1px solid rgba(244,242,239,0.12)`, paddingTop: 50 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 60 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={hero.imageUrl} alt={hero.name} style={{ width: '100%', height: 600, objectFit: 'contain', display: 'block' }} />

          <div>
            <p style={{ fontSize: 10.5, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'rgba(244,242,239,0.5)', margin: 0 }}>
              {copy.product.breadcrumb} / {hero.category}
            </p>
            <h2 style={{ fontFamily: serif, fontSize: 40, margin: '16px 0 18px', color: white }}>{hero.name}</h2>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: 'rgba(244,242,239,0.68)', margin: 0, maxWidth: 430 }}>
              {copy.taglines[hero.slug] ?? copy.product.taglineFallback}
            </p>
            <p style={{ fontSize: 12.5, color: 'rgba(244,242,239,0.45)', margin: '18px 0 30px' }}>{copy.product.belowButton}</p>

            <div style={{ border: `1px solid ${gold}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '17px 22px' }}>
              <span style={{ fontSize: 14, letterSpacing: '0.16em', textTransform: 'uppercase', color: white }}>{copy.product.addToCart}</span>
              <span style={{ fontSize: 16, color: gold }}>{formatEGP(hero.priceEGP)}</span>
            </div>
          </div>
        </div>
      </section>

      <footer style={{ borderTop: `1px solid rgba(244,242,239,0.12)`, padding: '46px 44px 42px', textAlign: 'center' }}>
        <div style={{ fontFamily: serif, fontSize: 17, letterSpacing: '0.42em', paddingLeft: '0.42em', color: white }}>{copy.brand}</div>
        <p style={{ margin: '14px 0 0', fontSize: 12.5, color: 'rgba(244,242,239,0.55)' }}>{copy.footer.tagline}</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 64, marginTop: 32, fontSize: 12, color: 'rgba(244,242,239,0.55)', textAlign: 'left' }}>
          <div>
            <p style={{ margin: '0 0 9px', fontSize: 10, letterSpacing: '0.26em', textTransform: 'uppercase', color: gold }}>{copy.footer.shopColumn}</p>
            {copy.nav.slice(0, 6).map((n) => <p key={n} style={{ margin: '5px 0' }}>{n}</p>)}
          </div>
          <div>
            <p style={{ margin: '0 0 9px', fontSize: 10, letterSpacing: '0.26em', textTransform: 'uppercase', color: gold }}>{copy.footer.helpColumn}</p>
            {copy.footer.help.map((n) => <p key={n} style={{ margin: '5px 0' }}>{n}</p>)}
          </div>
          <div>
            <p style={{ margin: '0 0 9px', fontSize: 10, letterSpacing: '0.26em', textTransform: 'uppercase', color: gold }}>{copy.footer.contactColumn}</p>
            {copy.footer.contact.map((n) => <p key={n} style={{ margin: '5px 0' }}>{n}</p>)}
          </div>
        </div>
        <p style={{ margin: '36px 0 0', fontSize: 11, color: 'rgba(244,242,239,0.35)' }}>{copy.footer.copyright}</p>
      </footer>
    </div>
  );
}
