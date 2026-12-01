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
        className="paper-texture relative h-full w-full overflow-hidden border border-[#DED8CC] text-[#252525] select-none"
      >
        {/* Subtle left book-spine binding shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[#252525]/[0.07] via-[#252525]/[0.02] to-transparent"
        />
        {/* Subtle right page edge highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-2 bg-gradient-to-l from-[#252525]/[0.04] to-transparent"
        />

        <div className="relative flex h-full w-full flex-col px-6 py-5 sm:px-9 sm:py-7">
          {/* Editorial Page Header */}
          <header className="mb-4 flex shrink-0 items-center justify-between gap-2 border-b border-[#DED8CC] pb-3">
            <div className="flex min-w-0 items-center gap-2">
              <span className="shrink-0 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                {chapterNumber}
              </span>
              <span className="text-[#DED8CC]">·</span>
              <span className="truncate font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#77736D]">
                {sectionName}
              </span>
            </div>
            <span className="shrink-0 font-sans text-[10px] font-medium text-[#77736D]">
              {period}
            </span>
          </header>

          {/* Editorial Main Body (scrollable if tall on smaller screens, drag-safe) */}
          <div
            className="book-scroll min-h-0 flex-1 overflow-y-auto pr-1 select-text"
            onWheel={(e) => e.stopPropagation()}
          >
            {children}
          </div>

          {/* Editorial Page Footer */}
          <footer className="mt-4 flex shrink-0 items-center justify-between gap-3 border-t border-[#DED8CC] pt-3">
            <div className="flex min-w-0 items-center gap-2 font-sans text-[10px] text-[#77736D]">
              <span className="truncate font-medium text-[#252525]/80">
                The Journey
              </span>
              <span className="hidden text-[#DED8CC] sm:inline">|</span>
              <span className="hidden truncate sm:inline">{authorName}</span>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="hidden h-px w-8 bg-[#DED8CC] sm:inline-block" />
              <span className="font-sans text-[10px] font-medium tabular-nums text-[#77736D]">
                Hal. <strong className="font-semibold text-[#252525]">{formattedPage}</strong> / {formattedTotal}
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
