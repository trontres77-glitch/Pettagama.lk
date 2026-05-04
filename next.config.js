/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
  },
  // Required for Railway/Render deployment
  output: 'standalone',
};

module.exports = nextConfig;
