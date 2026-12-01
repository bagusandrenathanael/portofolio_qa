"use client";

import { ArrowLeft, List } from "lucide-react";

interface ReadingProgressProps {
  currentPage: number;
  totalPages: number;
  activeChapterLabel: string;
  activeChapterNumber: string;
  onOpenChapters: () => void;
  onBackToPortfolio: () => void;
  fullscreenControl: React.ReactNode;
}

export default function ReadingProgress({
  currentPage,
  totalPages,
  activeChapterLabel,
  activeChapterNumber,
  onOpenChapters,
  onBackToPortfolio,
  fullscreenControl,
}: ReadingProgressProps) {
  const progress =
    totalPages > 1 ? Math.round((currentPage / (totalPages - 1)) * 100) : 100;

  return (
    <div className="mb-6 rounded-2xl border border-[#DED8CC] bg-[#F7F4ED] p-4 shadow-xs sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left: Active Chapter & Back to Portfolio */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#DED8CC] bg-[#EDE7DA] px-3 py-1.5 font-sans text-xs font-medium text-[#252525] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Kembali ke Portofolio</span>
            <span className="sm:hidden">Portofolio</span>
          </button>

          <div className="min-w-0">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
              {activeChapterNumber}
            </p>
            <p className="truncate font-serif text-sm font-medium text-[#252525]">
              {activeChapterLabel}
            </p>
          </div>
        </div>

        {/* Right: Chapter Index + Fullscreen Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenChapters}
            aria-label="Buka daftar bab"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DED8CC] bg-[#EDE7DA] px-3.5 py-1.5 font-sans text-xs font-medium text-[#252525] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <List className="h-3.5 w-3.5" />
            <span>Daftar Bab</span>
          </button>

          {fullscreenControl}
        </div>
      </div>

      {/* Sleek Editorial Reading Progress Bar */}
      <div className="mt-3.5 flex items-center gap-3">
        <div
          className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E8E0D2]"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progres membaca buku karier"
        >
          <div
            className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
            style={{ width: `${Math.max(4, progress)}%` }}
          />
        </div>
        <span className="shrink-0 font-sans text-[11px] font-medium tabular-nums text-[#77736D]">
          {progress}% · {currentPage + 1}/{totalPages}
        </span>
      </div>
    </div>
  );
}
