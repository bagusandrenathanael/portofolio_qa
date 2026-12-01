"use client";

import React from "react";
import { ArrowRight, BookOpen } from "lucide-react";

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
        data-density="hard"
        className="cover-texture relative h-full w-full overflow-hidden border border-[#D4CCB9] text-[#252525] select-none"
      >
        {/* Book spine groove */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-9 bg-gradient-to-r from-[#252525]/[0.12] via-[#252525]/[0.04] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-5 w-px bg-[#252525]/10"
        />

        {/* Editorial Double Frame */}
        <div className="relative flex h-full w-full flex-col p-6 sm:p-9">
          <div className="flex h-full w-full flex-col justify-between border border-[#D4CCB9] p-5 sm:p-8">
            {/* Top Edition Line */}
            <div className="flex items-center justify-between border-b border-[#DED8CC] pb-3.5">
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#77736D]">
                The Journey
              </span>
              <span className="inline-flex items-center gap-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#2563EB]">
                <BookOpen className="h-3 w-3" />
                Career Storybook
              </span>
            </div>

            {/* Center Editorial Title Block */}
            <div className="my-auto py-4 text-center">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[#77736D]">
                Dokumentasi Perjalanan Profesional
              </p>

              <h3 className="mt-4 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-[#252525] sm:text-5xl">
                Perjalanan Karier Saya
              </h3>

              <div className="mx-auto my-5 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#D4CCB9]" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#2563EB]" />
                <span className="h-px w-10 bg-[#D4CCB9]" />
              </div>

              <p className="mx-auto max-w-sm font-serif text-base italic leading-relaxed text-[#77736D] sm:text-lg">
                “Dari Pembelajaran Menuju Membangun Kualitas.”
              </p>

              {/* CTA Button - stops pointer propagation so click triggers flip cleanly */}
              <div
                className="mt-8"
                onMouseDown={(e) => e.stopPropagation()}
                onPointerDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartReading();
                  }}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#2563EB] px-7 py-3 font-sans text-xs font-medium tracking-wide text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>Mulai Membaca</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Bottom Author Colophon */}
            <div className="border-t border-[#DED8CC] pt-4 text-center">
              <p className="font-serif text-base font-medium text-[#252525] sm:text-lg">
                {authorName}
              </p>
              <p className="mt-0.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#77736D]">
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
