"use client";

import React, { useEffect, useRef } from "react";
import HTMLFlipBook from "react-pageflip";
import AboutBookPage from "@/components/storybook/AboutBookPage";
import BookCover from "@/components/storybook/BookCover";
import CertificationsBookPage from "@/components/storybook/CertificationsBookPage";
import ChapterPage from "@/components/storybook/ChapterPage";
import ContactBookPage from "@/components/storybook/ContactBookPage";
import ExperiencePage from "@/components/storybook/ExperiencePage";
import HeroBookPage from "@/components/storybook/HeroBookPage";
import ProjectPage from "@/components/storybook/ProjectPage";
import ProjectShowcasePage from "@/components/storybook/ProjectShowcasePage";
import SkillsBookPage from "@/components/storybook/SkillsBookPage";
import SoftSkillsBookPage from "@/components/storybook/SoftSkillsBookPage";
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
import type { Chapter } from "@/types/storybook";

export interface FlipBookHandle {
  flipNext: () => boolean;
  flipPrev: () => boolean;
  turnToPage: (pageIndex: number) => boolean;
  getCurrentPage: () => number;
}

interface FlipBookCanvasProps {
  bookRef: React.MutableRefObject<FlipBookHandle | null>;
  width: number;
  height: number;
  startPage: number;
  flippingTime: number;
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
  onFlip: (pageIndex: number) => void;
  onChangeState: (state: string) => void;
  onExploreJourney: () => void;
  onStartReading: () => void;
  onPreviewImage: (image: MediaAsset) => void;
  onGoToContact: () => void;
}

type PageFlipApi = {
  flipNext: (corner?: "top" | "bottom") => void;
  flipPrev: (corner?: "top" | "bottom") => void;
  turnToPage: (page: number) => void;
  turnToNextPage: () => void;
  turnToPrevPage: () => void;
  flip: (page: number, corner?: "top" | "bottom") => void;
  getCurrentPageIndex: () => number;
  getState: () => string;
};

type FlipBookInstanceRef = {
  pageFlip: () => PageFlipApi | undefined;
};

export default function FlipBookCanvas({
  bookRef,
  width,
  height,
  startPage,
  flippingTime,
  profile,
  education,
  hardSkills,
  softSkills,
  certifications,
  experiences,
  projects,
  showcases,
  chapters,
  onFlip,
  onChangeState,
  onExploreJourney,
  onStartReading,
  onPreviewImage,
  onGoToContact,
}: FlipBookCanvasProps) {
  const internalRef = useRef<FlipBookInstanceRef | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const isPinchingRef = useRef(false);
  const totalPages = chapters.length;

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length > 1) {
      isPinchingRef.current = true;
      touchStartRef.current = null;
      return;
    }
    const target = event.target as Element | null;
    if (
      target?.closest(
        'button, a, input, textarea, select, label, canvas, [role="button"], [data-no-flip="true"]',
      )
    ) {
      touchStartRef.current = null;
      return;
    }
    const touch = event.touches[0];
    if (touch) {
      isPinchingRef.current = false;
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    }
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length > 1) {
      isPinchingRef.current = true;
      touchStartRef.current = null;
    }
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (isPinchingRef.current) {
      if (event.touches.length === 0) {
        isPinchingRef.current = false;
      }
      touchStartRef.current = null;
      return;
    }
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) {
        bookRef.current?.flipNext();
      } else {
        bookRef.current?.flipPrev();
      }
    }
  };

  useEffect(() => {
    bookRef.current = {
      flipNext: () => {
        const api = internalRef.current?.pageFlip();
        if (!api) return false;
        const before = api.getCurrentPageIndex();
        if (before >= totalPages - 1) return false;
        api.flipNext("top");
        window.setTimeout(() => {
          const live = internalRef.current?.pageFlip();
          if (!live) return;
          if (live.getCurrentPageIndex() === before && live.getState() === "read") {
            live.turnToNextPage();
          }
        }, 160);
        return true;
      },
      flipPrev: () => {
        const api = internalRef.current?.pageFlip();
        if (!api) return false;
        const before = api.getCurrentPageIndex();
        if (before <= 0) return false;
        api.flipPrev("top");
        window.setTimeout(() => {
          const live = internalRef.current?.pageFlip();
          if (!live) return;
          if (live.getCurrentPageIndex() === before && live.getState() === "read") {
            live.turnToPrevPage();
          }
        }, 160);
        return true;
      },
      turnToPage: (pageIndex: number) => {
        const api = internalRef.current?.pageFlip();
        if (!api) return false;
        const clamped = Math.max(0, Math.min(totalPages - 1, pageIndex));
        api.turnToPage(clamped);
        return true;
      },
      getCurrentPage: () => {
        return internalRef.current?.pageFlip()?.getCurrentPageIndex() ?? 0;
      },
    };
    return () => {
      bookRef.current = null;
    };
  }, [bookRef, totalPages]);

  const experienceMap = new Map(experiences.map((item) => [item.id, item]));
  const projectMap = new Map(projects.map((item) => [item.id, item]));
  const showcaseMap = new Map(showcases.map((item) => [item.id, item]));

  return (
    <div
      className="book-3d-perspective relative mx-auto"
      style={{ width: width + 14, height: height + 6 }}
    >
      <div
        className="book-3d-shell relative ml-[12px]"
        style={{ width, height }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* 3D Left Hardcover Spine */}
        <div aria-hidden="true" className="book-3d-spine" />

        {/* Classic Navy-Royal Silk Ribbon Bookmark */}
        <div aria-hidden="true" className="book-ribbon-bookmark" />

        <HTMLFlipBook
          ref={internalRef}
          width={width}
          height={height}
          size="fixed"
          minWidth={width}
          maxWidth={width}
          minHeight={height}
          maxHeight={height}
          startPage={startPage}
          drawShadow={true}
          flippingTime={flippingTime}
          usePortrait={true}
          startZIndex={5}
          autoSize={false}
          maxShadowOpacity={0.38}
          showCover={false}
          mobileScrollSupport={true}
          clickEventForward={true}
          useMouseEvents={false}
          swipeDistance={32}
          showPageCorners={false}
          disableFlipByClick={false}
          className="storybook-flipbook rounded-r-xl"
          style={{ width, height }}
          onFlip={(e: { data: number }) => {
            if (typeof e?.data === "number") {
              onFlip(e.data);
            }
          }}
          onChangeState={(e: { data: string }) => {
            if (typeof e?.data === "string") {
              onChangeState(e.data);
            }
          }}
        >
          {chapters.map((chapter, index) => {
            const pageNumber = index + 1;

            if (chapter.type === "hero") {
              return (
                <HeroBookPage
                  key={chapter.id}
                  profile={profile}
                  pageNumber={pageNumber}
                  totalPages={totalPages}
                  onExploreJourney={onExploreJourney}
                />
              );
            }

            if (chapter.type === "about") {
              return (
                <AboutBookPage
                  key={chapter.id}
                  profile={profile}
                  education={education}
                  pageNumber={pageNumber}
                  totalPages={totalPages}
                />
              );
            }

            if (chapter.type === "skills") {
              return (
                <SkillsBookPage
                  key={chapter.id}
                  authorName={profile.name}
                  hardSkills={hardSkills}
                  pageNumber={pageNumber}
                  totalPages={totalPages}
                />
              );
            }

            if (chapter.type === "soft-skills") {
              return (
                <SoftSkillsBookPage
                  key={chapter.id}
                  authorName={profile.name}
                  softSkills={softSkills}
                  pageNumber={pageNumber}
                  totalPages={totalPages}
                />
              );
            }

            if (chapter.type === "certifications") {
              return (
                <CertificationsBookPage
                  key={chapter.id}
                  authorName={profile.name}
                  certifications={certifications}
                  pageNumber={pageNumber}
                  totalPages={totalPages}
                  onPreviewImage={onPreviewImage}
                />
              );
            }

            if (chapter.type === "cover") {
              return (
                <BookCover
                  key={chapter.id}
                  authorName={profile.name}
                  profession={profile.professionalTitle}
                  onStartReading={onStartReading}
                />
              );
            }

            if (chapter.type === "contact") {
              return (
                <ContactBookPage
                  key={chapter.id}
                  profile={profile}
                  pageNumber={pageNumber}
                  totalPages={totalPages}
                />
              );
            }

            if (chapter.type === "experience-detail" && chapter.experienceId) {
              const exp = experienceMap.get(chapter.experienceId);
              if (exp) {
                return (
                  <ExperiencePage
                    key={chapter.id}
                    chapter={chapter}
                    experience={exp}
                    authorName={profile.name}
                    pageNumber={pageNumber}
                    totalPages={totalPages}
                    onPreviewImage={onPreviewImage}
                  />
                );
              }
            }

            if (chapter.type === "project-showcase" && chapter.showcaseId) {
              const showcase = showcaseMap.get(chapter.showcaseId);
              if (showcase) {
                return (
                  <ProjectShowcasePage
                    key={chapter.id}
                    showcase={showcase}
                    authorName={profile.name}
                    pageNumber={pageNumber}
                    totalPages={totalPages}
                    onPreviewImage={onPreviewImage}
                  />
                );
              }
            }

            if (
              (chapter.type === "project-detail" || chapter.type === "project-visual") &&
              chapter.projectId
            ) {
              const proj = projectMap.get(chapter.projectId);
              if (proj) {
                return (
                  <ProjectPage
                    key={chapter.id}
                    chapter={chapter}
                    project={proj}
                    authorName={profile.name}
                    pageNumber={pageNumber}
                    totalPages={totalPages}
                    onPreviewImage={onPreviewImage}
                  />
                );
              }
            }

            const exp = chapter.experienceId
              ? experienceMap.get(chapter.experienceId)
              : undefined;

            return (
              <ChapterPage
                key={chapter.id}
                chapter={chapter}
                authorName={profile.name}
                pageNumber={pageNumber}
                totalPages={totalPages}
                experience={exp}
                education={education}
                onGoToContact={onGoToContact}
              />
            );
          })}
        </HTMLFlipBook>
      </div>
    </div>
  );
}
