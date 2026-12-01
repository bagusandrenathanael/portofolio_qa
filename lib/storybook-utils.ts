import { baseChapters, epilogueChapter } from "@/data/chapters";
import { educationData } from "@/data/education";
import { experiencesData } from "@/data/experiences";
import { profileData } from "@/data/profile";
import { projectsData } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import type { Education, Experience, Profile, Project, SkillCategory } from "@/types/portfolio";
import type { BookSectionPages, Chapter, ChapterIndexEntry } from "@/types/storybook";

export const STORYBOOK_CHARACTERS = {
  hero: "/assets/storybook/characters/01_hero_character.png",
  aboutEducation: "/assets/storybook/characters/02_about_education.png",
  skillsProgramming: "/assets/storybook/characters/03_skills_programming.png",
  experienceTeam: "/assets/storybook/characters/04_experience_team.png",
  qaTesting: "/assets/storybook/characters/05_qa_testing.png",
  projectDocumentation: "/assets/storybook/characters/06_project_documentation.png",
  nextChapter: "/assets/storybook/characters/07_next_chapter.png",
  contact: "/assets/storybook/characters/08_contact.png",
} as const;

export interface ResolvedStorybookBundle {
  profile: Profile;
  education: Education;
  skills: SkillCategory[];
  experiences: Experience[];
  projects: Project[];
  chapters: Chapter[];
  chapterIndex: ChapterIndexEntry[];
  sectionPages: BookSectionPages;
}

const frontMatterPages: Chapter[] = [
  {
    id: "book-hero",
    chapterNumber: "BERANDA",
    chapterLabel: "Beranda",
    title: "Beranda & Identitas",
    subtitle: "The Journey — Anime Manga Storybook",
    period: "Edisi Portofolio",
    type: "hero",
    pageContent: {
      eyebrow: "WHITE ELEGANT MANGA EDITORIAL",
      sectionName: "Beranda",
    },
    pageOrder: 0,
  },
  {
    id: "book-about",
    chapterNumber: "TENTANG",
    chapterLabel: "Tentang Saya",
    title: "Tentang Saya",
    subtitle: "Latar Belakang Profesional & Pendidikan",
    period: "Profil",
    type: "about",
    pageContent: {
      eyebrow: "PROFIL PROFESIONAL",
      sectionName: "Tentang Saya",
    },
    pageOrder: 1,
  },
  {
    id: "book-skills",
    chapterNumber: "KEAHLIAN",
    chapterLabel: "Keahlian Teknis",
    title: "Keahlian Teknis",
    subtitle: "Tools, Teknologi & Metodologi Pengujian",
    period: "Kompetensi",
    type: "skills",
    pageContent: {
      eyebrow: "KOMPETENSI TEKNIS",
      sectionName: "Keahlian Teknis",
    },
    pageOrder: 2,
  },
];

const contactPage: Chapter = {
  id: "book-contact",
  chapterNumber: "KONTAK",
  chapterLabel: "Kontak",
  title: "Kontak & Kolaborasi",
  subtitle: "Mari Berdiskusi Tentang Kualitas Produk",
  period: "Hubungi Saya",
  type: "contact",
  pageContent: {
    eyebrow: "KONTAK & KOLABORASI",
    sectionName: "Kontak",
  },
  pageOrder: 1000,
};

/**
 * Pure code-based portfolio data assembler.
 * All content is managed cleanly via TypeScript files in /data/*.ts with zero CMS/database dependencies.
 */
export function buildStorybookBundle(): ResolvedStorybookBundle {
  const assembled: Chapter[] = [...frontMatterPages, ...baseChapters];

  projectsData.forEach((project, idx) => {
    const projectNum = String(idx + 1).padStart(2, "0");
    assembled.push({
      id: `bab-06-project-${project.id}-overview`,
      chapterNumber: "BAB 06",
      chapterLabel: `Dokumentasi Proyek · ${projectNum}`,
      title: project.title,
      subtitle: project.companyName,
      period: project.category,
      type: "project-detail",
      projectId: project.id,
      pageContent: {
        eyebrow: `BAB 06 · PROYEK ${projectNum} — GAMBARAN & RUANG LINGKUP`,
        sectionName: "Dokumentasi Proyek",
      },
      pageOrder: 100 + idx * 2,
    });

    assembled.push({
      id: `bab-06-project-${project.id}-visual`,
      chapterNumber: "BAB 06",
      chapterLabel: `Dokumentasi Proyek · ${projectNum}`,
      title: project.title,
      subtitle: "Skenario Pengujian, Analisis Bug & Hasil",
      period: project.companyName,
      type: "project-visual",
      projectId: project.id,
      pageContent: {
        eyebrow: `BAB 06 · PROYEK ${projectNum} — QA TESTING & HASIL`,
        sectionName: "QA Testing & Bukti",
      },
      pageOrder: 100 + idx * 2 + 1,
    });
  });

  assembled.push({ ...epilogueChapter, pageOrder: 998 });
  assembled.push({ ...contactPage, pageOrder: 999 });

  const chapters = assembled.map((chapter, index) => ({
    ...chapter,
    pageOrder: index,
  }));

  const chapterIndex = buildChapterIndex(chapters);

  const findPage = (predicate: (c: Chapter) => boolean, fallback = 0) => {
    const idx = chapters.findIndex(predicate);
    return idx >= 0 ? idx : fallback;
  };

  const sectionPages: BookSectionPages = {
    hero: findPage((c) => c.type === "hero", 0),
    about: findPage((c) => c.type === "about", 1),
    skills: findPage((c) => c.type === "skills", 2),
    experience: findPage((c) => c.type === "cover", 3),
    projects: findPage((c) => c.id === "bab-06-opener", 10),
    contact: findPage((c) => c.type === "contact", chapters.length - 1),
  };

  return {
    profile: profileData,
    education: educationData,
    skills: skillCategories,
    experiences: experiencesData,
    projects: projectsData,
    chapters,
    chapterIndex,
    sectionPages,
  };
}

export function buildChapterIndex(chapters: Chapter[]): ChapterIndexEntry[] {
  const seen = new Set<string>();
  const entries: ChapterIndexEntry[] = [];

  chapters.forEach((chapter, pageIdx) => {
    const key = chapter.chapterNumber;
    if (seen.has(key)) return;
    seen.add(key);

    entries.push({
      id: chapter.id,
      chapterNumber: chapter.chapterNumber,
      title: chapter.type === "cover" ? "Sampul Buku Karier" : chapter.title,
      subtitle: chapter.subtitle,
      period: chapter.period,
      startPage: pageIdx,
    });
  });

  return entries;
}

export function getActiveChapterForPage(
  pageIndex: number,
  chapters: Chapter[],
  chapterIndex: ChapterIndexEntry[],
): ChapterIndexEntry {
  const current = chapters[pageIndex];
  if (current) {
    const exact = chapterIndex.find((entry) => entry.chapterNumber === current.chapterNumber);
    if (exact) return exact;
  }
  return chapterIndex[0];
}
