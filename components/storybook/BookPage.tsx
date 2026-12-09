"use client";

import React from "react";
import { useLanguage } from "@/components/storybook/LanguageContext";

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

function isInteractiveTarget(target: EventTarget | null) {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest(
      'button, a, input, textarea, select, label, [role="button"], [data-no-flip="true"]',
    ),
  );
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
    const { t } = useLanguage();
    const formattedPage = String(pageNumber).padStart(2, "0");
    const formattedTotal = String(totalPages).padStart(2, "0");
    const showSectionName =
      sectionName.trim().toLowerCase() !== chapterNumber.trim().toLowerCase();

    const guardInteractive = (event: React.SyntheticEvent) => {
      if (isInteractiveTarget(event.target)) {
        event.stopPropagation();
      }
    };

    return (
      <div
        ref={ref}
        data-density={density}
        className="paper-texture relative h-full w-full overflow-hidden rounded-r-xl border border-[#EEEEEE] text-[#171717] select-none"
      >
        {/* Subtle left spine crease shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[#171717]/[0.055] via-[#171717]/[0.012] to-transparent"
        />
        {/* Subtle right page edge bevel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-2 bg-gradient-to-l from-[#171717]/[0.025] to-transparent"
        />

        <div className="relative flex h-full w-full min-w-0 flex-col px-5 py-4 sm:px-8 sm:py-6">
          {/* Editorial Page Header (pr-8 keeps safe clearance from the top-right cyan silk bookmark) */}
          <header className="mb-3.5 flex shrink-0 items-center justify-between gap-2 border-b border-[#EEEEEE] pb-2.5 pr-8">
            <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#171717] ring-1 ring-[#171717]/15" />
              <span className="font-chapter truncate text-[10px] uppercase tracking-[0.06em] text-[#171717] sm:shrink-0 sm:text-xs">
                {chapterNumber}
              </span>
              {showSectionName && (
                <>
                  <span className="hidden text-[#EEEEEE] sm:inline">·</span>
                  <span className="hidden truncate font-sans text-[11px] font-medium uppercase tracking-[0.08em] text-[#737373] sm:inline">
                    {sectionName}
                  </span>
                </>
              )}
            </div>
            <span className="max-w-[130px] shrink-0 truncate whitespace-nowrap rounded-full border border-[#EEEEEE] bg-[#171717] px-2 py-0.5 font-sans text-[10px] font-bold text-[#FFFFFF] sm:max-w-none sm:px-2.5 sm:text-[11px]">
              {period}
            </span>
          </header>

          {/* Editorial Main Body — scrollable cleanly so content is NEVER clipped */}
          <div
            className="book-scroll min-h-0 min-w-0 flex-1 overflow-y-auto pr-1 select-text"
            onWheel={(e) => e.stopPropagation()}
            onMouseDown={guardInteractive}
            onPointerDown={guardInteractive}
            onTouchStart={guardInteractive}
          >
            {children}
          </div>

          {/* Editorial Page Footer */}
          <footer className="mt-3.5 flex shrink-0 items-center justify-between gap-3 border-t border-[#EEEEEE] pt-2.5">
            <div className="flex min-w-0 items-center gap-2 font-sans text-xs text-[#737373]">
              <span className="font-serif truncate font-semibold text-[#171717]">
                The Journey
              </span>
              <span className="hidden text-[#EEEEEE] sm:inline">|</span>
              <span className="hidden truncate sm:inline">{authorName}</span>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="hidden h-0.5 w-7 rounded-full bg-[#171717] sm:inline-block" />
              <span className="font-sans text-xs font-medium tabular-nums text-[#737373]">
                {t.pagination.pageShort} <strong className="font-semibold text-[#171717]">{formattedPage}</strong> / {formattedTotal}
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
