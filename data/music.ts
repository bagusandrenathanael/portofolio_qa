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

export const PORTFOLIO_BGM_SRC = "/audio/bgm/storybook-theme.mp3";

/**
 * Konfigurasi musik latar buku portofolio.
 * Menggunakan file MP3 utama pilihan pemilik (`public/audio/bgm/storybook-theme.mp3`)
 * secara konsisten dan berkesinambungan di seluruh chapter tanpa terputus saat ganti halaman.
 */
export const CHAPTER_MUSIC_MAP: Record<ChapterMusicKey, ChapterMusicTrack> = {
  opening: {
    id: "opening",
    chapterLabel: "Opening",
    title: "The Journey — Main Theme",
    mood: "Storybook BGM",
    src: PORTFOLIO_BGM_SRC,
  },
  about: {
    id: "about",
    chapterLabel: "About Me",
    title: "The Journey — Main Theme",
    mood: "Storybook BGM",
    src: PORTFOLIO_BGM_SRC,
  },
  education: {
    id: "education",
    chapterLabel: "Education",
    title: "The Journey — Main Theme",
    mood: "Storybook BGM",
    src: PORTFOLIO_BGM_SRC,
  },
  skills: {
    id: "skills",
    chapterLabel: "Hard Skills",
    title: "The Journey — Main Theme",
    mood: "Storybook BGM",
    src: PORTFOLIO_BGM_SRC,
  },
  experience: {
    id: "experience",
    chapterLabel: "Experience",
    title: "The Journey — Main Theme",
    mood: "Storybook BGM",
    src: PORTFOLIO_BGM_SRC,
  },
  projects: {
    id: "projects",
    chapterLabel: "Projects",
    title: "The Journey — Main Theme",
    mood: "Storybook BGM",
    src: PORTFOLIO_BGM_SRC,
  },
  certificates: {
    id: "certificates",
    chapterLabel: "Certificates",
    title: "The Journey — Main Theme",
    mood: "Storybook BGM",
    src: PORTFOLIO_BGM_SRC,
  },
  contact: {
    id: "contact",
    chapterLabel: "Contact",
    title: "The Journey — Main Theme",
    mood: "Storybook BGM",
    src: PORTFOLIO_BGM_SRC,
  },
};

export function resolveMusicKeyForChapter(chapter?: Chapter): ChapterMusicKey {
  if (!chapter) return "opening";

  if (chapter.type === "hero" || chapter.type === "cover") return "opening";
  if (chapter.type === "about") return "about";
  if (chapter.type === "skills" || chapter.type === "soft-skills") return "skills";
  if (chapter.type === "certifications") return "certificates";
  if (chapter.type === "contact" || chapter.type === "epilogue") return "contact";

  if (chapter.chapterNumber === "BAB 01") return "education";

  if (
    chapter.chapterNumber.startsWith("BAB 06") ||
    chapter.type === "project-showcase" ||
    chapter.type === "project-detail" ||
    chapter.type === "project-visual"
  ) {
    return "projects";
  }

  return "experience";
}
