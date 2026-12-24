import type { NextConfig } from "next";

// Static export served by Cloudflare Workers Static Assets (see wrangler.jsonc).
// The site is a single page with no server features, so nothing needs a runtime.
const nextConfig: NextConfig = {
  output: "export",
  // No image optimizer in a static export; the files in public/images are served as they are.
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
