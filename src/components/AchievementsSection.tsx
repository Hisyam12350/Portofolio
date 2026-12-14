"use client";

import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";

export function AchievementsSection() {
  const { t } = useLanguage();
  const { achievements, ui } = portfolioData;

  return (
    <section
      id="pencapaian"
      className="py-16 border-t border-outline-variant scroll-mt-24"
    >
      <div className="mb-10">
        <p className="font-mono-tech text-xs text-tertiary mb-2">
          {t(ui.sections.achievementsEyebrow)}
        </p>
        <h2 className="font-heading text-3xl lg:text-4xl font-bold tracking-tight text-on-surface">
          {t(ui.sections.achievementsTitle)}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {achievements.map((item) => (
          <div
            key={item.id}
            className="bg-surface-container-low border border-outline-variant/60 rounded-xl p-6"
          >
            <p className="font-mono-tech text-xs text-tertiary mb-3">
              {t(item.eyebrow)}
            </p>
            <h3 className="font-heading text-lg font-bold tracking-tight text-on-surface mb-2">
              {t(item.title)}
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {t(item.description)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
