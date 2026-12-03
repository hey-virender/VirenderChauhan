// app/sitemap.ts  -> served at https://www.virenderchauhan.in/sitemap.xml
import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const SITE = "https://www.virenderchauhan.in";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    {
      url: `${SITE}/internal-tools-for-small-teams`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...projects.map((p) => ({
      url: `${SITE}/projects/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // Add every new page here (blog posts, articles, etc.)
  ];
}