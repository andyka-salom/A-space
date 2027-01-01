/** @type {import('next').NextConfig} */
const nextConfig = {
  // Dipakai Dockerfile: server mandiri tanpa node_modules lengkap
  output: process.env.BUILD_STANDALONE ? 'standalone' : undefined,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }]
  }
}

export default nextConfig
