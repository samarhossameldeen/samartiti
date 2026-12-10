import { palettes } from '@/lib/palettes';

export const dynamic = 'force-dynamic';

export default function PaletteBoard() {
  return (
    <div style={{ background: '#FFFFFF', minHeight: '100vh', padding: '40px 34px 34px', fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif', color: '#111' }}>
      <p style={{ margin: 0, fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8A7F73' }}>SAMARTITI · palettes</p>
      <h1 style={{ margin: '10px 0 4px', fontSize: 24, fontWeight: 600 }}>Four palettes that sit with the red ground</h1>
      <p style={{ margin: '0 0 28px', fontSize: 13, color: '#6B6259' }}>Each row is one palette: five swatches, name and hex.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {palettes.map((p) => (
          <div key={p.id} style={{ border: '1px solid #E6E0D8', borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ background: p.background, height: 96, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: p.accent, fontSize: 13, letterSpacing: '0.34em', textTransform: 'uppercase', fontWeight: 600 }}>{p.id}</span>
            </div>
            <div style={{ padding: '14px 14px 16px' }}>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>{p.name}</p>
              <p style={{ margin: '6px 0 14px', fontSize: 11.5, lineHeight: 1.5, color: '#6B6259', minHeight: 34 }}>{p.note}</p>
              {p.swatches.map((s) => (
                <div key={s.hex} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 7 }}>
                  <span style={{ width: 30, height: 22, borderRadius: 3, background: s.hex, border: '1px solid rgba(0,0,0,0.12)', flexShrink: 0 }} />
                  <span style={{ fontSize: 11.5, flex: 1, color: '#2B2622' }}>{s.name}</span>
                  <span style={{ fontSize: 11, color: '#7A7167', fontVariantNumeric: 'tabular-nums' }}>{s.hex}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
