"use client";

import React from "react";
import { ArrowRight, BookOpen, Download, MapPin } from "lucide-react";
import ProfileIdCard from "@/app/profile-id-card";
import BookPage from "@/components/storybook/BookPage";
import { useLanguage } from "@/components/storybook/LanguageContext";
import NotionFaceIllustration from "@/components/storybook/NotionFaceIllustration";
import type { Profile } from "@/types/portfolio";

interface HeroBookPageProps {
  profile: Profile;
  pageNumber: number;
  totalPages: number;
  onExploreJourney: () => void;
}

const HeroBookPage = React.forwardRef<HTMLDivElement, HeroBookPageProps>(
  ({ profile, pageNumber, totalPages, onExploreJourney }, ref) => {
    const { t } = useLanguage();

    return (
      <BookPage
        ref={ref}
        chapterNumber={t.hero.chapterNumber}
        sectionName="The Journey — Anime Manga Storybook"
        period={t.hero.period}
        authorName={profile.name}
        pageNumber={pageNumber}
        totalPages={totalPages}
        density="soft"
      >
        <div className="grid min-w-0 items-center gap-3.5 lg:grid-cols-12">
          {/* Left: Hero Copy + Anime Hero Character + 3D Cyan CTAs */}
          <div className="flex min-w-0 flex-col gap-2.5 lg:col-span-7">
            <div>
              <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                <span className="font-manga inline-flex items-center rounded-md border border-[#EEEEEE] bg-[#171717] px-2.5 py-0.5 text-sm tracking-[0.08em] text-[#FFFFFF]">
                  MY JOURNEY!
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EEEEEE] bg-white px-2.5 py-0.5 font-sans text-[11px] font-semibold text-[#171717]">
                  <span className="h-2 w-2 rounded-full bg-[#171717] ring-1 ring-[#171717]/20" />
                  {profile.professionalTitle}
                </span>
                {profile.location && (
                  <span className="inline-flex items-center gap-1 font-sans text-[11px] text-[#737373]">
                    <MapPin className="h-3 w-3 text-[#171717]" />
                    {profile.location}
                  </span>
                )}
              </div>

              <p className="font-serif text-sm font-semibold tracking-wide text-[#525252]">
                {profile.name}
              </p>

              <h1 className="mt-0.5 font-serif text-[24px] font-semibold leading-[1.15] tracking-tight text-[#171717] sm:text-[28px] lg:text-[29px]">
                {profile.headline}
              </h1>

              {/* Monochrome Editorial Companion Card (Animated Notion Faces — Hero 3D ID Card untouched) */}
              <div className="card-3d mt-2.5 flex flex-col items-center gap-2.5 p-2.5 sm:flex-row sm:items-center">
                <div className="flex h-20 w-24 shrink-0 items-center justify-center overflow-hidden bg-white p-1 sm:h-24 sm:w-24">
                  <NotionFaceIllustration
                    variant="hello"
                    alt={`Animated Notion Faces illustration of ${profile.name}`}
                    className="h-full w-auto max-w-full"
                  />
                </div>
                <div className="min-w-0 flex-1 sm:border-l sm:border-[#EEEEEE] sm:pl-3">
                  <span className="font-chapter inline-block rounded-full bg-[#171717] px-2.5 py-0.5 text-[10px] uppercase text-[#FFFFFF]">
                    {t.hero.prologueBadge}
                  </span>
                  <p className="mt-1 font-serif text-[13px] italic leading-snug text-[#171717]">
                    {t.hero.tagline}
                  </p>
                  <p className="font-body mt-0.5 text-[13px] leading-snug text-[#525252]">
                    {profile.introduction}
                  </p>
                </div>
              </div>
            </div>

            {/* Tactile 3D Neon Cyan & White CTA Buttons */}
            <div
              data-no-flip="true"
              className="flex flex-wrap items-center gap-2.5 pb-1 pt-0.5"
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
                className="btn-3d-primary min-h-[42px] rounded-full px-5 py-2.5 font-sans text-xs font-bold"
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#171717]" />
                <span>{t.hero.exploreBtn}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#171717]" />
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
                className="btn-3d-secondary min-h-[42px] rounded-full px-4 py-2.5 font-sans text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5 shrink-0 text-[#171717]" />
                <span>{t.nav.downloadCv}</span>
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
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "linear-gradient(#EEEEEE 1px, transparent 1px), linear-gradient(90deg, #EEEEEE 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              <div className="pointer-events-none absolute left-2.5 top-2.5 z-10 flex items-center gap-1.5 rounded-full border border-[#EEEEEE] bg-white/95 px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.12em] text-[#171717]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#171717] ring-1 ring-[#171717]/20" />
                <span>ID Card 3D</span>
              </div>
              <div className="pointer-events-none absolute right-2.5 top-2.5 z-10 rounded-full bg-white/90 px-2 py-0.5 font-serif text-[10px] italic text-[#737373]">
                The Journey
              </div>

              <ProfileIdCard
                name={profile.name}
                role={profile.professionalTitle}
                location={profile.location}
                openToWork={profile.openToWork ?? true}
                openLabel={t.hero.openToWork}
                photoUrl={profile.profileImage}
                hintTitle={t.hero.idHintTitle}
                hintBody={t.hero.idHintBody}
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
