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
    <nav
      aria-label="Navigasi halaman buku"
      className="relative z-30 mt-5 w-full"
    >
      <div className="card-3d flex flex-wrap items-center justify-between gap-3 px-3.5 py-3 sm:px-5">
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst || isFlipping}
          aria-label="Halaman sebelumnya"
          data-testid="book-prev-btn"
          className="btn-3d-secondary min-h-[42px] rounded-full px-4 py-2 font-sans text-xs font-semibold sm:px-5"
        >
          <ChevronLeft className="h-4 w-4 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
          <span>Sebelumnya</span>
        </button>

        <div className="flex min-w-[130px] flex-1 flex-col items-center px-2">
          <div className="flex items-center gap-2 font-sans text-xs font-medium tabular-nums text-[#171717]">
            <span data-testid="book-page-counter">
              Halaman <strong>{currentPage + 1}</strong> / {totalPages}
            </span>
            <span className="text-[#EEEEEE]">·</span>
            <span className="rounded-full bg-[#00FFFF] px-2 py-0.5 text-[11px] font-bold text-[#171717]">
              {progress}%
            </span>
          </div>
          <div
            className="mt-1.5 h-2 w-full max-w-[240px] overflow-hidden rounded-full border border-[#EEEEEE] bg-white"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres membaca buku portofolio"
          >
            <div
              className="h-full rounded-full bg-[#00FFFF] transition-all duration-300"
              style={{ width: `${Math.max(4, progress)}%` }}
            />
          </div>
          <span className="mt-1 hidden font-sans text-[11px] text-[#737373] md:inline">
            Geser layar sentuh, klik tombol navigasi, atau gunakan tombol ← →
          </span>
        </div>

        <button
          type="button"
          onClick={onNext}
          disabled={isLast || isFlipping}
          aria-label="Halaman berikutnya"
          data-testid="book-next-btn"
          className="btn-3d-primary min-h-[42px] rounded-full px-4 py-2 font-sans text-xs font-bold sm:px-5"
        >
          <span>Berikutnya</span>
          <ChevronRight className="h-4 w-4 shrink-0 text-[#171717]" />
        </button>
      </div>
    </nav>
  );
}
