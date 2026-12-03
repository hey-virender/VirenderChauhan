// app/robots.ts  -> served at https://www.virenderchauhan.in/robots.txt
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.virenderchauhan.in/sitemap.xml",
    host: "https://www.virenderchauhan.in",
  };
}