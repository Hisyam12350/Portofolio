"use client";

import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";

export function TechStackSection() {
  const { t } = useLanguage();
  const { techStack, ui } = portfolioData;

  return (
    <section
      id="keahlian"
      className="py-16 border-t border-outline-variant scroll-mt-24"
    >
      <div className="mb-10">
        <p className="font-mono-tech text-xs text-tertiary mb-2">
          {t(ui.sections.skillsEyebrow)}
        </p>
        <h2 className="font-heading text-3xl lg:text-4xl font-bold tracking-tight text-on-surface">
          {t(ui.sections.skillsTitle)}
        </h2>
      </div>

      <div className="border-t border-outline-variant divide-y divide-outline-variant">
        {techStack.map((row) => (
          <div
            key={row.category.id}
            className="grid grid-cols-1 md:grid-cols-12 py-6 gap-4 items-center"
          >
            <div className="md:col-span-3 font-mono-tech text-sm font-medium text-on-surface-variant">
              {t(row.category)}
            </div>
            <div className="md:col-span-9 flex flex-wrap gap-2.5">
              {row.items.map((item) => {
                const label = t(item);
                return (
                  <span
                    key={label}
                    className="font-mono-tech text-xs sm:text-sm px-4 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/60 font-medium text-on-surface"
                  >
                    {label}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
