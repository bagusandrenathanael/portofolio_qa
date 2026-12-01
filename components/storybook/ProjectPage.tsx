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
          <div className="space-y-4">
            <div className="grid min-w-0 items-center gap-4 sm:grid-cols-12">
              <div className="min-w-0 sm:col-span-8">
                <p className="font-chapter inline-flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                  <span className="h-2 w-2 rounded-xs bg-[#00FFFF] ring-1 ring-[#171717]/15" />
                  {project.category}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold leading-tight text-[#171717] sm:text-[26px]">
                  {project.title}
                </h3>
                <p className="mt-0.5 font-sans text-xs font-medium text-[#737373]">
                  Konteks: {project.companyName}
                </p>
                <p className="font-body mt-2 text-[14px] leading-[1.75] text-[#525252] sm:text-[15px]">
                  {project.overview}
                </p>
              </div>
              <div className="min-w-0 sm:col-span-4">
                <MangaCharacterPanel
                  src={project.characterImage}
                  alt={`Ilustrasi dokumentasi proyek ${project.title}`}
                  speech="Dokumentasi Proyek!"
                  size="sm"
                />
              </div>
            </div>

            <div className="card-3d p-4">
              <h4 className="font-chapter text-[11px] uppercase text-[#171717]">
                Permasalahan Bisnis & Tujuan Pengujian
              </h4>
              <p className="font-body mt-1.5 text-[13.5px] leading-relaxed text-[#525252]">
                {project.businessProblem}
              </p>
              <ul className="mt-2.5 space-y-1.5 border-t border-[#EEEEEE] pt-2.5">
                {project.objectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className="font-body flex items-start gap-2 text-[13.5px] text-[#171717]"
                  >
                    <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="card-3d p-3.5">
                <h4 className="font-chapter mb-2 flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                  <Layers className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                  <span>Ruang Lingkup & Modul</span>
                </h4>
                <ul className="space-y-1.5">
                  {project.scope.map((item, idx) => (
                    <li
                      key={idx}
                      className="font-body flex items-start gap-1.5 text-[13px] leading-relaxed text-[#525252]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00FFFF] ring-1 ring-[#171717]/20" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-3d p-3.5">
                <h4 className="font-chapter mb-2 text-[11px] uppercase text-[#171717]">
                  Metodologi Pengujian
                </h4>
                <ul className="space-y-1.5">
                  {project.methodology.map((item, idx) => (
                    <li
                      key={idx}
                      className="font-body flex items-start gap-1.5 text-[13px] leading-relaxed text-[#525252]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00FFFF] ring-1 ring-[#171717]/20" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h4 className="font-chapter mb-2 text-[11px] uppercase text-[#737373]">
                Tools & Teknologi
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-[#EEEEEE] bg-white px-2.5 py-1 font-sans text-xs font-medium text-[#171717] shadow-[inset_0_-1px_0_#00FFFF]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Page 2: QA Testing, Bug Analysis, Visuals & Results + 05_qa_testing.png */
          <div className="space-y-4">
            <div className="grid min-w-0 items-center gap-4 sm:grid-cols-12">
              <div className="min-w-0 sm:col-span-8">
                <span className="font-manga inline-block rounded-md bg-[#00FFFF] px-2 py-0.5 text-xs tracking-[0.08em] text-[#171717]">
                  THE BUG HUNTER!
                </span>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#171717] sm:text-2xl">
                  {project.title} — QA Testing & Hasil
                </h3>
                <p className="font-body mt-1 text-[13.5px] leading-relaxed text-[#525252] sm:text-[14px]">
                  Skenario pengujian positif dan negatif, analisis bug, bukti visual disanitasi, serta hasil verifikasi.
                </p>
                {(project.demoUrl || project.repoUrl) && (
                  <div
                    data-no-flip="true"
                    className="mt-2.5 flex items-center gap-2.5"
                    onMouseDown={(e) => e.stopPropagation()}
                    onPointerDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                  >
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-3d-primary rounded-full px-3.5 py-1 font-sans text-xs font-bold"
                      >
                        <span>Demo</span>
                        <ExternalLink className="h-3 w-3 text-[#171717]" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-3d-secondary rounded-full px-3.5 py-1 font-sans text-xs font-semibold"
                      >
                        <GitBranch className="h-3 w-3 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                        <span>Repositori</span>
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="min-w-0 sm:col-span-4">
                <MangaCharacterPanel
                  src={project.qaCharacterImage}
                  alt={`Ilustrasi QA testing dan analisis bug pada ${project.title}`}
                  speech="QA & Bug Analysis!"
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

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="card-3d p-3.5">
                <p className="font-chapter mb-1.5 flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                  <span>Positive Test Scenario</span>
                </p>
                <ul className="space-y-1.5">
                  {project.positiveScenarios.map((sc, idx) => (
                    <li
                      key={idx}
                      className="font-body text-[13px] leading-relaxed text-[#171717]"
                    >
                      • {sc}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-3d p-3.5">
                <p className="font-chapter mb-1.5 flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                  <ShieldAlert className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                  <span>Negative Test Scenario</span>
                </p>
                <ul className="space-y-1.5">
                  {project.negativeScenarios.map((sc, idx) => (
                    <li
                      key={idx}
                      className="font-body text-[13px] leading-relaxed text-[#171717]"
                    >
                      • {sc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card-3d space-y-2 p-4">
              <div>
                <h4 className="font-chapter text-[11px] uppercase text-[#171717]">
                  Hasil Pengujian & Perbaikan
                </h4>
                <p className="font-body mt-1 text-[13.5px] leading-relaxed text-[#525252]">
                  {project.results}
                </p>
              </div>
              {project.defectsFound && (
                <p className="font-body border-t border-[#EEEEEE] pt-2 text-[13.5px] leading-relaxed text-[#525252]">
                  <strong className="font-semibold text-[#171717]">Catatan Defect:</strong>{" "}
                  {project.defectsFound}
                </p>
              )}
            </div>

            <div className="card-3d border-l-4 border-l-[#00FFFF] p-3.5">
              <p className="font-chapter mb-1 flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                <Sparkles className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                <span>Pembelajaran yang Diperoleh</span>
              </p>
              <p className="font-serif text-sm italic leading-relaxed text-[#171717]">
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
