import { baseChapters, epilogueChapter } from "@/data/chapters";
import { educationData, profileData } from "@/data/profile";
import { experiencesData } from "@/data/experiences";
import { projectsData } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import type { PortfolioContent } from "@/lib/portfolio-content";
import type { PublicContentRecord } from "@/lib/public-content-records";
import type { Education, Experience, Profile, Project, SkillCategory } from "@/types/portfolio";
import type { BookSectionPages, Chapter, ChapterIndexEntry } from "@/types/storybook";

const safeUrl = (value: string | undefined, fallback: string) => {
  if (!value) return fallback;
  const trimmed = value.trim();
  if (
    /^(https:\/\/|mailto:|\/(?!\/)|data:application\/pdf;base64,|data:image\/(?:png|jpeg|webp);base64,)/i.test(
      trimmed,
    )
  ) {
    return trimmed;
  }
  return fallback;
};

const safeImage = (value: string | undefined, fallback: string) => {
  if (!value) return fallback;
  const trimmed = value.trim();
  if (/^\/(?:andre-avatar(?:-manga)?\.(?:png|jpe?g)|andre-favicon\.svg|favicon\.svg)$/i.test(trimmed)) {
    return fallback;
  }
  if (/^(https:\/\/|\/(?!\/)|data:image\/(?:png|jpeg|webp);base64,)/i.test(trimmed)) {
    return trimmed;
  }
  return fallback;
};

const str = (data: Record<string, unknown>, key: string) =>
  typeof data[key] === "string" ? (data[key] as string).trim() : "";

const strList = (data: Record<string, unknown>, key: string) =>
  Array.isArray(data[key])
    ? (data[key] as unknown[]).filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    : str(data, key)
        .split(/[\n,]/)
        .map((item) => item.trim())
        .filter(Boolean);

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
    subtitle: "The Journey — A Career Storybook",
    period: "Edisi Portofolio",
    type: "hero",
    pageContent: {
      eyebrow: "WHITE ELEGANT EDITORIAL",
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
 * Merges the structured Indonesian Full Book Portfolio data with live CMS data
 * (from Prisma/Turso) without changing database, routing, or API contracts.
 */
export function buildStorybookBundle(
  cmsContent?: PortfolioContent | null,
  cmsRecords: PublicContentRecord[] = [],
): ResolvedStorybookBundle {
  const cmsProfile = cmsContent?.profile;

  const profile: Profile = {
    ...profileData,
    name: cmsProfile?.name?.trim() || profileData.name,
    professionalTitle: profileData.professionalTitle,
    profileImage: safeImage(cmsProfile?.photoUrl, profileData.profileImage),
    email: cmsProfile?.email?.trim() || profileData.email,
    linkedin: safeUrl(cmsProfile?.linkedin, profileData.linkedin),
    github: safeUrl(cmsProfile?.github, profileData.github),
    whatsapp: cmsProfile?.whatsapp?.trim() || profileData.whatsapp,
    cvUrl: safeUrl(cmsProfile?.cvUrl, profileData.cvUrl),
    location: cmsProfile?.location?.trim() || profileData.location,
    openToWork:
      typeof cmsProfile?.openToWork === "boolean"
        ? cmsProfile.openToWork
        : profileData.openToWork,
  };

  const projects: Project[] = projectsData.map((item) => ({ ...item }));
  const existingTitles = new Set(projects.map((p) => p.title.toLowerCase()));

  const cmsProjects = cmsRecords.filter((record) => record.module === "project");
  for (const record of cmsProjects) {
    const title = record.title.trim();
    if (!title) continue;
    const matched = projects.find((p) => p.title.toLowerCase() === title.toLowerCase());
    const thumb = str(record.data, "thumbnail");
    const demoUrl = str(record.data, "demoUrl");
    const repoUrl = str(record.data, "repoUrl");
    const summary = str(record.data, "summary") || str(record.data, "description");
    const result = str(record.data, "result");

    if (matched) {
      if (thumb && /^(https:\/\/|\/(?!\/)|data:image\/)/i.test(thumb)) {
        matched.images = [
          {
            src: thumb,
            alt: `Dokumentasi visual proyek ${matched.title}`,
            caption: `${matched.title} — Dokumentasi pengujian yang telah disanitasi.`,
          },
        ];
      }
      if (demoUrl && /^https:\/\//i.test(demoUrl)) matched.demoUrl = demoUrl;
      if (repoUrl && /^https:\/\//i.test(repoUrl)) matched.repoUrl = repoUrl;
    } else if (!existingTitles.has(title.toLowerCase())) {
      existingTitles.add(title.toLowerCase());
      const tools = strList(record.data, "tags");
      projects.push({
        id: `cms-${record.id}`,
        title,
        companyId: "cms",
        companyName: str(record.data, "category") || "Proyek QA Terpublikasi (CMS)",
        category: str(record.data, "category") || "Quality Assurance",
        overview: summary || "Proyek yang dipublikasikan melalui CMS Portofolio.",
        businessProblem:
          str(record.data, "context") ||
          "Memastikan kualitas fungsional dan kesesuaian produk terhadap kebutuhan pengguna.",
        objectives: [
          "Memverifikasi alur utama aplikasi sesuai kebutuhan bisnis.",
          "Mendokumentasikan temuan pengujian secara terstruktur.",
        ],
        scope: tools.length ? tools : ["Functional Testing", "Regression Testing"],
        modules: ["Modul utama sesuai ruang lingkup rilis proyek"],
        methodology: [
          str(record.data, "strategy") || "Pengujian fungsional dan regresi terstruktur",
        ],
        positiveScenarios: [
          "Alur pengguna utama berjalan sesuai ekspektasi dan aturan bisnis.",
        ],
        negativeScenarios: [
          "Validasi input tidak valid ditangani aman tanpa mengganggu kestabilan sistem.",
        ],
        tools: tools.length ? tools : ["Manual Testing"],
        images:
          thumb && /^(https:\/\/|\/(?!\/)|data:image\/)/i.test(thumb)
            ? [
                {
                  src: thumb,
                  alt: `Dokumentasi proyek ${title}`,
                  caption: `${title} — Visualisasi proyek dari CMS.`,
                },
              ]
            : [],
        results: result || "Pengujian dijalankan sesuai rencana dan terdokumentasi di CMS.",
        improvements: "Mendukung kesiapan rilis melalui verifikasi dan dokumentasi terstruktur.",
        learnings: "Dokumentasi yang jelas mempercepat kolaborasi lintas tim.",
        demoUrl: demoUrl && /^https:\/\//i.test(demoUrl) ? demoUrl : undefined,
        repoUrl: repoUrl && /^https:\/\//i.test(repoUrl) ? repoUrl : undefined,
      });
    }
  }

  // Assemble the full single-book sequence:
  // Hero -> About -> Skills -> Career Cover & Bab 01..05 -> Bab 06 Projects -> Bab 07 Epilogue -> Contact
  const assembled: Chapter[] = [...frontMatterPages, ...baseChapters];

  projects.forEach((project, idx) => {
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
        sectionName: "Ringkasan & Metodologi",
      },
      pageOrder: 100 + idx * 2,
    });

    assembled.push({
      id: `bab-06-project-${project.id}-visual`,
      chapterNumber: "BAB 06",
      chapterLabel: `Dokumentasi Proyek · ${projectNum}`,
      title: project.title,
      subtitle: "Skenario Pengujian, Bukti Visual & Hasil",
      period: project.companyName,
      type: "project-visual",
      projectId: project.id,
      pageContent: {
        eyebrow: `BAB 06 · PROYEK ${projectNum} — SKENARIO & HASIL`,
        sectionName: "Visual, Skenario & Pembelajaran",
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
    profile,
    education: educationData,
    skills: skillCategories,
    experiences: experiencesData,
    projects,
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
