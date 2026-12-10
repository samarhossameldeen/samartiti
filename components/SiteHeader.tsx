'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/lib/cart';
import CartDrawer from './CartDrawer';
import CurrencySwitch from './CurrencySwitch';
import SignOutButton from './SignOutButton';

type Props = {
  user: { name: string | null; role: string } | null;
  brandName: string;
  categories: { name: string; slug: string }[];
};

export default function SiteHeader({ user, brandName, categories }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { count, ready } = useCart();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink-line bg-ink/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo-mark-96.png" alt={brandName} width={44} height={44} priority unoptimized className="h-11 w-11 rounded-[0.55rem]" />
            <span className="hidden font-display text-lg tracking-[0.22em] text-gold sm:inline">{brandName}</span>
          </Link>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <CurrencySwitch />
            </div>
            {user ? (
              <Link
                href={user.role === 'ADMIN' ? '/admin' : '/account'}
                className="hidden rounded-full border border-gold/25 px-4 py-2 text-sm text-sand hover:border-gold sm:inline-flex"
              >
                {user.role === 'ADMIN' ? 'Admin' : (user.name ?? 'Account')}
              </Link>
            ) : (
              <Link
                href="/signin"
                className="hidden rounded-full border border-gold/25 px-4 py-2 text-sm text-sand hover:border-gold sm:inline-flex"
              >
                Sign in
              </Link>
            )}

            {user ? (
              <div className="hidden sm:block">
                <SignOutButton />
              </div>
            ) : null}

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative rounded-full border border-gold/25 p-2 text-sand hover:border-gold"
              aria-label="Open cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {ready && count > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-xs font-semibold text-ink">
                  {count}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="rounded-full border border-gold/25 p-2 text-sand lg:hidden"
              aria-label="Menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <nav className="hidden border-t border-ink-line lg:block">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-2">
            <Link href="/products" className="text-[11px] uppercase tracking-[0.18em] text-sand/70 hover:text-gold">
              All pieces
            </Link>
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/products/${category.slug}`}
                className="text-[11px] uppercase tracking-[0.18em] text-sand/70 hover:text-gold"
              >
                {category.name}
              </Link>
            ))}
            <Link href="/contact" className="text-[11px] uppercase tracking-[0.18em] text-sand/70 hover:text-gold">
              Contact
            </Link>
          </div>
        </nav>

        {menuOpen ? (
          <div className="border-t border-ink-line bg-ink px-4 py-3 lg:hidden">
            <div className="flex flex-col gap-1">
              <Link href="/products" className="py-2 text-sand/90" onClick={() => setMenuOpen(false)}>
                All pieces
              </Link>
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/products/${category.slug}`}
                  className="py-2 text-sand/90"
                  onClick={() => setMenuOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
              <Link href="/contact" className="py-2 text-sand/90" onClick={() => setMenuOpen(false)}>
                Contact
              </Link>
              <Link href={user ? (user.role === 'ADMIN' ? '/admin' : '/account') : '/signin'} className="py-2 text-gold" onClick={() => setMenuOpen(false)}>
                {user ? (user.role === 'ADMIN' ? 'Admin' : 'My account') : 'Sign in'}
              </Link>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-muted">Currency</span>
                <CurrencySwitch />
              </div>
              {user ? (
                <div className="py-2">
                  <SignOutButton />
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
