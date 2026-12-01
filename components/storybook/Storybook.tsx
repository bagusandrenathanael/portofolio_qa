"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { BookOpen, Download, List, Menu, Settings, X } from "lucide-react";
import BookNavigation from "@/components/storybook/BookNavigation";
import ChapterIndex from "@/components/storybook/ChapterIndex";
import FullscreenControl from "@/components/storybook/FullscreenControl";
import ProjectImageViewer from "@/components/projects/ProjectImageViewer";
import type { FlipBookHandle } from "@/components/storybook/FlipBookCanvas";
import { getActiveChapterForPage } from "@/lib/storybook-utils";
import type {
  Education,
  Experience,
  MediaAsset,
  Profile,
  Project,
  SkillCategory,
} from "@/types/portfolio";
import type { BookSectionPages, Chapter, ChapterIndexEntry } from "@/types/storybook";

const FlipBookCanvas = dynamic(
  () => import("@/components/storybook/FlipBookCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="book-stage-shadow cover-texture mx-auto flex h-[640px] w-full max-w-[780px] flex-col items-center justify-center rounded-md border border-[#E5E7EB] p-8 text-center">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#2563EB]">
          The Journey — White Elegant Editorial
        </p>
        <p className="mt-2 font-serif text-2xl text-[#172033]">
          Membuka Buku Portofolio...
        </p>
      </div>
    ),
  },
);

interface StorybookProps {
  profile: Profile;
  education: Education;
  skills: SkillCategory[];
  experiences: Experience[];
  projects: Project[];
  chapters: Chapter[];
  chapterIndex: ChapterIndexEntry[];
  sectionPages: BookSectionPages;
}

export default function Storybook({
  profile,
  education,
  skills,
  experiences,
  projects,
  chapters,
  chapterIndex,
  sectionPages,
}: StorybookProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const flipBookRef = useRef<FlipBookHandle | null>(null);
  const flipTimeoutRef = useRef<number | null>(null);

  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [chapterDrawerOpen, setChapterDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [previewImage, setPreviewImage] = useState<MediaAsset | null>(null);
  const [bookSize, setBookSize] = useState({ width: 780, height: 640 });

  const totalPages = chapters.length;

  const reducedMotion = useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", onStoreChange);
      return () => media.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

  // Responsive single-page book dimensions for Desktop, Tablet, and Mobile
  useEffect(() => {
    const computeDimensions = () => {
      const stageWidth = stageRef.current?.clientWidth || window.innerWidth - 32;
      const vh = window.innerHeight;

      let width: number;
      let height: number;

      if (stageWidth < 520) {
        // Mobile: crisp full-width single editorial page
        width = Math.max(296, Math.min(stageWidth - 10, 460));
        height = Math.max(540, Math.min(vh - (isFullscreen ? 150 : 195), 650));
      } else if (stageWidth < 860) {
        // Tablet: balanced editorial single page
        width = Math.min(stageWidth - 28, 660);
        height = Math.max(590, Math.min(vh - (isFullscreen ? 150 : 195), 690));
      } else {
        // Desktop: generous White Editorial single page centered on stage
        width = isFullscreen ? Math.min(860, stageWidth - 64) : Math.min(800, stageWidth - 40);
        height = isFullscreen
          ? Math.max(620, Math.min(vh - 155, 760))
          : Math.max(600, Math.min(vh - 200, 690));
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
        // Fallback fixed fullscreen overlay remains active
      }
    } else {
      setIsFullscreen(false);
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        }
      } catch {
        // Ignore
      }
    }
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
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          return;
        }
        if (isFullscreen) {
          void handleToggleFullscreen();
        }
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        handleNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    chapterDrawerOpen,
    mobileMenuOpen,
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

  const navSections = useMemo(
    () => [
      { id: "hero", label: "Beranda", page: sectionPages.hero },
      { id: "about", label: "Tentang Saya", page: sectionPages.about },
      { id: "skills", label: "Keahlian Teknis", page: sectionPages.skills },
      { id: "experience", label: "Pengalaman", page: sectionPages.experience },
      { id: "projects", label: "Proyek", page: sectionPages.projects },
      { id: "contact", label: "Kontak", page: sectionPages.contact },
    ],
    [sectionPages],
  );

  const activeNavId = useMemo(() => {
    if (currentPage === sectionPages.hero) return "hero";
    if (currentPage === sectionPages.about) return "about";
    if (currentPage === sectionPages.skills) return "skills";
    if (currentPage >= sectionPages.contact) return "contact";
    if (currentPage >= sectionPages.projects) return "projects";
    return "experience";
  }, [currentPage, sectionPages]);

  const shortBrand = profile.name.split(" ").slice(0, 2).join(" ");
  const flipKey = `${bookSize.width}x${bookSize.height}-${reducedMotion ? "r" : "n"}`;

  return (
    <div
      ref={containerRef}
      className={
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#F3F5F8] text-[#172033]"
          : "flex min-h-screen flex-col bg-[#F3F5F8] text-[#172033]"
      }
    >
      {/* Semantic SSR summary for search engines & instant initial document verification */}
      <div className="sr-only">
        <h1>{profile.name} — {profile.professionalTitle}</h1>
        <p>The Journey — A Career Storybook</p>
        <p>Jelajahi Perjalanan Saya</p>
        <p>Keahlian Teknis</p>
      </div>

      {/* White Elegant Editorial Top Navigation Bar (Synced directly to Book Pages) */}
      <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => handleSelectPage(sectionPages.hero)}
            className="group flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#EAF1FC] text-[#173B70] transition-colors group-hover:bg-[#173B70] group-hover:text-white">
              <BookOpen className="h-4 w-4" strokeWidth={1.8} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-base font-semibold tracking-tight text-[#172033]">
                {shortBrand}
              </span>
              <span className="mt-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#697386]">
                The Journey
              </span>
            </span>
          </button>

          {/* Desktop Section Tabs (Synced with Book Pages) */}
          <nav aria-label="Navigasi halaman buku" className="hidden items-center gap-1 md:flex">
            {navSections.map((item) => {
              const isActive = activeNavId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPage(item.page)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-full px-3 py-1.5 font-sans text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? "bg-[#EAF1FC] text-[#173B70] font-semibold"
                      : "text-[#697386] hover:bg-[#F3F5F8] hover:text-[#172033]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Daftar Isi, Fullscreen, Unduh CV, Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setChapterDrawerOpen(true)}
              aria-label="Buka daftar isi buku"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#FAFAF8] px-3 py-1.5 font-sans text-xs font-medium text-[#172033] transition-colors hover:border-[#2563EB] hover:bg-[#EAF1FC] hover:text-[#173B70]"
            >
              <List className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Daftar Isi</span>
            </button>

            <FullscreenControl
              isFullscreen={isFullscreen}
              onToggle={() => void handleToggleFullscreen()}
            />

            <a
              href={profile.cvUrl}
              download={profile.cvUrl.endsWith(".pdf") ? "Andre-Nathanael-CV.pdf" : undefined}
              target={
                profile.cvUrl.startsWith("http") || profile.cvUrl.startsWith("data:")
                  ? "_blank"
                  : undefined
              }
              rel={
                profile.cvUrl.startsWith("http") || profile.cvUrl.startsWith("data:")
                  ? "noreferrer"
                  : undefined
              }
              className="hidden items-center gap-1.5 rounded-full bg-[#173B70] px-3.5 py-1.5 font-sans text-xs font-medium text-white transition-colors hover:bg-[#2563EB] sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#FAFAF8] text-[#172033] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E5E7EB] bg-white px-4 py-4 md:hidden">
            <nav aria-label="Navigasi seluler" className="grid grid-cols-2 gap-2">
              {navSections.map((item) => {
                const isActive = activeNavId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      handleSelectPage(item.page);
                      setMobileMenuOpen(false);
                    }}
                    className={`rounded-xl border px-3 py-2 text-left font-sans text-xs font-medium ${
                      isActive
                        ? "border-[#2563EB] bg-[#EAF1FC] text-[#173B70]"
                        : "border-[#E5E7EB] bg-[#FAFAF8] text-[#172033]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
            <a
              href={profile.cvUrl}
              download={profile.cvUrl.endsWith(".pdf") ? "Andre-Nathanael-CV.pdf" : undefined}
              target={
                profile.cvUrl.startsWith("http") || profile.cvUrl.startsWith("data:")
                  ? "_blank"
                  : undefined
              }
              rel={
                profile.cvUrl.startsWith("http") || profile.cvUrl.startsWith("data:")
                  ? "noreferrer"
                  : undefined
              }
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#173B70] px-4 py-2.5 font-sans text-xs font-medium text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh CV</span>
            </a>
          </div>
        )}
      </header>

      {/* Main Full-Book Reading Desk */}
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-3 py-5 sm:px-6 sm:py-7">
        {/* Single-Page 3D White Elegant Editorial Book Stage */}
        <div
          ref={stageRef}
          className="relative flex w-full flex-col items-center justify-center pt-2"
        >
          <FlipBookCanvas
            key={flipKey}
            bookRef={flipBookRef}
            width={bookSize.width}
            height={bookSize.height}
            startPage={currentPage}
            flippingTime={reducedMotion ? 120 : 720}
            profile={profile}
            education={education}
            skills={skills}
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
            onExploreJourney={() => handleSelectPage(sectionPages.experience)}
            onStartReading={() => handleNext()}
            onPreviewImage={(img) => setPreviewImage(img)}
            onGoToContact={() => handleSelectPage(sectionPages.contact)}
          />
        </div>

        {/* Bottom Book Pagination & Progress Bar */}
        <div className="w-full" style={{ maxWidth: Math.max(bookSize.width, 320) }}>
          <BookNavigation
            currentPage={currentPage}
            totalPages={totalPages}
            isFlipping={isFlipping}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </div>
      </main>

      {/* Subtle Editorial Footer / CMS Access */}
      {!isFullscreen && (
        <footer className="border-t border-[#E5E7EB] bg-white/80">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-[11px] text-[#697386] sm:px-6">
            <p className="font-sans">
              © {new Date().getFullYear()}{" "}
              <strong className="font-medium text-[#172033]">{profile.name}</strong> ·{" "}
              <span className="font-serif italic">The Journey — A Career Storybook</span>
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => handleSelectPage(sectionPages.contact)}
                className="font-sans font-medium text-[#173B70] hover:text-[#2563EB] hover:underline"
              >
                Kontak
              </button>
              <a
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#FAFAF8] px-3 py-1 font-sans font-medium text-[#172033] transition-colors hover:border-[#2563EB] hover:text-[#173B70]"
              >
                <Settings className="h-3 w-3" />
                <span>Kelola CMS</span>
              </a>
            </div>
          </div>
        </footer>
      )}

      {/* Daftar Isi / Chapter Index Drawer */}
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
    </div>
  );
}
