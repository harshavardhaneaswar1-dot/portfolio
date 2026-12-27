import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages project site:
  // https://harshavardhaneaswar1-dot.github.io/portfolio/
  output: "export",
  trailingSlash: true,
  basePath: "/portfolio",
  images: {
    unoptimized: true,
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
