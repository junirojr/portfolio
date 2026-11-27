import type { NextConfig } from "next";
import { basePath } from "./lib/site";

const nextConfig: NextConfig = {
  // Static HTML in /out, deployed to GitHub Pages by .github/workflows/deploy.yml
  output: "export",
  basePath,
  images: {
    // The default image loader needs a Node.js server, which GitHub Pages does not have.
    unoptimized: true,
  },
  // cacheComponents is off: it enables Partial Prerendering, which static export does not support.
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
