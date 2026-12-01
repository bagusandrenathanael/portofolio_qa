"use client";

import React from "react";
import {
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Layers,
  ShieldAlert,
  Sparkles,
  Target,
} from "lucide-react";
import BookPage from "@/components/storybook/BookPage";
import ProjectGallery from "@/components/projects/ProjectGallery";
import type { MediaAsset, Project } from "@/types/portfolio";
import type { Chapter } from "@/types/storybook";

interface ProjectPageProps {
  chapter: Chapter;
  project: Project;
  authorName: string;
  pageNumber: number;
  totalPages: number;
  onPreviewImage: (image: MediaAsset) => void;
}

const ProjectPage = React.forwardRef<HTMLDivElement, ProjectPageProps>(
  (
    { chapter, project, authorName, pageNumber, totalPages, onPreviewImage },
    ref,
  ) => {
    const isVisualAndResultsPage = chapter.type === "project-visual";

    return (
      <BookPage
        ref={ref}
        chapterNumber={chapter.chapterNumber}
        sectionName={chapter.pageContent.sectionName}
        period={project.companyName}
        authorName={authorName}
        pageNumber={pageNumber}
        totalPages={totalPages}
      >
        {/* TEMPLATE C: HALAMAN DOKUMENTASI PROYEK (GAMBARAN, RUANG LINGKUP, METODOLOGI) */}
        {!isVisualAndResultsPage ? (
          <div className="space-y-4">
            <div>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                {project.category}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium leading-tight text-[#252525]">
                {project.title}
              </h3>
              <p className="mt-0.5 font-sans text-xs text-[#77736D]">
                Konteks: {project.companyName}
              </p>
            </div>

            <div className="space-y-2.5">
              <div>
                <h4 className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#77736D]">
                  Gambaran Umum Proyek
                </h4>
                <p className="mt-1 font-sans text-xs leading-[1.75] text-[#252525]/90 sm:text-[13px]">
                  {project.overview}
                </p>
              </div>

              <div className="rounded-xl border border-[#DED8CC] bg-[#F7F4ED]/85 p-3.5">
                <h4 className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                  Permasalahan Bisnis & Tujuan Pengujian
                </h4>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#77736D]">
                  {project.businessProblem}
                </p>
                <ul className="mt-2.5 space-y-1.5 border-t border-[#DED8CC] pt-2.5">
                  {project.objectives.map((obj, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 font-sans text-xs text-[#252525]"
                    >
                      <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#DED8CC] bg-[#F7F4ED]/70 p-3.5">
                <h4 className="mb-2 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#252525]">
                  <Layers className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>Ruang Lingkup & Modul</span>
                </h4>
                <ul className="space-y-1.5">
                  {project.scope.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-1.5 font-sans text-[11px] leading-relaxed text-[#77736D]"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#2563EB]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#DED8CC] bg-[#F7F4ED]/70 p-3.5">
                <h4 className="mb-2 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#252525]">
                  Metodologi Pengujian
                </h4>
                <ul className="space-y-1.5">
                  {project.methodology.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-1.5 font-sans text-[11px] leading-relaxed text-[#77736D]"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#77736D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h4 className="mb-2 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#77736D]">
                Tools & Teknologi
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-[#DED8CC] bg-[#F7F4ED] px-2.5 py-1 font-sans text-[11px] font-medium text-[#252525]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* TEMPLATE D: HALAMAN VISUAL, SKENARIO POSITIF/NEGATIF, HASIL & PEMBELAJARAN */
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-xl font-medium text-[#252525]">
                {project.title} — Bukti & Skenario
              </h3>
              {(project.demoUrl || project.repoUrl) && (
                <div
                  className="flex items-center gap-3"
                  onMouseDown={(e) => e.stopPropagation()}
                  onPointerDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-sans text-[11px] font-medium text-[#2563EB] hover:underline"
                    >
                      <span>Demo</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-sans text-[11px] font-medium text-[#2563EB] hover:underline"
                    >
                      <GitBranch className="h-3 w-3" />
                      <span>Repositori</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Sanitized Project Visual with Lightbox */}
            {project.images.length > 0 && (
              <ProjectGallery
                images={project.images}
                onPreview={onPreviewImage}
                compact
              />
            )}

            {/* Positive & Negative Test Scenarios */}
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-[#DED8CC] bg-[#F7F4ED]/85 p-3">
                <p className="mb-1.5 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Positive Test Scenario</span>
                </p>
                <ul className="space-y-1.5">
                  {project.positiveScenarios.map((sc, idx) => (
                    <li
                      key={idx}
                      className="font-sans text-[11px] leading-relaxed text-[#252525]/85"
                    >
                      • {sc}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#DED8CC] bg-[#F7F4ED]/85 p-3">
                <p className="mb-1.5 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-800">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>Negative Test Scenario</span>
                </p>
                <ul className="space-y-1.5">
                  {project.negativeScenarios.map((sc, idx) => (
                    <li
                      key={idx}
                      className="font-sans text-[11px] leading-relaxed text-[#252525]/85"
                    >
                      • {sc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Results, Defect Governance & Improvements */}
            <div className="rounded-xl border border-[#DED8CC] bg-[#F7F4ED]/80 p-3.5 space-y-2">
              <div>
                <h4 className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#252525]">
                  Hasil Pengujian & Perbaikan
                </h4>
                <p className="mt-1 font-sans text-[11px] leading-relaxed text-[#77736D]">
                  {project.results}
                </p>
              </div>
              {project.defectsFound && (
                <p className="border-t border-[#DED8CC] pt-2 font-sans text-[11px] leading-relaxed text-[#77736D]">
                  <strong className="font-medium text-[#252525]">Catatan Defect:</strong>{" "}
                  {project.defectsFound}
                </p>
              )}
            </div>

            {/* Learnings */}
            <div className="rounded-xl border border-[#DED8CC] bg-[#E8E0D2]/60 p-3">
              <p className="mb-1 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.15em] text-[#2563EB]">
                <Sparkles className="h-3 w-3" />
                <span>Pembelajaran yang Diperoleh</span>
              </p>
              <p className="font-serif text-xs italic leading-relaxed text-[#252525]">
                {project.learnings}
              </p>
            </div>
          </div>
        )}
      </BookPage>
    );
  },
);

ProjectPage.displayName = "ProjectPage";

export default ProjectPage;
