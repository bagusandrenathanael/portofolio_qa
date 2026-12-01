"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface BookNavigationProps {
  currentPage: number;
  totalPages: number;
  isFlipping: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export default function BookNavigation({
  currentPage,
  totalPages,
  isFlipping,
  onPrev,
  onNext,
}: BookNavigationProps) {
  const isFirst = currentPage <= 0;
  const isLast = currentPage >= totalPages - 1;

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        onClick={onPrev}
        disabled={isFirst || isFlipping}
        aria-label="Halaman sebelumnya"
        className="inline-flex items-center gap-2 rounded-full border border-[#DED8CC] bg-[#F7F4ED] px-4 py-2.5 font-sans text-xs font-medium text-[#252525] shadow-xs transition-all hover:border-[#2563EB] hover:text-[#2563EB] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:px-5"
      >
        <ChevronLeft className="h-4 w-4" />
        <span>Sebelumnya</span>
      </button>

      <div className="flex flex-col items-center text-center">
        <span className="font-sans text-xs font-medium tabular-nums text-[#252525]">
          Halaman {currentPage + 1} <span className="text-[#77736D]">dari</span> {totalPages}
        </span>
        <span className="mt-0.5 hidden font-sans text-[11px] text-[#77736D] sm:inline">
          Tarik sudut halaman, geser, atau gunakan tombol panah ← →
        </span>
      </div>

      <button
        type="button"
        onClick={onNext}
        disabled={isLast || isFlipping}
        aria-label="Halaman berikutnya"
        className="inline-flex items-center gap-2 rounded-full border border-[#2563EB] bg-[#2563EB] px-4 py-2.5 font-sans text-xs font-medium text-white shadow-xs transition-all hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:px-5"
      >
        <span>Berikutnya</span>
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
