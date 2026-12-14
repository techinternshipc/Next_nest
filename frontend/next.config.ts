import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    proxyClientMaxBodySize: '200mb',
  },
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
      {
        source: "/api/:path*",
        destination: "http://backend:3001/api/:path*",
      },
      {
        source: "/uploads/:path*",
        destination: "http://backend:3001/uploads/:path*",
      },
      {
        source: '/minio/:path*',
        destination: 'http://minio:9000/:path*',
      },
    ];
  },
};

export default nextConfig;