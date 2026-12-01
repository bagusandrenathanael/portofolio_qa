"use client";

import React from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import BookPage from "@/components/storybook/BookPage";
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
        <div className="space-y-4">
          {/* Header Identity */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                {experience.company}
              </p>
              <h3 className="mt-1 font-serif text-xl font-medium leading-snug text-[#252525] sm:text-2xl">
                {experience.position}
              </h3>
              <p className="mt-0.5 font-sans text-xs text-[#77736D]">
                {experience.periodLabel} · {experience.location}
              </p>
            </div>
            {experience.companyLogo && (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#DED8CC] bg-white p-1.5">
                <img
                  src={experience.companyLogo}
                  alt={`Logo ${experience.company}`}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
            )}
          </div>

          {/* Transparent Confirmation Notice if applicable (PGI end date / REDDOG unconfirmed) */}
          {experience.periodConfirmationNote && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-300/70 bg-amber-50/70 px-3.5 py-2.5 text-amber-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <p className="font-sans text-[11px] leading-relaxed">
                {experience.periodConfirmationNote}
              </p>
            </div>
          )}

          {/* Narrative */}
          <p className="font-sans text-xs leading-[1.75] text-[#77736D] sm:text-[13px]">
            {experience.description}
          </p>

          {/* Responsibilities */}
          <div className="rounded-xl border border-[#DED8CC] bg-[#F7F4ED]/80 p-3.5 sm:p-4">
            <h4 className="mb-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#252525]">
              Tanggung Jawab Utama
            </h4>
            <ul className="space-y-2">
              {experience.responsibilities.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 font-sans text-xs leading-relaxed text-[#252525]/90"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools & Technology */}
          <div>
            <h4 className="mb-2 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#77736D]">
              Tools & Teknologi
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {experience.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[#DED8CC] bg-[#F7F4ED] px-2.5 py-1 font-sans text-[11px] font-medium text-[#252525]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Optional Sanitized Visual Preview */}
          {experience.images.length > 0 && (
            <div className="pt-1">
              <ProjectGallery
                images={experience.images.slice(0, 1)}
                onPreview={onPreviewImage}
                compact
              />
            </div>
          )}

          {/* Learnings */}
          {experience.learnings.length > 0 && (
            <div className="rounded-xl border border-[#DED8CC] bg-[#E8E0D2]/55 p-3.5">
              <div className="mb-1.5 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                <Sparkles className="h-3 w-3" />
                <span>Pembelajaran Penting</span>
              </div>
              <p className="font-serif text-xs italic leading-relaxed text-[#252525] sm:text-[13px]">
                {experience.learnings[0]}
              </p>
            </div>
          )}

          {chapter.pageContent.nextChapterHint && (
            <p className="inline-flex items-center gap-1.5 pt-1 font-sans text-[11px] font-medium text-[#77736D]">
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
