"use client";

import { BookMarked, X } from "lucide-react";
import { useLanguage } from "@/components/storybook/LanguageContext";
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
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#171717]/35 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.toc.title}
    >
      <div
        className="flex h-full w-full max-w-sm flex-col border-l border-[#EEEEEE] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EEEEEE] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#EEEEEE] bg-[#171717] text-[#FFFFFF]">
              <BookMarked className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-serif text-base font-semibold text-[#171717]">
                {t.toc.title}
              </h3>
              <p className="font-sans text-[11px] text-[#737373]">
                {t.toc.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.toc.close}
            className="btn-3d-secondary h-8 w-8 rounded-full p-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav
          aria-label={t.toc.title}
          className="book-scroll flex-1 overflow-y-auto bg-white p-4"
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
                    className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
                      isActive
                        ? "border-[#171717] bg-[#171717] text-[#FFFFFF] shadow-xs"
                        : "border-[#EEEEEE] bg-white hover:border-[#171717]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className={`font-chapter text-[10px] uppercase tracking-[0.08em] ${
                          isActive ? "text-[#E5E5E5]" : "text-[#525252]"
                        }`}
                      >
                        {entry.chapterNumber}
                      </span>
                      <p
                        className={`mt-0.5 font-serif text-sm font-semibold ${
                          isActive ? "text-[#FFFFFF]" : "text-[#171717]"
                        }`}
                      >
                        {entry.title}
                      </p>
                      <p
                        className={`mt-0.5 truncate font-sans text-[11px] ${
                          isActive ? "text-[#D4D4D4]" : "text-[#737373]"
                        }`}
                      >
                        {entry.period}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 font-sans text-[10px] font-semibold tabular-nums ${
                        isActive
                          ? "border-[#171717]/20 bg-white text-[#171717]"
                          : "border-[#EEEEEE] bg-white text-[#737373]"
                      }`}
                    >
                      {t.pagination.pageShort} {String(entry.startPage + 1).padStart(2, "0")}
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
