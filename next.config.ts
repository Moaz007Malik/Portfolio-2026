import type { NextConfig } from "next";

const ADMIN_BASE = (process.env.NEXT_PUBLIC_ADMIN_BASE_PATH || "mm-ops").replace(/^\/+|\/+$/g, "");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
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
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    // Public ops URL → internal /admin app routes
    return [
      { source: `/${ADMIN_BASE}`, destination: "/admin" },
      { source: `/${ADMIN_BASE}/:path*`, destination: "/admin/:path*" },
    ];
  },
};

export default nextConfig;
