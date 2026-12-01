"use client";

import React from "react";
import {
  Bot,
  ClipboardCheck,
  Code2,
  Gauge,
  Network,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import BookPage from "@/components/storybook/BookPage";
import MangaCharacterPanel from "@/components/storybook/MangaCharacterPanel";
import { STORYBOOK_CHARACTERS } from "@/lib/storybook-utils";
import type { SkillCategory } from "@/types/portfolio";

interface SkillsBookPageProps {
  authorName: string;
  skills: SkillCategory[];
  pageNumber: number;
  totalPages: number;
}

const categoryIcons: Record<string, LucideIcon> = {
  "automation-testing": Bot,
  "api-testing": Network,
  "performance-testing": Gauge,
  programming: Code2,
  "supporting-tools": Wrench,
  methodology: ClipboardCheck,
};

const SkillsBookPage = React.forwardRef<HTMLDivElement, SkillsBookPageProps>(
  ({ authorName, skills, pageNumber, totalPages }, ref) => {
    return (
      <BookPage
        ref={ref}
        chapterNumber="KEAHLIAN TEKNIS"
        sectionName="Kompetensi & Perangkat"
        period="Tech Stack"
        authorName={authorName}
        pageNumber={pageNumber}
        totalPages={totalPages}
      >
        <div className="space-y-4">
          {/* Header with 03_skills_programming.png */}
          <div className="grid min-w-0 items-center gap-4 sm:grid-cols-12">
            <div className="min-w-0 sm:col-span-7">
              <p className="font-chapter inline-flex items-center gap-2 text-xs uppercase text-[#171717]">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#00FFFF] ring-1 ring-[#171717]/15" />
                Bagian 02 — Keahlian Teknis
              </p>
              <h2 className="font-manga mt-1 text-3xl leading-none text-[#171717] sm:text-4xl">
                TECHNICAL SKILLS!
              </h2>
              <p className="mt-1 font-serif text-base font-medium text-[#171717]">
                Perangkat, Bahasa & Metodologi Pengujian
              </p>
              <p className="font-body mt-1.5 text-[13.5px] leading-relaxed text-[#525252] sm:text-[14.5px]">
                Seluruh tools, bahasa pemrograman, dan metodologi yang digunakan secara nyata dalam otomasi dan penjaminan kualitas perangkat lunak.
              </p>
            </div>
            <div className="min-w-0 sm:col-span-5">
              <MangaCharacterPanel
                src={STORYBOOK_CHARACTERS.skillsProgramming}
                alt="Ilustrasi anime engineer menulis kode dan otomasi pengujian"
                speech="Automation & QA!"
                size="sm"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {skills.map((category, index) => {
              const Icon = categoryIcons[category.id] || ClipboardCheck;
              return (
                <article
                  key={category.id}
                  className="card-3d flex flex-col justify-between p-4"
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2 border-b border-[#EEEEEE] pb-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#171717] text-[#00FFFF]">
                          <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                        </span>
                        <h3 className="font-chapter truncate text-xs uppercase text-[#171717]">
                          {category.title}
                        </h3>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#00FFFF] px-2 py-0.5 font-sans text-[11px] font-bold text-[#171717]">
                        0{index + 1}
                      </span>
                    </div>

                    <p className="font-body mb-2.5 text-[13px] leading-relaxed text-[#525252]">
                      {category.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#EEEEEE] bg-white px-2.5 py-0.5 font-sans text-xs font-medium text-[#171717] shadow-[inset_0_-1px_0_#00FFFF]"
                      >
                        {item}
                      </span>
                    ))}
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

SkillsBookPage.displayName = "SkillsBookPage";

export default SkillsBookPage;
