"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import AnimePresenter from "@/components/storybook/AnimePresenter";
import BookPage from "@/components/storybook/BookPage";
import { useLanguage } from "@/components/storybook/LanguageContext";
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
    const { t } = useLanguage();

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
          {/* Company Identity Header */}
          <div className="flex items-start justify-between gap-3 border-b border-[#EEEEEE] pb-3">
            <div className="min-w-0">
              <span className="font-manga inline-block rounded-md bg-[#00FFFF] px-2.5 py-0.5 text-sm tracking-[0.08em] text-[#171717]">
                {chapter.chapterNumber} · EXPERIENCE!
              </span>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold leading-snug text-[#171717]">
                {experience.company}
              </h3>
              <p className="mt-0.5 font-sans text-xs font-semibold text-[#171717] sm:text-[13px]">
                {experience.position}
              </p>
              <p className="mt-0.5 font-sans text-xs text-[#737373]">
                {experience.periodLabel} · {experience.location}
              </p>
            </div>
            {experience.companyLogo && (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#EEEEEE] bg-white p-1.5">
                <img
                  src={experience.companyLogo}
                  alt={`Logo ${experience.company}`}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
            )}
          </div>

          {/* Anime Character Presenter Tour Guide */}
          <AnimePresenter
            pose={experience.presenterPose || "explaining"}
            speech={
              experience.presenterSpeech ||
              `Pada pengalaman di ${experience.company}, saya berkontribusi sebagai ${experience.position} untuk memastikan sistem berjalan stabil dan sesuai kebutuhan.`
            }
            customSrc={experience.characterImage}
            customAlt={`Ilustrasi karakter anime presenter di ${experience.company}`}
            compact
          />

          <p className="font-body text-[14px] leading-[1.75] text-[#525252] sm:text-[15px]">
            {experience.description}
          </p>

          {/* 3D Card: Responsibilities */}
          <div className="card-3d p-4">
            <h4 className="font-chapter mb-2.5 text-[11px] uppercase text-[#171717]">
              {t.experience.responsibilities}
            </h4>
            <ul className="space-y-2">
              {experience.responsibilities.map((item, idx) => (
                <li
                  key={idx}
                  className="font-body flex items-start gap-2 text-[13.5px] leading-relaxed text-[#171717] sm:text-[14px]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools & Technology */}
          <div>
            <h4 className="font-chapter mb-2 text-[11px] uppercase text-[#737373]">
              {t.experience.tools}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {experience.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[#EEEEEE] bg-white px-2.5 py-1 font-sans text-xs font-medium text-[#171717] shadow-[inset_0_-1px_0_#00FFFF]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {experience.images.length > 0 && (
            <div className="pt-0.5">
              <ProjectGallery
                images={experience.images.slice(0, 1)}
                onPreview={onPreviewImage}
                compact
              />
            </div>
          )}

          {experience.learnings.length > 0 && (
            <div className="card-3d border-l-4 border-l-[#00FFFF] p-3.5">
              <div className="font-chapter mb-1 flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                <Sparkles className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                <span>{t.experience.keyLearning}</span>
              </div>
              <p className="font-serif text-sm italic leading-relaxed text-[#171717]">
                {experience.learnings[0]}
              </p>
            </div>
          )}

          {chapter.pageContent.nextChapterHint && (
            <p className="font-comic inline-flex items-center gap-1.5 text-xs font-bold text-[#525252] sm:text-[13px]">
              <span>{chapter.pageContent.nextChapterHint}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
            </p>
          )}
        </div>
      </BookPage>
    );
  },
);

ExperiencePage.displayName = "ExperiencePage";

export default ExperiencePage;
