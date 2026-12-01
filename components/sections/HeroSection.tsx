"use client";

import { motion } from "motion/react";
import { ArrowDown, BookOpen, Download, MapPin } from "lucide-react";
import type { Profile } from "@/types/portfolio";

interface HeroSectionProps {
  profile: Profile;
}

export default function HeroSection({ profile }: HeroSectionProps) {
  const scrollToStorybook = () => {
    const target = document.getElementById("storybook");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="beranda"
      className="relative overflow-hidden border-b border-[#DED8CC] bg-[#F7F4ED]"
    >
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 md:pb-24 md:pt-20 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#DED8CC] bg-[#EDE7DA] px-3.5 py-1.5 font-sans text-xs font-medium text-[#252525]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                {profile.professionalTitle}
              </span>
              {profile.location && (
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#77736D]">
                  <MapPin className="h-3.5 w-3.5" />
                  {profile.location}
                </span>
              )}
            </div>

            <p className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.22em] text-[#77736D]">
              {profile.name}
            </p>

            <h1 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-[#252525] sm:text-5xl lg:text-[3.5rem]">
              {profile.headline}
            </h1>

            <p className="mt-6 max-w-xl font-serif text-lg italic leading-relaxed text-[#77736D]">
              “Setiap Pengalaman Memiliki Cerita, Setiap Proyek Meninggalkan Jejak.”
            </p>

            <p className="mt-4 max-w-xl font-sans text-[15px] leading-[1.8] text-[#77736D]">
              {profile.introduction}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToStorybook}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#2563EB] px-6 py-3.5 font-sans text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <BookOpen className="h-4 w-4" />
                <span>Jelajahi Perjalanan Saya</span>
              </button>

              <a
                href={profile.cvUrl}
                download={profile.cvUrl.endsWith(".pdf") ? "Andre-Nathanael-CV.pdf" : undefined}
                target={
                  profile.cvUrl.startsWith("http") || profile.cvUrl.startsWith("data:")
                    ? "_blank"
                    : undefined
                }
                rel={
                  profile.cvUrl.startsWith("http") || profile.cvUrl.startsWith("data:")
                    ? "noreferrer"
                    : undefined
                }
                className="inline-flex items-center gap-2.5 rounded-full border border-[#DED8CC] bg-[#EDE7DA] px-6 py-3.5 font-sans text-sm font-medium text-[#252525] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#252525]/40 hover:bg-[#E8E0D2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Download className="h-4 w-4" />
                <span>Unduh CV</span>
              </a>
            </div>
          </motion.div>

          {/* Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-sm lg:ml-auto lg:mr-0">
              <div className="cover-texture relative rounded-2xl border border-[#DED8CC] p-4 shadow-[0_24px_50px_-20px_rgba(37,33,24,0.2)] sm:p-5">
                <div className="mb-3 flex items-center justify-between border-b border-[#DED8CC] pb-2.5 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#77736D]">
                  <span>Edisi Portofolio</span>
                  <span>The Journey</span>
                </div>

                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#DED8CC] bg-[#E8E0D2]">
                  <img
                    src={profile.profileImage}
                    alt={`Potret profesional ${profile.name}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-4 flex items-end justify-between border-t border-[#DED8CC] pt-3.5">
                  <div>
                    <p className="font-serif text-base font-medium text-[#252525]">
                      {profile.name}
                    </p>
                    <p className="font-sans text-xs text-[#77736D]">
                      {profile.professionalTitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={scrollToStorybook}
                    className="font-sans text-[11px] font-medium text-[#2563EB] underline-offset-4 hover:underline"
                  >
                    Buka Buku →
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Minimalist Scroll Indicator */}
        <div className="mt-14 flex items-center justify-between border-t border-[#DED8CC] pt-6 md:mt-20">
          <a
            href="#tentang"
            className="group inline-flex items-center gap-2.5 font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#77736D] transition-colors hover:text-[#252525]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#DED8CC] bg-[#EDE7DA] transition-transform duration-300 group-hover:translate-y-0.5 group-hover:border-[#2563EB] group-hover:text-[#2563EB]">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
            <span>Gulir untuk mengenal lebih dekat</span>
          </a>
          <span className="hidden font-serif text-xs italic text-[#77736D] sm:inline">
            Interactive Career Storybook · Bahasa Indonesia
          </span>
        </div>
      </div>
    </section>
  );
}
