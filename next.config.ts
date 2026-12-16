import type { NextConfig } from "next";

/**
 * Static export so the page can be hosted anywhere (Vercel, Netlify, cPanel).
 * Consequence: no server route handlers. The lead form will post to Formspree
 * (decided in Phase 5) unless we drop `output: "export"` and host on Vercel.
 */
const nextConfig: NextConfig = {
  output: "export",
  // Set for GitHub Pages, which serves the site under /<repo>/ (see lib/base-path.ts)
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  // No image server in a static export: a custom loader points next/image at
  // pre-generated sizes (scripts/make-image-variants.py).
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts" },
  trailingSlash: true,
};

export default nextConfig;
