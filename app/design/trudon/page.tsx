import { listProducts } from '@/lib/products';
import { copy } from '@/lib/copy';
import { formatEGP } from '@/lib/money';

export const dynamic = 'force-dynamic';

export default async function TrudonPreview() {
  const all = await listProducts();
  const pieces = all.filter((p) => p.imageUrl);
  const hero = pieces[0];

  // Nothing here is invented. Each entry stays blank until the owner supplies the fact.
  const accordions: { label: string; body: string }[] = [
    { label: 'Details', body: '' },
    { label: 'Materials', body: '' },
    { label: 'Size', body: '' },
    { label: 'Care', body: '' },
    { label: 'Shipping', body: '' },
  ];

  const ground = '#17100D';
  const panel = '#1E1512';
  const cream = '#F3E9D9';
  const gold = '#E1AB61';
  const hair = 'rgba(225,171,97,0.26)';
  const serif = 'Georgia, "Times New Roman", serif';

  return (
    <div style={{ background: ground, color: cream, minHeight: '100vh', fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif' }}>
      {/* header: centred wordmark, quiet uppercase nav */}
      <header style={{ padding: '30px 44px 0', textAlign: 'center' }}>
        <div style={{ fontFamily: serif, fontSize: 26, letterSpacing: '0.5em', color: cream, paddingLeft: '0.5em' }}>{copy.brand}</div>
        <nav style={{ marginTop: 26, borderTop: `1px solid ${hair}`, borderBottom: `1px solid ${hair}`, padding: '13px 0', display: 'flex', justifyContent: 'center', gap: 34, fontSize: 11, letterSpacing: '0.26em', textTransform: 'uppercase', color: 'rgba(243,233,217,0.72)' }}>
          {copy.nav.map((n) => <span key={n}>{n}</span>)}
        </nav>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 20, marginTop: 12, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: gold }}>
          <span>EGP</span><span>Cart (1)</span>
        </div>
      </header>

      {/* intro: plain, factual */}
      <section style={{ padding: '64px 44px 44px', textAlign: 'center' }}>
        <p style={{ fontSize: 11, letterSpacing: '0.34em', textTransform: 'uppercase', color: gold, margin: 0 }}>Made in Egypt</p>
        <h1 style={{ fontFamily: serif, fontSize: 46, lineHeight: 1.14, margin: '20px auto 0', maxWidth: 760, color: cream }}>{copy.home.headline}</h1>
        <p style={{ margin: '20px auto 0', maxWidth: 520, fontSize: 15, lineHeight: 1.7, color: 'rgba(243,233,217,0.72)' }}>{copy.home.subline}</p>
      </section>

      {/* grid */}
      <section style={{ padding: '10px 44px 30px' }}>
        <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(243,233,217,0.55)', textAlign: 'center', margin: '0 0 30px' }}>{copy.shop.title}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '34px 26px' }}>
          {pieces.slice(0, 6).map((p) => (
            <figure key={p.id} style={{ margin: 0 }}>
              <div style={{ background: panel, padding: 12, border: `1px solid rgba(225,171,97,0.14)` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: 330, objectFit: 'contain', display: 'block' }} />
              </div>
              <figcaption style={{ marginTop: 14, textAlign: 'center' }}>
                <p style={{ margin: 0, fontSize: 13, letterSpacing: '0.16em', textTransform: 'uppercase', color: cream }}>{p.name}</p>
                <p style={{ margin: '7px 0 0', fontSize: 13, lineHeight: 1.6, color: 'rgba(243,233,217,0.66)' }}>{copy.taglines[p.slug] ?? copy.product.taglineFallback}</p>
                <p style={{ margin: '8px 0 0', fontSize: 13, color: gold }}>{formatEGP(p.priceEGP)}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* product page block: warm-lit image + short copy + full-width add bar + accordions */}
      <section style={{ margin: '40px 44px 70px', borderTop: `1px solid ${hair}`, paddingTop: 48 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 54 }}>
          <div style={{ background: panel, padding: 18, border: `1px solid rgba(225,171,97,0.16)` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hero.imageUrl} alt={hero.name} style={{ width: '100%', height: 560, objectFit: 'contain', display: 'block' }} />
          </div>

          <div>
            <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(243,233,217,0.55)', margin: 0 }}>
              {copy.product.breadcrumb} / {hero.category}
            </p>
            <h2 style={{ fontFamily: serif, fontSize: 38, margin: '14px 0 16px', color: cream }}>{hero.name}</h2>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: 'rgba(243,233,217,0.76)', margin: 0, maxWidth: 440 }}>
              {copy.taglines[hero.slug] ?? copy.product.taglineFallback}
            </p>
            <p style={{ fontSize: 13, color: 'rgba(243,233,217,0.55)', margin: '16px 0 26px' }}>{copy.product.belowButton}</p>

            <div style={{ border: `1px solid ${gold}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px' }}>
              <span style={{ fontSize: 15, letterSpacing: '0.12em', textTransform: 'uppercase', color: cream }}>{copy.product.addToCart}</span>
              <span style={{ fontSize: 17, color: gold }}>{formatEGP(hero.priceEGP)}</span>
            </div>

            {/* Accordion sections appear only when there is real content for them.
                She has not sourced the pieces yet, so no materials, size, care or
                shipping facts exist and nothing is shown rather than an empty row. */}
            {accordions.filter((a) => a.body).length > 0 ? (
              <div style={{ marginTop: 30 }}>
                {accordions.filter((a) => a.body).map((a) => (
                  <details key={a.label} style={{ borderTop: `1px solid rgba(243,233,217,0.16)` }}>
                    <summary style={{ cursor: 'pointer', padding: '15px 0', fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase', color: cream, listStyle: 'none' }}>
                      {a.label}
                    </summary>
                    <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: 1.7, color: 'rgba(243,233,217,0.68)' }}>{a.body}</p>
                  </details>
                ))}
                <div style={{ borderTop: `1px solid rgba(243,233,217,0.16)` }} />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <footer style={{ borderTop: `1px solid ${hair}`, padding: '44px 44px 40px', textAlign: 'center' }}>
        <div style={{ fontFamily: serif, fontSize: 18, letterSpacing: '0.4em', color: cream, paddingLeft: '0.4em' }}>{copy.brand}</div>
        <p style={{ margin: '14px 0 0', fontSize: 13, color: 'rgba(243,233,217,0.6)' }}>{copy.footer.tagline}</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 60, marginTop: 30, fontSize: 12, letterSpacing: '0.1em', color: 'rgba(243,233,217,0.6)', textAlign: 'left' }}>
          <div>
            <p style={{ margin: '0 0 8px', fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase', color: gold }}>{copy.footer.shopColumn}</p>
            {copy.nav.slice(0, 6).map((n) => <p key={n} style={{ margin: '4px 0' }}>{n}</p>)}
          </div>
          <div>
            <p style={{ margin: '0 0 8px', fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase', color: gold }}>{copy.footer.helpColumn}</p>
            {copy.footer.help.map((n) => <p key={n} style={{ margin: '4px 0' }}>{n}</p>)}
          </div>
          <div>
            <p style={{ margin: '0 0 8px', fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase', color: gold }}>{copy.footer.contactColumn}</p>
            {copy.footer.contact.map((n) => <p key={n} style={{ margin: '4px 0' }}>{n}</p>)}
          </div>
        </div>
        <p style={{ margin: '34px 0 0', fontSize: 11, color: 'rgba(243,233,217,0.4)' }}>{copy.footer.copyright}</p>
      </footer>
    </div>
  );
}
