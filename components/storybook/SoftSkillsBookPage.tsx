"use client";

import React from "react";
import {
  Brain,
  Clock,
  Lightbulb,
  MessagesSquare,
  RefreshCw,
  SearchCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import AnimePresenter from "@/components/storybook/AnimePresenter";
import BookPage from "@/components/storybook/BookPage";
import { STORYBOOK_CHARACTERS } from "@/lib/storybook-utils";
import type { SoftSkillIconKey, SoftSkillItem } from "@/types/portfolio";

interface SoftSkillsBookPageProps {
  authorName: string;
  softSkills: SoftSkillItem[];
  pageNumber: number;
  totalPages: number;
}

const softSkillIcons: Record<SoftSkillIconKey, LucideIcon> = {
  brain: Brain,
  lightbulb: Lightbulb,
  "search-check": SearchCheck,
  messages: MessagesSquare,
  users: Users,
  clock: Clock,
  "refresh-cw": RefreshCw,
};

const SoftSkillsBookPage = React.forwardRef<HTMLDivElement, SoftSkillsBookPageProps>(
  ({ authorName, softSkills, pageNumber, totalPages }, ref) => {
    return (
      <BookPage
        ref={ref}
        chapterNumber="SOFT SKILLS"
        sectionName="Kompetensi Profesional"
        period="Cara Kerja"
        authorName={authorName}
        pageNumber={pageNumber}
        totalPages={totalPages}
      >
        <div className="space-y-3.5" data-testid="page-soft-skills">
          {/* Header */}
          <div className="border-b border-[#EEEEEE] pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-chapter inline-flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                <span className="h-2 w-2 rounded-xs bg-[#00FFFF] ring-1 ring-[#171717]/15" />
                Bagian 03 — Soft Skills
              </span>
              <span className="font-manga rounded-md bg-[#00FFFF] px-2.5 py-0.5 text-xs tracking-[0.08em] text-[#171717]">
                TEAMWORK & MINDSET!
              </span>
            </div>
            <h2 className="mt-1 font-serif text-xl font-semibold leading-tight text-[#171717] sm:text-2xl">
              Kolaborasi, Analisis & Komunikasi Kualitas
            </h2>
          </div>

          {/* Anime Character Presenter collaborating & discussing (04_experience_team.png) */}
          <AnimePresenter
            pose="explaining"
            customSrc={STORYBOOK_CHARACTERS.experienceTeam}
            customAlt="Karakter anime berdiskusi, berkolaborasi, dan menyelesaikan masalah bersama tim engineering"
            speech="Keahlian teknis perlu ditopang pola pikir analitis, komunikasi bug report yang jelas, dan kolaborasi aktif bersama tim developer maupun bisnis."
            compact
          />

          {/* 7 Soft Skills Grid with Exact Lucide Icons & Real Work Examples */}
          <div className="grid gap-3 sm:grid-cols-2">
            {softSkills.map((skill) => {
              const Icon = softSkillIcons[skill.icon] || Brain;
              return (
                <article
                  key={skill.id}
                  data-testid={`soft-skill-card-${skill.id}`}
                  className="card-3d flex flex-col justify-between gap-2 p-3.5"
                >
                  <div>
                    <div className="flex items-center gap-2.5 border-b border-[#EEEEEE] pb-2">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#171717] text-[#00FFFF]">
                        <Icon className="h-4 w-4" strokeWidth={2} />
                      </span>
                      <h3 className="font-sans text-sm font-bold text-[#171717]">
                        {skill.name}
                      </h3>
                    </div>

                    <p className="font-body mt-2 text-[12.5px] leading-relaxed text-[#525252]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#EEEEEE] border-l-2 border-l-[#00FFFF] bg-white px-2.5 py-1.5">
                    <p className="font-sans text-[10px] font-bold uppercase tracking-[0.08em] text-[#171717]">
                      Contoh Penerapan Nyata
                    </p>
                    <p className="font-body mt-0.5 text-[12px] leading-snug text-[#525252]">
                      {skill.workExample}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </BookPage>
    );
  },
);

SoftSkillsBookPage.displayName = "SoftSkillsBookPage";

export default SoftSkillsBookPage;
