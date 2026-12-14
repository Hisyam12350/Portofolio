"use client";

import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";

export function ExperienceSection() {
  const { t } = useLanguage();
  const { experiences, ui } = portfolioData;

  return (
    <section
      id="pengalaman"
      className="py-16 border-t border-outline-variant scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-4 lg:sticky lg:top-24 self-start">
          <p className="font-mono-tech text-xs text-tertiary mb-2">
            {t(ui.sections.experienceEyebrow)}
          </p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold tracking-tight text-on-surface mb-4">
            {t(ui.sections.experienceTitle)}
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed">
            {t(ui.sections.experienceDesc)}
          </p>
        </div>

        <div className="lg:col-span-8 space-y-6">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="p-6 sm:p-8 rounded-xl bg-surface-container-low border border-outline-variant/60"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <h3 className="font-heading text-xl font-bold tracking-tight text-on-surface">
                  {t(exp.title)}
                </h3>
                <span
                  className={`font-mono-tech text-xs px-3 py-1 rounded-full w-fit ${
                    exp.highlight
                      ? "bg-secondary-container text-on-tertiary-container"
                      : "bg-surface-container text-on-surface-variant"
                  }`}
                >
                  {t(exp.period)}
                </span>
              </div>
              <p className="text-sm font-medium text-primary mb-4">
                {exp.organization}
              </p>
              <ul className="space-y-2.5 text-sm text-on-surface-variant list-disc list-inside">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx}>{t(bullet)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
