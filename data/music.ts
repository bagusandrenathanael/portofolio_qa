import type { Chapter } from "@/types/storybook";

export type ChapterMusicKey =
  | "opening"
  | "about"
  | "education"
  | "skills"
  | "experience"
  | "projects"
  | "certificates"
  | "contact";

export interface ChapterMusicTrack {
  id: ChapterMusicKey;
  chapterLabel: string;
  title: string;
  mood: string;
  src: string;
}

/**
 * Konfigurasi musik instrumental berbasis chapter (100% file audio lokal MP3 royalty-free).
 * Setiap chapter memiliki karakter ambient instrumental tersendiri untuk fokus membaca.
 */
export const CHAPTER_MUSIC_MAP: Record<ChapterMusicKey, ChapterMusicTrack> = {
  opening: {
    id: "opening",
    chapterLabel: "Opening",
    title: "Calm Cinematic Piano",
    mood: "Cinematic Study Piano",
    src: "/audio/bgm/01-opening-calm-cinematic-piano.mp3",
  },
  about: {
    id: "about",
    chapterLabel: "About Me",
    title: "Soft Lofi Piano",
    mood: "Warm Lofi Study",
    src: "/audio/bgm/02-about-soft-lofi-piano.mp3",
  },
  education: {
    id: "education",
    chapterLabel: "Education",
    title: "Warm Acoustic Piano",
    mood: "Acoustic Focus",
    src: "/audio/bgm/03-education-warm-acoustic-piano.mp3",
  },
  skills: {
    id: "skills",
    chapterLabel: "Hard Skills",
    title: "Minimal Ambient Electronic",
    mood: "Minimal Ambient",
    src: "/audio/bgm/04-skills-minimal-ambient-electronic.mp3",
  },
  experience: {
    id: "experience",
    chapterLabel: "Experience",
    title: "Cinematic Inspirational",
    mood: "Inspirational Piano",
    src: "/audio/bgm/05-experience-cinematic-inspirational.mp3",
  },
  projects: {
    id: "projects",
    chapterLabel: "Projects",
    title: "Focus Lofi Instrumental",
    mood: "Deep Focus Lofi",
    src: "/audio/bgm/06-projects-focus-lofi-instrumental.mp3",
  },
  certificates: {
    id: "certificates",
    chapterLabel: "Certificates",
    title: "Soft Classical Piano",
    mood: "Classical Instrumental",
    src: "/audio/bgm/07-certificates-soft-classical-piano.mp3",
  },
  contact: {
    id: "contact",
    chapterLabel: "Contact",
    title: "Peaceful Ambient Piano",
    mood: "Peaceful Outro",
    src: "/audio/bgm/08-contact-peaceful-ambient-piano.mp3",
  },
};

export function resolveMusicKeyForChapter(chapter?: Chapter): ChapterMusicKey {
  if (!chapter) return "opening";

  if (chapter.type === "hero" || chapter.type === "cover") return "opening";
  if (chapter.type === "about") return "about";
  if (chapter.type === "skills" || chapter.type === "soft-skills") return "skills";
  if (chapter.type === "certifications") return "certificates";
  if (chapter.type === "contact" || chapter.type === "epilogue") return "contact";

  // Bab 01 is Education / Academic Foundation
  if (chapter.chapterNumber === "BAB 01") return "education";

  // Bab 06 & Project Showcases
  if (
    chapter.chapterNumber.startsWith("BAB 06") ||
    chapter.type === "project-showcase" ||
    chapter.type === "project-detail" ||
    chapter.type === "project-visual"
  ) {
    return "projects";
  }

  // Bab 02–05 Experience Chapters
  return "experience";
}
