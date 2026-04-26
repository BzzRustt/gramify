/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: '/gramify',
  assetPrefix: '/gramify/',
}
module.exports = nextConfig
