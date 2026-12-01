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
      speech: "Bab Berikutnya!",
      mangaStamp: "NEXT CHAPTER!",
    };
  }
  if (chapter.id === "bab-06-opener") {
    return {
      src: STORYBOOK_CHARACTERS.projectDocumentation,
      alt: "Ilustrasi anime menyusun dokumentasi proyek dan skenario pengujian",
      speech: "Arsip Dokumentasi!",
      mangaStamp: "THE BUG HUNTER!",
    };
  }
  if (experience?.characterImage) {
    const isQaFocus = experience.id === "ideaco" || experience.id === "nexsoft";
    return {
      src: experience.characterImage,
      alt: `Ilustrasi pengalaman profesional di ${experience.company}`,
      speech: isQaFocus ? "QA & Analisis!" : "Kolaborasi Tim!",
      mangaStamp: isQaFocus ? "THE BUG HUNTER!" : "MY JOURNEY!",
    };
  }
  return {
    src: education?.characterImage || STORYBOOK_CHARACTERS.aboutEducation,
    alt: "Ilustrasi pendidikan sarjana Sistem Informasi",
    speech: "Awal Perjalanan!",
    mangaStamp: "THE BEGINNING!",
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
          <div className="flex flex-col justify-between gap-4 py-1">
            <div className="space-y-4">
              <div className="grid min-w-0 items-center gap-4 sm:grid-cols-12">
                <div className="min-w-0 sm:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-chapter inline-flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                      <span className="h-2 w-2 rounded-xs bg-[#00FFFF] ring-1 ring-[#171717]/15" />
                      {pageContent.eyebrow || chapter.chapterNumber}
                    </span>
                    <span className="font-manga rounded-md bg-[#00FFFF] px-2 py-0.5 text-xs tracking-[0.08em] text-[#171717]">
                      {visual.mangaStamp}
                    </span>
                  </div>
                  <h3 className="font-manga mt-2 text-3xl leading-[1.06] text-[#171717] sm:text-4xl">
                    {chapter.title}
                  </h3>
                  <p className="mt-1.5 font-sans text-xs font-medium text-[#737373] sm:text-[13px]">
                    {chapter.subtitle}
                  </p>
                </div>

                <div className="min-w-0 sm:col-span-5">
                  <MangaCharacterPanel
                    src={visual.src}
                    alt={visual.alt}
                    speech={visual.speech}
                    size="sm"
                  />
                </div>
              </div>

              {experience && (
                <div className="card-3d flex items-center gap-3.5 p-3.5">
                  {experience.companyLogo && (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#EEEEEE] bg-white p-1.5">
                      <img
                        src={experience.companyLogo}
                        alt={`Logo ${experience.company}`}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-serif text-base font-semibold text-[#171717]">
                      {experience.company}
                    </p>
                    <p className="font-sans text-xs font-medium text-[#737373]">
                      {experience.position} · {experience.periodLabel}
                    </p>
                  </div>
                </div>
              )}

              {!experience && pageContent.calloutTitle && (
                <div className="card-3d flex items-center gap-3.5 p-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#EEEEEE] bg-white p-1.5">
                    {education?.logo ? (
                      <img
                        src={education.logo}
                        alt={`Logo ${education.institution}`}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <GraduationCap className="h-5 w-5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-serif text-base font-semibold text-[#171717]">
                      {pageContent.calloutTitle}
                    </p>
                    {pageContent.calloutBody && (
                      <p className="font-sans text-xs text-[#737373]">
                        {pageContent.calloutBody}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {pageContent.quote && (
                <blockquote className="rounded-r-xl border border-[#EEEEEE] border-l-4 border-l-[#00FFFF] bg-white py-3 pl-4 pr-3.5 font-serif text-sm italic leading-relaxed text-[#171717] sm:text-base">
                  “{pageContent.quote}”
                </blockquote>
              )}

              {pageContent.paragraphs && (
                <div className="space-y-3">
                  {pageContent.paragraphs.map((text, idx) => (
                    <p
                      key={idx}
                      className="font-body text-[14px] leading-[1.8] text-[#525252] sm:text-[15px]"
                    >
                      {text}
                    </p>
                  ))}
                </div>
              )}

              {pageContent.highlights && pageContent.highlights.length > 0 && (
                <div className="card-3d p-4">
                  <p className="font-chapter mb-2.5 text-[11px] uppercase text-[#171717]">
                    Daftar Proyek Dalam Bab Ini
                  </p>
                  <ul className="space-y-1.5">
                    {pageContent.highlights.map((item) => (
                      <li
                        key={item}
                        className="font-body flex items-start gap-2 text-[13.5px] text-[#171717]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00FFFF] ring-1 ring-[#171717]/20" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="font-comic flex items-center gap-2 text-xs font-bold text-[#525252] sm:text-[13px]">
              <span>Balik halaman untuk melanjutkan cerita</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
            </div>
          </div>
        )}

        {/* TEMPLATE E: HALAMAN PENUTUP BAB */}
        {type === "chapter-closing" && (
          <div className="flex flex-col justify-between gap-4 py-1">
            <div>
              <p className="font-chapter inline-flex items-center gap-2 text-[11px] uppercase text-[#171717]">
                <span className="h-2 w-2 rounded-xs bg-[#00FFFF] ring-1 ring-[#171717]/15" />
                {pageContent.eyebrow}
              </p>
              <h3 className="font-manga mt-1.5 text-3xl leading-[1.08] text-[#171717] sm:text-4xl">
                {chapter.title}
              </h3>

              {pageContent.paragraphs && (
                <div className="mt-3.5 space-y-3">
                  {pageContent.paragraphs.map((text, idx) => (
                    <p
                      key={idx}
                      className="font-body text-[14px] leading-[1.8] text-[#525252] sm:text-[15px]"
                    >
                      {text}
                    </p>
                  ))}
                </div>
              )}

              {pageContent.highlights && (
                <div className="card-3d mt-4 p-4">
                  <p className="font-chapter mb-2.5 text-[11px] uppercase text-[#171717]">
                    Bekal Utama Yang Dibawa
                  </p>
                  <ul className="space-y-2">
                    {pageContent.highlights.map((item) => (
                      <li
                        key={item}
                        className="font-body flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#171717]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00FFFF] ring-1 ring-[#171717]/20" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {pageContent.closingTransition && (
              <div className="border-t border-[#EEEEEE] pt-4">
                <p className="font-serif text-sm italic leading-relaxed text-[#171717] sm:text-base">
                  {pageContent.closingTransition}
                </p>
                {pageContent.nextChapterHint && (
                  <p className="font-comic mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#525252] sm:text-[13px]">
                    <span>{pageContent.nextChapterHint}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* BAB 07 — LANGKAH SELANJUTNYA (EPILOGUE dengan 07_next_chapter.png) */}
        {type === "epilogue" && (
          <div className="flex flex-col justify-between gap-4 py-1">
            <div className="space-y-4">
              <div className="grid min-w-0 items-center gap-4 sm:grid-cols-12">
                <div className="min-w-0 sm:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-chapter text-[11px] uppercase text-[#171717]">
                      {pageContent.eyebrow}
                    </span>
                    <span className="font-manga rounded-md bg-[#00FFFF] px-2 py-0.5 text-xs tracking-[0.08em] text-[#171717]">
                      NEXT CHAPTER!
                    </span>
                  </div>
                  <h3 className="font-manga mt-1.5 text-3xl leading-[1.06] text-[#171717] sm:text-4xl">
                    {chapter.title}
                  </h3>
                  {pageContent.paragraphs && pageContent.paragraphs[0] && (
                    <p className="font-body mt-2 text-[14px] leading-[1.75] text-[#525252] sm:text-[15px]">
                      {pageContent.paragraphs[0]}
                    </p>
                  )}
                </div>

                <div className="min-w-0 sm:col-span-5">
                  <MangaCharacterPanel
                    src={STORYBOOK_CHARACTERS.nextChapter}
                    alt="Ilustrasi karakter anime menatap horizon kota masa depan karier"
                    speech="Menuju Bab Berikutnya!"
                    size="sm"
                  />
                </div>
              </div>

              {pageContent.goals && (
                <div className="grid gap-3 sm:grid-cols-3">
                  {pageContent.goals.map((goal) => (
                    <div key={goal.title} className="card-3d p-3.5">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#171717] text-[#00FFFF]">
                          <Compass className="h-3.5 w-3.5" />
                        </span>
                        <h4 className="font-chapter text-[11px] uppercase leading-snug text-[#171717]">
                          {goal.title}
                        </h4>
                      </div>
                      <p className="font-body mt-2 text-[13px] leading-relaxed text-[#525252]">
                        {goal.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-[#EEEEEE] pt-4">
              {pageContent.quote && (
                <blockquote className="font-serif text-sm italic leading-relaxed text-[#171717] sm:text-base">
                  “{pageContent.quote}”
                </blockquote>
              )}

              {onGoToContact && (
                <div
                  data-no-flip="true"
                  className="mt-4"
                  onMouseDown={(e) => e.stopPropagation()}
                  onPointerDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    data-testid="epilogue-contact-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onGoToContact();
                    }}
                    className="btn-3d-primary min-h-[42px] rounded-full px-5 py-2 font-sans text-xs font-bold"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#171717]" />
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
