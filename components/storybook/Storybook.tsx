"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import BookNavigation from "@/components/storybook/BookNavigation";
import ChapterIndex from "@/components/storybook/ChapterIndex";
import FullscreenControl from "@/components/storybook/FullscreenControl";
import ReadingProgress from "@/components/storybook/ReadingProgress";
import ProjectImageViewer from "@/components/projects/ProjectImageViewer";
import type { FlipBookHandle } from "@/components/storybook/FlipBookCanvas";
import { getActiveChapterForPage } from "@/lib/storybook-utils";
import type { Education, Experience, MediaAsset, Profile, Project } from "@/types/portfolio";
import type { Chapter, ChapterIndexEntry } from "@/types/storybook";

const FlipBookCanvas = dynamic(
  () => import("@/components/storybook/FlipBookCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="book-stage-shadow cover-texture mx-auto flex h-[640px] w-full max-w-[580px] flex-col items-center justify-center rounded-md border border-[#DED8CC] p-8 text-center">
        <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#2563EB]">
          The Journey
        </p>
        <p className="mt-2 font-serif text-2xl text-[#252525]">
          Menyiapkan Buku Perjalanan...
        </p>
      </div>
    ),
  },
);

interface StorybookProps {
  profile: Profile;
  education: Education;
  experiences: Experience[];
  projects: Project[];
  chapters: Chapter[];
  chapterIndex: ChapterIndexEntry[];
}

export default function Storybook({
  profile,
  education,
  experiences,
  projects,
  chapters,
  chapterIndex,
}: StorybookProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const flipBookRef = useRef<FlipBookHandle | null>(null);
  const flipTimeoutRef = useRef<number | null>(null);

  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [chapterDrawerOpen, setChapterDrawerOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [previewImage, setPreviewImage] = useState<MediaAsset | null>(null);
  const [bookSize, setBookSize] = useState({ width: 580, height: 690 });

  const totalPages = chapters.length;

  // Respect prefers-reduced-motion using React 19 idiomatic external store subscription
  const reducedMotion = useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", onStoreChange);
      return () => media.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

  // Compute responsive single-page book dimensions cleanly with zero horizontal overflow
  useEffect(() => {
    const computeDimensions = () => {
      const stageWidth = stageRef.current?.clientWidth || window.innerWidth - 32;
      const vh = window.innerHeight;

      let width: number;
      let height: number;

      if (stageWidth < 500) {
        // Mobile: single full-width comfortable reading page
        width = Math.max(290, Math.min(stageWidth - 4, 440));
        height = Math.max(540, Math.min(vh - (isFullscreen ? 175 : 190), 630));
      } else if (stageWidth < 820) {
        // Tablet: balanced single editorial page
        width = Math.min(stageWidth - 24, 540);
        height = Math.max(620, Math.min(vh - (isFullscreen ? 165 : 185), 700));
      } else {
        // Desktop: centered luxury editorial single page
        width = isFullscreen ? Math.min(660, stageWidth - 80) : 600;
        height = isFullscreen
          ? Math.max(660, Math.min(vh - 175, 760))
          : Math.max(660, Math.min(vh - 190, 720));
      }

      setBookSize((prev) =>
        Math.abs(prev.width - Math.round(width)) > 8 ||
        Math.abs(prev.height - Math.round(height)) > 8
          ? { width: Math.round(width), height: Math.round(height) }
          : prev,
      );
    };

    computeDimensions();
    const observer = new ResizeObserver(computeDimensions);
    if (stageRef.current) observer.observe(stageRef.current);
    window.addEventListener("resize", computeDimensions);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", computeDimensions);
    };
  }, [isFullscreen]);

  // Sync native browser fullscreen exit
  useEffect(() => {
    const handleFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  const clearFlipLock = useCallback(() => {
    if (flipTimeoutRef.current) {
      window.clearTimeout(flipTimeoutRef.current);
      flipTimeoutRef.current = null;
    }
    setIsFlipping(false);
  }, []);

  const lockFlipBriefly = useCallback(() => {
    setIsFlipping(true);
    if (flipTimeoutRef.current) window.clearTimeout(flipTimeoutRef.current);
    flipTimeoutRef.current = window.setTimeout(() => {
      setIsFlipping(false);
      flipTimeoutRef.current = null;
    }, reducedMotion ? 260 : 950);
  }, [reducedMotion]);

  const handleNext = useCallback(() => {
    if (isFlipping || currentPage >= totalPages - 1) return;
    lockFlipBriefly();
    flipBookRef.current?.flipNext();
  }, [isFlipping, currentPage, totalPages, lockFlipBriefly]);

  const handlePrev = useCallback(() => {
    if (isFlipping || currentPage <= 0) return;
    lockFlipBriefly();
    flipBookRef.current?.flipPrev();
  }, [isFlipping, currentPage, lockFlipBriefly]);

  const handleSelectPage = useCallback(
    (targetPage: number) => {
      if (targetPage < 0 || targetPage >= totalPages) return;
      if (targetPage === currentPage) return;
      clearFlipLock();
      const distance = Math.abs(targetPage - currentPage);
      if (distance === 1) {
        lockFlipBriefly();
        if (targetPage > currentPage) flipBookRef.current?.flipNext();
        else flipBookRef.current?.flipPrev();
      } else {
        // Direct jump to chapter start page while staying synchronized
        flipBookRef.current?.turnToPage(targetPage);
        setCurrentPage(targetPage);
      }
    },
    [currentPage, totalPages, clearFlipLock, lockFlipBriefly],
  );

  const handleToggleFullscreen = useCallback(async () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      try {
        if (containerRef.current?.requestFullscreen) {
          await containerRef.current.requestFullscreen();
        }
      } catch {
        // Graceful fallback: fixed full-viewport reading mode remains active via state
      }
    } else {
      setIsFullscreen(false);
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        }
      } catch {
        // Ignore if already exited
      }
    }
  }, [isFullscreen]);

  const handleBackToPortfolio = useCallback(async () => {
    if (isFullscreen) {
      setIsFullscreen(false);
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
      } catch {
        // Ignore
      }
    }
    const hero = document.getElementById("beranda");
    hero?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [isFullscreen]);

  const handleGoToContact = useCallback(async () => {
    if (isFullscreen) {
      setIsFullscreen(false);
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
      } catch {
        // Ignore
      }
    }
    const contact = document.getElementById("kontak");
    contact?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [isFullscreen]);

  // Keyboard navigation: ArrowRight, ArrowLeft, Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isFormField =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (isFormField || previewImage) return;

      if (event.key === "Escape") {
        if (chapterDrawerOpen) {
          setChapterDrawerOpen(false);
          return;
        }
        if (isFullscreen) {
          void handleToggleFullscreen();
        }
        return;
      }

      if (event.key === "ArrowRight") {
        // Only hijack arrows when storybook is visible in viewport or fullscreen
        const rect = containerRef.current?.getBoundingClientRect();
        const inView =
          isFullscreen ||
          (rect && rect.top < window.innerHeight * 0.8 && rect.bottom > window.innerHeight * 0.2);
        if (inView) {
          event.preventDefault();
          handleNext();
        }
      } else if (event.key === "ArrowLeft") {
        const rect = containerRef.current?.getBoundingClientRect();
        const inView =
          isFullscreen ||
          (rect && rect.top < window.innerHeight * 0.8 && rect.bottom > window.innerHeight * 0.2);
        if (inView) {
          event.preventDefault();
          handlePrev();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    chapterDrawerOpen,
    isFullscreen,
    previewImage,
    handleNext,
    handlePrev,
    handleToggleFullscreen,
  ]);

  const activeChapter = useMemo(
    () => getActiveChapterForPage(currentPage, chapters, chapterIndex),
    [currentPage, chapters, chapterIndex],
  );

  const flipKey = `${bookSize.width}x${bookSize.height}-${reducedMotion ? "r" : "n"}`;

  return (
    <section
      id="storybook"
      ref={containerRef}
      className={
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#E8E0D2] px-4 py-4 sm:px-8 sm:py-6"
          : "border-b border-[#DED8CC] bg-[#E8E0D2]/55 py-20 md:py-28"
      }
    >
      <div
        className={`mx-auto w-full ${
          isFullscreen ? "flex max-w-4xl flex-1 flex-col justify-center" : "max-w-5xl px-4 sm:px-8"
        }`}
      >
        {!isFullscreen && (
          <SectionHeading
            eyebrow="Career Storybook"
            title="The Journey — Buku Perjalanan Karier"
            description="Jelajahi perjalanan profesional saya halaman demi halaman layaknya membaca buku editorial. Balik halaman dengan tombol navigasi, menarik sudut kertas, menggeser di layar sentuh, atau memilih bab secara langsung."
            indexLabel="Bagian 03 — Buku Interaktif"
          />
        )}

        {/* Quick Chapter Pills (Desktop & Tablet) */}
        <div
          aria-label="Pintasan bab"
          className="mb-4 flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none"
        >
          {chapterIndex.map((entry) => {
            const active = entry.chapterNumber === activeChapter.chapterNumber;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => handleSelectPage(entry.startPage)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 font-sans text-[11px] font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  active
                    ? "border-[#2563EB] bg-[#2563EB] text-white shadow-xs"
                    : "border-[#DED8CC] bg-[#F7F4ED] text-[#77736D] hover:border-[#2563EB]/50 hover:text-[#252525]"
                }`}
              >
                {entry.chapterNumber === "SAMPUL"
                  ? "Sampul"
                  : `${entry.chapterNumber} · ${entry.title}`}
              </button>
            );
          })}
        </div>

        {/* Reading Progress Bar + Chapter Drawer Trigger + Fullscreen Control */}
        <ReadingProgress
          currentPage={currentPage}
          totalPages={totalPages}
          activeChapterLabel={activeChapter.title}
          activeChapterNumber={activeChapter.chapterNumber}
          onOpenChapters={() => setChapterDrawerOpen(true)}
          onBackToPortfolio={handleBackToPortfolio}
          fullscreenControl={
            <FullscreenControl
              isFullscreen={isFullscreen}
              onToggle={() => void handleToggleFullscreen()}
            />
          }
        />

        {/* Single-Page 3D FlipBook Stage */}
        <div
          ref={stageRef}
          className="relative flex w-full flex-col items-center justify-center py-2"
        >
          <FlipBookCanvas
            key={flipKey}
            bookRef={flipBookRef}
            width={bookSize.width}
            height={bookSize.height}
            startPage={currentPage}
            flippingTime={reducedMotion ? 120 : 750}
            profile={profile}
            education={education}
            experiences={experiences}
            projects={projects}
            chapters={chapters}
            onFlip={(pageIndex) => {
              setCurrentPage(pageIndex);
            }}
            onChangeState={(state) => {
              if (state === "flipping") {
                setIsFlipping(true);
              } else if (state === "read") {
                clearFlipLock();
              }
            }}
            onStartReading={() => handleNext()}
            onPreviewImage={(img) => setPreviewImage(img)}
            onGoToContact={() => void handleGoToContact()}
          />
        </div>

        {/* Bottom Prev/Next Navigation */}
        <BookNavigation
          currentPage={currentPage}
          totalPages={totalPages}
          isFlipping={isFlipping}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>

      {/* Chapter Index Drawer */}
      <ChapterIndex
        entries={chapterIndex}
        activeChapterNumber={activeChapter.chapterNumber}
        isOpen={chapterDrawerOpen}
        onClose={() => setChapterDrawerOpen(false)}
        onSelectPage={handleSelectPage}
      />

      {/* Project Image Lightbox Viewer */}
      <ProjectImageViewer
        image={previewImage}
        onClose={() => setPreviewImage(null)}
      />
    </section>
  );
}
