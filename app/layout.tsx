import type { Metadata } from 'next';
import { Geist, Geist_Mono, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/lib/cart';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { currentUser } from '@/lib/session';
import { CurrencyProvider } from '@/lib/currency-context';
import { getRates } from '@/lib/currency';
import { getSettings } from '@/lib/settings';
import { listCategoryRows } from '@/lib/categories';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
const garamond = Cormorant_Garamond({
  variable: '--font-garamond',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal'],
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    metadataBase: new URL(process.env.NEXTAUTH_URL ?? 'http://localhost:3000'),
    title: {
      default: `${settings.brandName} | Egyptian artifacts and treasures`,
      template: `%s | ${settings.brandName}`,
    },
    description: `${settings.brandName}: Egyptian statues, papyrus, jewellery and textiles, shipped from Cairo.`,
    openGraph: {
      title: settings.brandName,
      description: `${settings.brandName}: Egyptian statues, papyrus, jewellery and textiles, shipped from Cairo.`,
      type: 'website',
    },
    icons: {
      icon: [
        { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
        { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    manifest: '/manifest.webmanifest',
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  const rateTable = await getRates();
  const [settings, categories] = await Promise.all([getSettings(), listCategoryRows()]);

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${garamond.variable}`}>
      <body className="antialiased">
        <CurrencyProvider rates={rateTable.rates} updatedAt={rateTable.updatedAt}>
          <CartProvider>
              <SiteHeader
                user={user ? { name: user.name ?? null, role: user.role } : null}
                brandName={settings.brandName}
                categories={categories.map((category) => ({ name: category.name, slug: category.slug }))}
              />
            <main className="min-h-[70vh]">{children}</main>
              <SiteFooter />
          </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
