import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable React Strict Mode for development
  reactStrictMode: true,
  // Disable TypeScript checking during build (we use JS-style TS)
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
