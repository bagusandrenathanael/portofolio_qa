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
import { useLanguage } from "@/components/storybook/LanguageContext";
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
    const { t } = useLanguage();

    return (
      <BookPage
        ref={ref}
        chapterNumber={t.softSkills.chapterNumber}
        sectionName={t.softSkills.sectionName}
        period={t.softSkills.period}
        authorName={authorName}
        pageNumber={pageNumber}
        totalPages={totalPages}
      >
        <div className="space-y-3.5" data-testid="page-soft-skills">
          {/* Header */}
          <div className="border-b border-[#EEEEEE] pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-chapter inline-flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                <span className="h-2 w-2 rounded-xs bg-[#171717] ring-1 ring-[#171717]/15" />
                {t.softSkills.eyebrow}
              </span>
              <span className="font-manga rounded-md bg-[#171717] px-2.5 py-0.5 text-xs tracking-[0.08em] text-[#FFFFFF]">
                TEAMWORK & MINDSET!
              </span>
            </div>
            <h2 className="mt-1 font-serif text-xl font-semibold leading-tight text-[#171717] sm:text-2xl">
              {t.softSkills.heading}
            </h2>
          </div>

          {/* Animated Notion Faces Presenter collaborating over coffee (introducing pose) */}
          <AnimePresenter
            pose="introducing"
            customSrc={STORYBOOK_CHARACTERS.experienceTeam}
            customAlt="Karakter Notion Faces berdiskusi, berkolaborasi, dan menyelesaikan masalah bersama tim engineering"
            speech={t.softSkills.speech}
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
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#171717] text-[#FFFFFF]">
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

                  <div className="rounded-lg border border-[#EEEEEE] border-l-2 border-l-[#171717] bg-white px-2.5 py-1.5">
                    <p className="font-sans text-[10px] font-bold uppercase tracking-[0.08em] text-[#171717]">
                      {t.softSkills.exampleLabel}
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
