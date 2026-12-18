import type { ProjectShowcaseKind } from "@/types/portfolio";

export type StoryPageType =
  | "hero"
  | "about"
  | "skills"
  | "soft-skills"
  | "certifications"
  | "cover"
  | "chapter-opener"
  | "experience-detail"
  | "project-showcase"
  | "project-detail"
  | "project-visual"
  | "chapter-closing"
  | "epilogue"
  | "contact";

export interface StoryPageContent {
  eyebrow?: string;
  sectionName: string;
  quote?: string;
  paragraphs?: string[];
  highlights?: string[];
  calloutTitle?: string;
  calloutBody?: string;
  closingTransition?: string;
  nextChapterHint?: string;
  goals?: { title: string; description: string }[];
}

export interface Chapter {
  id: string;
  chapterNumber: string;
  chapterLabel: string;
  title: string;
  subtitle: string;
  period: string;
  type: StoryPageType;
  experienceId?: string;
  projectId?: string;
  showcaseId?: ProjectShowcaseKind;
  pageContent: StoryPageContent;
  pageOrder: number;
}

export interface ChapterIndexEntry {
  id: string;
  chapterNumber: string;
  title: string;
  subtitle: string;
  period: string;
  startPage: number;
}

export interface BookSectionPages {
  hero: number;
  about: number;
  skills: number;
  softSkills: number;
  certifications: number;
  experience: number;
  experienceDetail: number;
  projects: number;
  projectDetail: number;
  contact: number;
}
