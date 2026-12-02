"use client";

import React from "react";
import { Compass, GraduationCap, Layers } from "lucide-react";
import BookPage from "@/components/storybook/BookPage";
import { useLanguage } from "@/components/storybook/LanguageContext";
import MangaCharacterPanel from "@/components/storybook/MangaCharacterPanel";
import type { Education, Profile } from "@/types/portfolio";

interface AboutBookPageProps {
  profile: Profile;
  education: Education;
  pageNumber: number;
  totalPages: number;
}

const AboutBookPage = React.forwardRef<HTMLDivElement, AboutBookPageProps>(
  ({ profile, education, pageNumber, totalPages }, ref) => {
    const { t } = useLanguage();

    return (
      <BookPage
        ref={ref}
        chapterNumber={t.about.chapterNumber}
        sectionName={t.about.sectionName}
        period={t.about.period}
        authorName={profile.name}
        pageNumber={pageNumber}
        totalPages={totalPages}
      >
        <div className="space-y-4">
          {/* Top Editorial Panel with 02_about_education.png */}
          <div className="grid min-w-0 items-center gap-4 sm:grid-cols-12">
            <div className="min-w-0 sm:col-span-7">
              <p className="font-chapter inline-flex items-center gap-2 text-xs uppercase text-[#171717]">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#00FFFF] ring-1 ring-[#171717]/15" />
                {t.about.eyebrow}
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold leading-tight text-[#171717] sm:text-[28px]">
                {t.about.heading}
              </h2>
              <p className="font-body mt-2 text-[14px] leading-[1.75] text-[#525252] sm:text-[15px]">
                {profile.aboutSummary}
              </p>
            </div>
            <div className="min-w-0 sm:col-span-5">
              <MangaCharacterPanel
                src={education.characterImage}
                alt="Ilustrasi anime belajar dan pendidikan sarjana Sistem Informasi"
                speech={t.about.speech}
                size="sm"
              />
            </div>
          </div>

          <p className="font-body text-[14px] leading-[1.75] text-[#525252] sm:text-[15px]">
            {profile.careerBackground}
          </p>

          {/* 3D Pure White Education Card */}
          <div className="card-3d flex items-start gap-4 p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#EEEEEE] bg-white p-1.5">
              {education.logo ? (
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

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-chapter inline-flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                  <GraduationCap className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                  {t.about.educationBadge}
                </span>
                <span className="rounded-full bg-[#00FFFF] px-2.5 py-0.5 font-sans text-[11px] font-bold text-[#171717]">
                  {t.about.graduated} {education.graduationYear}
                </span>
              </div>
              <h3 className="mt-1 font-serif text-lg font-semibold text-[#171717]">
                {education.degree}
              </h3>
              <p className="font-body text-sm font-medium text-[#525252]">
                {education.institution}
              </p>
            </div>
          </div>

          {/* 3D Cards: Expertise & Professional Interests */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="card-3d p-4">
              <div className="mb-2.5 flex items-center gap-2 border-b border-[#EEEEEE] pb-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#171717] text-[#00FFFF]">
                  <Layers className="h-3.5 w-3.5" />
                </span>
                <h3 className="font-chapter text-xs uppercase text-[#171717]">
                  {t.about.expertiseTitle}
                </h3>
              </div>
              <ul className="space-y-1.5">
                {profile.expertiseFocus.map((item) => (
                  <li
                    key={item}
                    className="font-body flex items-start gap-2 text-[13.5px] leading-relaxed text-[#171717]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00FFFF] ring-1 ring-[#171717]/20" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-3d p-4">
              <div className="mb-2.5 flex items-center gap-2 border-b border-[#EEEEEE] pb-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#171717] text-[#00FFFF]">
                  <Compass className="h-3.5 w-3.5" />
                </span>
                <h3 className="font-chapter text-xs uppercase text-[#171717]">
                  {t.about.interestsTitle}
                </h3>
              </div>
              <ul className="space-y-1.5">
                {profile.professionalInterests.map((item) => (
                  <li
                    key={item}
                    className="font-body flex items-start gap-2 text-[13.5px] leading-relaxed text-[#525252]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00FFFF] ring-1 ring-[#171717]/20" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </BookPage>
    );
  },
);

AboutBookPage.displayName = "AboutBookPage";

export default AboutBookPage;
