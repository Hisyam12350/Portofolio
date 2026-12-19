"use client";

import { Check, GraduationCap, MapPin, MessageCircle, Target } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";

export function AboutSection() {
  const { t } = useLanguage();
  const { profile, about, ui } = portfolioData;

  const facts = [
    {
      icon: MapPin,
      label: t(ui.sections.aboutLocation),
      value: `${profile.location}, Indonesia`,
    },
    {
      icon: GraduationCap,
      label: t(ui.sections.aboutEducation),
      value: t(about.education),
    },
    {
      icon: Target,
      label: t(ui.sections.aboutFocus),
      value: t(about.focus),
    },
  ];

  return (
    <section
      id="tentang"
      className="py-16 border-t border-outline-variant scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-7 space-y-5">
          <p className="font-mono-tech text-xs text-tertiary mb-2">
            {t(ui.sections.aboutEyebrow)}
          </p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold tracking-tight text-on-surface">
            {t(ui.sections.aboutTitle)}
          </h2>
          <div className="space-y-4 text-base text-on-surface-variant leading-relaxed">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{t(paragraph)}</p>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl bg-surface-container-low border border-outline-variant/60 divide-y divide-outline-variant/60">
            {facts.map((fact) => (
              <div key={fact.label} className="flex gap-3 p-5">
                <fact.icon
                  className="w-4 h-4 mt-0.5 shrink-0 text-tertiary"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono-tech text-xs text-tertiary mb-1">
                    {fact.label}
                  </p>
                  <p className="text-sm text-on-surface">{fact.value}</p>
                </div>
              </div>
            ))}
          </div>

          {profile.available && (
            <div className="rounded-xl p-5 bg-secondary-container border border-outline-variant/60">
              <p className="font-mono-tech text-xs text-tertiary mb-2">
                {t(ui.sections.aboutAvailability)}
              </p>
              <p className="flex items-start gap-2 text-sm font-medium text-on-surface">
                <Check className="w-4 h-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                {t(ui.availabilityDetail)}
              </p>
            </div>
          )}

          <a
            href={profile.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-medium hover:bg-on-primary-fixed-variant transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{t(ui.sections.aboutContact)}</span>
            <span className="font-mono-tech text-xs opacity-90">
              {profile.whatsappDisplay}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
