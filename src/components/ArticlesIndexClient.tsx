"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";
import { articlesData } from "@/data/articles";
import type { ArticleItem, LocalizedText } from "@/types/portfolio";

type FilterKey = "all" | ArticleItem["categoryKey"];

export function ArticlesIndexClient() {
  const { lang, t } = useLanguage();
  const { profile, ui } = portfolioData;
  const [filter, setFilter] = useState<FilterKey>("all");

  useEffect(() => {
    document.title = `${ui.articlesPageTitle[lang]} — ${profile.name}`;
  }, [lang, profile.name, ui.articlesPageTitle]);

  const categoryMap = new Map<FilterKey, LocalizedText>([
    ["all", ui.sections.allCategories],
  ]);
  articlesData.forEach((article) => {
    if (!categoryMap.has(article.categoryKey)) {
      categoryMap.set(article.categoryKey, article.category);
    }
  });
  const categories = Array.from(categoryMap, ([key, label]) => ({ key, label }));

  const filtered =
    filter === "all"
      ? articlesData
      : articlesData.filter((a) => a.categoryKey === filter);

  return (
    <section className="py-12 lg:py-16 space-y-10">
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-block font-mono-tech text-xs text-primary hover:underline underline-offset-4"
        >
          {t(ui.sections.backToHome)}
        </Link>
        <div>
          <p className="font-mono-tech text-xs text-tertiary mb-2">
            {t(ui.sections.writingEyebrow)}
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-on-surface">
            {t(ui.sections.writingTitle)}
          </h1>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 pt-2">
          {categories.map((cat) => {
            const active = filter === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(cat.key)}
                className={`font-mono-tech text-xs px-4 py-1.5 rounded-full border transition-colors cursor-pointer ${
                  active
                    ? "bg-primary text-on-primary border-primary"
                    : "bg-surface-container-low text-on-surface-variant border-outline-variant/60 hover:border-primary hover:text-primary"
                }`}
              >
                {t(cat.label)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((article) => (
          <article
            key={article.slug}
            className="p-6 rounded-xl bg-surface-container-low border border-outline-variant/60 flex flex-col justify-between hover:bg-surface-container transition-colors"
          >
            <div>
              <div className="flex items-center justify-between font-mono-tech text-xs text-tertiary mb-3">
                <span>{t(article.category)}</span>
                <span>{t(article.readTime)}</span>
              </div>
              <h2 className="font-heading text-lg font-bold tracking-tight text-on-surface mb-2">
                <Link
                  href={`/tulisan/${article.slug}`}
                  className="hover:text-primary transition-colors"
                >
                  {t(article.title)}
                </Link>
              </h2>
              <p className="text-sm text-on-surface-variant mb-3">
                {t(article.excerpt)}
              </p>
              <p className="font-mono-tech text-xs text-on-surface-variant">
                {t(article.publishedAt)}
              </p>
            </div>
            <Link
              href={`/tulisan/${article.slug}`}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              <span>{t(ui.sections.readArticle)}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
