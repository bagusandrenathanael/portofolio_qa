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
        density="soft"
      >
        <div className="grid min-w-0 items-center gap-4 lg:grid-cols-12">
          {/* Left: Hero Copy + Anime Hero Character + 3D CTAs */}
          <div className="flex min-w-0 flex-col gap-3.5 lg:col-span-7">
            <div>
              <div className="mb-2.5 inline-flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 font-sans text-[11px] font-semibold text-[#173B70]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                  {profile.professionalTitle}
                </span>
                {profile.location && (
                  <span className="inline-flex items-center gap-1 font-sans text-[11px] text-[#64748B]">
                    <MapPin className="h-3 w-3 text-[#2563EB]" />
                    {profile.location}
                  </span>
                )}
              </div>

              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#64748B]">
                {profile.name}
              </p>

              <h1 className="mt-1 font-serif text-xl font-medium leading-[1.18] tracking-tight text-[#172033] sm:text-2xl lg:text-[1.75rem]">
                {profile.headline}
              </h1>

              {/* Balanced Manga Editorial Companion Card (01_hero_character.png) */}
              <div className="card-3d mt-3 flex flex-col items-center gap-3 p-3 sm:flex-row sm:items-center">
                <div className="h-24 w-28 shrink-0 overflow-hidden bg-white sm:h-28 sm:w-28">
                  <img
                    src={profile.heroCharacterImage}
                    alt={`Ilustrasi karakter anime ${profile.name}`}
                    className="h-full w-full object-contain object-bottom"
                  />
                </div>
                <div className="min-w-0 flex-1 sm:border-l sm:border-[#E5E7EB] sm:pl-3">
                  <span className="inline-block rounded-full bg-[#EFF6FF] px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#173B70]">
                    Prolog Karier
                  </span>
                  <p className="mt-1.5 font-serif text-xs italic leading-relaxed text-[#172033] sm:text-[13px]">
                    “Setiap Pengalaman Memiliki Cerita, Setiap Proyek Meninggalkan Jejak.”
                  </p>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-[#64748B]">
                    {profile.introduction}
                  </p>
                </div>
              </div>
            </div>

            {/* Tactile 3D CTA Buttons */}
            <div
              data-no-flip="true"
              className="flex flex-wrap items-center gap-2.5 pt-0.5"
              onMouseDown={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                data-testid="hero-explore-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onExploreJourney();
                }}
                className="btn-3d-primary min-h-[42px] rounded-full px-5 py-2.5 font-sans text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                <span>Jelajahi Perjalanan Saya</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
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
                className="btn-3d-secondary min-h-[42px] rounded-full px-4 py-2.5 font-sans text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                <span>Unduh CV</span>
              </a>
            </div>
          </div>

          {/* Right: Unobstructed Interactive 3D Profile ID Card */}
          <div
            data-no-flip="true"
            className="min-w-0 lg:col-span-5"
            onMouseDown={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
          >
            <div className="hero-city hero-id-card-stage card-3d overflow-hidden bg-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(37, 99, 235, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.05) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              <div className="pointer-events-none absolute left-2.5 top-2.5 z-10 flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white/90 px-2.5 py-0.5 font-sans text-[9px] font-semibold uppercase tracking-[0.14em] text-[#173B70] backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                <span>ID Card 3D</span>
              </div>
              <div className="pointer-events-none absolute right-2.5 top-2.5 z-10 rounded-full bg-white/85 px-2 py-0.5 font-serif text-[10px] italic text-[#64748B]">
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
