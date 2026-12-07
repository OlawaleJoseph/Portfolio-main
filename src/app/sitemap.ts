import type { MetadataRoute } from "next";
import { publishedTeardowns } from "@/content/teardowns";
import { siteUrl } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1 },
    { url: `${siteUrl}/checkup`, priority: 0.9 },
    { url: `${siteUrl}/checkup/sample`, priority: 0.8 },
    { url: `${siteUrl}/ai-shopping`, priority: 0.8 },
    ...(publishedTeardowns.length ? [{ url: `${siteUrl}/teardowns`, priority: 0.7 }] : []),
    { url: `${siteUrl}/privacy`, priority: 0.2 },
  ];
}
