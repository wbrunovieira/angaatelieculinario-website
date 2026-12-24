import type { MetadataRoute } from "next";

// Required by `output: "export"`: the file is generated once at build time.
export const dynamic = "force-static";

// Preview for a prospect (the client has not bought yet): keep it out of search indexes
// and publish no sitemap. Switch to `allow: "/"` plus a sitemap when the site goes live.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
