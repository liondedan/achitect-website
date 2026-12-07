import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/process-and-services",
        destination: "/process",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
