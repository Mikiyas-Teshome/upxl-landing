import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/favicon.ico",
        destination: "/favicon/favicon.ico",
        permanent: true,
      },
      {
        source: "/chrome-extension",
        destination: "/upwork-chrome-extension",
        permanent: true,
      },
      {
        source: "/chrom-extension",
        destination: "/upwork-chrome-extension",
        permanent: true,
      },
      {
        source: "/gigradar",
        destination: "/gigradar-alternative",
        permanent: true,
      },
      {
        source: "/u-never-sleep",
        destination: "/u-never-sleep-alternative",
        permanent: true,
      },
      {
        source: "/uneversleep",
        destination: "/u-never-sleep-alternative",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
