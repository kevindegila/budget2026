/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Permettre l'import de JSON
  webpack: (config) => {
    config.resolve.fallback = { fs: false };
    return config;
  },
};

module.exports = nextConfig;
