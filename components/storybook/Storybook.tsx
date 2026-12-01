"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { BookOpen, Download, List, Menu, X } from "lucide-react";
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
      <div className="book-3d-shell cover-texture mx-auto flex h-[560px] w-full max-w-[780px] flex-col items-center justify-center rounded-r-xl border border-[#E5E7EB] p-8 text-center">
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
  const currentPageRef = useRef(0);

  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [chapterDrawerOpen, setChapterDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [previewImage, setPreviewImage] = useState<MediaAsset | null>(null);
  const [bookSize, setBookSize] = useState({ width: 780, height: 600, startPage: 0 });

  const totalPages = chapters.length;

  useEffect(() => {
    currentPageRef.current = currentPage;
  }, [currentPage]);

  const reducedMotion = useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", onStoreChange);
      return () => media.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

  // Responsive single-page dimensions across Desktop (1920..1280), Tablet (1024..768), and Mobile (430..360)
  useEffect(() => {
    const computeDimensions = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const stageWidth = stageRef.current?.clientWidth || vw - 24;

      let width: number;
      let height: number;

      if (vw < 640) {
        // Mobile (360–430+): single full-width comfortable reading page, leaves room for 3D spine + stack
        width = Math.max(280, Math.min(stageWidth - 26, 420));
        height = Math.max(500, Math.min(vh - (isFullscreen ? 140 : 195), 620));
      } else if (vw < 1024) {
        // Tablet (768–1023): well-proportioned single editorial page
        width = Math.max(520, Math.min(stageWidth - 44, 700));
        height = Math.max(540, Math.min(vh - (isFullscreen ? 140 : 195), 720));
      } else {
        // Desktop (1280x720, 1366x768, 1440x900, 1600x900, 1920x1080)
        const maxBookW = isFullscreen ? 860 : 820;
        width = Math.max(660, Math.min(stageWidth - 48, maxBookW));
        const verticalChrome = isFullscreen ? 148 : 206;
        height = Math.max(500, Math.min(vh - verticalChrome, isFullscreen ? 760 : 680));
      }

      setBookSize((prev) =>
        Math.abs(prev.width - Math.round(width)) > 10 ||
        Math.abs(prev.height - Math.round(height)) > 10
          ? {
              width: Math.round(width),
              height: Math.round(height),
              startPage: currentPageRef.current,
            }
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
    }, reducedMotion ? 220 : 820);
  }, [reducedMotion]);

  const handleNext = useCallback(() => {
    if (isFlipping || currentPage >= totalPages - 1) return;
    const started = flipBookRef.current?.flipNext();
    if (started) {
      lockFlipBriefly();
    }
  }, [isFlipping, currentPage, totalPages, lockFlipBriefly]);

  const handlePrev = useCallback(() => {
    if (isFlipping || currentPage <= 0) return;
    const started = flipBookRef.current?.flipPrev();
    if (started) {
      lockFlipBriefly();
    }
  }, [isFlipping, currentPage, lockFlipBriefly]);

  const handleSelectPage = useCallback(
    (targetPage: number) => {
      const clamped = Math.max(0, Math.min(totalPages - 1, targetPage));
      if (clamped === currentPage) return;
      clearFlipLock();
      const distance = Math.abs(clamped - currentPage);
      if (distance === 1) {
        const started =
          clamped > currentPage
            ? flipBookRef.current?.flipNext()
            : flipBookRef.current?.flipPrev();
        if (started) lockFlipBriefly();
      } else {
        const turned = flipBookRef.current?.turnToPage(clamped);
        if (turned) {
          setCurrentPage(clamped);
        }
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
        // Graceful CSS full-viewport overlay remains active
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
          ? "fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#FAFAFA] text-[#172033]"
          : "flex min-h-screen flex-col bg-[#FAFAFA] text-[#172033]"
      }
    >
      {/* Semantic SSR summary */}
      <div className="sr-only">
        <h1>
          {profile.name} — {profile.professionalTitle}
        </h1>
        <p>The Journey — Anime Manga Storybook Portfolio</p>
        <p>Jelajahi Perjalanan Saya</p>
        <p>Keahlian Teknis</p>
      </div>

      {/* Pure White Editorial Top Navigation Bar (z-40, never overlapped) */}
      <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => handleSelectPage(sectionPages.hero)}
            className="group flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#EFF6FF] text-[#173B70] transition-colors group-hover:bg-[#173B70] group-hover:text-white">
              <BookOpen className="h-4 w-4" strokeWidth={1.8} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-base font-semibold tracking-tight text-[#172033]">
                {shortBrand}
              </span>
              <span className="mt-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#64748B]">
                The Journey
              </span>
            </span>
          </button>

          {/* Desktop Section Tabs (Synced with Book Pages — lg+ to prevent Tablet 768px clipping) */}
          <nav aria-label="Navigasi bagian portofolio" className="hidden items-center gap-1 lg:flex">
            {navSections.map((item) => {
              const isActive = activeNavId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPage(item.page)}
                  aria-current={isActive ? "page" : undefined}
                  data-testid={`nav-${item.id}`}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 font-sans text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? "bg-[#EFF6FF] font-semibold text-[#173B70] shadow-[inset_0_0_0_1px_#BFDBFE]"
                      : "text-[#64748B] hover:bg-[#FAFAFA] hover:text-[#172033]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Daftar Isi, Fullscreen, Unduh CV, Mobile/Tablet Menu */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setChapterDrawerOpen(true)}
              aria-label="Buka daftar isi buku"
              data-testid="book-toc-btn"
              className="btn-3d-secondary min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 font-sans text-xs font-medium"
            >
              <List className="h-3.5 w-3.5 shrink-0" />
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
              className="btn-3d-primary hidden min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 font-sans text-xs font-medium sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <span>Unduh CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileMenuOpen}
              data-testid="mobile-menu-btn"
              className="btn-3d-secondary h-9 w-9 shrink-0 rounded-full p-0 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E5E7EB] bg-white px-4 py-4 shadow-md lg:hidden">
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
                    className={`rounded-xl border px-3 py-2.5 text-left font-sans text-xs font-medium ${
                      isActive
                        ? "border-[#2563EB] bg-[#EFF6FF] text-[#173B70]"
                        : "border-[#E5E7EB] bg-white text-[#172033]"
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
              className="btn-3d-primary mt-3 flex min-h-[42px] w-full rounded-full px-4 py-2.5 font-sans text-xs font-medium"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh CV</span>
            </a>
          </div>
        )}
      </header>

      {/* Main Full-Book Reading Desk */}
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-3 py-4 sm:px-6 sm:py-6">
        {/* Single-Page Realistic 3D White Book Stage (z-10, isolated below z-30 nav controls) */}
        <div
          ref={stageRef}
          className="relative z-10 flex w-full flex-col items-center justify-center pt-2"
        >
          <FlipBookCanvas
            key={flipKey}
            bookRef={flipBookRef}
            width={bookSize.width}
            height={bookSize.height}
            startPage={bookSize.startPage}
            flippingTime={reducedMotion ? 120 : 680}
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

        {/* Bottom Book Pagination & Progress Bar (z-30, NEVER blocked by flipbook shadows!) */}
        <div className="relative z-30 w-full" style={{ maxWidth: Math.max(bookSize.width + 14, 300) }}>
          <BookNavigation
            currentPage={currentPage}
            totalPages={totalPages}
            isFlipping={isFlipping}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </div>
      </main>

      {/* Pure White Editorial Footer */}
      {!isFullscreen && (
        <footer className="relative z-20 border-t border-[#E5E7EB] bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-[11px] text-[#64748B] sm:px-6">
            <p className="font-sans">
              © {new Date().getFullYear()}{" "}
              <strong className="font-medium text-[#172033]">{profile.name}</strong> ·{" "}
              <span className="font-serif italic">The Journey — Anime Manga Storybook Portfolio</span>
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => handleSelectPage(sectionPages.hero)}
                className="font-sans font-medium text-[#64748B] hover:text-[#173B70]"
              >
                Kembali ke Beranda
              </button>
              <button
                type="button"
                onClick={() => handleSelectPage(sectionPages.contact)}
                className="font-sans font-medium text-[#173B70] hover:text-[#2563EB] hover:underline"
              >
                Hubungi Saya
              </button>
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
