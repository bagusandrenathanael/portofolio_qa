"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  Award,
  BookOpen,
  Briefcase,
  Code2,
  Download,
  FolderKanban,
  Home,
  List,
  Mail,
  User,
} from "lucide-react";
import BookNavigation from "@/components/storybook/BookNavigation";
import ChapterIndex from "@/components/storybook/ChapterIndex";
import FullscreenControl from "@/components/storybook/FullscreenControl";
import { LanguageProvider, useLanguage } from "@/components/storybook/LanguageContext";
import LanguageSwitcher from "@/components/storybook/LanguageSwitcher";
import MusicController from "@/components/storybook/MusicController";
import ProjectImageViewer from "@/components/projects/ProjectImageViewer";
import type { FlipBookHandle } from "@/components/storybook/FlipBookCanvas";
import { localizeStorybookContent } from "@/data/localized-content";
import { getActiveChapterForPage } from "@/lib/storybook-utils";
import type {
  CertificationItem,
  Education,
  Experience,
  HardSkillItem,
  MediaAsset,
  Profile,
  Project,
  ProjectShowcaseData,
  SkillCategory,
  SoftSkillItem,
} from "@/types/portfolio";
import type { BookSectionPages, Chapter, ChapterIndexEntry } from "@/types/storybook";

function BookLoadingFallback() {
  const { t } = useLanguage();
  return (
    <div className="book-3d-shell cover-texture mx-auto flex h-[560px] w-full max-w-[780px] flex-col items-center justify-center rounded-r-xl border border-[#EEEEEE] p-8 text-center">
      <p className="font-chapter inline-flex items-center gap-2 text-xs uppercase text-[#171717]">
        <span className="h-2 w-2 rounded-full bg-[#00FFFF]" />
        The Journey — Pure White Editorial
      </p>
      <p className="mt-2 font-serif text-2xl font-semibold text-[#171717]">
        {t.loading.openingBook}
      </p>
    </div>
  );
}

const FlipBookCanvas = dynamic(
  () => import("@/components/storybook/FlipBookCanvas"),
  {
    ssr: false,
    loading: () => <BookLoadingFallback />,
  },
);

interface StorybookProps {
  profile: Profile;
  education: Education;
  skills: SkillCategory[];
  hardSkills: HardSkillItem[];
  softSkills: SoftSkillItem[];
  certifications: CertificationItem[];
  experiences: Experience[];
  projects: Project[];
  showcases: ProjectShowcaseData[];
  chapters: Chapter[];
  chapterIndex: ChapterIndexEntry[];
  sectionPages: BookSectionPages;
}

export default function Storybook(props: StorybookProps) {
  return (
    <LanguageProvider>
      <StorybookInner {...props} />
    </LanguageProvider>
  );
}

function StorybookInner({
  profile,
  education,
  skills,
  hardSkills,
  softSkills,
  certifications,
  experiences,
  projects,
  showcases,
  chapters,
  chapterIndex,
  sectionPages,
}: StorybookProps) {
  const { locale, t } = useLanguage();

  const localized = useMemo(
    () =>
      localizeStorybookContent(
        {
          profile,
          education,
          hardSkills,
          softSkills,
          experiences,
          showcases,
          chapters,
          chapterIndex,
        },
        locale,
      ),
    [
      profile,
      education,
      hardSkills,
      softSkills,
      experiences,
      showcases,
      chapters,
      chapterIndex,
      locale,
    ],
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const flipBookRef = useRef<FlipBookHandle | null>(null);
  const flipTimeoutRef = useRef<number | null>(null);
  const currentPageRef = useRef(0);
  const mobileTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [chapterDrawerOpen, setChapterDrawerOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [previewImage, setPreviewImage] = useState<MediaAsset | null>(null);
  const [bookSize, setBookSize] = useState({ width: 780, height: 600, startPage: 0 });

  const totalPages = localized.chapters.length;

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
        // Mobile (360–430+): single full-width comfortable reading page, leaves room for 3D spine + bottom tab bar
        width = Math.max(280, Math.min(stageWidth - 26, 420));
        height = Math.max(460, Math.min(vh - (isFullscreen ? 140 : 250), 590));
      } else if (vw < 1024) {
        // Tablet (768–1023): well-proportioned single editorial page above mobile/tablet tab bar
        width = Math.max(520, Math.min(stageWidth - 44, 700));
        height = Math.max(500, Math.min(vh - (isFullscreen ? 140 : 250), 690));
      } else {
        // Desktop (1280x720, 1366x768, 1440x900, 1600x900, 1920x1080)
        const maxBookW = isFullscreen ? 860 : 820;
        width = Math.max(660, Math.min(stageWidth - 48, maxBookW));
        const verticalChrome = isFullscreen ? 196 : 254;
        height = Math.max(480, Math.min(vh - verticalChrome, isFullscreen ? 720 : 640));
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
    isFullscreen,
    previewImage,
    handleNext,
    handlePrev,
    handleToggleFullscreen,
  ]);

  const activeChapter = useMemo(
    () => getActiveChapterForPage(currentPage, localized.chapters, localized.chapterIndex),
    [currentPage, localized.chapters, localized.chapterIndex],
  );

  const navSections = useMemo(
    () => [
      { id: "hero", label: t.nav.hero, page: sectionPages.hero, Icon: Home },
      { id: "about", label: t.nav.about, page: sectionPages.about, Icon: User },
      { id: "skills", label: t.nav.skills, page: sectionPages.skills, Icon: Code2 },
      { id: "certifications", label: t.nav.certifications, page: sectionPages.certifications, Icon: Award },
      { id: "experience", label: t.nav.experience, page: sectionPages.experience, Icon: Briefcase },
      { id: "projects", label: t.nav.projects, page: sectionPages.projects, Icon: FolderKanban },
      { id: "contact", label: t.nav.contact, page: sectionPages.contact, Icon: Mail },
    ],
    [sectionPages, t],
  );

  const activeNavId = useMemo(() => {
    if (currentPage === sectionPages.hero) return "hero";
    if (currentPage === sectionPages.about) return "about";
    if (currentPage === sectionPages.skills || currentPage === sectionPages.softSkills) return "skills";
    if (currentPage === sectionPages.certifications) return "certifications";
    if (currentPage >= sectionPages.contact) return "contact";
    if (currentPage >= sectionPages.projects) return "projects";
    return "experience";
  }, [currentPage, sectionPages]);

  // Keep active mobile tab smoothly centered when turning book pages on mobile/tablet
  useEffect(() => {
    const activeEl = mobileTabRefs.current[activeNavId];
    if (activeEl && window.innerWidth < 1024) {
      activeEl.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeNavId, reducedMotion]);

  const shortBrand = localized.profile.name.split(" ").slice(0, 2).join(" ");
  const flipKey = `${bookSize.width}x${bookSize.height}-${reducedMotion ? "r" : "n"}`;

  return (
    <div
      ref={containerRef}
      className={
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#FFFFFF] text-[#171717]"
          : "flex min-h-screen flex-col bg-[#FFFFFF] pb-[72px] text-[#171717] lg:pb-0"
      }
    >
      {/* Semantic SSR summary */}
      <div className="sr-only">
        <h1>
          {localized.profile.name} — {localized.profile.professionalTitle}
        </h1>
        <p>The Journey — Anime Manga Storybook Portfolio</p>
        <p>{t.hero.exploreBtn}</p>
        <p>{t.hardSkills.sectionName}</p>
      </div>

      {/* Pure White Editorial Top Navigation Bar (z-40, never overlapped) */}
      <header className="sticky top-0 z-40 border-b border-[#EEEEEE] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
          <button
            type="button"
            onClick={() => handleSelectPage(sectionPages.hero)}
            className="group flex shrink-0 items-center gap-2 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#EEEEEE] bg-[#171717] text-[#00FFFF] transition-all group-hover:bg-[#00FFFF] group-hover:text-[#171717]">
              <BookOpen className="h-4 w-4" strokeWidth={1.9} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="whitespace-nowrap font-serif text-sm font-semibold tracking-tight text-[#171717] sm:text-base">
                {shortBrand}
              </span>
              <span className="mt-0.5 whitespace-nowrap font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#737373]">
                The Journey
              </span>
            </span>
          </button>

          {/* Desktop Section Tabs with Lucide Icons (lg+ single-row) */}
          <nav aria-label="Navigasi bagian portofolio" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
            {navSections.map((item) => {
              const isActive = activeNavId === item.id;
              const NavIcon = item.Icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPage(item.page)}
                  aria-current={isActive ? "page" : undefined}
                  data-testid={`nav-${item.id}`}
                  className={`group inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 py-1.5 font-sans text-[11px] font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] xl:gap-1.5 xl:px-2.5 xl:text-xs ${
                    isActive
                      ? "bg-[#00FFFF] text-[#171717] shadow-[0_1px_0_0_rgba(23,23,23,0.14)]"
                      : "text-[#525252] hover:bg-white hover:text-[#171717] hover:shadow-[inset_0_0_0_1px_#00FFFF]"
                  }`}
                >
                  <NavIcon
                    className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                      isActive
                        ? "text-[#171717]"
                        : "text-[#737373] group-hover:text-[#171717]"
                    }`}
                    strokeWidth={2}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Language Switcher, Daftar Isi, Fullscreen, Unduh CV */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LanguageSwitcher />

            <button
              type="button"
              onClick={() => setChapterDrawerOpen(true)}
              aria-label={t.nav.toc}
              data-testid="book-toc-btn"
              className="btn-3d-secondary min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 font-sans text-xs font-semibold sm:px-3"
            >
              <List className="h-3.5 w-3.5 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
              <span className="hidden sm:inline lg:hidden xl:inline">{t.nav.toc}</span>
            </button>

            <FullscreenControl
              isFullscreen={isFullscreen}
              onToggle={() => void handleToggleFullscreen()}
            />

            <a
              href={localized.profile.cvUrl}
              download={localized.profile.cvUrl.endsWith(".pdf") ? "Andre-Nathanael-CV.pdf" : undefined}
              target={
                localized.profile.cvUrl.startsWith("http") || localized.profile.cvUrl.startsWith("data:")
                  ? "_blank"
                  : undefined
              }
              rel={
                localized.profile.cvUrl.startsWith("http") || localized.profile.cvUrl.startsWith("data:")
                  ? "noreferrer"
                  : undefined
              }
              className="btn-3d-primary hidden min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 font-sans text-xs font-bold sm:inline-flex xl:px-3.5"
            >
              <Download className="h-3.5 w-3.5 shrink-0 text-[#171717]" />
              <span>{t.nav.downloadCv}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Full-Book Reading Desk */}
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-3 py-3 sm:px-6 sm:py-4">
        {/* Global Chapter BGM Controller — immediately visible above the book */}
        <div className="relative z-30 w-full" style={{ maxWidth: Math.max(bookSize.width + 14, 300) }}>
          <MusicController
            currentChapter={localized.chapters[currentPage]}
            nextChapter={localized.chapters[currentPage + 1]}
          />
        </div>

        {/* Single-Page Realistic 3D White Book Stage (z-10, isolated below z-30 nav controls) */}
        <div
          ref={stageRef}
          className="relative z-10 flex w-full flex-col items-center justify-center pt-1"
        >
          <FlipBookCanvas
            key={flipKey}
            bookRef={flipBookRef}
            width={bookSize.width}
            height={bookSize.height}
            startPage={bookSize.startPage}
            flippingTime={reducedMotion ? 120 : 680}
            profile={localized.profile}
            education={localized.education}
            skills={skills}
            hardSkills={localized.hardSkills}
            softSkills={localized.softSkills}
            certifications={certifications}
            experiences={localized.experiences}
            projects={projects}
            showcases={localized.showcases}
            chapters={localized.chapters}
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
        <footer className="relative z-20 border-t border-[#EEEEEE] bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs text-[#737373] sm:px-6">
            <p className="font-sans">
              © {new Date().getFullYear()}{" "}
              <strong className="font-semibold text-[#171717]">{localized.profile.name}</strong> ·{" "}
              <span className="font-serif italic text-[#525252]">The Journey — Anime Manga Storybook Portfolio</span>
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => handleSelectPage(sectionPages.hero)}
                className="font-sans font-medium text-[#525252] transition-colors hover:text-[#171717] hover:underline hover:decoration-[#00FFFF] hover:decoration-2 hover:underline-offset-4"
              >
                {t.nav.backToHome}
              </button>
            </div>
          </div>
        </footer>
      )}

      {/* Mobile & Tablet Fixed Bottom Tab Menu (< lg) with Lucide Icons */}
      {!isFullscreen && (
        <nav
          aria-label="Navigasi tab seluler"
          data-testid="mobile-tab-nav"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#EEEEEE] bg-white/95 shadow-[0_-6px_20px_-10px_rgba(23,23,23,0.12)] backdrop-blur-md lg:hidden"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="scrollbar-none mx-auto flex max-w-3xl items-center gap-1 overflow-x-auto px-2 py-1.5 sm:justify-center sm:gap-1.5 sm:px-4">
            {navSections.map((item) => {
              const isActive = activeNavId === item.id;
              const NavIcon = item.Icon;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    mobileTabRefs.current[item.id] = el;
                  }}
                  type="button"
                  onClick={() => handleSelectPage(item.page)}
                  aria-current={isActive ? "page" : undefined}
                  data-testid={`mobile-nav-${item.id}`}
                  className={`flex min-h-[50px] min-w-[66px] flex-1 max-w-[110px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1.5 font-sans transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
                    isActive
                      ? "bg-[#00FFFF] font-bold text-[#171717] shadow-[0_1px_0_0_rgba(23,23,23,0.14)]"
                      : "bg-white font-medium text-[#525252] hover:text-[#171717] hover:shadow-[inset_0_0_0_1px_#00FFFF]"
                  }`}
                >
                  <NavIcon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-[#171717]" : "text-[#737373]"
                    }`}
                    strokeWidth={isActive ? 2.2 : 1.9}
                  />
                  <span className="max-w-full truncate whitespace-nowrap text-[10px] leading-tight">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Daftar Isi / Chapter Index Drawer */}
      <ChapterIndex
        entries={localized.chapterIndex}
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
