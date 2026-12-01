import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  indexLabel?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  indexLabel,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-12 flex flex-col gap-4 border-b border-[#DED8CC] pb-7 md:mb-16 md:flex-row md:items-end md:justify-between ${
        align === "center" ? "text-center md:flex-col md:items-center" : ""
      }`}
    >
      <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        <p className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#2563EB]">
          {eyebrow}
        </p>
        <h2 className="font-serif text-3xl font-medium leading-[1.15] tracking-tight text-[#252525] sm:text-4xl md:text-[2.75rem]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 font-sans text-base leading-relaxed text-[#77736D]">
            {description}
          </p>
        )}
      </div>
      {indexLabel && (
        <span className="shrink-0 font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#77736D]">
          {indexLabel}
        </span>
      )}
    </div>
  );
}
