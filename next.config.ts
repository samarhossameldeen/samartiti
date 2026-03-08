import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fix for prerendering error with external packages
  serverExternalPackages: ['lucide-react'],
  // Ensure we don't have issues with external images
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
