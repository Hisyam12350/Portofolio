"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";

export function NotFoundClient() {
  const { lang, t } = useLanguage();
  const { profile, ui } = portfolioData;

  useEffect(() => {
    document.title = `${ui.notFoundPageTitle[lang]} — ${profile.name}`;
  }, [lang, profile.name, ui.notFoundPageTitle]);

  return (
    <section className="py-20 lg:py-28 max-w-2xl mx-auto text-center space-y-6">
      <p className="font-mono-tech text-xs uppercase tracking-widest text-tertiary">
        {t(ui.notFoundEyebrow)}
      </p>
      <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-on-surface leading-[1.15]">
        {t(ui.notFoundTitle)}
      </h1>
      <p className="text-base text-on-surface-variant leading-relaxed">
        {t(ui.notFoundDesc)}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-medium hover:bg-on-primary-fixed-variant transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t(ui.notFoundBackHome)}</span>
        </Link>
        <Link
          href="/tulisan"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-low border border-outline-variant text-primary text-sm font-medium hover:bg-surface-container transition-colors"
        >
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          <span>{t(ui.notFoundViewArticles)}</span>
        </Link>
      </div>
    </section>
  );
}
