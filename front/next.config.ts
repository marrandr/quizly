import type { NextConfig } from "next";

const BACKEND_URL = (
  process.env.BACKEND_URL ?? "http://localhost:8000"
).replace(/\/$/, "");

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      // Django routes without a trailing slash.
      {
        source: "/api/register",
        destination: `${BACKEND_URL}/api/register`,
      },
      {
        source: "/api/register/",
        destination: `${BACKEND_URL}/api/register`,
      },
      {
        source: "/api/login/test",
        destination: `${BACKEND_URL}/api/login/test`,
      },
      {
        source: "/api/login/test/",
        destination: `${BACKEND_URL}/api/login/test`,
      },
      // Every other Django API route ends with a slash. Next strips the
      // trailing slash while matching ":path*", so add it back here.
      {
        source: "/api/:path*",
        destination: `${BACKEND_URL}/api/:path*/`,
      },
      {
        source: "/media/:path*",
        destination: `${BACKEND_URL}/media/:path*`,
      },
      {
        source: "/static/:path*",
        destination: `${BACKEND_URL}/static/:path*`,
      },
    ];
  },
};

export default nextConfig;