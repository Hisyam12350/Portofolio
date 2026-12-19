import type { MetadataRoute } from "next";
import { articlesData } from "@/data/articles";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const articleEntries: MetadataRoute.Sitemap = articlesData.map((article) => ({
    url: `${siteUrl}/tulisan/${article.slug}`,
    lastModified: new Date(article.datePublished),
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
