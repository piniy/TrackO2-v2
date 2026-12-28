import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { legacyRedirects } from "./src/lib/legacy-redirects";

const nextConfig: NextConfig = {
  // Video thumbnails go through the site, so opening a lesson does not contact YouTube.
  images: { remotePatterns: [new URL("https://i.ytimg.com/vi/**")] },
  redirects: async () => legacyRedirects(),
  turbopack: {
    // The Vite site at the repo root has its own lockfile until cutover.
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default createMDX()(createNextIntlPlugin()(nextConfig));
