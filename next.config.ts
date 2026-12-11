import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The idle dev badge covers the player and the mobile menu; errors still show.
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/:lang(fr|en)/programme/:path*",
        destination: "/:lang/grille/:path*",
        permanent: true,
      },
      {
        source: "/:lang(fr|en)/dedicaces/:path*",
        destination: "/:lang/participer/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
