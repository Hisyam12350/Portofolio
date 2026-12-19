"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";

interface ErrorClientProps {
  /** Pesan error dari Next.js (aman ditampilkan; detail internal tidak dibocorkan). */
  message?: string;
  onRetry: () => void;
}

export function ErrorClient({ message, onRetry }: ErrorClientProps) {
  const { lang, t } = useLanguage();
  const { profile, ui } = portfolioData;

  useEffect(() => {
    document.title = `${ui.errorPageTitle[lang]} — ${profile.name}`;
  }, [lang, profile.name, ui.errorPageTitle]);

  return (
    <section className="py-20 lg:py-28 max-w-2xl mx-auto text-center space-y-6">
      <p className="font-mono-tech text-xs uppercase tracking-widest text-error">
        {t(ui.errorEyebrow)}
      </p>
      <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-on-surface leading-[1.15]">
        {t(ui.errorTitle)}
      </h1>
      <p className="text-base text-on-surface-variant leading-relaxed">
        {t(ui.errorDesc)}
      </p>

      {message && (
        <p className="font-mono-tech text-xs text-on-surface-variant bg-surface-container-low border border-outline-variant/60 rounded-xl px-4 py-3 break-words">
          {message}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-medium hover:bg-on-primary-fixed-variant transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{t(ui.errorRetry)}</span>
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-low border border-outline-variant text-primary text-sm font-medium hover:bg-surface-container transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t(ui.errorBackHome)}</span>
        </Link>
      </div>
    </section>
  );
}