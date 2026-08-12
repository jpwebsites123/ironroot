/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Placeholder photography is pulled from Unsplash at build/runtime.
    // Swap any src in /config/site.ts for a local file under /public/images/...
    // and you can remove this remotePatterns block entirely.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

module.exports = nextConfig;
