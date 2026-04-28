/** @type {import('next').NextConfig} */
const path = require("path");
// Manually load the .env from your specific directory
require("dotenv").config({ path: path.resolve(__dirname, "src/Api/.env") });

const nextConfig = {
  reactStrictMode: true,
  swcMinify: false,
  // You must explicitly map the variables here if they are in a custom path
  env: {
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "nrislaw.rxchartsquare.com",
      },
    ],
  },
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
};

module.exports = nextConfig;
