/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Explicitly opt-out of Turbopack
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
    // Disable Turbopack
    turbo: false,
  },
  // Disable Turbopack
  webpack: (config, { isServer }) => {
    // Important: return the modified config
    return config;
  },
  // Configure images
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Disable TypeScript checking during build
  typescript: {
    ignoreBuildErrors: true,
  },
  // Disable font optimization in development
  optimizeFonts: process.env.NODE_ENV === 'production',
}

// Apply next-fonts configuration
const withFonts = require('next-fonts');
module.exports = withFonts(nextConfig);
