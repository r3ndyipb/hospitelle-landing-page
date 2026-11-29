import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/learningpaths",
        destination: "/learning-path",
        permanent: true,
      },
      {
        source: "/learningpath",
        destination: "/learning-path",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
