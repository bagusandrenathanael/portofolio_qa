"use client";

import { motion } from "motion/react";
import {
  Bot,
  ClipboardCheck,
  Code2,
  Gauge,
  Network,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import type { SkillCategory } from "@/types/portfolio";

interface SkillsSectionProps {
  skills: SkillCategory[];
}

const categoryIcons: Record<string, LucideIcon> = {
  "automation-testing": Bot,
  "api-testing": Network,
  "performance-testing": Gauge,
  programming: Code2,
  "supporting-tools": Wrench,
  methodology: ClipboardCheck,
};

export default function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section
      id="keahlian"
      className="border-b border-[#DED8CC] bg-[#EDE7DA]/45 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Keahlian Teknis"
          title="Perangkat, Teknologi & Metodologi Pengujian"
          description="Kumpulan tools, bahasa pemrograman, dan pendekatan kerja yang benar-benar digunakan dalam pengujian perangkat lunak secara nyata — tanpa persentase subjektif."
          indexLabel="Bagian 02 — Kompetensi"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((category, index) => {
            const Icon = categoryIcons[category.id] || ClipboardCheck;
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="flex flex-col justify-between rounded-2xl border border-[#DED8CC] bg-[#F7F4ED] p-6 transition-colors duration-300 hover:border-[#2563EB]/40"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between border-b border-[#DED8CC] pb-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DED8CC] bg-[#EDE7DA] text-[#2563EB]">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <h3 className="font-serif text-lg font-medium text-[#252525]">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-sans text-[11px] font-medium text-[#77736D]">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="mb-5 font-sans text-sm leading-relaxed text-[#77736D]">
                    {category.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#DED8CC] bg-[#EDE7DA] px-3 py-1.5 font-sans text-xs font-medium text-[#252525] transition-colors hover:border-[#2563EB]/50 hover:bg-[#E8E0D2]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
