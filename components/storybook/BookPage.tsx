"use client";

import React from "react";

interface BookPageProps {
  chapterNumber: string;
  sectionName: string;
  period: string;
  authorName: string;
  pageNumber: number;
  totalPages: number;
  children: React.ReactNode;
  density?: "soft" | "hard";
}

const BookPage = React.forwardRef<HTMLDivElement, BookPageProps>(
  (
    {
      chapterNumber,
      sectionName,
      period,
      authorName,
      pageNumber,
      totalPages,
      children,
      density = "soft",
    },
    ref,
  ) => {
    const formattedPage = String(pageNumber).padStart(2, "0");
    const formattedTotal = String(totalPages).padStart(2, "0");

    return (
      <div
        ref={ref}
        data-density={density}
        className="paper-texture relative h-full w-full overflow-hidden border border-[#E5E7EB] text-[#172033] select-none"
      >
        {/* Subtle left book-spine binding shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[#172033]/[0.06] via-[#172033]/[0.015] to-transparent"
        />
        {/* Subtle right page edge sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-2 bg-gradient-to-l from-[#172033]/[0.03] to-transparent"
        />

        {/* Minimalist architectural corner line art */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-5 top-5 h-16 w-16 text-[#173B70]/[0.07]"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M64 16H48V0" />
          <path d="M64 28C50 28 36 14 36 0" />
          <circle cx="48" cy="16" r="2" fill="currentColor" />
        </svg>

        <div className="relative flex h-full w-full flex-col px-6 py-5 sm:px-9 sm:py-7">
          {/* Editorial Page Header */}
          <header className="mb-4 flex shrink-0 items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3">
            <div className="flex min-w-0 items-center gap-2">
              <span className="shrink-0 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#173B70]">
                {chapterNumber}
              </span>
              <span className="text-[#E5E7EB]">·</span>
              <span className="truncate font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#697386]">
                {sectionName}
              </span>
            </div>
            <span className="shrink-0 rounded-full bg-[#EAF1FC] px-2.5 py-0.5 font-sans text-[10px] font-medium text-[#173B70]">
              {period}
            </span>
          </header>

          {/* Editorial Main Body */}
          <div
            className="book-scroll min-h-0 flex-1 overflow-y-auto pr-1 select-text"
            onWheel={(e) => e.stopPropagation()}
          >
            {children}
          </div>

          {/* Editorial Page Footer */}
          <footer className="mt-4 flex shrink-0 items-center justify-between gap-3 border-t border-[#E5E7EB] pt-3">
            <div className="flex min-w-0 items-center gap-2 font-sans text-[10px] text-[#697386]">
              <span className="truncate font-semibold text-[#173B70]">
                The Journey
              </span>
              <span className="hidden text-[#E5E7EB] sm:inline">|</span>
              <span className="hidden truncate sm:inline">{authorName}</span>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="hidden h-px w-8 bg-[#E5E7EB] sm:inline-block" />
              <span className="font-sans text-[10px] font-medium tabular-nums text-[#697386]">
                Hal. <strong className="font-semibold text-[#172033]">{formattedPage}</strong> / {formattedTotal}
              </span>
            </div>
          </footer>
        </div>
      </div>
    );
  },
);

BookPage.displayName = "BookPage";

export default BookPage;
