"use client";

import React from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import { useLanguage } from "@/components/storybook/LanguageContext";
import { STORYBOOK_CHARACTERS } from "@/lib/storybook-utils";

interface BookCoverProps {
  authorName: string;
  profession: string;
  onStartReading: () => void;
}

const BookCover = React.forwardRef<HTMLDivElement, BookCoverProps>(
  ({ authorName, profession, onStartReading }, ref) => {
    const { t } = useLanguage();

    return (
      <div
        ref={ref}
        data-density="soft"
        className="cover-texture relative h-full w-full overflow-hidden rounded-r-xl border border-[#EEEEEE] text-[#171717] select-none"
      >
        {/* Realistic Physical Hardcover Spine Hinge Crease & Subtle Cyan Accent Strip */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-9 bg-gradient-to-r from-[#171717]/[0.07] via-[#171717]/[0.02] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-4 w-[2px] bg-[#00FFFF]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[20px] w-px bg-[#EEEEEE]"
        />

        {/* Pure White Luxury Hardcover Editorial Frame */}
        <div className="relative flex h-full w-full flex-col p-5 sm:p-8">
          <div className="card-3d relative flex h-full w-full flex-col justify-between overflow-hidden p-5 sm:p-7">
            {/* Minimalist Cyan Top Accent Bar */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[#00FFFF]"
            />

            <div className="flex items-center justify-between border-b border-[#EEEEEE] pb-3 pr-8">
              <span className="font-chapter text-xs uppercase text-[#171717]">
                The Journey
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00FFFF] px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-[#171717]">
                <BookOpen className="h-3 w-3 text-[#171717]" />
                Career Storybook
              </span>
            </div>

            <div className="my-auto flex flex-col items-center py-2 text-center">
              <span className="font-manga text-lg tracking-[0.1em] text-[#171717] sm:text-xl">
                THE BEGINNING!
              </span>

              <h3 className="mt-1.5 font-serif text-3xl font-semibold leading-[1.1] tracking-tight text-[#171717] sm:text-4xl">
                {t.cover.title}
              </h3>

              <div className="my-3 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#EEEEEE]" />
                <span className="h-2 w-2 rotate-45 bg-[#00FFFF] ring-1 ring-[#171717]/20" />
                <span className="h-px w-10 bg-[#EEEEEE]" />
              </div>

              <p className="max-w-sm font-serif text-sm italic leading-relaxed text-[#525252] sm:text-base">
                {t.cover.quote}
              </p>

              {/* Editorial Manga Cover Illustration (04_experience_team.png) */}
              <div className="mt-4 flex h-32 w-full max-w-[260px] items-end justify-center rounded-xl border border-[#EEEEEE] bg-white px-4 pb-1 pt-2 sm:h-36">
                <img
                  src={STORYBOOK_CHARACTERS.experienceTeam}
                  alt="Ilustrasi kolaborasi tim profesional dalam perjalanan karier"
                  loading="lazy"
                  className="h-full w-auto max-w-full object-contain object-bottom"
                />
              </div>

              <div
                data-no-flip="true"
                className="mt-5"
                onMouseDown={(e) => e.stopPropagation()}
                onPointerDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  data-testid="cover-start-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartReading();
                  }}
                  className="btn-3d-primary min-h-[44px] rounded-full px-7 py-2.5 font-sans text-xs font-bold tracking-wide"
                >
                  <span>{t.cover.startBtn}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#171717]" />
                </button>
              </div>
            </div>

            <div className="border-t border-[#EEEEEE] pt-3 text-center">
              <p className="font-serif text-base font-semibold text-[#171717]">
                {authorName}
              </p>
              <p className="mt-0.5 font-sans text-xs font-medium uppercase tracking-[0.14em] text-[#737373]">
                {profession}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

BookCover.displayName = "BookCover";

export default BookCover;
