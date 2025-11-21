import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  cacheComponents: true,
  reactCompiler: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
  },
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  reactStrictMode: true,
  typescript: { 
    ignoreBuildErrors: true 
  },
  experimental: {
    turbopackFileSystemCacheForDev: true,
    largePageDataBytes: 128 * 1000,
  },
};