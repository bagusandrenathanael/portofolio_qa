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
  const progress =
    totalPages > 1 ? Math.round((currentPage / (totalPages - 1)) * 100) : 100;

  return (
    <div className="mt-5 w-full">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-4 py-3 shadow-xs sm:px-5">
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst || isFlipping}
          aria-label="Halaman sebelumnya"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#FAFAF8] px-4 py-2 font-sans text-xs font-medium text-[#172033] transition-all hover:border-[#2563EB] hover:bg-[#EAF1FC] hover:text-[#173B70] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Sebelumnya</span>
        </button>

        <div className="flex min-w-[160px] flex-1 flex-col items-center px-2">
          <div className="flex items-center gap-2 font-sans text-xs font-medium tabular-nums text-[#172033]">
            <span>
              Halaman <strong>{currentPage + 1}</strong> / {totalPages}
            </span>
            <span className="text-[#E5E7EB]">·</span>
            <span className="text-[#2563EB]">{progress}%</span>
          </div>
          <div
            className="mt-1.5 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-[#F3F5F8]"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres membaca buku portofolio"
          >
            <div
              className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
              style={{ width: `${Math.max(4, progress)}%` }}
            />
          </div>
          <span className="mt-1 hidden font-sans text-[10px] text-[#697386] md:inline">
            Tarik sudut kertas, geser layar, atau tekan tombol panah ← →
          </span>
        </div>

        <button
          type="button"
          onClick={onNext}
          disabled={isLast || isFlipping}
          aria-label="Halaman berikutnya"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#173B70] bg-[#173B70] px-4 py-2 font-sans text-xs font-medium text-white transition-all hover:border-[#2563EB] hover:bg-[#2563EB] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <span>Berikutnya</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
