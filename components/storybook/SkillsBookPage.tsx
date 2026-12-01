"use client";

import React, { useMemo, useState } from "react";
import {
  Bot,
  Briefcase,
  Database,
  FolderGit2,
  Network,
  RefreshCw,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import AnimePresenter from "@/components/storybook/AnimePresenter";
import BookPage from "@/components/storybook/BookPage";
import { STORYBOOK_CHARACTERS } from "@/lib/storybook-utils";
import type {
  HardSkillCategoryId,
  HardSkillFallbackIcon,
  HardSkillItem,
} from "@/types/portfolio";

interface SkillsBookPageProps {
  authorName: string;
  hardSkills: HardSkillItem[];
  pageNumber: number;
  totalPages: number;
}

const fallbackIconMap: Record<HardSkillFallbackIcon, LucideIcon> = {
  bot: Bot,
  network: Network,
  database: Database,
  refresh: RefreshCw,
  smartphone: Smartphone,
};

type FilterKey = "all" | HardSkillCategoryId;

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Semua" },
  { key: "automation-testing", label: "Automation" },
  { key: "api-testing", label: "API" },
  { key: "performance-testing", label: "Performance" },
  { key: "programming", label: "Programming" },
  { key: "web-backend", label: "Web & Backend" },
  { key: "database", label: "Database" },
  { key: "workflow", label: "Workflow" },
];

const SkillsBookPage = React.forwardRef<HTMLDivElement, SkillsBookPageProps>(
  ({ authorName, hardSkills, pageNumber, totalPages }, ref) => {
    const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

    const filteredSkills = useMemo(() => {
      if (activeFilter === "all") return hardSkills;
      return hardSkills.filter((item) => item.categoryId === activeFilter);
    }, [activeFilter, hardSkills]);

    return (
      <BookPage
        ref={ref}
        chapterNumber="HARD SKILLS"
        sectionName="Teknologi & Perangkat QA"
        period="Tech Stack"
        authorName={authorName}
        pageNumber={pageNumber}
        totalPages={totalPages}
      >
        <div className="space-y-3.5" data-testid="page-hard-skills">
          {/* Header */}
          <div className="border-b border-[#EEEEEE] pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-chapter inline-flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                <span className="h-2 w-2 rounded-xs bg-[#00FFFF] ring-1 ring-[#171717]/15" />
                Bagian 02 — Hard Skills
              </span>
              <span className="font-manga rounded-md bg-[#00FFFF] px-2.5 py-0.5 text-xs tracking-[0.08em] text-[#171717]">
                TECH ARSENAL!
              </span>
            </div>
            <h2 className="mt-1 font-serif text-xl font-semibold leading-tight text-[#171717] sm:text-2xl">
              Perangkat Otomasi, API, Performa & Database
            </h2>
          </div>

          {/* Anime Character Presenter at Laptop (03_skills_programming.png) */}
          <AnimePresenter
            pose="working"
            customSrc={STORYBOOK_CHARACTERS.skillsProgramming}
            customAlt="Karakter anime QA Engineer menggunakan laptop untuk automation testing, API testing, dan validasi database"
            speech="Setiap teknologi di bawah ini benar-benar saya gunakan langsung dalam pengujian proyek—mulai dari otomasi Playwright, validasi API Postman, uji performa JMeter, hingga query SQL."
            compact
          />

          {/* Interactive Category Filter Pills */}
          <div
            data-no-flip="true"
            role="group"
            aria-label="Filter kategori Hard Skills"
            className="flex flex-wrap gap-1.5"
            onMouseDown={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
          >
            {FILTER_OPTIONS.map((opt) => {
              const isActive = activeFilter === opt.key;
              const count =
                opt.key === "all"
                  ? hardSkills.length
                  : hardSkills.filter((s) => s.categoryId === opt.key).length;
              return (
                <button
                  key={opt.key}
                  type="button"
                  data-testid={`hard-skill-filter-${opt.key}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveFilter(opt.key);
                  }}
                  className={`min-h-[32px] rounded-full border px-3 py-1 font-sans text-[11px] font-semibold transition-all ${
                    isActive
                      ? "border-[#00FFFF] bg-[#00FFFF] text-[#171717]"
                      : "border-[#EEEEEE] bg-white text-[#525252] hover:border-[#00FFFF] hover:text-[#171717]"
                  }`}
                >
                  {opt.label}{" "}
                  <span className="ml-0.5 opacity-75">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Hard Skills Cards with Official Tech Logos / Lucide Icons */}
          <div className="grid gap-3 sm:grid-cols-2">
            {filteredSkills.map((skill) => {
              const FallbackIcon = skill.fallbackIcon
                ? fallbackIconMap[skill.fallbackIcon]
                : Bot;

              return (
                <article
                  key={skill.id}
                  data-testid={`hard-skill-card-${skill.id}`}
                  className="card-3d flex flex-col justify-between gap-2.5 p-3.5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 border-b border-[#EEEEEE] pb-2.5">
                      <div className="flex min-w-0 items-center gap-2.5">
                        {skill.logoSrc ? (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EEEEEE] bg-white p-1.5 shadow-xs">
                            <img
                              src={skill.logoSrc}
                              alt={`Logo ${skill.name}`}
                              loading="lazy"
                              className="h-full w-full object-contain"
                            />
                          </div>
                        ) : (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#171717] text-[#00FFFF]">
                            <FallbackIcon className="h-5 w-5" strokeWidth={1.9} />
                          </div>
                        )}

                        <div className="min-w-0">
                          <h3 className="truncate font-sans text-sm font-bold text-[#171717]">
                            {skill.name}
                          </h3>
                          <span className="font-chapter inline-block text-[9px] uppercase text-[#737373]">
                            {skill.categoryLabel}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="font-body mt-2 text-[12.5px] leading-relaxed text-[#525252]">
                      {skill.description}
                    </p>

                    <div className="mt-2 rounded-lg border border-[#EEEEEE] border-l-2 border-l-[#00FFFF] bg-white px-2.5 py-1.5">
                      <p className="font-sans text-[10px] font-bold uppercase tracking-[0.08em] text-[#171717] flex items-center gap-1">
                        <Briefcase className="h-3 w-3 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                        <span>Penerapan di Pekerjaan</span>
                      </p>
                      <p className="font-body mt-0.5 text-[12px] leading-snug text-[#525252]">
                        {skill.workExample}
                      </p>
                    </div>
                  </div>

                  {skill.relatedProjects.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      <FolderGit2 className="h-3 w-3 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                      {skill.relatedProjects.map((projectName) => (
                        <span
                          key={projectName}
                          className="rounded-full border border-[#EEEEEE] bg-white px-2 py-0.5 font-sans text-[10px] font-semibold text-[#171717] shadow-[inset_0_-1px_0_#00FFFF]"
                        >
                          {projectName}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </BookPage>
    );
  },
);

SkillsBookPage.displayName = "SkillsBookPage";

export default SkillsBookPage;
