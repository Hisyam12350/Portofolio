"use client";

import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";
import { articlesData } from "@/data/articles";

export function TestimonialAndWritingSection() {
  const { t } = useLanguage();
  const { testimonial, ui } = portfolioData;

  return (
    <section className="py-16 border-t border-outline-variant space-y-16">
      {/* Testimonial Banner */}
      <div className="p-8 sm:p-12 rounded-xl bg-secondary-container border border-outline-variant/60">
        <Quote className="w-8 h-8 text-tertiary mb-4" aria-hidden="true" />
        <blockquote className="font-heading font-medium not-italic text-xl sm:text-2xl lg:text-3xl text-on-surface leading-relaxed max-w-4xl">
          {t(testimonial.quote)}
        </blockquote>
        <div className="mt-6 flex items-center gap-3">
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center font-heading font-bold text-primary text-sm"
          >
            {testimonial.initials}
          </div>
          <div>
            <p className="text-sm font-semibold text-on-surface">
              {testimonial.author}
            </p>
            <p className="text-xs text-on-surface-variant">
              {testimonial.role}
            </p>
          </div>
        </div>
      </div>

      {/* 05 / Technical Writing */}
      <div id="tulisan" className="scroll-mt-24">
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
      </div>
    </section>
  );
}
