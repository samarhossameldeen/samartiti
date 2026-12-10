import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SAMARTITI',
    short_name: 'SAMARTITI',
    description: 'Egyptian statues, papyrus, jewellery and textiles, shipped from Cairo.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0102',
    theme_color: '#0a0102',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
