import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://func.toolboxlite.com";
  return [
    {
      url: base,
      lastModified: new Date("2026-04-07"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${base}/privacy`,
      lastModified: new Date("2026-04-07"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/terms`,
      lastModified: new Date("2026-04-07"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
