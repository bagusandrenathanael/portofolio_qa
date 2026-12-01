"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import BookPage from "@/components/storybook/BookPage";
import MangaCharacterPanel from "@/components/storybook/MangaCharacterPanel";
import ProjectGallery from "@/components/projects/ProjectGallery";
import type { Experience, MediaAsset } from "@/types/portfolio";
import type { Chapter } from "@/types/storybook";

interface ExperiencePageProps {
  chapter: Chapter;
  experience: Experience;
  authorName: string;
  pageNumber: number;
  totalPages: number;
  onPreviewImage: (image: MediaAsset) => void;
}

const ExperiencePage = React.forwardRef<HTMLDivElement, ExperiencePageProps>(
  (
    {
      chapter,
      experience,
      authorName,
      pageNumber,
      totalPages,
      onPreviewImage,
    },
    ref,
  ) => {
    return (
      <BookPage
        ref={ref}
        chapterNumber={chapter.chapterNumber}
        sectionName={chapter.pageContent.sectionName}
        period={experience.periodLabel}
        authorName={authorName}
        pageNumber={pageNumber}
        totalPages={totalPages}
      >
        <div className="space-y-3.5">
          {/* Header Identity + Anime Experience Character Panel */}
          <div className="grid items-center gap-3.5 sm:grid-cols-12">
            <div className="flex items-start justify-between gap-2.5 sm:col-span-8">
              <div>
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                  {experience.company}
                </p>
                <h3 className="mt-1 font-serif text-xl font-medium leading-snug text-[#172033]">
                  {experience.position}
                </h3>
                <p className="mt-0.5 font-sans text-xs text-[#697386]">
                  {experience.periodLabel} · {experience.location}
                </p>
              </div>
              {experience.companyLogo && (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E5E7EB] bg-white p-1.5">
                  <img
                    src={experience.companyLogo}
                    alt={`Logo ${experience.company}`}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
            </div>

            <div className="sm:col-span-4">
              <MangaCharacterPanel
                src={experience.characterImage}
                alt={`Ilustrasi anime kerja tim di ${experience.company}`}
                size="sm"
              />
            </div>
          </div>

          {/* Narrative */}
          <p className="font-sans text-xs leading-[1.7] text-[#697386] sm:text-[13px]">
            {experience.description}
          </p>

          {/* Responsibilities */}
          <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-3.5">
            <h4 className="mb-2 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#173B70]">
              Tanggung Jawab Utama
            </h4>
            <ul className="space-y-1.5">
              {experience.responsibilities.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 font-sans text-xs leading-relaxed text-[#172033]"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools & Technology */}
          <div>
            <h4 className="mb-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#697386]">
              Tools & Teknologi
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {experience.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[#E5E7EB] bg-[#EAF1FC]/75 px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#173B70]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Optional Sanitized Visual Preview */}
          {experience.images.length > 0 && (
            <div className="pt-0.5">
              <ProjectGallery
                images={experience.images.slice(0, 1)}
                onPreview={onPreviewImage}
                compact
              />
            </div>
          )}

          {/* Learnings */}
          {experience.learnings.length > 0 && (
            <div className="rounded-xl border border-[#E5E7EB] bg-[#EAF1FC]/45 p-3">
              <div className="mb-1 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#173B70]">
                <Sparkles className="h-3 w-3 text-[#2563EB]" />
                <span>Pembelajaran Penting</span>
              </div>
              <p className="font-serif text-xs italic leading-relaxed text-[#172033]">
                {experience.learnings[0]}
              </p>
            </div>
          )}

          {chapter.pageContent.nextChapterHint && (
            <p className="inline-flex items-center gap-1.5 font-sans text-[11px] font-medium text-[#697386]">
              <span>{chapter.pageContent.nextChapterHint}</span>
              <ArrowRight className="h-3 w-3 text-[#2563EB]" />
            </p>
          )}
        </div>
      </BookPage>
    );
  },
);

ExperiencePage.displayName = "ExperiencePage";

export default ExperiencePage;
