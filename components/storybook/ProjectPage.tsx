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
import MangaCharacterPanel from "@/components/storybook/MangaCharacterPanel";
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
        {!isVisualAndResultsPage ? (
          /* Page 1: Project Documentation + 06_project_documentation.png */
          <div className="space-y-3.5">
            <div className="grid items-center gap-3.5 sm:grid-cols-12">
              <div className="sm:col-span-8">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                  {project.category}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-medium leading-tight text-[#172033]">
                  {project.title}
                </h3>
                <p className="mt-0.5 font-sans text-xs text-[#697386]">
                  Konteks: {project.companyName}
                </p>
                <p className="mt-2 font-sans text-xs leading-[1.7] text-[#172033]">
                  {project.overview}
                </p>
              </div>
              <div className="sm:col-span-4">
                <MangaCharacterPanel
                  src={project.characterImage}
                  alt={`Ilustrasi dokumentasi proyek ${project.title}`}
                  speech="Dokumentasi Proyek"
                  size="sm"
                />
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-3.5">
              <h4 className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#173B70]">
                Permasalahan Bisnis & Tujuan Pengujian
              </h4>
              <p className="mt-1 font-sans text-xs leading-relaxed text-[#697386]">
                {project.businessProblem}
              </p>
              <ul className="mt-2 space-y-1.5 border-t border-[#E5E7EB] pt-2">
                {project.objectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 font-sans text-xs text-[#172033]"
                  >
                    <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-3">
                <h4 className="mb-1.5 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#173B70]">
                  <Layers className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>Ruang Lingkup & Modul</span>
                </h4>
                <ul className="space-y-1">
                  {project.scope.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-1.5 font-sans text-[11px] leading-relaxed text-[#697386]"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#2563EB]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-3">
                <h4 className="mb-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#173B70]">
                  Metodologi Pengujian
                </h4>
                <ul className="space-y-1">
                  {project.methodology.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-1.5 font-sans text-[11px] leading-relaxed text-[#697386]"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#173B70]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h4 className="mb-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#697386]">
                Tools & Teknologi
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-[#E5E7EB] bg-[#EAF1FC]/75 px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#173B70]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Page 2: QA Testing, Bug Analysis, Visuals & Results + 05_qa_testing.png */
          <div className="space-y-3.5">
            <div className="grid items-center gap-3 sm:grid-cols-12">
              <div className="sm:col-span-8">
                <h3 className="font-serif text-xl font-medium text-[#172033]">
                  {project.title} — QA Testing & Hasil
                </h3>
                <p className="mt-1 font-sans text-xs leading-relaxed text-[#697386]">
                  Skenario pengujian positif dan negatif, analisis bug, bukti visual disanitasi, serta hasil verifikasi.
                </p>
                {(project.demoUrl || project.repoUrl) && (
                  <div
                    className="mt-2 flex items-center gap-3"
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

              <div className="sm:col-span-4">
                <MangaCharacterPanel
                  src={project.qaCharacterImage}
                  alt={`Ilustrasi QA testing dan analisis bug pada ${project.title}`}
                  speech="QA & Bug Analysis"
                  size="sm"
                />
              </div>
            </div>

            {project.images.length > 0 && (
              <ProjectGallery
                images={project.images}
                onPreview={onPreviewImage}
                compact
              />
            )}

            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-3">
                <p className="mb-1 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Positive Test Scenario</span>
                </p>
                <ul className="space-y-1">
                  {project.positiveScenarios.map((sc, idx) => (
                    <li
                      key={idx}
                      className="font-sans text-[11px] leading-relaxed text-[#172033]"
                    >
                      • {sc}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-3">
                <p className="mb-1 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-700">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>Negative Test Scenario</span>
                </p>
                <ul className="space-y-1">
                  {project.negativeScenarios.map((sc, idx) => (
                    <li
                      key={idx}
                      className="font-sans text-[11px] leading-relaxed text-[#172033]"
                    >
                      • {sc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-1.5 rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-3">
              <div>
                <h4 className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#173B70]">
                  Hasil Pengujian & Perbaikan
                </h4>
                <p className="mt-1 font-sans text-[11px] leading-relaxed text-[#697386]">
                  {project.results}
                </p>
              </div>
              {project.defectsFound && (
                <p className="border-t border-[#E5E7EB] pt-1.5 font-sans text-[11px] leading-relaxed text-[#697386]">
                  <strong className="font-medium text-[#172033]">Catatan Defect:</strong>{" "}
                  {project.defectsFound}
                </p>
              )}
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-[#EAF1FC]/50 p-3">
              <p className="mb-1 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.15em] text-[#173B70]">
                <Sparkles className="h-3 w-3 text-[#2563EB]" />
                <span>Pembelajaran yang Diperoleh</span>
              </p>
              <p className="font-serif text-xs italic leading-relaxed text-[#172033]">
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
