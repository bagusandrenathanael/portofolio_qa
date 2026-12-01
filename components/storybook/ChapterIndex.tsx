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
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#172033]/40 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Daftar Isi Buku Portofolio"
    >
      <div
        className="flex h-full w-full max-w-sm flex-col border-l border-[#E5E7EB] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <BookMarked className="h-4 w-4 text-[#173B70]" />
            <div>
              <h3 className="font-serif text-base font-medium text-[#172033]">
                Daftar Isi Buku
              </h3>
              <p className="font-sans text-[11px] text-[#64748B]">
                Pilih bagian atau bab untuk berpindah langsung
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup daftar isi"
            className="btn-3d-secondary h-8 w-8 rounded-full p-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav
          aria-label="Navigasi daftar isi buku"
          className="book-scroll flex-1 overflow-y-auto bg-[#FAFAFA] p-4"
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
                        ? "border-[#2563EB] bg-[#EFF6FF] shadow-xs"
                        : "border-[#E5E7EB] bg-white hover:border-[#93C5FD] hover:bg-[#EFF6FF]/50"
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className={`font-sans text-[10px] font-semibold uppercase tracking-[0.18em] ${
                          isActive ? "text-[#2563EB]" : "text-[#173B70]"
                        }`}
                      >
                        {entry.chapterNumber}
                      </span>
                      <p className="mt-0.5 font-serif text-sm font-medium text-[#172033]">
                        {entry.title}
                      </p>
                      <p className="mt-0.5 truncate font-sans text-[11px] text-[#64748B]">
                        {entry.period}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 font-sans text-[10px] font-medium tabular-nums text-[#64748B]">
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
  );
}
