import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML/CSS/JS site to ./out
// that any static host (Cloudflare Pages, Netlify, GitHub Pages) can serve.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Relative asset paths so the build also works from a subfolder
  // (e.g. GitHub Pages project sites or a preview link).
  assetPrefix: process.env.NEXT_PUBLIC_RELATIVE_ASSETS ? "." : undefined,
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
