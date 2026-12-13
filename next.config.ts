import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/library",
        destination: "/dashboard/library",
        permanent: false,
      },
      {
        source: "/library/:path*",
        destination: "/dashboard/library/:path*",
        permanent: false,
      },
      {
        source: "/reset-",
        destination: "/reset",
        permanent: false,
      },
      {
        source: "/reset-plan",
        destination: "/reset",
        permanent: false,
      },
      {
        source: "/terms",
        destination: "/",
        permanent: false,
      },
      {
        source: "/refund",
        destination: "/",
        permanent: false,
      },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.mux.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
