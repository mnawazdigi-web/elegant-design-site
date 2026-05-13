// next.config.ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    // Allow images from elegantdesignpk.com for migration phase
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'elegantdesignpk.com',
        pathname: '/wp-content/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '/**',
      },
    ],
    // Optimize image delivery
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Redirect legacy WordPress URLs to new Next.js routes
  async redirects() {
    return [
      {
        source: '/who-we-are',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/contact-us',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/architecture-design',
        destination: '/services#architecture',
        permanent: true,
      },
      {
        source: '/interior-design',
        destination: '/services#interiors',
        permanent: true,
      },
      {
        source: '/grey-structure',
        destination: '/services#grey-structure',
        permanent: true,
      },
      {
        source: '/finishing',
        destination: '/services#finishing',
        permanent: true,
      },
      {
        source: '/home-renovation',
        destination: '/services#renovation',
        permanent: true,
      },
      {
        source: '/furnishing',
        destination: '/services#furnishing',
        permanent: true,
      },
    ]
  },

  // SEO-critical: Ensure trailing slashes are consistent
  trailingSlash: false,

  // Compression
  compress: true,

  // Strict mode for better development experience
  reactStrictMode: true,
}

export default nextConfig
