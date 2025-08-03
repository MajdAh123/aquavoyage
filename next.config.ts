import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static file export
  output: 'export', 

  // Disable Next.js image optimization (useful for static exports)
  images: {
    unoptimized: true,
  },

  // Add a trailing slash to every route
  trailingSlash: true,

  // Ignore ESLint during production builds
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Define redirects (not applicable in static export mode)
  async redirects() {
    return [
      {
        source: "/",
        destination: "/home",
        permanent: true, // HTTP 301 redirect
      },
    ];
  },
  env: {
    // baseURL: "http://127.0.0.1:8000/api/",
    baseURL: "https://api.aquavoyage-uae.com/public/api/",
  },
};

export default nextConfig;
