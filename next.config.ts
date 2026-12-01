import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// Static export for Hostinger shared hosting: `next build` writes plain HTML/CSS/JS to `out/`.
// trailingSlash emits /about/index.html so URLs are served as /about/.
const nextConfig = (phase: string): NextConfig => ({
  // Let the development server return normal 404s for unknown dynamic route params.
  output: phase === PHASE_DEVELOPMENT_SERVER ? undefined : "export",
  trailingSlash: true,
  images: {
    // No image server on static hosting; images are pre-optimised by scripts/optimize-images.mjs.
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
});

export default nextConfig;
