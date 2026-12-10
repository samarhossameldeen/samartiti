import Link from 'next/link';
import Image from 'next/image';
import { CATEGORY_ORDER, categorySlug } from '@/lib/categories';
import { copy } from '@/lib/copy';

export const BRAND_EMAIL = 'samartety1@gmail.com';
export const BRAND_X = 'https://x.com/samartitieg';

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-ink-line bg-ink-soft">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/logo-badge-96.png" alt="SAMARTITI" width={40} height={40} unoptimized className="h-10 w-10" />
            <span className="font-display tracking-[0.22em] text-gold">SAMARTITI</span>
          </div>
          <p className="mt-3 text-sm text-muted">{copy.footer.tagline}</p>
        </div>

        <div>
          <h3 className="mb-3 text-sm uppercase tracking-widest text-gold">Shop</h3>
          <ul className="space-y-2 text-sm text-muted">
            {CATEGORY_ORDER.map((category) => (
              <li key={category}>
                <Link href={`/products/${categorySlug(category)}`} className="hover:text-sand">
                  {category}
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
            <li>
              <a href={`mailto:${BRAND_EMAIL}`} className="hover:text-sand">{BRAND_EMAIL}</a>
            </li>
            <li>
              <a href={BRAND_X} target="_blank" rel="noreferrer" className="hover:text-sand">X / @samartitieg</a>
            </li>
            <li>Cairo, Egypt</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-line px-4 py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} SAMARTITI. All rights reserved.
      </div>
    </footer>
  );
}
