import Link from 'next/link';
import Image from 'next/image';
import { listCategoryRows } from '@/lib/categories';
import { getSettings, xLabel, xUrl } from '@/lib/settings';

export default async function SiteFooter() {
  const [settings, categories] = await Promise.all([getSettings(), listCategoryRows()]);
  const handle = xLabel(settings.xHandle);
  const handleUrl = xUrl(settings.xHandle);

  return (
    <footer className="mt-16 border-t border-ink-line bg-ink-soft">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/logo-badge-96.png" alt={settings.brandName} width={40} height={40} unoptimized className="h-10 w-10" />
            <span className="font-display tracking-[0.22em] text-gold">{settings.brandName}</span>
          </div>
          <p className="mt-3 text-sm text-muted">{settings.brandLine}</p>
        </div>

        <div>
          <h3 className="mb-3 text-sm uppercase tracking-widest text-gold">Shop</h3>
          <ul className="space-y-2 text-sm text-muted">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/products/${category.slug}`} className="hover:text-sand">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm uppercase tracking-widest text-gold">Help</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <Link href="/contact" className="hover:text-sand">Contact us</Link>
            </li>
            <li>
              <Link href="/signin" className="hover:text-sand">Sign in</Link>
            </li>
            <li>
              <Link href="/signup" className="hover:text-sand">Create account</Link>
            </li>
            <li>
              <Link href="/shipping" className="hover:text-sand">Shipping and delivery</Link>
            </li>
            <li>
              <Link href="/refund-policy" className="hover:text-sand">Refunds and returns</Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-sand">Terms and conditions</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm uppercase tracking-widest text-gold">Reach us</h3>
          <ul className="space-y-2 text-sm text-muted">
            {settings.footerEmail ? (
              <li>
                <a href={`mailto:${settings.footerEmail}`} className="hover:text-sand">{settings.footerEmail}</a>
              </li>
            ) : null}
            {handle && handleUrl ? (
              <li>
                <a href={handleUrl} target="_blank" rel="noreferrer" className="hover:text-sand">X / {handle}</a>
              </li>
            ) : null}
            <li>Cairo, Egypt</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-line px-4 py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} {settings.brandName}. All rights reserved.
      </div>
    </footer>
  );
}
