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
          <div>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Bagian 02 — Keahlian Teknis
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-medium leading-tight text-[#172033] sm:text-3xl">
              Perangkat, Teknologi & Metodologi Pengujian
            </h2>
            <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#697386]">
              Seluruh tools dan praktik yang benar-benar diterapkan pada pekerjaan nyata — disajikan jujur tanpa persentase subjektif.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {skills.map((category, index) => {
              const Icon = categoryIcons[category.id] || ClipboardCheck;
              return (
                <article
                  key={category.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-3.5"
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between border-b border-[#E5E7EB] pb-2">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EAF1FC] text-[#173B70]">
                          <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                        </span>
                        <h3 className="font-serif text-sm font-medium text-[#172033]">
                          {category.title}
                        </h3>
                      </div>
                      <span className="font-sans text-[10px] font-medium text-[#697386]">
                        0{index + 1}
                      </span>
                    </div>

                    <p className="mb-2.5 font-sans text-[11px] leading-relaxed text-[#697386]">
                      {category.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 font-sans text-[10px] font-medium text-[#173B70]"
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
