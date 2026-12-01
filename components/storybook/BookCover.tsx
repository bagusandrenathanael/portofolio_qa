"use client";

import React from "react";
import { ArrowRight, BookOpen } from "lucide-react";

interface BookCoverProps {
  authorName: string;
  profession: string;
  onStartReading: () => void;
}

const BookCover = React.forwardRef<HTMLDivElement, BookCoverProps>(
  ({ authorName, profession, onStartReading }, ref) => {
    return (
      <div
        ref={ref}
        data-density="soft"
        className="cover-texture relative h-full w-full overflow-hidden border border-[#E5E7EB] text-[#172033] select-none"
      >
        {/* Subtle book spine shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#173B70]/[0.08] via-[#173B70]/[0.02] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-5 w-px bg-[#173B70]/10"
        />

        {/* Minimalist botanical/architectural corner line art */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-10 h-28 w-28 text-[#173B70]/[0.07]"
          viewBox="0 0 120 120"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M120 120 C120 65 75 20 20 20" />
          <path d="M120 96 C95 96 68 70 68 42" />
          <path d="M90 120 C90 88 64 62 32 62" />
          <circle cx="68" cy="42" r="2.5" fill="currentColor" />
          <circle cx="32" cy="62" r="2" fill="currentColor" />
        </svg>

        {/* Crisp Editorial Double Frame */}
        <div className="relative flex h-full w-full flex-col p-6 sm:p-9">
          <div className="flex h-full w-full flex-col justify-between border border-[#E5E7EB] bg-[#FFFFFF]/70 p-5 sm:p-8">
            {/* Top Edition Line */}
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3.5">
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#173B70]">
                The Journey
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF1FC] px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                <BookOpen className="h-3 w-3" />
                Career Storybook
              </span>
            </div>

            {/* Center Editorial Title Block */}
            <div className="my-auto py-4 text-center">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[#697386]">
                Dokumentasi Perjalanan Profesional
              </p>

              <h3 className="mt-4 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-[#172033] sm:text-5xl">
                Perjalanan Karier Saya
              </h3>

              <div className="mx-auto my-5 flex items-center justify-center gap-3">
                <span className="h-px w-12 bg-[#E5E7EB]" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#2563EB]" />
                <span className="h-px w-12 bg-[#E5E7EB]" />
              </div>

              <p className="mx-auto max-w-sm font-serif text-base italic leading-relaxed text-[#697386] sm:text-lg">
                “Dari Pembelajaran Menuju Membangun Kualitas.”
              </p>

              <div
                className="mt-8"
                onMouseDown={(e) => e.stopPropagation()}
                onPointerDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartReading();
                  }}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#173B70] px-7 py-3 font-sans text-xs font-medium tracking-wide text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2563EB] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>Mulai Membaca Bab 01</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Bottom Author Colophon */}
            <div className="border-t border-[#E5E7EB] pt-4 text-center">
              <p className="font-serif text-base font-medium text-[#172033] sm:text-lg">
                {authorName}
              </p>
              <p className="mt-0.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#697386]">
                {profession}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

BookCover.displayName = "BookCover";

export default BookCover;
