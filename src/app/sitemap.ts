import type { MetadataRoute } from "next";
import { articlesData } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000";

  const articleEntries: MetadataRoute.Sitemap = articlesData.map((article) => ({
    url: `${siteUrl}/tulisan/${article.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/tulisan`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...articleEntries,
  ];
}
