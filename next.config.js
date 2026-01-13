/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/capiManager',
  assetPrefix: '/capiManager/',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

module.exports = nextConfig;
