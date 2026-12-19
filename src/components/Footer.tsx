"use client";

import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { t } = useLanguage();
  const { profile, ui } = portfolioData;

  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/40 mt-8">
      <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-6 lg:px-12 py-8 gap-4">
        <p className="font-sans-body text-sm text-on-surface-variant">
          {t(ui.sections.footerCopyright)}
        </p>
        <div className="flex flex-wrap items-center gap-6 text-sm font-sans-body">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-on-surface-variant hover:text-primary transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="text-on-surface-variant hover:text-primary transition-colors duration-200"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-on-surface-variant hover:text-primary transition-colors duration-200"
          >
            Email
          </a>
          <button
            type="button"
            onClick={() => {
              // Hormati preferensi reduced-motion: matikan animasi scroll.
              const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
              ).matches;
              window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "auto" : "smooth",
              });
            }}
            className="font-mono-tech text-xs text-primary hover:underline underline-offset-4 cursor-pointer"
          >
            {t(ui.sections.footerTop)}
          </button>
        </div>
      </div>
    </footer>
  );
}
