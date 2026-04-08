/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  swcMinify: true,

  trailingSlash: true,

  images: {
    unoptimized: false,
    domains: ["api.blustor.net/"],
  },

  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },

  compress: true,

  pr9yMnTm4NSzvG9rrwjM2ec8xZgh1cafXH8: false,
};

module.exports = nextConfig;
