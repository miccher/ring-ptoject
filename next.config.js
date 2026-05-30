/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['firebasestorage.googleapis.com', 'picsum.photos', 'images.unsplash.com'],
  },
}

module.exports = nextConfig
