"use client";

import { BookMarked, X } from "lucide-react";
import type { ChapterIndexEntry } from "@/types/storybook";

interface ChapterIndexProps {
  entries: ChapterIndexEntry[];
  activeChapterNumber: string;
  isOpen: boolean;
  onClose: () => void;
  onSelectPage: (pageIndex: number) => void;
}

export default function ChapterIndex({
  entries,
  activeChapterNumber,
  isOpen,
  onClose,
  onSelectPage,
}: ChapterIndexProps) {
  return (
    <>
      {/* Desktop & Mobile Slide-over / Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#252525]/45 backdrop-blur-xs"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Daftar Bab Buku Perjalanan"
        >
          <div
            className="flex h-full w-full max-w-sm flex-col border-l border-[#DED8CC] bg-[#F7F4ED] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#DED8CC] bg-[#EDE7DA] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <BookMarked className="h-4 w-4 text-[#2563EB]" />
                <div>
                  <h3 className="font-serif text-base font-medium text-[#252525]">
                    Daftar Bab
                  </h3>
                  <p className="font-sans text-[11px] text-[#77736D]">
                    Pilih bab untuk berpindah halaman langsung
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup daftar bab"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DED8CC] bg-[#F7F4ED] text-[#252525] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav
              aria-label="Navigasi bab storybook"
              className="book-scroll flex-1 overflow-y-auto p-4"
            >
              <ul className="space-y-2">
                {entries.map((entry) => {
                  const isActive = entry.chapterNumber === activeChapterNumber;
                  return (
                    <li key={entry.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectPage(entry.startPage);
                          onClose();
                        }}
                        aria-current={isActive ? "step" : undefined}
                        className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                          isActive
                            ? "border-[#2563EB] bg-[#EDE7DA] shadow-xs"
                            : "border-[#DED8CC] bg-[#F7F4ED] hover:border-[#2563EB]/50 hover:bg-[#EDE7DA]/60"
                        }`}
                      >
                        <div className="min-w-0">
                          <span
                            className={`font-sans text-[10px] font-semibold uppercase tracking-[0.18em] ${
                              isActive ? "text-[#2563EB]" : "text-[#77736D]"
                            }`}
                          >
                            {entry.chapterNumber}
                          </span>
                          <p className="mt-0.5 font-serif text-sm font-medium text-[#252525]">
                            {entry.title}
                          </p>
                          <p className="mt-0.5 truncate font-sans text-[11px] text-[#77736D]">
                            {entry.period}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full border border-[#DED8CC] bg-[#F7F4ED] px-2.5 py-0.5 font-sans text-[10px] font-medium tabular-nums text-[#77736D]">
                          Hal. {String(entry.startPage + 1).padStart(2, "0")}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
