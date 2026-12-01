"use client";

import React from "react";
import { ArrowRight, BookOpen, Download, MapPin } from "lucide-react";
import ProfileIdCard from "@/app/profile-id-card";
import BookPage from "@/components/storybook/BookPage";
import type { Profile } from "@/types/portfolio";

interface HeroBookPageProps {
  profile: Profile;
  pageNumber: number;
  totalPages: number;
  onExploreJourney: () => void;
}

const HeroBookPage = React.forwardRef<HTMLDivElement, HeroBookPageProps>(
  ({ profile, pageNumber, totalPages, onExploreJourney }, ref) => {
    return (
      <BookPage
        ref={ref}
        chapterNumber="BERANDA"
        sectionName="The Journey — Anime Manga Storybook"
        period="Edisi Editorial"
        authorName={profile.name}
        pageNumber={pageNumber}
        totalPages={totalPages}
        density="hard"
      >
        <div className="grid h-full items-center gap-5 lg:grid-cols-12">
          {/* Left: Editorial Hero Copy + Supporting Anime Hero Companion + Existing CTAs */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <div>
              <div className="mb-3 inline-flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#173B70]/15 bg-[#EAF1FC] px-3 py-1 font-sans text-[10px] font-semibold text-[#173B70]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                  {profile.professionalTitle}
                </span>
                {profile.location && (
                  <span className="inline-flex items-center gap-1 font-sans text-[10px] text-[#697386]">
                    <MapPin className="h-3 w-3 text-[#2563EB]" />
                    {profile.location}
                  </span>
                )}
              </div>

              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#697386]">
                {profile.name}
              </p>

              <h1 className="mt-1.5 font-serif text-2xl font-medium leading-[1.15] tracking-tight text-[#172033] sm:text-[1.95rem]">
                {profile.headline}
              </h1>

              {/* Balanced Manga Editorial Companion Row: Quote + 01_hero_character.png */}
              <div className="mt-3.5 flex items-center gap-3.5 rounded-xl border border-[#173B70]/15 bg-white p-3 shadow-xs">
                <div className="h-24 w-28 shrink-0 overflow-hidden sm:h-28 sm:w-32">
                  <img
                    src={profile.heroCharacterImage}
                    alt={`Ilustrasi karakter anime ${profile.name}`}
                    className="h-full w-full object-contain object-bottom"
                  />
                </div>
                <div className="min-w-0 flex-1 border-l border-[#E5E7EB] pl-3">
                  <span className="inline-block rounded-full bg-[#EAF1FC] px-2 py-0.5 font-sans text-[9px] font-semibold uppercase tracking-[0.14em] text-[#173B70]">
                    Prolog Karier
                  </span>
                  <p className="mt-1.5 font-serif text-xs italic leading-relaxed text-[#172033] sm:text-[13px]">
                    “Setiap Pengalaman Memiliki Cerita, Setiap Proyek Meninggalkan Jejak.”
                  </p>
                  <p className="mt-1 font-sans text-[11px] leading-relaxed text-[#697386] line-clamp-3">
                    {profile.introduction}
                  </p>
                </div>
              </div>
            </div>

            {/* Existing CTAs preserved */}
            <div
              className="flex flex-wrap items-center gap-2.5"
              onMouseDown={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onExploreJourney();
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#173B70] px-5 py-2.5 font-sans text-xs font-medium text-white shadow-xs transition-all hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Jelajahi Perjalanan Saya</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <a
                href={profile.cvUrl}
                download={profile.cvUrl.endsWith(".pdf") ? "Andre-Nathanael-CV.pdf" : undefined}
                target={
                  profile.cvUrl.startsWith("http") || profile.cvUrl.startsWith("data:")
                    ? "_blank"
                    : undefined
                }
                rel={
                  profile.cvUrl.startsWith("http") || profile.cvUrl.startsWith("data:")
                    ? "noreferrer"
                    : undefined
                }
                className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#FAFAF8] px-4 py-2.5 font-sans text-xs font-medium text-[#172033] transition-all hover:border-[#2563EB] hover:bg-[#EAF1FC] hover:text-[#173B70] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Unduh CV</span>
              </a>
            </div>
          </div>

          {/* Right: Unobstructed Interactive 3D Profile ID Card (Priority #1 Preserved!) */}
          <div
            className="lg:col-span-5"
            onMouseDown={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
          >
            <div className="hero-city hero-id-card-stage rounded-2xl border border-[#173B70]/15 bg-[#FAFAF8] shadow-[0_14px_34px_-16px_rgba(23,59,112,0.18)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-50"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(23, 59, 112, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(23, 59, 112, 0.05) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              <div className="pointer-events-none absolute left-3.5 top-3 z-10 flex items-center gap-1.5 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-[#173B70]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                <span>Profile ID Card</span>
              </div>
              <div className="pointer-events-none absolute right-3.5 top-3 z-10 font-serif text-[10px] italic text-[#697386]">
                The Journey
              </div>

              <ProfileIdCard
                name={profile.name}
                role={profile.professionalTitle}
                location={profile.location}
                openToWork={profile.openToWork ?? true}
                openLabel="TERSEDIA UNTUK PELUANG"
                photoUrl={profile.profileImage}
                hintTitle="Tarik & Putar ID Card 3D"
                hintBody="Seret kartu untuk interaksi pegas"
              />
            </div>
          </div>
        </div>
      </BookPage>
    );
  },
);

HeroBookPage.displayName = "HeroBookPage";

export default HeroBookPage;
