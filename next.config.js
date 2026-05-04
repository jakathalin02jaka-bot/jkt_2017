/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',           // static export → can host on GitHub Pages, Netlify, etc.
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: true,        // friendlier static hosting
  images: { unoptimized: true },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error'] } : false,
  },
}

module.exports = nextConfig
