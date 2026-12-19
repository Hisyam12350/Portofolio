"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";
import { articlesData } from "@/data/articles";

export function WritingSection() {
  const { t } = useLanguage();
  const { ui } = portfolioData;

  return (
    <section
      id="tulisan"
      className="py-16 border-t border-outline-variant scroll-mt-24"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono-tech text-xs text-tertiary mb-2">
            {t(ui.sections.writingEyebrow)}
          </p>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-on-surface">
            {t(ui.sections.writingTitle)}
          </h2>
        </div>
        <Link
          href="/tulisan"
          className="font-mono-tech text-xs text-primary hover:underline underline-offset-4"
        >
          {t(ui.sections.viewAllArticles)}
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articlesData.map((article) => (
          <article
            key={article.slug}
            className="p-6 rounded-xl bg-surface-container-low border border-outline-variant/60 flex flex-col justify-between hover:bg-surface-container transition-colors"
          >
            <div>
              <div className="flex items-center justify-between font-mono-tech text-xs text-tertiary mb-3">
                <span>{t(article.category)}</span>
                <span>{t(article.readTime)}</span>
              </div>
              <h3 className="font-heading text-lg font-bold tracking-tight text-on-surface mb-2">
                <Link
                  href={`/tulisan/${article.slug}`}
                  className="hover:text-primary transition-colors"
                >
                  {t(article.title)}
                </Link>
              </h3>
              <p className="text-sm text-on-surface-variant">
                {t(article.excerpt)}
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
