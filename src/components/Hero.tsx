"use client";

import { useEffect } from "react";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { t } = useLanguage();
  const { profile, hero, ui } = portfolioData;

  useEffect(() => {
    document.title = `${profile.name} — ${profile.role}`;
  }, [profile.name, profile.role]);

  return (
    <section className="pt-14 pb-16 lg:pt-20 lg:pb-20">
      <div className="max-w-5xl">
        <p className="font-mono-tech text-xs uppercase tracking-widest text-tertiary mb-4">
          {t(hero.eyebrow)}
        </p>
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-on-surface leading-[1.15]">
          {t(hero.headline)}
        </h1>
        <p className="mt-5 text-base sm:text-lg text-on-surface-variant max-w-3xl leading-relaxed">
          {t(hero.subtitle)}
        </p>

        {/* 3 Full-Width Primary CTAs Above the Fold */}
        <div className="flex flex-wrap items-center gap-3 mt-7">
          <a
            href="#proyek"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-medium hover:bg-on-primary-fixed-variant transition-colors"
          >
            <span>{t(ui.heroCtaProjects)}</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={profile.cvUrl}
            download={profile.cvFilename}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-low border border-outline-variant text-primary text-sm font-medium hover:bg-surface-container transition-colors"
          >
            {t(ui.downloadCv)}
          </a>
          <a
            href="#kontak"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-transparent border border-outline-variant text-on-surface-variant text-sm font-medium hover:text-primary hover:border-primary transition-colors"
          >
            {t(ui.heroCtaContact)}
          </a>
        </div>
      </div>

      {/* 3-Column Metadata Strip */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 border-y border-outline-variant divide-y md:divide-y-0 md:divide-x divide-outline-variant">
        <div className="py-5 md:pr-6">
          <p className="font-mono-tech text-xs text-on-surface-variant mb-1.5">
            {t(ui.heroRoleLabel)}
          </p>
          <p className="text-base font-medium text-on-surface">
            {hero.focusSummary}
          </p>
        </div>

        <div className="py-5 md:px-6">
          <p className="font-mono-tech text-xs text-on-surface-variant mb-1.5">
            {t(ui.heroMetricsLabel)}
          </p>
          <p className="font-mono-tech text-sm sm:text-base font-medium text-primary">
            {t(hero.keyMetrics)}
          </p>
        </div>

        <div className="py-5 md:pl-6">
          <p className="font-mono-tech text-xs text-on-surface-variant mb-1.5">
            {t(ui.heroLinksLabel)}
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm font-mono-tech text-on-surface-variant">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary underline underline-offset-4 transition-colors"
            >
              GitHub
            </a>
            <span className="text-outline-variant" aria-hidden="true">
              ·
            </span>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary underline underline-offset-4 transition-colors"
            >
              LinkedIn
            </a>
            <span className="text-outline-variant" aria-hidden="true">
              ·
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-primary underline underline-offset-4 transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>

      {/* Editorial principles panel — no stock imagery */}
      <div className="mt-10 rounded-xl border border-outline-variant/60 bg-surface-container-low p-8 sm:p-10 soft-shadow">
        <p className="font-mono-tech text-xs text-tertiary mb-6">
          {t(ui.heroPrinciplesLabel)}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {hero.principles.map((principle, index) => (
            <div key={principle.title.id} className="space-y-2">
              <p className="font-mono-tech text-sm font-semibold text-tertiary">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="font-heading text-lg font-bold tracking-tight text-on-surface">
                {t(principle.title)}
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {t(principle.description)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
