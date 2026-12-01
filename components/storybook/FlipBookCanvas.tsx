"use client";

import React, { useEffect, useRef } from "react";
import HTMLFlipBook from "react-pageflip";
import AboutBookPage from "@/components/storybook/AboutBookPage";
import BookCover from "@/components/storybook/BookCover";
import ChapterPage from "@/components/storybook/ChapterPage";
import ContactBookPage from "@/components/storybook/ContactBookPage";
import ExperiencePage from "@/components/storybook/ExperiencePage";
import HeroBookPage from "@/components/storybook/HeroBookPage";
import ProjectPage from "@/components/storybook/ProjectPage";
import SkillsBookPage from "@/components/storybook/SkillsBookPage";
import type {
  Education,
  Experience,
  MediaAsset,
  Profile,
  Project,
  SkillCategory,
} from "@/types/portfolio";
import type { Chapter } from "@/types/storybook";

export interface FlipBookHandle {
  flipNext: () => void;
  flipPrev: () => void;
  turnToPage: (pageIndex: number) => void;
  flipToPage: (pageIndex: number) => void;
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
  experiences: Experience[];
  projects: Project[];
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
  flip: (page: number, corner?: "top" | "bottom") => void;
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
  skills,
  experiences,
  projects,
  chapters,
  onFlip,
  onChangeState,
  onExploreJourney,
  onStartReading,
  onPreviewImage,
  onGoToContact,
}: FlipBookCanvasProps) {
  const internalRef = useRef<FlipBookInstanceRef | null>(null);
  const totalPages = chapters.length;

  useEffect(() => {
    bookRef.current = {
      flipNext: () => {
        internalRef.current?.pageFlip()?.flipNext("top");
      },
      flipPrev: () => {
        internalRef.current?.pageFlip()?.flipPrev("top");
      },
      turnToPage: (pageIndex: number) => {
        internalRef.current?.pageFlip()?.turnToPage(pageIndex);
      },
      flipToPage: (pageIndex: number) => {
        internalRef.current?.pageFlip()?.flip(pageIndex, "top");
      },
    };
    return () => {
      bookRef.current = null;
    };
  }, [bookRef]);

  useEffect(() => {
    const api = internalRef.current?.pageFlip();
    if (api && startPage > 0 && startPage < totalPages) {
      try {
        api.turnToPage(startPage);
      } catch {
        // Ignore initial mount race
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, height]);

  const experienceMap = new Map(experiences.map((item) => [item.id, item]));
  const projectMap = new Map(projects.map((item) => [item.id, item]));

  return (
    <div
      className="book-stage-shadow mx-auto rounded-md bg-white"
      style={{ width, height }}
    >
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
        startZIndex={10}
        autoSize={false}
        maxShadowOpacity={0.32}
        showCover={true}
        mobileScrollSupport={true}
        clickEventForward={true}
        useMouseEvents={true}
        swipeDistance={30}
        showPageCorners={true}
        disableFlipByClick={true}
        className="storybook-flipbook"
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
                skills={skills}
                pageNumber={pageNumber}
                totalPages={totalPages}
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
  );
}
