"use client";

import React from "react";
import { Compass, GraduationCap, Layers } from "lucide-react";
import BookPage from "@/components/storybook/BookPage";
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
    return (
      <BookPage
        ref={ref}
        chapterNumber="TENTANG SAYA"
        sectionName="Profil & Pendidikan"
        period="Latar Belakang"
        authorName={profile.name}
        pageNumber={pageNumber}
        totalPages={totalPages}
      >
        <div className="space-y-4">
          {/* Top Editorial Panel with 02_about_education.png */}
          <div className="grid items-center gap-4 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                Bagian 01 — Tentang Saya
              </p>
              <h2 className="mt-1 font-serif text-2xl font-medium leading-tight text-[#172033]">
                Latar Belakang Profesional & Fondasi Kualitas
              </h2>
              <p className="mt-2.5 font-sans text-xs leading-[1.75] text-[#697386] sm:text-[13px]">
                {profile.aboutSummary}
              </p>
            </div>
            <div className="sm:col-span-5">
              <MangaCharacterPanel
                src={education.characterImage}
                alt="Ilustrasi anime belajar dan pendidikan sarjana Sistem Informasi"
                speech="Fondasi Sistem Informasi"
                size="sm"
              />
            </div>
          </div>

          <p className="font-sans text-xs leading-[1.75] text-[#697386]">
            {profile.careerBackground}
          </p>

          {/* Education Card */}
          <div className="flex items-start gap-4 rounded-xl border border-[#173B70]/15 bg-[#FAFAF8] p-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E5E7EB] bg-white p-1.5">
              {education.logo ? (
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

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#173B70]">
                  <GraduationCap className="h-3.5 w-3.5 text-[#2563EB]" />
                  Riwayat Pendidikan
                </span>
                <span className="rounded-full bg-[#EAF1FC] px-2.5 py-0.5 font-sans text-[10px] font-semibold text-[#173B70]">
                  Lulus {education.graduationYear}
                </span>
              </div>
              <h3 className="mt-0.5 font-serif text-base font-medium text-[#172033]">
                {education.degree}
              </h3>
              <p className="font-sans text-xs font-medium text-[#697386]">
                {education.institution}
              </p>
            </div>
          </div>

          {/* Expertise & Professional Interests */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-3.5">
              <div className="mb-2 flex items-center gap-2 border-b border-[#E5E7EB] pb-2">
                <Layers className="h-3.5 w-3.5 text-[#2563EB]" />
                <h3 className="font-serif text-sm font-medium text-[#172033]">
                  Bidang Keahlian
                </h3>
              </div>
              <ul className="space-y-1.5">
                {profile.expertiseFocus.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 font-sans text-[11px] leading-relaxed text-[#172033]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-3.5">
              <div className="mb-2 flex items-center gap-2 border-b border-[#E5E7EB] pb-2">
                <Compass className="h-3.5 w-3.5 text-[#173B70]" />
                <h3 className="font-serif text-sm font-medium text-[#172033]">
                  Minat Profesional
                </h3>
              </div>
              <ul className="space-y-1.5">
                {profile.professionalInterests.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 font-sans text-[11px] leading-relaxed text-[#697386]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#173B70]" />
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
