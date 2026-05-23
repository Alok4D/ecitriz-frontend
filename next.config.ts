import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "206.162.244.175",
        port: "6004",
        pathname: "/uploads/**",
      },
    ],
  },
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
