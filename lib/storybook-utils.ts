import { baseChapters, epilogueChapter } from "@/data/chapters";
import { educationData } from "@/data/education";
import { experiencesData } from "@/data/experiences";
import { profileData } from "@/data/profile";
import { projectsData } from "@/data/projects";
import { projectShowcasesData } from "@/data/showcases";
import { hardSkillsData, skillCategories, softSkillsData } from "@/data/skills";
import { defaultPortfolioContent } from "@/lib/portfolio-content";
import type {
  CertificationItem,
  Education,
  Experience,
  HardSkillItem,
  Profile,
  Project,
  ProjectShowcaseData,
  SkillCategory,
  SoftSkillItem,
} from "@/types/portfolio";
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
      eyebrow: "PURE WHITE × NEON CYAN EDITORIAL",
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
    chapterNumber: "HARD SKILLS",
    chapterLabel: "Hard Skills",
    title: "Hard Skills & Teknologi",
    subtitle: "Logo Resmi, Penerapan & Referensi Proyek",
    period: "Tech Stack",
    type: "skills",
    pageContent: {
      eyebrow: "KOMPETENSI TEKNIS",
      sectionName: "Hard Skills",
    },
    pageOrder: 2,
  },
  {
    id: "book-soft-skills",
    chapterNumber: "SOFT SKILLS",
    chapterLabel: "Soft Skills",
    title: "Soft Skills & Kolaborasi",
    subtitle: "Pola Pikir Analitis, Komunikasi & Kerja Tim",
    period: "Cara Kerja",
    type: "soft-skills",
    pageContent: {
      eyebrow: "KOMPETENSI PROFESIONAL",
      sectionName: "Soft Skills",
    },
    pageOrder: 3,
  },
  {
    id: "book-certifications",
    chapterNumber: "SERTIFIKASI",
    chapterLabel: "Sertifikasi",
    title: "Sertifikasi & Kredensial",
    subtitle: "Daftar Sertifikat & Pelatihan Profesional",
    period: "Kredensial",
    type: "certifications",
    pageContent: {
      eyebrow: "SERTIFIKASI EXISTING",
      sectionName: "Sertifikasi",
    },
    pageOrder: 4,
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
 * Preserves existing certifications directly from `defaultPortfolioContent.certifications`
 * without duplicating or altering any existing certificate entry.
 */
export function buildStorybookBundle(): ResolvedStorybookBundle {
  const assembled: Chapter[] = [...frontMatterPages, ...baseChapters];

  projectShowcasesData.forEach((showcase, idx) => {
    assembled.push({
      id: `bab-06-showcase-${showcase.id}`,
      chapterNumber: showcase.chapterNumber,
      chapterLabel: `${showcase.companyName} · ${showcase.sectionName}`,
      title: showcase.title,
      subtitle: showcase.subtitle,
      period: showcase.period,
      type: "project-showcase",
      showcaseId: showcase.id,
      pageContent: {
        eyebrow: showcase.chapterNumber,
        sectionName: showcase.sectionName,
      },
      pageOrder: 100 + idx,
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
    softSkills: findPage((c) => c.type === "soft-skills", 3),
    certifications: findPage((c) => c.type === "certifications", 4),
    experience: findPage((c) => c.type === "cover", 5),
    experienceDetail: findPage(
      (c) => c.type === "experience-detail" && c.experienceId === "pgi",
      findPage((c) => c.type === "experience-detail", 5),
    ),
    projects: findPage((c) => c.id === "bab-06-opener", 12),
    projectDetail: findPage(
      (c) => c.type === "project-showcase" && c.showcaseId === "pgi-internal-qa",
      findPage((c) => c.id === "bab-06-opener", 12),
    ),
    contact: findPage((c) => c.type === "contact", chapters.length - 1),
  };

  return {
    profile: profileData,
    education: educationData,
    skills: skillCategories,
    hardSkills: hardSkillsData,
    softSkills: softSkillsData,
    certifications: defaultPortfolioContent.certifications,
    experiences: experiencesData,
    projects: projectsData,
    showcases: projectShowcasesData,
    chapters,
    chapterIndex,
    sectionPages,
  };
}

function getTocGroupKey(chapter: Chapter): string {
  if (chapter.chapterNumber.startsWith("BAB 06 · PGI")) return "BAB 06 · PGI";
  if (chapter.chapterNumber.startsWith("BAB 06 · NEXSOFT")) return "BAB 06 · NEXSOFT";
  if (chapter.chapterNumber.startsWith("BAB 06 · BNI")) return "BAB 06 · BNI";
  return chapter.chapterNumber;
}

function getTocDisplayTitle(chapter: Chapter, groupKey: string): string {
  if (chapter.type === "cover") return "Sampul Buku Karier";
  if (groupKey === "BAB 06 · PGI") return "Showcase — Pusat Gadai Indonesia";
  if (groupKey === "BAB 06 · NEXSOFT") return "Showcase — nexSoft (Enterprise DMS)";
  if (groupKey === "BAB 06 · BNI") return "Case Study — Ideaco · BNI (Confidential)";
  return chapter.title;
}

export function buildChapterIndex(chapters: Chapter[]): ChapterIndexEntry[] {
  const seen = new Set<string>();
  const entries: ChapterIndexEntry[] = [];

  chapters.forEach((chapter, pageIdx) => {
    const key = getTocGroupKey(chapter);
    if (seen.has(key)) return;
    seen.add(key);

    entries.push({
      id: chapter.id,
      chapterNumber: key,
      title: getTocDisplayTitle(chapter, key),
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
    const groupKey = getTocGroupKey(current);
    const exact = chapterIndex.find((entry) => entry.chapterNumber === groupKey);
    if (exact) return exact;
  }
  return chapterIndex[0];
}
