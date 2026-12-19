"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Gauge, TrendingUp, Zap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";
import type { LocalizedText, ProjectItem } from "@/types/portfolio";

function ImpactIcon({ icon }: { icon: ProjectItem["impactIcon"] }) {
  switch (icon) {
    case "trending-up":
      return <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case "zap":
      return <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case "gauge":
      return <Gauge className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
}

function ProjectVisual({
  images,
}: {
  images: { src: string; alt: LocalizedText }[];
}) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex] ?? images[0];

  return (
    <div>
      <div className="overflow-hidden rounded-xl bg-surface-container-low border border-outline-variant/60 soft-shadow">
        <div className="relative w-full aspect-[16/10]">
          <Image
            key={active.src}
            src={active.src}
            alt={t(active.alt)}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={activeIndex === 0 ? "object-cover" : "object-contain p-3"}
          />
        </div>
      </div>

      {images.length > 1 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-pressed={index === activeIndex}
              aria-label={t(image.alt)}
              className={`relative w-20 h-14 rounded-lg overflow-hidden border cursor-pointer transition-colors ${
                index === activeIndex
                  ? "border-primary ring-2 ring-primary/25"
                  : "border-outline-variant hover:border-primary"
              }`}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const { t } = useLanguage();
  const { projects, ui } = portfolioData;

  return (
    <section
      id="proyek"
      className="py-16 border-t border-outline-variant scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <p className="font-mono-tech text-xs text-tertiary mb-2">
            {t(ui.sections.projectsEyebrow)}
          </p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold tracking-tight text-on-surface">
            {t(ui.sections.projectsTitle)}
          </h2>
        </div>
        <p className="text-sm text-on-surface-variant max-w-md">
          {t(ui.sections.projectsDesc)}
        </p>
      </div>

      {/* Zig-Zag Editorial Project Spreads */}
      {projects.map((project, index) => {
        const isReversed = index % 2 === 1;
        return (
          <article
            key={project.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-12 border-t border-outline-variant"
          >
            {/* Visual Preview */}
            <div
              className={`lg:col-span-6 ${
                isReversed ? "order-1 lg:order-2" : ""
              }`}
            >
              <ProjectVisual
                images={[
                  { src: project.image, alt: project.imageAlt },
                  ...(project.additionalImages ?? []),
                ]}
              />
            </div>

            {/* Case Study Details */}
            <div
              className={`lg:col-span-6 space-y-5 ${
                isReversed ? "order-2 lg:order-1" : ""
              }`}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-tech text-sm font-semibold text-tertiary">
                  {project.number}
                </span>
                <span className="h-px w-8 bg-outline-variant" aria-hidden="true" />
                <span className="font-mono-tech text-xs text-on-surface-variant">
                  {t(project.category)}
                </span>
                <span className="font-mono-tech text-xs px-2.5 py-0.5 rounded-full bg-surface-container border border-outline-variant/60 text-on-surface">
                  {t(project.role)}
                </span>
              </div>

              <h3 className="font-heading text-2xl lg:text-3xl font-bold tracking-tight text-on-surface">
                {t(project.title)}
              </h3>

              <div className="space-y-3 text-sm sm:text-base text-on-surface-variant">
                <div>
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-tertiary block mb-0.5">
                    {t(ui.sections.problemGoalLabel)}
                  </span>
                  <p>{t(project.problemAndGoal)}</p>
                </div>
                <div>
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-primary block mb-0.5">
                    {t(ui.sections.challengeSolutionLabel)}
                  </span>
                  <p>{t(project.challengeAndSolution)}</p>
                </div>
              </div>

              {/* Measurable Impact Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-container text-on-tertiary-container text-xs font-mono-tech font-medium border border-tertiary-container/40">
                <ImpactIcon icon={project.impactIcon} />
                <span>{t(project.impact)}</span>
              </div>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-2 pt-1">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech text-xs px-3 py-1 rounded-lg bg-surface-container text-on-surface-variant"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons & Demo Note */}
              <div className="pt-2 space-y-2.5">
                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-on-primary text-sm font-medium hover:bg-on-primary-fixed-variant transition-colors"
                    >
                      <span>{t(ui.sections.liveDemo)}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.repoLinks && project.repoLinks.length > 0 ? (
                    project.repoLinks.map((repo, repoIdx) => {
                      const isPrimary = !project.liveUrl && repoIdx === 0;
                      return (
                        <a
                          key={repo.url}
                          href={repo.url}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                            isPrimary
                              ? "bg-primary text-on-primary hover:bg-on-primary-fixed-variant"
                              : "bg-surface-container-low border border-outline-variant text-primary hover:bg-surface-container"
                          }`}
                        >
                          <span>{t(repo.label)}</span>
                          <ArrowUpRight
                            className="w-4 h-4"
                            aria-hidden="true"
                          />
                        </a>
                      );
                    })
                  ) : project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                        !project.liveUrl
                          ? "bg-primary text-on-primary hover:bg-on-primary-fixed-variant"
                          : "bg-surface-container-low border border-outline-variant text-primary hover:bg-surface-container"
                      }`}
                    >
                      <span>{t(ui.sections.githubRepo)}</span>
                      {!project.liveUrl && (
                        <ArrowUpRight
                          className="w-4 h-4"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  ) : null}
                </div>
                <p className="font-mono-tech text-xs text-on-surface-variant">
                  {t(project.demoNote)}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
