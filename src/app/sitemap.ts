import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "yearly", priority: 1 },
    { url: `${siteUrl}/about`, changeFrequency: "yearly", priority: 0.9 },
    { url: `${siteUrl}/imagine-your-city-now`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
