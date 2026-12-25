import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Prefer trailing-slash URLs (canonical + sitemap use /)
  trailingSlash: true,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "moazmalik.vercel.app" }],
        destination: "https://moazmalik.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.moazmalik.com" }],
        destination: "https://moazmalik.com/:path*",
        permanent: true,
      },
      { source: "/about", destination: "/", permanent: true },
      { source: "/about/", destination: "/", permanent: true },
      { source: "/contact", destination: "/", permanent: true },
      { source: "/contact/", destination: "/", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/home/", destination: "/", permanent: true },
      { source: "/feed", destination: "/blog/", permanent: true },
      { source: "/feed/", destination: "/blog/", permanent: true },
      { source: "/rss", destination: "/blog/", permanent: true },
      { source: "/rss/", destination: "/blog/", permanent: true },
      { source: "/blog/feed", destination: "/blog/", permanent: true },
      { source: "/blog/feed/", destination: "/blog/", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
