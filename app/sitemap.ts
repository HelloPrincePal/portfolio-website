import type { MetadataRoute } from "next";
import { pages, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: `${siteUrl}${p.path === "/" ? "" : p.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p.path === "/" ? 1 : 0.7,
  }));
}
