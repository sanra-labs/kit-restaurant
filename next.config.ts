import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: plain files in `out/`, so any static host can serve the site.
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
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
