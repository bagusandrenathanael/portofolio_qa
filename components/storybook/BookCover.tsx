"use client";

import React from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import { STORYBOOK_CHARACTERS } from "@/lib/storybook-utils";

interface BookCoverProps {
  authorName: string;
  profession: string;
  onStartReading: () => void;
}

const BookCover = React.forwardRef<HTMLDivElement, BookCoverProps>(
  ({ authorName, profession, onStartReading }, ref) => {
    return (
      <div
        ref={ref}
        data-density="soft"
        className="cover-texture relative h-full w-full overflow-hidden rounded-r-xl border border-[#E5E7EB] text-[#172033] select-none"
      >
        {/* Realistic Hardcover Spine Crease & Emboss */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-9 bg-gradient-to-r from-[#173B70]/[0.1] via-[#173B70]/[0.03] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-5 w-px bg-[#173B70]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[22px] w-px bg-white/80"
        />

        {/* Pure White Luxury Hardcover Double Frame */}
        <div className="relative flex h-full w-full flex-col p-5 sm:p-8">
          <div className="card-3d flex h-full w-full flex-col justify-between p-5 sm:p-7">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3 pr-8">
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#173B70]">
                The Journey
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                <BookOpen className="h-3 w-3" />
                Career Storybook
              </span>
            </div>

            <div className="my-auto flex flex-col items-center py-2 text-center">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#64748B]">
                Dokumentasi Perjalanan Profesional
              </p>

              <h3 className="mt-2.5 font-serif text-2xl font-medium leading-[1.12] tracking-tight text-[#172033] sm:text-4xl">
                Perjalanan Karier Saya
              </h3>

              <div className="my-3 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#E5E7EB]" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#2563EB]" />
                <span className="h-px w-10 bg-[#E5E7EB]" />
              </div>

              <p className="max-w-sm font-serif text-sm italic leading-relaxed text-[#64748B] sm:text-base">
                “Dari Pembelajaran Menuju Membangun Kualitas.”
              </p>

              {/* Editorial Manga Cover Illustration (04_experience_team.png) */}
              <div className="mt-4 flex h-32 w-full max-w-[260px] items-end justify-center rounded-xl border border-[#E5E7EB] bg-white px-4 pb-1 pt-2 shadow-xs sm:h-36">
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
                  className="btn-3d-primary min-h-[42px] rounded-full px-7 py-2.5 font-sans text-xs font-semibold tracking-wide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>Mulai Membaca Bab 01</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </button>
              </div>
            </div>

            <div className="border-t border-[#E5E7EB] pt-3 text-center">
              <p className="font-serif text-base font-medium text-[#172033]">
                {authorName}
              </p>
              <p className="mt-0.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#64748B]">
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
