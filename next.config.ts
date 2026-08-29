import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  typescript: {
    tsconfigPath: "./tsconfig.json",
  },
  swcMinify: true,
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
