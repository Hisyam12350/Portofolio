"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";
import type { ArticleItem } from "@/types/portfolio";

export function ArticleDetailClient({ article }: { article: ArticleItem }) {
  const { lang, t } = useLanguage();
  const { profile, ui } = portfolioData;

  useEffect(() => {
    document.title = `${article.title[lang]} — ${profile.name}`;
  }, [lang, article.title, profile.name]);

  return (
    <article className="py-12 lg:py-16 max-w-3xl mx-auto space-y-8">
      <div className="space-y-4">
        <Link
          href="/tulisan"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low border border-outline-variant text-primary text-xs font-medium hover:bg-surface-container transition-colors w-fit"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t(ui.sections.backToWriting)}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs text-tertiary">
          <span>{t(article.category)}</span>
          <span className="text-outline-variant" aria-hidden="true">
            ·
          </span>
          <span>{t(article.readTime)}</span>
          <span className="text-outline-variant" aria-hidden="true">
            ·
          </span>
          <span className="text-on-surface-variant">
            {t(article.publishedAt)}
          </span>
        </div>

        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-on-surface leading-[1.15]">
          {t(article.title)}
        </h1>

        <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
          {t(article.excerpt)}
        </p>
      </div>

      <div className="border-t border-outline-variant pt-8 space-y-10">
        {article.sections.map((section, idx) => (
          <section key={idx} className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-on-surface">
              {t(section.heading)}
            </h2>
            {section.paragraphs.map((para, pIdx) => (
              <p
                key={pIdx}
                className="text-base text-on-surface-variant leading-relaxed"
              >
                {t(para)}
              </p>
            ))}
            {section.codeSnippet && (
              <div className="rounded-xl bg-surface-container-low border border-outline-variant/60 overflow-hidden">
                <div className="px-4 py-2 border-b border-outline-variant/50 bg-surface-container font-mono-tech text-xs text-on-surface-variant uppercase">
                  {section.codeSnippet.language}
                </div>
                <pre className="p-4 overflow-x-auto font-mono-tech text-xs sm:text-sm text-on-surface leading-relaxed">
                  <code>{section.codeSnippet.code}</code>
                </pre>
              </div>
            )}
          </section>
        ))}
      </div>

      <div className="pt-8 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/tulisan"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low border border-outline-variant text-primary text-xs font-medium hover:bg-surface-container transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t(ui.sections.backToWriting)}</span>
        </Link>
        <Link
          href="/#kontak"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-medium hover:bg-on-primary-fixed-variant transition-colors"
        >
          {t(ui.heroCtaContact)}
        </Link>
      </div>
    </article>
  );
}
