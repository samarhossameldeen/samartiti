'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** Design previews render their own header and footer, so the live site chrome steps aside there. */
export default function ChromeGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith('/design')) return null;
  return <>{children}</>;
}
