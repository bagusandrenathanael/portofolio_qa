"use client";

import { motion } from "motion/react";
import { BriefcaseBusiness, Compass, GraduationCap, Layers } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Education, Profile } from "@/types/portfolio";

interface AboutSectionProps {
  profile: Profile;
  education: Education;
}

export default function AboutSection({ profile, education }: AboutSectionProps) {
  return (
    <section
      id="tentang"
      className="border-b border-[#DED8CC] bg-[#F7F4ED] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Tentang Saya"
          title="Latar Belakang Profesional & Fondasi Kualitas"
          description="Ringkasan perjalanan akademis, pengalaman lintas industri, dan fokus keahlian dalam rekayasa kualitas perangkat lunak."
          indexLabel="Bagian 01 — Profil"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Concise editorial narrative & Education */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-8 lg:col-span-7"
          >
            <div className="space-y-4">
              <p className="font-serif text-xl leading-relaxed text-[#252525] sm:text-2xl">
                {profile.aboutSummary}
              </p>
              <p className="font-sans text-[15px] leading-[1.85] text-[#77736D]">
                {profile.careerBackground}
              </p>
            </div>

            {/* Education Editorial Card */}
            <div className="rounded-2xl border border-[#DED8CC] bg-[#EDE7DA] p-6 sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#DED8CC] bg-[#F7F4ED] p-2">
                  {education.logo ? (
                    <img
                      src={education.logo}
                      alt={`Logo ${education.institution}`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <GraduationCap className="h-7 w-7 text-[#2563EB]" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#2563EB]">
                      <GraduationCap className="h-3.5 w-3.5" />
                      Riwayat Pendidikan
                    </span>
                    <span className="rounded-full border border-[#DED8CC] bg-[#F7F4ED] px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#77736D]">
                      Lulus {education.graduationYear}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-xl font-medium text-[#252525]">
                    {education.degree}
                  </h3>
                  <p className="mt-0.5 font-sans text-sm font-medium text-[#252525]/80">
                    {education.institution}
                  </p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#77736D]">
                    {education.description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column: Bidang Keahlian & Minat Profesional */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#DED8CC] bg-[#EDE7DA]/70 p-6">
              <div className="mb-4 flex items-center gap-2.5 border-b border-[#DED8CC] pb-3">
                <Layers className="h-4 w-4 text-[#2563EB]" />
                <h3 className="font-serif text-lg font-medium text-[#252525]">
                  Bidang Keahlian
                </h3>
              </div>
              <ul className="space-y-2.5">
                {profile.expertiseFocus.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-[#252525]/90"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#DED8CC] bg-[#E8E0D2]/60 p-6">
              <div className="mb-4 flex items-center gap-2.5 border-b border-[#DED8CC] pb-3">
                <Compass className="h-4 w-4 text-[#2563EB]" />
                <h3 className="font-serif text-lg font-medium text-[#252525]">
                  Minat Profesional
                </h3>
              </div>
              <ul className="space-y-2.5">
                {profile.professionalInterests.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-[#77736D]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#77736D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-[#DED8CC] bg-[#F7F4ED] px-5 py-4">
              <div className="flex items-center gap-3">
                <BriefcaseBusiness className="h-4 w-4 text-[#2563EB]" />
                <span className="font-sans text-xs font-medium text-[#77736D]">
                  Ingin membaca kronologi lengkap tiap perusahaan?
                </span>
              </div>
              <a
                href="#storybook"
                className="shrink-0 font-sans text-xs font-semibold text-[#2563EB] hover:underline"
              >
                Buka Buku →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
