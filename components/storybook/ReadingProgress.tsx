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
    <div className="card-3d mb-6 p-4 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left: Active Chapter & Back to Portfolio */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="btn-3d-secondary shrink-0 rounded-full px-3 py-1.5 font-sans text-xs font-semibold"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
            <span className="hidden sm:inline">Kembali ke Portofolio</span>
            <span className="sm:hidden">Portofolio</span>
          </button>

          <div className="min-w-0">
            <p className="font-chapter text-[10px] uppercase text-[#171717]">
              {activeChapterNumber}
            </p>
            <p className="truncate font-serif text-sm font-semibold text-[#171717]">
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
            className="btn-3d-secondary rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold"
          >
            <List className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
            <span>Daftar Bab</span>
          </button>

          {fullscreenControl}
        </div>
      </div>

      {/* Pure White × Neon Cyan Reading Progress Bar */}
      <div className="mt-3.5 flex items-center gap-3">
        <div
          className="h-2 flex-1 overflow-hidden rounded-full border border-[#EEEEEE] bg-white"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progres membaca buku karier"
        >
          <div
            className="h-full rounded-full bg-[#00FFFF] transition-all duration-300"
            style={{ width: `${Math.max(4, progress)}%` }}
          />
        </div>
        <span className="shrink-0 font-sans text-xs font-semibold tabular-nums text-[#737373]">
          {progress}% · {currentPage + 1}/{totalPages}
        </span>
      </div>
    </div>
  );
}
