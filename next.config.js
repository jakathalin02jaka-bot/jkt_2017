/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',           // static export → can host on GitHub Pages, Netlify, etc.
  basePath: '/jkt_2017',
  assetPrefix: '/jkt_2017',
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: true,        // friendlier static hosting
  images: { unoptimized: true },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error'] } : false,
  },
}

module.exports = nextConfig
