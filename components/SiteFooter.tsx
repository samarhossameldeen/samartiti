import Link from 'next/link';
import Image from 'next/image';
import { listCategories } from '@/lib/products';
import { getSettings, handleLabel } from '@/lib/settings';

export default async function SiteFooter() {
  const [settings, allCategories] = await Promise.all([getSettings(), listCategories()]);
  const categories = allCategories.filter((category) => category.count > 0);
  const handle = handleLabel(settings.instagramHandle);

  return (
    <footer className="mt-16 border-t border-ink-line bg-ink-soft">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/logo-mark-96.png" alt={settings.brandName} width={40} height={40} unoptimized className="h-10 w-10 rounded-[0.5rem]" />
            <span className="lockup text-gold">{settings.brandName}</span>
          </div>
          <p className="mt-3 text-sm text-muted">{settings.brandLine}</p>
          <p className="mt-1 text-xs text-muted">Cairo, Egypt</p>
        </div>

        <div>
          <h3 className="label-sm mb-3 text-gold">Shop</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <Link href="/products" className="hover:text-sand">Collection</Link>
            </li>
            {categories.slice(0, 3).map((category) => (
              <li key={category.slug}>
                <Link href={`/products/${category.slug}`} className="hover:text-sand">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="label-sm mb-3 text-gold">House</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <Link href="/our-story" className="hover:text-sand">Our story</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-sand">Contact</Link>
            </li>
            <li>
              <Link href="/shipping" className="hover:text-sand">Shipping</Link>
            </li>
            <li>
              <Link href="/refund-policy" className="hover:text-sand">Returns</Link>
            </li>
            <li>
              <Link href="/signin" className="hover:text-sand">Sign in</Link>
            </li>
            <li>
              <Link href="/signup" className="hover:text-sand">Create account</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="label-sm mb-3 text-gold">Reach us</h3>
          <ul className="space-y-2 text-sm text-muted">
            {settings.footerEmail ? (
              <li>
                <a href={`mailto:${settings.footerEmail}`} className="hover:text-sand">{settings.footerEmail}</a>
              </li>
            ) : null}
            {handle ? (
              <li>
                <a
                  href="https://www.instagram.com/samartitieg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sand"
                >
                  Instagram {handle}
                </a>
              </li>
            ) : null}
            <li>
              <a
                href="https://www.facebook.com/samartitieg"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sand"
              >
                Facebook @samartitieg
              </a>
            </li>
            <li>
              <a
                href="https://x.com/samartitieg"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sand"
              >
                X @samartitieg
              </a>
            </li>
            <li>
              <a
                href="https://www.tiktok.com/@samartitieg"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sand"
              >
                TikTok @samartitieg
              </a>
            </li>
            <li>
              <Link href="/contact" className="hover:text-sand">Contact form</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-line px-4 py-5 text-center text-xs text-muted">
        <p>© {new Date().getFullYear()} {settings.brandName}</p>
        <p className="mt-2">
          <Link href="/terms" className="hover:text-sand">Terms</Link>
        </p>
      </div>
    </footer>
  );
}
