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
        className="paper-texture relative h-full w-full overflow-hidden rounded-r-xl border border-[#E5E7EB] text-[#172033] select-none"
      >
        {/* Subtle left spine crease shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[#172033]/[0.06] via-[#172033]/[0.015] to-transparent"
        />
        {/* Subtle right page edge bevel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-2 bg-gradient-to-l from-[#172033]/[0.03] to-transparent"
        />

        <div className="relative flex h-full w-full min-w-0 flex-col px-5 py-4 sm:px-8 sm:py-6">
          {/* Editorial Page Header (pr-8 keeps safe clearance from the top-right silk bookmark!) */}
          <header className="mb-3.5 flex shrink-0 items-center justify-between gap-2 border-b border-[#E5E7EB] pb-2.5 pr-8">
            <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
              <span className="shrink-0 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-[#173B70]">
                {chapterNumber}
              </span>
              {showSectionName && (
                <>
                  <span className="text-[#E5E7EB]">·</span>
                  <span className="truncate font-sans text-[10px] font-medium uppercase tracking-[0.1em] text-[#64748B]">
                    {sectionName}
                  </span>
                </>
              )}
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-2 py-0.5 font-sans text-[9px] font-semibold text-[#173B70] sm:px-2.5 sm:text-[10px]">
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
          <footer className="mt-3.5 flex shrink-0 items-center justify-between gap-3 border-t border-[#E5E7EB] pt-2.5">
            <div className="flex min-w-0 items-center gap-2 font-sans text-[11px] text-[#64748B]">
              <span className="truncate font-semibold text-[#173B70]">
                The Journey
              </span>
              <span className="hidden text-[#E5E7EB] sm:inline">|</span>
              <span className="hidden truncate sm:inline">{authorName}</span>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="hidden h-px w-8 bg-[#E5E7EB] sm:inline-block" />
              <span className="font-sans text-[11px] font-medium tabular-nums text-[#64748B]">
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
