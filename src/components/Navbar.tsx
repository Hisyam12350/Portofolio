"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";

interface NavbarProps {
  /** When on subpages like /tulisan, anchor links point back to /#section */
  isSubpage?: boolean;
}

export function Navbar({ isSubpage = false }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const prefix = isSubpage ? "/" : "";
  const navItems = [
    { href: `${prefix}#tentang`, label: portfolioData.ui.nav.about },
    { href: `${prefix}#proyek`, label: portfolioData.ui.nav.projects },
    { href: `${prefix}#keahlian`, label: portfolioData.ui.nav.skills },
    { href: `${prefix}#pengalaman`, label: portfolioData.ui.nav.experience },
    { href: `${prefix}#tulisan`, label: portfolioData.ui.nav.writing },
    { href: `${prefix}#kontak`, label: portfolioData.ui.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-surface/95 backdrop-blur-sm border-b border-outline-variant/60">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-primary focus:text-on-primary focus:text-sm focus:font-medium focus:shadow-md"
      >
        {t(portfolioData.ui.skipToContent)}
      </a>
      <nav
        aria-label={t(portfolioData.ui.primaryNavAria)}
        className="flex justify-between items-center w-full max-w-7xl mx-auto px-6 lg:px-12 py-4"
      >
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="font-heading text-xl font-bold tracking-tight text-on-surface hover:text-primary transition-colors"
        >
          {portfolioData.profile.name}
        </Link>

        {/* Desktop Links (lg+) */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-on-surface-variant hover:text-primary font-medium transition-colors duration-200"
            >
              {t(item.label)}
            </Link>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Bilingual ID | EN Toggle */}
          <div
            role="group"
            aria-label={lang === "en" ? "Select language" : "Pilih bahasa"}
            className="inline-flex items-center p-0.5 rounded-full bg-surface-container-low border border-outline-variant/60 font-mono-tech text-xs"
          >
            <button
              type="button"
              aria-pressed={lang === "id"}
              onClick={() => setLang("id")}
              className={`px-2.5 py-1 rounded-full font-medium transition-colors cursor-pointer ${
                lang === "id"
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              aria-pressed={lang === "en"}
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 rounded-full font-medium transition-colors cursor-pointer ${
                lang === "en"
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              EN
            </button>
          </div>

          {/* Availability Pill (xl+) */}
          {portfolioData.profile.available && (
            <div className="hidden xl:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/50 text-xs font-mono-tech text-on-surface-variant">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>{t(portfolioData.ui.statusAvailable)}</span>
            </div>
          )}

          {/* Download CV CTA */}
          <a
            href={portfolioData.profile.cvUrl}
            download={portfolioData.profile.cvFilename}
            aria-label={t(portfolioData.ui.downloadCv)}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-primary text-on-primary text-sm font-medium hover:bg-on-primary-fixed-variant transition-all duration-200 active:scale-95"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">
              {t(portfolioData.ui.downloadCv)}
            </span>
          </a>

          {/* Mobile Menu Button (< lg) */}
          <button
            type="button"
            aria-controls={mobileOpen ? "mobileMenu" : undefined}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? t(portfolioData.ui.closeMenu)
                : t(portfolioData.ui.openMenu)
            }
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-xl bg-surface-container-low border border-outline-variant/60 text-on-surface hover:text-primary transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobileMenu"
          className="lg:hidden border-t border-outline-variant/60 bg-surface px-6 py-4 space-y-3"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium text-on-surface-variant hover:text-primary py-1"
            >
              {t(item.label)}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
