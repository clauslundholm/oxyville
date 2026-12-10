import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** Open to all crawlers, including AI answer engines (GPTBot, ClaudeBot, PerplexityBot…). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
