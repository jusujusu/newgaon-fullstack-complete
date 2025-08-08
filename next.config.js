/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['page.gensparksite.com'],
    unoptimized: true,
  },
  trailingSlash: true,
  output: 'standalone',
}

module.exports = nextConfig
