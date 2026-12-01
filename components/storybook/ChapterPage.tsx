"use client";

import React from "react";
import { ArrowRight, Compass, GraduationCap, Mail } from "lucide-react";
import BookPage from "@/components/storybook/BookPage";
import MangaCharacterPanel from "@/components/storybook/MangaCharacterPanel";
import { STORYBOOK_CHARACTERS } from "@/lib/storybook-utils";
import type { Education, Experience } from "@/types/portfolio";
import type { Chapter } from "@/types/storybook";

interface ChapterPageProps {
  chapter: Chapter;
  authorName: string;
  pageNumber: number;
  totalPages: number;
  experience?: Experience;
  education?: Education;
  onGoToContact?: () => void;
}

function getChapterCharacter(chapter: Chapter, experience?: Experience, education?: Education) {
  if (chapter.type === "epilogue") {
    return {
      src: STORYBOOK_CHARACTERS.nextChapter,
      alt: "Ilustrasi karakter anime menatap cakrawala masa depan karier",
      speech: "Bab Berikutnya",
    };
  }
  if (chapter.id === "bab-06-opener") {
    return {
      src: STORYBOOK_CHARACTERS.projectDocumentation,
      alt: "Ilustrasi anime menyusun dokumentasi proyek dan skenario pengujian",
      speech: "Arsip Dokumentasi",
    };
  }
  if (experience?.characterImage) {
    return {
      src: experience.characterImage,
      alt: `Ilustrasi pengalaman profesional di ${experience.company}`,
      speech: experience.id === "ideaco" || experience.id === "nexsoft" ? "QA & Analisis" : "Kolaborasi Tim",
    };
  }
  return {
    src: education?.characterImage || STORYBOOK_CHARACTERS.aboutEducation,
    alt: "Ilustrasi pendidikan sarjana Sistem Informasi",
    speech: "Awal Perjalanan",
  };
}

const ChapterPage = React.forwardRef<HTMLDivElement, ChapterPageProps>(
  (
    {
      chapter,
      authorName,
      pageNumber,
      totalPages,
      experience,
      education,
      onGoToContact,
    },
    ref,
  ) => {
    const { pageContent, type } = chapter;
    const visual = getChapterCharacter(chapter, experience, education);

    return (
      <BookPage
        ref={ref}
        chapterNumber={chapter.chapterNumber}
        sectionName={pageContent.sectionName}
        period={chapter.period}
        authorName={authorName}
        pageNumber={pageNumber}
        totalPages={totalPages}
      >
        {/* TEMPLATE A: HALAMAN PEMBUKA BAB */}
        {type === "chapter-opener" && (
          <div className="flex h-full flex-col justify-between gap-4 py-1">
            <div className="space-y-4">
              <div className="grid items-center gap-4 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                    {pageContent.eyebrow || chapter.chapterNumber}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium leading-[1.15] text-[#172033] sm:text-3xl">
                    {chapter.title}
                  </h3>
                  <p className="mt-1.5 font-sans text-xs font-medium text-[#697386]">
                    {chapter.subtitle}
                  </p>
                </div>

                <div className="sm:col-span-5">
                  <MangaCharacterPanel
                    src={visual.src}
                    alt={visual.alt}
                    speech={visual.speech}
                    size="sm"
                  />
                </div>
              </div>

              {/* Company or University Identity Strip */}
              {experience && (
                <div className="flex items-center gap-3.5 rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-3.5">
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
                  <div className="min-w-0">
                    <p className="truncate font-serif text-sm font-medium text-[#172033]">
                      {experience.company}
                    </p>
                    <p className="font-sans text-xs text-[#697386]">
                      {experience.position} · {experience.periodLabel}
                    </p>
                  </div>
                </div>
              )}

              {!experience && pageContent.calloutTitle && (
                <div className="flex items-center gap-3.5 rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E5E7EB] bg-white p-1.5">
                    {education?.logo ? (
                      <img
                        src={education.logo}
                        alt={`Logo ${education.institution}`}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <GraduationCap className="h-5 w-5 text-[#173B70]" />
                    )}
                  </div>
                  <div>
                    <p className="font-serif text-sm font-medium text-[#172033]">
                      {pageContent.calloutTitle}
                    </p>
                    {pageContent.calloutBody && (
                      <p className="font-sans text-xs text-[#697386]">
                        {pageContent.calloutBody}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {pageContent.quote && (
                <blockquote className="border-l-2 border-[#173B70] bg-[#EAF1FC]/45 py-2.5 pl-4 pr-3 font-serif text-sm italic leading-relaxed text-[#172033] sm:text-base">
                  “{pageContent.quote}”
                </blockquote>
              )}

              {pageContent.paragraphs && (
                <div className="space-y-3">
                  {pageContent.paragraphs.map((text, idx) => (
                    <p
                      key={idx}
                      className="font-sans text-xs leading-[1.8] text-[#697386] sm:text-[13px]"
                    >
                      {text}
                    </p>
                  ))}
                </div>
              )}

              {pageContent.highlights && pageContent.highlights.length > 0 && (
                <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-3.5">
                  <p className="mb-2 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#173B70]">
                    Daftar Proyek Dalam Bab Ini
                  </p>
                  <ul className="space-y-1.5">
                    {pageContent.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 font-sans text-xs text-[#172033]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 font-sans text-[11px] font-medium text-[#697386]">
              <span>Balik halaman untuk melanjutkan cerita</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#2563EB]" />
            </div>
          </div>
        )}

        {/* TEMPLATE E: HALAMAN PENUTUP BAB */}
        {type === "chapter-closing" && (
          <div className="flex h-full flex-col justify-between py-1">
            <div>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                {pageContent.eyebrow}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#172033] sm:text-3xl">
                {chapter.title}
              </h3>

              {pageContent.paragraphs && (
                <div className="mt-4 space-y-3">
                  {pageContent.paragraphs.map((text, idx) => (
                    <p
                      key={idx}
                      className="font-sans text-xs leading-[1.8] text-[#697386] sm:text-[13px]"
                    >
                      {text}
                    </p>
                  ))}
                </div>
              )}

              {pageContent.highlights && (
                <div className="mt-5 rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-4">
                  <p className="mb-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#173B70]">
                    Bekal Utama Yang Dibawa
                  </p>
                  <ul className="space-y-2">
                    {pageContent.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 font-sans text-xs leading-relaxed text-[#172033]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {pageContent.closingTransition && (
              <div className="mt-5 border-t border-[#E5E7EB] pt-4">
                <p className="font-serif text-sm italic leading-relaxed text-[#172033]">
                  {pageContent.closingTransition}
                </p>
                {pageContent.nextChapterHint && (
                  <p className="mt-2 inline-flex items-center gap-1.5 font-sans text-[11px] font-medium text-[#2563EB]">
                    <span>{pageContent.nextChapterHint}</span>
                    <ArrowRight className="h-3 w-3" />
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* BAB 07 — LANGKAH SELANJUTNYA (EPILOGUE dengan 07_next_chapter.png) */}
        {type === "epilogue" && (
          <div className="flex h-full flex-col justify-between gap-3 py-1">
            <div className="space-y-3.5">
              <div className="grid items-center gap-4 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2563EB]">
                    {pageContent.eyebrow}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium leading-tight text-[#172033]">
                    {chapter.title}
                  </h3>
                  {pageContent.paragraphs && pageContent.paragraphs[0] && (
                    <p className="mt-2 font-sans text-xs leading-[1.7] text-[#697386]">
                      {pageContent.paragraphs[0]}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-5">
                  <MangaCharacterPanel
                    src={STORYBOOK_CHARACTERS.nextChapter}
                    alt="Ilustrasi karakter anime menatap horizon kota masa depan karier"
                    speech="Menuju Bab Berikutnya"
                    size="sm"
                  />
                </div>
              </div>

              {pageContent.goals && (
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {pageContent.goals.map((goal) => (
                    <div
                      key={goal.title}
                      className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-3"
                    >
                      <div className="flex items-center gap-1.5">
                        <Compass className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                        <h4 className="font-serif text-xs font-semibold text-[#172033]">
                          {goal.title}
                        </h4>
                      </div>
                      <p className="mt-1.5 font-sans text-[11px] leading-relaxed text-[#697386]">
                        {goal.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-[#E5E7EB] pt-3.5">
              {pageContent.quote && (
                <blockquote className="font-serif text-sm italic leading-relaxed text-[#172033]">
                  “{pageContent.quote}”
                </blockquote>
              )}

              {onGoToContact && (
                <div
                  className="mt-3.5"
                  onMouseDown={(e) => e.stopPropagation()}
                  onPointerDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onGoToContact();
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#173B70] px-5 py-2 font-sans text-xs font-medium text-white transition-colors hover:bg-[#2563EB]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Buka Halaman Kontak</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </BookPage>
    );
  },
);

ChapterPage.displayName = "ChapterPage";

export default ChapterPage;
